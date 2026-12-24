# Benchmarks

**Overview** · [Reading and writing XML](reading.md) · [Building trees](trees.md) · [XPath](xpath.md) · [XSLT](xslt.md) · [Datasets](datasets.md) · [How we measure](method.md)

Measured on 2026-12-23 on AMD Ryzen 9 7900 12-Core Processor, 6 cores, 12 GB, linux x64, with Node 26.15.0, V8 14.6.202.34-node.58. exemplar at commit 4779f72. Each number is the best of 3 rounds.

These benchmarks compare exemplar with other XML libraries for JavaScript, and with Saxon for XPath and XSLT, on real documents. Each library is timed only on the documents it reads correctly, so no library looks fast by skipping work.

## What is in the report

- **[Reading and writing XML](reading.md)**: streaming parsers reading from memory and from files, many small documents, a large DTD, and writing XML.
- **[Building trees](trees.md)**: parsing into a DOM or another tree, and the memory the trees hold.
- **[XPath](xpath.md)**: building XDM trees, running and compiling XPath queries, and walking the tree axis by axis.
- **[XSLT](xslt.md)**: transforming documents with real XSLT 3.0 stylesheets, and compiling them.
- **[Datasets](datasets.md)**: the documents every test reads, and what each stands for.
- **[How we measure](method.md)**: how to read the numbers, the rules every test follows, and how strictly each parser follows XML.

## At a glance

Each library's typical speed as a percentage of exemplar's: the geometric mean over the datasets both read in full, or 95% or more where marked ‡, leaving out the synthetic documents, which show how speed scales. 50% means half as fast as exemplar, 200% twice as fast. The table names the fastest library besides exemplar in each test, judged over the datasets every other library read, and how exemplar compares with it there.

| Test | Fastest other library | exemplar against it | Datasets compared |
| --- | --- | ---: | ---: |
| [Reading](reading.md#reading-a-document-in-memory) | saxen | 1.1× as fast ‡ | 6 |
| [Streaming from a file](reading.md#streaming-from-a-file) | saxen | 1.1× as fast ‡ | 6 |
| [Small documents](reading.md#many-small-documents) | saxen | 1.0× as fast ‡ | 3 |
| [Reading a DTD](reading.md#reading-a-large-dtd) | libxmljs4 | 2.0× as fast | 1 |
| [Writing](reading.md#writing-xml) | stax-xml | 2.1× as fast | 6 |
| [Building a tree](trees.md#building-a-tree) | libxmljs4 | 1.0× slower | 2 |
| [Building an XDM tree](xpath.md#building-an-xdm-tree) | Saxon-HE (Java) | 1.2× as fast | 6 |
| [XPath queries](xpath.md#running-xpath-queries) | Saxon-HE (Java) | 1.5× as fast | 6 |
| [Compiling XPath](xpath.md#compiling-xpath) | Saxon-JS 2 | 2.1× as fast | 3 |
| [Walking the tree](xpath.md#walking-the-tree) | Saxon-HE (Java) | 2.7× as fast | 1 |
| [XSLT to HTML](xslt.md#transforming-to-html) | Saxon-HE (Java) | 1.1× slower | 3 |
| [XSLT to XML](xslt.md#transforming-to-xml) | Saxon-HE (Java) | 1.1× slower | 3 |
| [Compiling XSLT](xslt.md#compiling-stylesheets) | Saxon-HE (Java) | 2.8× as fast | 3 |

![Speed compared with exemplar](charts/overview.svg)
