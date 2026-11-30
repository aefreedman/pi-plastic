import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { spawn } from "node:child_process";
import { PassThrough, Readable } from "node:stream";
import { executeUpdateOutput, validateUpdateOutput } from "../src/pi/update-output";
import { UPDATE_ARGV, emptyUpdateData } from "../src/operations/update-receipt";
import { runWithAbortSignal } from "../src/execution/context";
import { loadRegisteredTools } from "./pi-tool-harness";
assert(Object.isFrozen(UPDATE_ARGV));
const owned = emptyUpdateData();
assert.notEqual(owned.intendedArgv,UPDATE_ARGV);
(owned.intendedArgv as unknown as string[])[0]="foreign-mutation";
assert.deepEqual(emptyUpdateData().intendedArgv,["update","--dontmerge","--noinput"]);
const cwd = "C:\\Example\\workspace";
let calls: string[][] = [];
const fake = (out: Buffer, err = Buffer.alloc(0), code = 0, mode = "normal") => ({ spawn: ((_cmd: string, args: string[], options: any) => {
    calls.push([...args]); assert.equal(options.cwd, cwd); assert.equal(options.shell, false);
    if (mode === "throw") throw Error("private launch diagnostic");
    const child = Object.assign(new EventEmitter(), { stdout: Readable.from([out]), stderr: Readable.from([err]), kill: () => true });
    process.nextTick(() => { if (mode !== "missing-start") child.emit("spawn"); child.emit("close", code, null); }); return child;
}) as any });
for (const [stdout, stderr, code, mode, outcome] of [
    [Buffer.alloc(0), Buffer.alloc(0), 0, "normal", "command-completed"],
    [Buffer.from("Progress é-é-日本-😀"), Buffer.from("warning"), 0, "normal", "command-completed"],
    [Buffer.from("partially updated"), Buffer.from("private failure"), 1, "normal", "uncertain"],
    [Buffer.from([0xff]), Buffer.alloc(0), 0, "normal", "uncertain"],
    [Buffer.alloc(0), Buffer.alloc(0), 0, "missing-start", "uncertain"],
    [Buffer.alloc(0), Buffer.alloc(0), 0, "throw", "failed"],
] as const) {
    calls = []; const result = await runWithAbortSignal(undefined, () => executeUpdateOutput({workdir:cwd}), fake(stdout, stderr, code, mode));
    assert(validateUpdateOutput(result.structuredContent)); assert.equal(result.structuredContent.outcome, outcome);
    assert.equal(result.isError, outcome !== "command-completed"); assert.deepEqual(calls, [["update", "--dontmerge", "--noinput"]]);
    assert.deepEqual(result.details, {}); assert.equal(result.structuredContent.data.observedChanges, null);
    assert(!JSON.stringify(result).includes("private failure"));
    if (result.structuredContent.ok) {
        for (const modify of [ (v:any)=>v.data.attempt.exitCode=1, (v:any)=>v.data.capture.complete=false, (v:any)=>v.data.capture.stdoutRetainedBytes++, (v:any)=>v.data.intendedArgv.push("--forced"), (v:any)=>v.data.observedChanges=0, (v:any)=>v.data.extra=true, (v:any)=>v.extra=true, (v:any)=>v.data.workingDirectory="\uD800" ]) {
            const forged=structuredClone(result.structuredContent);modify(forged);assert.equal(validateUpdateOutput(forged),false);
        }
    }
}
// Use a real child with both pipes over their caps and a UTF-8 character cut by
// the stdout cap. Writes after the cap must be drained before the child exits.
for (const exitCode of [0, 7]) {
    const stdout = "x".repeat(65535) + "é" + "x".repeat(50000);
    const stderr = "y".repeat(40000);
    const script = `
        process.stdout.write("x".repeat(65535) + "é", () => {
            process.stderr.write("y".repeat(40000), () => {
                process.stdout.write("x".repeat(50000), () => { process.exitCode = ${exitCode}; });
            });
        });
    `;
    const result = await runWithAbortSignal(undefined, () => executeUpdateOutput({ workdir: process.cwd() }), {
        spawn: (_cmd, _args, options) => spawn(process.execPath, ["-e", script], options),
    });
    const receipt = result.structuredContent;
    assert(validateUpdateOutput(receipt));
    assert.equal(receipt.ok, exitCode === 0);
    assert.equal(receipt.outcome, exitCode === 0 ? "command-completed" : "uncertain");
    assert.deepEqual(receipt.data.attempt, { state: "started", terminal: "observed", exitCode, aborted: false, timedOut: false });
    assert.deepEqual(receipt.data.capture, {
        stdoutBytes: Buffer.byteLength(stdout), stderrBytes: Buffer.byteLength(stderr),
        stdoutRetainedBytes: 65536, stderrRetainedBytes: 16384,
        truncated: true, complete: false, validUtf8: false,
    });
    assert.equal(receipt.completeness.capture, "incomplete");
    assert.equal(receipt.data.verification, "unverified");
    assert.equal(receipt.data.observedWorkspaceIdentity, null);
    assert.match(result.content[0].text, /Output was truncated/);
    const forged = structuredClone(receipt);
    forged.data.capture!.truncated = false;
    assert.equal(validateUpdateOutput(forged), false);
}
// Overflow does not mask a genuine stream failure, even with terminal exit 0.
{
    const kills: string[] = [];
    const child = Object.assign(new EventEmitter(), {
        stdout: new PassThrough(), stderr: new PassThrough(),
        kill: (signal: string) => { kills.push(signal); return true; },
    });
    const result = await runWithAbortSignal(undefined, () => executeUpdateOutput({ workdir: cwd }), {
        spawn: (() => {
            queueMicrotask(() => {
                child.emit("spawn");
                child.stdout.write(Buffer.alloc(65537, 120));
                assert.deepEqual(kills, []);
                child.stderr.destroy(new Error("synthetic stream failure"));
                child.stderr.once("close", () => {
                    child.stdout.end();
                    child.emit("close", 0, null);
                });
            });
            return child;
        }) as any,
    });
    assert(validateUpdateOutput(result.structuredContent));
    assert.equal(result.structuredContent.data.attempt.exitCode, 0);
    assert.equal(result.structuredContent.data.capture?.truncated, true);
    assert.equal(result.structuredContent.outcome, "uncertain");
    assert.deepEqual(kills, ["SIGTERM"]);
}
for (const args of [null, [], {workdir:""}, {workdir:"x".repeat(4097)}, {workdir:"\uD800"}, {workdir:"a\nb"}, {workdir:4}, {workdir:cwd,preflight:true}, {workdir:cwd,format:"json"}]) {
    calls=[];const result=await runWithAbortSignal(undefined,()=>executeUpdateOutput(args),fake(Buffer.alloc(0)));
    assert(validateUpdateOutput(result.structuredContent));assert.equal(result.structuredContent.outcome,"failed");assert.equal(calls.length,0);
}
const abort=new AbortController();abort.abort();calls=[];
const preabort=await runWithAbortSignal(abort.signal,()=>executeUpdateOutput({workdir:cwd}),fake(Buffer.alloc(0)));
assert(validateUpdateOutput(preabort.structuredContent));assert.equal(preabort.structuredContent.data.attempt.aborted,true);assert.equal(calls.length,0);
const tools=await loadRegisteredTools();calls=[];
const native=await runWithAbortSignal(undefined,()=>tools.get("plastic_update")!.execute("update-fixture",{},undefined,undefined,{cwd}),fake(Buffer.alloc(0)));
assert(validateUpdateOutput(native.structuredContent));assert.equal(native.structuredContent.data.workingDirectory,cwd);assert.equal(calls.length,1);
console.log("PASS: update native/core intent, both-stream overflow with real exit 0/nonzero, stream failure, opaque warnings, uncertain/nonstart failures, closed semantics, input/preabort/context and one-command counts");
