# CIN and LLPIN Checker

[Open the checker](https://parthivvan.github.io/CIN-LLPIN-Checker/) or open `index.html` directly from a local copy of this repository. No installation or server is required.

Paste one Indian company CIN or LLPIN per line and select **Check list**, or choose **Try sample**. Blank lines are skipped. Each result keeps its original line number and flags duplicates. Edit suggested corrections yourself and check again.

Checks run locally in your browser. A valid format can still have consistency warnings. An unrecognised state or company type code or an impossible incorporation year makes the row invalid even when the format matches. **MCA was not checked.** Results cannot confirm registration or current status.

Results appear in groups of 25. **Show invalid only** filters the entire list and returns to the first page. **Export all rows (CSV)** includes every checked row across all pages, even while filtering. Skip the first notice line when importing the CSV and import identifiers as text to retain leading zeros.

## How it works

- `index.html` contains the form, responsive styles and accessible result controls.
- `parser.js` normalises each line, identifies the format, validates fields and returns decoded rows and counts. It uses the current year in India and preserves the original text and line numbers.
- `checker.js` renders one page at a time, clears stale results on edits and creates the CSV locally. Expand **Check details** to inspect an exceptionally long line in full.

For example, `L17110MH1973PLC019786` gives a listed public limited company in Maharashtra incorporated in 1973. `AAA-1234` identifies an LLP. Its state and year are not encoded. The sample mixes illustrative inputs and deliberately malformed entries.

## Development

Run `node --test` with Node.js 24 to run the parser tests. GitHub Pages serves the root of the `gh-pages` branch. Publish `index.html`, `checker.js` and `parser.js` together from the tested revision of `main`.

See the [project specification](docs/README.md) and [approved reference tables](docs/03-reference.md). Reserve `ai-chats/` for actual chat exports.
