# CIN and LLPIN Checker

[Open the checker](https://parthivvan.github.io/CIN-LLPIN-Checker/) or open `index.html` directly from a local copy of this repository. No installation or server is required.

Paste one Indian company CIN or LLPIN per line and select **Check list**, or choose **Try sample**. Blank lines are skipped. Each result keeps its original line number and flags duplicates. Edit suggested corrections yourself and check again.

Checks run locally in your browser. A valid format can still have consistency warnings. An unrecognised state or company type code or an impossible incorporation year makes the row invalid even when the format matches. **MCA was not checked.** Results cannot confirm registration or current status.

**Show invalid only** filters the screen. **Export all rows (CSV)** includes every checked row. Skip the first notice line when importing the CSV and import identifiers as text to retain leading zeros.

## Development

Run `node --test` with Node.js 24 to run the parser tests. GitHub Pages serves the root of the `gh-pages` branch. Publish `index.html`, `checker.js` and `parser.js` together from the tested revision of `main`.

See the [project specification](docs/README.md) and [approved reference tables](docs/03-reference.md). Reserve `ai-chats/` for actual chat exports.
