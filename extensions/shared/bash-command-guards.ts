export const WRAPPED_COMMAND_PATTERNS = [
  /^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*(?:["']?[^"'\s]*[\\/])?(?:bash|sh|zsh)(?:\.exe)?\s+-lc\s+(["'])([\s\S]*)\1$/i,
  /^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*(?:["']?[^"'\s]*[\\/])?(?:bash|sh|zsh)(?:\.exe)?\s+-c\s+(["'])([\s\S]*)\1$/i,
  /^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*(?:["']?[^"'\s]*[\\/])?cmd(?:\.exe)?(?:\s+\/[dqsvu](?::\S+)*)*\s+\/[ck]\s+(["'])([\s\S]*)\1$/i,
  /^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*(?:["']?[^"'\s]*[\\/])?cmd(?:\.exe)?(?:\s+\/[dqsvu](?::\S+)*)*\s+\/[ck]\s+()([\s\S]+)$/i,
  /^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*(?:["']?[^"'\s]*[\\/])?(?:pwsh|powershell)(?:\.exe)?(?:(?:\s+-(?:noprofile|noninteractive|nologo|sta|mta))|(?:\s+-executionpolicy\s+\S+))*\s+-(?:command|c)\s+(["'])([\s\S]*)\1$/i,
  /^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*(?:["']?[^"'\s]*[\\/])?(?:pwsh|powershell)(?:\.exe)?(?:(?:\s+-(?:noprofile|noninteractive|nologo|sta|mta))|(?:\s+-executionpolicy\s+\S+))*\s+-(?:command|c)\s+()([\s\S]+)$/i,
];

export function splitSegments(command: string): string[] {
  return command
    .split(/&&|\|\||[;&|\r\n]/g)
    .map((part) => part.trim())
    .filter(Boolean);
}

export function stripAssignments(segment: string): string {
  return segment.replace(/^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*/, "").trim();
}

export function stripLeadingWrappers(segment: string): string {
  let value = segment.trim();

  while (true) {
    const next = value
      .replace(/^sudo\s+/i, "")
      .replace(/^command\s+/i, "")
      .replace(/^call\s+/i, "")
      .replace(/^start\s+(?:["'][^"']*["']\s+)?(?:(?:\/wait|\/b|\/min|\/max|\/i|\/low|\/normal|\/high|\/realtime|\/abovenormal|\/belownormal)\s+)*/i, "")
      .replace(/^time\s+/i, "")
      .replace(/^nice(?:\s+(?:-n\s+)?-?\d+)?\s+/i, "");

    if (next !== value) {
      value = next.trim();
      continue;
    }

    const envMatch = value.match(/^env\s+([\s\S]*)$/i);
    if (envMatch) {
      let rest = String(envMatch[1] ?? "").trim();
      rest = rest.replace(/^(?:[A-Za-z_][A-Za-z0-9_]*=\S+\s+)*/, "").trim();
      value = rest;
      continue;
    }

    break;
  }

  return value;
}

function executablePattern(name: string): string {
  return String.raw`(?:"(?:[^"]*[\\/])?${name}(?:\.exe)?"|'(?:[^']*[\\/])?${name}(?:\.exe)?'|(?:[^"'\s]*[\\/])?${name}(?:\.exe)?)`;
}

export const CM_EXECUTABLE = executablePattern("cm");
const UNITY_EXECUTABLE = executablePattern("unity");
const DIRECT_CM = new RegExp(String.raw`^${CM_EXECUTABLE}\s+`, "i");
const UNITY = new RegExp(String.raw`^${UNITY_EXECUTABLE}\s+`, "i");

const START_UNITY = new RegExp(String.raw`^(?:start-process|saps|start)\s+(?:-filepath\s+)?${UNITY_EXECUTABLE}\s+-argumentlist\s+`, "i");

export function parseCmInvocation(segment: string) {
  // cmd.exe removes caret escaping before dispatching the command.
  const normalized = segment.replace(/\^(?=.)/g, "");
  const stripped = stripAssignments(stripLeadingWrappers(stripAssignments(normalized)));
  const expression = stripped.match(/^(?:invoke-expression|iex)\s+(["'])(.*)\1$/i);
  const start = normalized.match(START_UNITY);
  const command = start
    ? "unity " + normalized.slice(start[0].length).replace(/["']\s*,\s*["']/g, " ").replace(/^(["'])(.*)\1$/, "$2")
    : expression?.[2] ?? stripped;
  return { normalized, stripped, args: cmArguments(command) };
}

// Unity CLI forwards only when the raw alias comes first, not under
// "unity vcs" or after Unity global options. Alias names are case-sensitive.
function cmArguments(stripped: string): string {
  const direct = stripped.match(DIRECT_CM);
  if (direct) return stripped.slice(direct[0].length);

  const unity = stripped.match(UNITY);
  if (!unity) return "";
  const args = stripped.slice(unity[0].length);
  const alias = args.match(/^(["']?)(?:plastic|uvcs)\1\s+/);
  return alias ? args.slice(alias[0].length) : "";
}

export function commandMatches(command: string, matcher: (segment: string) => boolean, depth = 0): boolean {
  if (depth > 2) return false;

  const segments = splitSegments(command);
  for (const segment of segments) {
    if (matcher(segment)) return true;

    for (const pattern of WRAPPED_COMMAND_PATTERNS) {
      const match = segment.match(pattern);
      if (!match) continue;
      const wrappedCommand = String(match[2] ?? "").trim();
      if (!wrappedCommand) continue;
      if (commandMatches(wrappedCommand, matcher, depth + 1)) return true;
    }
  }

  return false;
}
