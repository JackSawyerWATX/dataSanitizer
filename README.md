# Data Sanitizer

Data Sanitizer replaces characters you choose with `#` in a UTF-8 text file. Open the app in your browser, preview the result, and download a cleaned copy. The original file stays unchanged.

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Security](#security)
- [How to Contribute?](#how-to-contribute)
- [What's Next?](#whats-next)
- [License](#license)
- [Acknowledgements](#acknowledgements)
- [Author](#author)

## About

The app treats each line as a log entry. With `!@%` in the character field, a three-line file produces the following results.

| Input | Output | Reason |
| --- | --- | --- |
| `Contact team@example.com!` | `Contact team#example.com#` | Both selected characters are replaced. |
| `/Progress 50%` | `/Progress 50%` | A leading slash marks an informational line. |
| `Job complete` | `Job complete` | No selected characters occur. |

The summary reports three entries, two sanitized and one informational. The sanitized count includes every line processed for replacement, even when its text stays the same.

**A dollar sign (`$`) anywhere stops the entire operation.** This includes informational lines. The app offers no partial download.

## Features

- Open one UTF-8 `.txt`, `.log`, or `.csv` file at a time.
- Preserve the original line endings, including mixed CRLF, LF, and CR.
- Preview the first 5,000 characters and download the full result.
- Save a separate copy with a `sanitized-` prefix, such as `sanitized-server.log`.

## Tech Stack

The app uses HTML, CSS, and vanilla JavaScript. It relies on browser APIs for file access, UTF-8 decoding, and downloads. No dependencies, build tools, or backend are required.

## Architecture

The inline script in [index.html](index.html) reads the selected file, decodes it with `TextDecoder`, and passes the text and character selection to [script.js](script.js).

1. `sanitizeFile()` separates lines from their endings so it can restore the original formatting.
2. `processLogs()` checks for `$`, skips informational lines, and counts entries.
3. `sanitizeLog()` replaces each matching character with `#`.
4. The page displays the summary and preview, then creates a downloadable `Blob`. Changing either input clears the previous result.

For callers that only need the summary, `cleanLogs()` accepts an array of entries and the characters to replace.

## Project Structure

```text
dataSanitizer/
├── index.html   Browser interface, styles, and inline file handling
├── script.js    Character replacement and log processing
└── README.md    Setup, usage, and limitations
```

## Getting Started

1. [Download the repository](https://github.com/JackSawyerWATX/dataSanitizer) or clone it with Git.

   ```sh
   git clone https://github.com/JackSawyerWATX/dataSanitizer.git
   ```

2. Open the downloaded folder and double-click `index.html` to launch it in a modern browser. Keep `script.js` in the same folder.
3. Choose a file and enter the characters to replace. Try `!@%` with the sample lines in [About](#about).
4. Select **Sanitize file** and review the summary and preview.
5. Select **Download sanitized file** to save the full output.

## Configuration

Enter characters directly in the form for each run. Matching is literal and case-sensitive. To replace `a` and `A`, enter `aA`. Typing `a, A` also replaces commas and spaces.

The replacement character, leading-slash rule, and dollar-sign stop condition are defined in `script.js`. The preview length is set in `index.html`.

## Security

The app processes files locally in browser memory. It sends no file contents to a server. Large files may slow down the browser because the app reads the entire file at once.

**Review the full output before sharing it.** Character replacement does not automatically identify passwords, email addresses, or other sensitive values. Informational lines retain their contents, and the preview may omit later entries.

CSV files are processed as plain text. Replacing commas or quotation marks can change the column structure. Check the downloaded file before importing it.

## How to Contribute?

Fork the repository, create a branch, and submit a pull request describing the change. Include a small synthetic input, the selected characters, and the expected output. Check the example in [About](#about), then add a line containing `/$` and verify that the download disappears.

## What's Next?

Possible improvements include automated tests for the log rules, CSV-aware processing, and a separate count of lines that actually changed.

## License

This repository does not currently specify a license.

## Acknowledgements

The app uses the browser's built-in File, TextDecoder, and Blob APIs for local file processing.

## Author

[Jack Sawyer](https://github.com/JackSawyerWATX)
