# mbox-reader

Reads an mbox file as a stream and yields the messages one by one, so files of many gigabytes work.
Used by `mailauth` (development dependency) and `mbox-extract`. EmailEngine does not use it.

## Layout

- `lib/mbox-reader.js` - the whole library: `MboxReader`, a Transform from bytes to message objects, and
  `mboxReader()`, the async generator around it that most users call (`{ gz: true }` for gzip input).
- `lib/mbox-reader.d.ts` - written by hand. Change it together with the code.
- `examples/` - published to npm with `lib/`.

CommonJS, no build step. The only runtime dependency is `libmime` (decodes `X-Gmail-Labels`).

## Commands

- `npm test` - ESLint through Grunt (`lib/` and `Gruntfile.js`), then the type check of
  `test/types-test.ts`. **There are no runtime tests**: that file is only compiled, never run. Check a
  parser change by hand, for example with `examples/extract.js` on a real mbox file.
- `npm run update` - updates the dependencies. `.ncurc.js` holds `eslint` on 8.x and `grunt-eslint` on
  24.x, because the configuration is an `.eslintrc` file, which newer ESLint majors do not read.

Formatting follows `.prettierrc.js`, but Prettier is not a dependency and there is no script for it.
CI runs `npm test` on Node 20. Dependency versions are exact.

## Behavior to keep

- A line that starts with `From ` begins a new message, whether or not an empty line comes before it.
  One `>` is removed from `>From ` lines. `mboxcl2` files are not supported, because they do not escape
  such lines.
- Input is handled as `binary` strings, which keeps 8-bit content intact. Never decode it as UTF-8.
- Lines are split at LF or CRLF and joined with LF, so `content` is not byte-exact for a CRLF file.
- `time` is `false` when the date in the separator line can not be parsed.
- Each object from `MboxReader` carries `next()`, and the stream stands still until it is called. The
  generator does that itself. `flags` and `labels` are Sets in `MboxReader` and arrays in the generator.
- `_processLines()` goes through `setImmediate()` after every 1000 lines. Without it, a long message
  overflows the call stack.

## Releases and commits

- release-please opens a release pull request from the Conventional Commits on `master` (`fix:` and
  `feat:` only), and merging it publishes to npm through trusted publishing. Do not edit the version or
  `CHANGELOG.md` by hand. If the publish step fails, run the `release` workflow by hand
  (`workflow_dispatch`): it publishes the version that is on `master`.
- Commits that change no runtime behavior (docs, CI, formatting) end with `[skip ci]`, never a `fix:` or
  `feat:` one.
- Never list Claude or any AI as an author. No emojis, no em or en dashes.
