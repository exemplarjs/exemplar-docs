# exemplar-docs

The documentation site for [exemplar](https://github.com/exemplarjs/exemplar), built with
[VitePress](https://vitepress.dev).

## Working on it

With [exemplar](https://github.com/exemplarjs/exemplar) checked out beside this repository, its packages are linked from
there (`.pnpmfile.mjs`); otherwise the latest published release is used.

```bash
pnpm install
pnpm dev
```

`pnpm build` builds the site into `docs/.vitepress/dist`, and fails on a sample that does not compile or a dead link.

## Publishing

The site is published by hand: run the Publish workflow (`.github/workflows/publish.yaml`) from the Actions tab, or with `gh workflow run publish.yaml --ref main`. It builds the site and publishes it to GitHub Pages at https://exemplar.l47.net. The build installs the latest published exemplar packages, so its samples are type-checked against them. Merging to `main` publishes nothing, so run it after merging a change the site should show, such as a benchmark report's pull request.

## Checks

A pull request here checks format, lint, types and the site's links; `EXEMPLAR_DOCS_SKIP_SAMPLES=true pnpm build` builds without type-checking the samples. Type-checking the samples needs exemplar's build, so it runs in [exemplar's workflows](https://github.com/exemplarjs/exemplar/tree/main/.github/workflows): each exemplar pull request builds this site, on the branch named like it or else on `main`.

## Layout

| Path                           | What it holds                                                              |
| ------------------------------ | -------------------------------------------------------------------------- |
| `docs/guide/`                  | The guide: the introduction pages, then a folder per group in the sidebar  |
| `docs/reference/`              | Lookup tables: options, limits, error codes, XPath functions and the like  |
| `docs/benchmarks/`             | A page for each page of the benchmark report                               |
| `docs/conformance/`            | A page for each page of the conformance report                             |
| `docs/public/benchmarks/`      | The current release's benchmark report, as exemplar-tests writes it        |
| `docs/public/conformance/`     | The current release's conformance report, as exemplar-tests writes it      |
| `docs/.vitepress/config.ts`    | Navigation, sidebar and the sample checks                                  |
| `docs/.vitepress/samples.d.ts` | What every sample may use without setting it up: `xml`, `source` and so on |

## Code samples

Every sample marked `ts twoslash` is type-checked against exemplar's packages when the site builds, and its names show
their types on hover. Lines above a `// ---cut---` line are checked but not shown, for the imports and setup a sample
needs:

````md
```ts twoslash
import { EventType } from '@exemplarjs/xml';
// ---cut---
const reader = xml.createStreamReader(source);
```
````

## Reports

exemplar's release workflow benchmarks each release and runs the W3C suites against it, through exemplar-tests, and
opens a pull request here that replaces the reports with the new ones, as exemplar-tests writes them:
`tools/bench/reports/` at `docs/public/benchmarks/` and `tools/conformance/reports/conformance/` at
`docs/public/conformance/`. `docs/.vitepress/reports.ts` serves each page of a report at `/benchmarks/` or
`/conformance/`, with its links made to work on the site, and the home page and the navigation link to both. Earlier
releases' reports are in this repository's history.
