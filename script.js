function sanitizeLog(entry, disallowedCharacters) {
  let result = "";

  for (const char of entry) {
    if (disallowedCharacters.includes(char)) {
      result += "#"
    } else {
      result += char;
    }
  }
  return result;
}

function cleanLogs(logs, disallowedCharacters) {
  return processLogs(logs, disallowedCharacters).summary;
}

function processLogs(logs, disallowedCharacters) {
  const cleaned = [];
  let informationCount = 0;
  let sanitizedCount = 0;

  for (const entry of logs) {
    if (entry.includes("$")) {
      return { summary: "Sanitizing stopped. Failure Reason: Fatal character occurred." };
    }

    if (entry.startsWith("/")) {
      informationCount++;
      cleaned.push(entry);
      continue;
    } else {
      const sanitizedEntry = sanitizeLog(entry, disallowedCharacters);
      sanitizedCount++;
      cleaned.push(sanitizedEntry);
    }
  }
  const summary = `Total Entry Count: ${logs.length}. 
  Sanitized Entry Count: ${sanitizedCount}. 
  Informational Entry Count: ${informationCount}. 
  Finished sanitizing logs.`;
  return { cleaned, summary };
}

function sanitizeFile(text, characters) {
  const parts = text.split(/(\r\n|\r|\n)/);
  const lines = parts.filter((_, index) => index % 2 === 0);
  if (lines.at(-1) === "") lines.pop();
  const result = processLogs(lines, characters);
  if (!result.cleaned) return result;
  result.cleaned.forEach((line, index) => { parts[index * 2] = line; });
  return { output: parts.join(""), summary: result.summary };
}
