import { BENCHMARKS, reportPaths } from '../.vitepress/reports.ts';

/** A page for every page of the benchmark report. */
export default { paths: () => reportPaths(BENCHMARKS) };
