import type { UpdateReceipt } from "../domain/update-contract";
export function presentUpdateReceipt(dto: UpdateReceipt): string {
    const truncation = dto.data.capture?.truncated ? " Output was truncated at the retention limits." : "";
    const { terminal, exitCode } = dto.data.attempt;
    const nativeExit = terminal === "observed" && exitCode !== null ? ` Native exit code: ${exitCode}.` : "";
    return dto.ok ? `Update command completed.${truncation} Workspace identity, changed items, preservation, cleanliness and merge readiness remain unverified.` :
        `Update ${dto.outcome}: ${dto.error.message}${nativeExit}${truncation} Effects: ${dto.data.effect}. Do not retry automatically.`;
}
