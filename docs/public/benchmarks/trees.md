# Building trees

[Overview](README.md) · [Reading and writing XML](reading.md) · **Building trees** · [XPath](xpath.md) · [XSLT](xslt.md) · [Datasets](datasets.md) · [How we measure](method.md)

Measured on 2026-12-23 on AMD Ryzen 9 7900 12-Core Processor, 6 cores, 12 GB, linux x64, with Node 26.15.0, V8 14.6.202.34-node.58. exemplar at commit 4779f72. Each number is the best of 3 rounds.

This page compares libraries that parse a whole document into a tree in memory. exemplar is timed building its DOM. The XDM trees that XPath and XSLT run on are compared on the [XPath](xpath.md) page.

‡ marks a library that read only part of a dataset correctly, and FAILED one that read less than half of it; – marks a test a library does not offer. [How we measure](method.md#reading-the-numbers) explains them.

## The libraries

| Library | Version | What is timed |
| --- | --- | --- |
| exemplar | 0.5.0 | DOM |
| fast-xml-parser | 5.12.1 | Plain JavaScript objects |
| libxmljs4 | 2.1.0 | Node bindings for libxml2, the C library |
| txml | 6.0.3 | Plain JavaScript objects |
| @xmldom/xmldom | 0.9.12 | DOM |

## Building a tree

Each library parses each document into its own kind of tree, from the document's bytes in memory; those that take only strings decode them inside the timing.

![Building a tree](charts/tree.svg)

| Dataset | exemplar | fast-xml-parser | libxmljs4 | txml | @xmldom/xmldom |
| --- | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 78.4 | FAILED | 75.1 ‡ | FAILED | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 161.0 | 39.8 ‡ | 139.5 | FAILED | 27.9 |
| [PostgreSQL book](datasets.md#postgresql-book) | 148.9 | FAILED | 149.2 | FAILED | 23.7 |
| [OpenStack manuals](datasets.md#openstack-manuals) | 121.7 | FAILED | 114.8 | FAILED | 28.8 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 112.3 | FAILED | 113.9 | FAILED | 40.4 |
| [XMark](datasets.md#xmark) | 173.4 | 41.8 | 155.0 | 148.9 | 27.5 |
| [Expat recordsets](datasets.md#expat-recordsets) | 74.1 | 55.4 | 90.6 | 87.3 | 35.6 |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 83.2 | 26.4 | 91.6 | 77.1 | 19.1 |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 93.2 | 27.0 | 92.0 | 94.6 | 19.2 |

## Memory the trees hold

The memory in use once every document's tree is built and all of them are kept, in MB and, in brackets, as a multiple of the documents' size. A library that read only part of a dataset holds fewer trees, so its figure is marked ‡ as its speed would be.

![Memory the trees hold](charts/tree-memory.svg)

| Dataset | exemplar | fast-xml-parser | libxmljs4 | txml | @xmldom/xmldom |
| --- | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 294 (7.3×) | FAILED | 280 (6.9×) ‡ | FAILED | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 559 (6.0×) | 554 (6.0×) ‡ | 556 (6.0×) | FAILED | 1737 (18.8×) |
| [PostgreSQL book](datasets.md#postgresql-book) | 79 (6.5×) | FAILED | 73 (6.0×) | FAILED | 246 (20.2×) |
| [OpenStack manuals](datasets.md#openstack-manuals) | 44 (6.8×) | FAILED | 59 (9.2×) | FAILED | 136 (21.0×) |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 209 (8.4×) | FAILED | 206 (8.3×) | FAILED | 419 (16.8×) |
| [XMark](datasets.md#xmark) | 750 (6.4×) | 666 (5.7×) | 730 (6.3×) | 659 (5.7×) | 2297 (19.7×) |
| [Expat recordsets](datasets.md#expat-recordsets) | 674 (10.2×) | 345 (5.2×) | 641 (9.7×) | 283 (4.3×) | 927 (14.1×) |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 66 (10.6×) | 40 (6.5×) | 61 (9.9×) | 33 (5.4×) | 159 (25.8×) |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 657 (10.7×) | 399 (6.5×) | 614 (10.0×) | 330 (5.4×) | 1590 (25.8×) |

## How these tests work

- **Output check.** Each library's tree is written out in a canonical form and compared with exemplar's before timing.
- **Settings.** txml keeps whitespace and decodes entities; fast-xml-parser keeps attributes, their order and their values as written; libxml2 replaces entities and applies the attribute defaults that the internal subset declares, as the XML specification asks.
- **Memory** is measured after a forced garbage collection, with every tree held, each built from the document's bytes as when timed, so text a library decodes and a tree keeps hold of counts against it: the JavaScript heap, the native memory V8 is told of, and the native memory a library reports itself, as libxmljs4 does. The figure is the least of the rounds.
- The rules every test follows are in [How we measure](method.md#the-rules-every-test-follows).

## Raw measurements

<details><summary>Times over every document, with errors and the spread between rounds</summary>

Times here cover every document the test reads, including those a library threw on or read wrongly. Noise is the difference between the slowest and fastest round, as a share of the fastest.

**`tree`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs | exemplar | 517 | 536 | 4.9% | 100% | 0 of 1,823 |
| FreeBSD docs | fast-xml-parser | 721 | 731 | 1.8% | 19% | 121 of 1,823 |
| FreeBSD docs | libxmljs4 | 480 | 483 | 1.1% | 84% | 511 of 1,823 |
| FreeBSD docs | txml | 104 | 104 | 14.6% | <1% | 256 of 1,823 |
| FreeBSD docs | @xmldom/xmldom | 783 | 791 | 1.2% | 40% | 1,564 of 1,823 |
| FreeBSD docs (simplified) | exemplar | 576 | 578 | 0.7% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | fast-xml-parser | 2276 | 2291 | 1.0% | 76% | 4 of 1,715 |
| FreeBSD docs (simplified) | libxmljs4 | 664 | 666 | 0.3% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | txml | 123 | 124 | 0.3% | 17% | 262 of 1,715 |
| FreeBSD docs (simplified) | @xmldom/xmldom | 3316 | 3320 | 0.8% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 82 | 83 | 6.0% | 100% | 0 of 1 |
| PostgreSQL book | fast-xml-parser | 10 | 10 | 6.3% | 0% | 1 of 1 |
| PostgreSQL book | libxmljs4 | 82 | 82 | 3.4% | 100% | 0 of 1 |
| PostgreSQL book | txml | 8 | 8 | 5.8% | 0% | 1 of 1 |
| PostgreSQL book | @xmldom/xmldom | 513 | 514 | 0.7% | 100% | 0 of 1 |
| OpenStack manuals | exemplar | 53 | 54 | 2.7% | 100% | 0 of 966 |
| OpenStack manuals | fast-xml-parser | 166 | 169 | 4.1% | 44% | 25 of 966 |
| OpenStack manuals | libxmljs4 | 57 | 57 | 0.8% | 100% | 0 of 966 |
| OpenStack manuals | txml | 26 | 27 | 5.9% | 30% | 203 of 966 |
| OpenStack manuals | @xmldom/xmldom | 225 | 228 | 2.4% | 100% | 0 of 966 |
| Oxygen XML user guide | exemplar | 223 | 224 | 2.0% | 100% | 0 of 2,058 |
| Oxygen XML user guide | fast-xml-parser | 481 | 489 | 2.5% | 0% | 0 of 2,058 |
| Oxygen XML user guide | libxmljs4 | 219 | 221 | 1.2% | 100% | 0 of 2,058 |
| Oxygen XML user guide | txml | 124 | 126 | 2.9% | 0% | 1,985 of 2,058 |
| Oxygen XML user guide | @xmldom/xmldom | 618 | 623 | 1.1% | 100% | 0 of 2,058 |
| XMark | exemplar | 672 | 676 | 29.6% | 100% | 0 of 1 |
| XMark | fast-xml-parser | 2788 | 2789 | 0.3% | 100% | 0 of 1 |
| XMark | libxmljs4 | 752 | 754 | 0.5% | 100% | 0 of 1 |
| XMark | txml | 782 | 782 | 2.5% | 100% | 0 of 1 |
| XMark | @xmldom/xmldom | 4231 | 4271 | 1.5% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 891 | 927 | 19.3% | 100% | 0 of 2 |
| Expat recordsets | fast-xml-parser | 1192 | 1206 | 2.9% | 100% | 0 of 2 |
| Expat recordsets | libxmljs4 | 728 | 729 | 1.1% | 100% | 0 of 2 |
| Expat recordsets | txml | 756 | 786 | 9.8% | 100% | 0 of 2 |
| Expat recordsets | @xmldom/xmldom | 1853 | 1871 | 5.7% | 100% | 0 of 2 |
| Synthetic, 100 K elements | exemplar | 74 | 75 | 4.2% | 100% | 0 of 1 |
| Synthetic, 100 K elements | fast-xml-parser | 234 | 236 | 1.0% | 100% | 0 of 1 |
| Synthetic, 100 K elements | libxmljs4 | 67 | 69 | 4.0% | 100% | 0 of 1 |
| Synthetic, 100 K elements | txml | 80 | 82 | 3.0% | 100% | 0 of 1 |
| Synthetic, 100 K elements | @xmldom/xmldom | 324 | 327 | 1.6% | 100% | 0 of 1 |
| Synthetic, 1 M elements | exemplar | 662 | 662 | 0.7% | 100% | 0 of 1 |
| Synthetic, 1 M elements | fast-xml-parser | 2283 | 2286 | 1.1% | 100% | 0 of 1 |
| Synthetic, 1 M elements | libxmljs4 | 670 | 676 | 1.6% | 100% | 0 of 1 |
| Synthetic, 1 M elements | txml | 652 | 653 | 1.3% | 100% | 0 of 1 |
| Synthetic, 1 M elements | @xmldom/xmldom | 3215 | 3222 | 1.0% | 100% | 0 of 1 |

</details>
