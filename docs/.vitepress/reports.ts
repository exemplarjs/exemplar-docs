import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';

/** Where links in a report to exemplar-tests' own files point. */
const TESTS_REPOSITORY = 'https://github.com/exemplarjs/exemplar-tests/blob/main';

/** A report exemplar's release workflow copies into `docs/public` as exemplar-tests writes it, served as pages. */
export interface Report {
  /** The route its pages are served under, which is also its folder below `docs/public`. */
  readonly route: string;
  readonly title: string;
  /** The file it opens on, served at the route itself. */
  readonly landing: string;
  /** Where exemplar-tests writes it, so that its links to that repository's files can point there. */
  readonly source: string;
}

/** The current release's benchmark report. */
export const BENCHMARKS: Report = {
  route: 'benchmarks',
  title: 'Benchmarks',
  landing: 'README.md',
  source: 'tools/bench/reports',
};

/** The current release's conformance report. */
export const CONFORMANCE: Report = {
  route: 'conformance',
  title: 'Conformance',
  landing: 'index.md',
  source: 'tools/conformance/reports/conformance',
};

/** One page of a report: its file below the report's folder, its route below the report's, and its title. */
export interface ReportPage {
  readonly file: string;
  /** The page's route below the report's: `index` for the landing page, `qt3/fn` for a page in a folder. */
  readonly page: string;
  readonly title: string;
}

/** A report's folder. */
function folderOf(report: Report): string {
  return path.resolve('docs/public', report.route);
}

/** The Markdown files below a folder, as paths relative to it. */
function markdownFiles(folder: string, below = ''): string[] {
  return readdirSync(path.join(folder, below), { withFileTypes: true }).flatMap((entry) => {
    const file = path.posix.join(below, entry.name);
    if (entry.isDirectory()) return markdownFiles(folder, file);
    return file.endsWith('.md') ? [file] : [];
  });
}

/** A page's title: its first heading. */
function titleOf(report: Report, file: string): string {
  const heading = /^# (.+)$/m.exec(readFileSync(path.join(folderOf(report), file), 'utf8'));
  return heading?.[1] ?? file;
}

/** A report's pages, the landing page first, then the others in the order the landing page links to them. */
export function reportPages(report: Report): ReportPage[] {
  const folder = folderOf(report);
  if (!existsSync(path.join(folder, report.landing))) return [];
  const text = readFileSync(path.join(folder, report.landing), 'utf8');
  const linked = [...text.matchAll(/\]\(([\w/-]+\.md)[#)]/g)].map((match) => match[1]);
  const order = (file: string): number => {
    const index = linked.indexOf(file);
    return index === -1 ? linked.length : index;
  };
  const others = markdownFiles(folder)
    .filter((file) => file !== report.landing)
    .toSorted((a, b) => order(a) - order(b) || a.localeCompare(b));
  return [
    { file: report.landing, page: 'index', title: 'Overview' },
    ...others.map((file) => ({ file, page: file.slice(0, -'.md'.length), title: titleOf(report, file) })),
  ];
}

/** A link in a report as the site serves it: other pages by their relative link, files from the report's folder, and exemplar-tests' files on GitHub. */
function siteLink(report: Report, page: ReportPage, target: string): string {
  if (/^([a-z]+:|#)/i.test(target)) return target;
  const [file = '', fragment] = target.split('#', 2);
  const hash = fragment === undefined ? '' : `#${fragment}`;
  const from = path.posix.dirname(page.file);
  const resolved = path.posix.normalize(path.posix.join(from, file));
  if (resolved.startsWith('../')) return `${TESTS_REPOSITORY}/${path.posix.join(report.source, from, file)}${hash}`;
  if (resolved === report.landing) return path.posix.relative(from, 'index.md') + hash;
  if (resolved.endsWith('.md')) return target;
  return `/${report.route}/${resolved}${hash}`;
}

/** The line of links between a benchmark report's pages, such as `**Overview** · [XPath](xpath.md)`, which the sidebar replaces. */
const PAGE_LINKS =
  /^(?:\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([\w-]+\.md\))(?: · (?:\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([\w-]+\.md\)))+\n\n/m;

/** A heading below a page's title. */
const SECTION_HEADING = /^#{2,6} (.+)$/gm;

/** The anchor GitHub gives a heading, which a report's links use; VitePress would name one with a dot differently. */
function anchorOf(heading: string): string {
  return heading
    .replaceAll(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}\s_-]/gu, '')
    .replaceAll(/\s/g, '-');
}

/** One page of a report as page content, its links made to work on the site. */
export function pageContent(report: Report, page: ReportPage): string {
  const text = readFileSync(path.join(folderOf(report), page.file), 'utf8');
  return text
    .replace(PAGE_LINKS, '')
    .replaceAll(SECTION_HEADING, (line, heading: string) => `${line} {#${anchorOf(heading)}}`)
    .replaceAll(/\]\(([^)\s]+)\)/g, (_, target: string) => `](${siteLink(report, page, target)})`);
}

/** The pages a report's dynamic route makes: each of its pages, or one that says it is not published yet. */
export function reportPaths(report: Report): { params: { page: string }; content: string }[] {
  const pages = reportPages(report);
  if (pages.length === 0) {
    const content = `# ${report.title}\n\nThis report is published with the next release of exemplar.\n`;
    return [{ params: { page: 'index' }, content }];
  }
  return pages.map((page) => ({ params: { page: page.page }, content: pageContent(report, page) }));
}

/** The link to one page of a report. */
export function pageLink(report: Report, page: ReportPage): string {
  return `/${report.route}/${page.page === 'index' ? '' : page.page}`;
}
