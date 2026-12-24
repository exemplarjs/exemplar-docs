# How we measure

[Overview](README.md) · [Reading and writing XML](reading.md) · [Building trees](trees.md) · [XPath](xpath.md) · [XSLT](xslt.md) · [Datasets](datasets.md) · **How we measure**

Measured on 2026-12-23 on AMD Ryzen 9 7900 12-Core Processor, 6 cores, 12 GB, linux x64, with Node 26.15.0, V8 14.6.202.34-node.58. exemplar at commit 4779f72. Each number is the best of 3 rounds.

Every test follows the same rules, so that the numbers compare like with like. This page says what the numbers mean and what each test holds constant. The full method, for running or changing the benchmarks, is in [benchmarking.md](../../../docs/benchmarking.md).

## Reading the numbers

- **Speed** is megabytes of input per second, and higher is better. Compiling is counted in expressions or stylesheets per second. Memory is in MB, and lower is better.
- **‡** marks a library that read at least half of a dataset correctly, by size, but not all of it. Its speed covers that part only. In the charts its bars are orange from 95% and red below.
- **FAILED** marks a library that read less than half of a dataset correctly. A speed on so small a part, chosen by what the library can read, says little about the dataset.
- **–** marks a test a library does not offer. A library's version and what it is timed through are on each page.
- exemplar's bars are blue, and another way of running exemplar, such as its async API, light blue.

## The rules every test follows

- **Correct output only.** Before anything is timed, each library's output for every document is compared with exemplar's, and exemplar's own output is checked against Xerces by the conformance suite. A library's speed covers only the documents it read correctly. Otherwise a library that stops at the first thing it cannot read would be credited with text it never read.
- **Rounds.** Each round runs in a fresh process and makes one warm-up pass before its timed one, the same for every library. Each pass prepares everything anew: parsers, trees and compiled stylesheets are not carried over. No garbage collection is forced between passes, as a real program would not force one, so the timed pass also clears away what the warm-up left, as a program parsing one document after another does. The best of 3 rounds is shown.
- **In memory.** Documents are loaded into memory before timing, so disk speed is not measured, except where reading a file is the test.
- **No DTDs.** Every library reads each document without its external DTD, which most of them cannot read. Only the DTD test reads one.
- **Saxon-HE runs in Java.** It times itself inside its own JVM, started before timing, with the same warm-up passes. It stands for a long-running Java service, so it is a point of reference rather than a JavaScript library.
- **One machine.** Every number in a report comes from one run on one dedicated machine, named at the top of each page.
