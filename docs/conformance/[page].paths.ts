import { CONFORMANCE, reportPaths } from '../.vitepress/reports.ts';

/** A page for every page of the conformance report. */
export default { paths: () => reportPaths(CONFORMANCE) };
