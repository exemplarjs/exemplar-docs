# Benchmarks

2026-12-19 · AMD Ryzen 9 7900 12-Core Processor, 4 cores, 8 GB, linux x64 · Node 24.13.1, V8 13.6.233.17-node.40 · commit 9985604 · best of 3 rounds

[At a glance](#at-a-glance) · [How much each library checks](#how-much-each-library-checks) · [Datasets](#datasets) · [FreeBSD docs](#freebsd-docs) · [FreeBSD docs (simplified)](#freebsd-docs-simplified) · [PostgreSQL book](#postgresql-book) · [OpenStack manuals](#openstack-manuals) · [XMark](#xmark) · [Expat recordsets](#expat-recordsets) · [DocBook DTD with entity sets](#docbook-dtd-with-entity-sets) · [Synthetic, 100 K elements](#synthetic-100-k-elements) · [Synthetic, 1 M elements](#synthetic-1-m-elements)

## At a glance

Speeds are in MB of input per second, from the best of 3 rounds, over the documents each library read correctly. A library that read only part of a dataset correctly is timed on that part, so its speed and exemplar's cover different documents. ‡ marks a library that read at least half of the data, by size, but not all of it; in the charts its bars are orange from 95% and red below. FAILED marks one that read less than half, whose speed would say little about the dataset. exemplar's bars are always blue, and – marks a workload the library does not have.

In each workload, a library:

- `walk` parses and visits every event, reading nothing.
- `read` reads every element name, attribute and text.
- `stream` reads the same from a file in 64 KB chunks.
- `small` reads documents of 2–20 KB, which shows the cost per document.
- `tree` builds the library's own tree.
- `xdm` builds an XDM tree, the data model XPath, XQuery and XSLT run on.
- `xpath` runs a set of XPath queries over each document, parsed beforehand: the XMark queries on XMark, general ones elsewhere.
- `axes` times tree walks along every axis one by one, over the document parsed beforehand: XMark's names only.
- `compile` compiles each of the dataset's XPath queries 200 times, every copy made unique so that no cache answers, and runs it over a one-element document; shown in expressions compiled per second.
- `write` serializes events it read beforehand.
- `dtd` reads a one-element document with its large DTD, counting the DTD with the document.

### Reading, MB/s

![Reading speed](charts/read.svg)

| Dataset | exemplar | htmlparser2 | sax | saxen | saxes | stax-xml |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](#freebsd-docs) | 155.2 | FAILED | FAILED | FAILED | FAILED | FAILED |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 320.2 | 179.0 | 54.3 | 267.3 | 157.5 | 184.0 ‡ |
| [PostgreSQL book](#postgresql-book) | 295.5 | 138.4 | 46.8 | 237.0 | 100.2 | 152.9 |
| [OpenStack manuals](#openstack-manuals) | 227.1 | 129.8 ‡ | 43.4 ‡ | 180.0 ‡ | 110.0 | 119.2 ‡ |
| [XMark](#xmark) | 381.5 | 153.1 | 69.3 | 304.9 | 147.7 | 214.0 |
| [Expat recordsets](#expat-recordsets) | 133.8 | 77.2 | 27.8 | 77.9 | 73.7 | 102.1 |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 184.2 | 99.0 | 43.7 | 119.3 | 72.7 | 108.2 |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 209.5 | 98.5 | 43.7 | 129.4 | 76.7 | 121.0 |

### Streaming from a file, MB/s

![Streaming speed](charts/stream.svg)

| Dataset | exemplar | htmlparser2 | sax | saxen | saxes | stax-xml |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](#freebsd-docs) | 92.0 | FAILED | FAILED | FAILED | FAILED | FAILED |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 198.2 | 112.0 | 44.4 ‡ | 97.5 | 101.6 | 83.3 ‡ |
| [PostgreSQL book](#postgresql-book) | 173.7 | 116.8 | 49.8 | 131.1 | 110.0 | 87.7 |
| [OpenStack manuals](#openstack-manuals) | 113.9 | 37.1 ‡ | 23.1 ‡ | 36.0 ‡ | 34.5 | 33.9 ‡ |
| [XMark](#xmark) | 288.2 | 141.8 | 69.9 | 208.6 | 133.3 | 121.1 |
| [Expat recordsets](#expat-recordsets) | 107.7 | 74.2 | 27.8 | 62.5 | 69.1 | 89.2 |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 136.8 | 87.7 | 42.1 | 93.6 | 64.0 | 66.6 |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 152.7 | 92.5 | 44.7 | 101.2 | 69.8 | 84.2 |

### Building trees, MB/s

![Tree building speed](charts/tree.svg)

| Dataset | exemplar | fast-xml-parser | libxmljs2 | saxon-js-2 | saxon-js-3 | txml | @xmldom/xmldom |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](#freebsd-docs) | 89.3 | FAILED | 86.0 ‡ | FAILED | FAILED | FAILED | FAILED |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 173.2 | 40.7 ‡ | 168.5 | 32.4 | 31.9 | FAILED | 22.3 |
| [PostgreSQL book](#postgresql-book) | 133.0 | FAILED | 275.4 | 29.8 | 29.5 | FAILED | 19.2 |
| [OpenStack manuals](#openstack-manuals) | 130.4 | FAILED | 215.3 | 27.7 | 27.8 | FAILED | 21.9 |
| [XMark](#xmark) | 164.4 | 41.7 | 357.8 | 37.4 | 36.4 | 147.6 | 22.9 |
| [Expat recordsets](#expat-recordsets) | 85.6 | FAILED | 109.9 | 23.0 | 22.8 | 88.6 | 37.5 |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 97.7 | 24.7 | 184.6 | 26.1 | 26.1 | 89.4 | 16.2 |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 93.0 | 26.3 | 185.0 | 25.7 | 25.5 | 90.2 | 16.0 |

### Building XDM trees, MB/s

![XDM tree building speed](charts/xdm.svg)

| Dataset | exemplar | saxon-js-2 | saxon-js-3 |
| --- | ---: | ---: | ---: |
| [FreeBSD docs](#freebsd-docs) | 93.0 | FAILED | FAILED |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 164.5 | 31.7 | 32.1 |
| [PostgreSQL book](#postgresql-book) | 154.3 | 29.3 | 29.7 |
| [OpenStack manuals](#openstack-manuals) | 107.1 | 27.7 | 27.5 |
| [XMark](#xmark) | 199.4 | 36.8 | 36.3 |
| [Expat recordsets](#expat-recordsets) | 75.8 | 23.1 | 23.1 |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 91.3 | 26.5 | 26.2 |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 101.2 | 25.6 | 25.5 |

### Querying with XPath, MB/s

![XPath query speed](charts/xpath.svg)

| Dataset | exemplar | saxon-js-2 | saxon-js-3 |
| --- | ---: | ---: | ---: |
| [FreeBSD docs](#freebsd-docs) | 124.2 | FAILED | FAILED |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 155.3 | 6.5 | 6.3 |
| [PostgreSQL book](#postgresql-book) | 135.8 | 5.1 | 5.1 |
| [OpenStack manuals](#openstack-manuals) | 63.7 | 5.9 | 5.8 |
| [XMark](#xmark) | 297.4 | 7.9 | 7.7 |
| [Expat recordsets](#expat-recordsets) | 1246.4 | 43.1 | 43.1 |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 89.1 | 3.9 | 3.9 |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 123.5 | 3.9 | 3.9 |

### Compiling XPath, expressions per second

![XPath compilation speed](charts/compile.svg)

| Dataset | exemplar | saxon-js-2 | saxon-js-3 |
| --- | ---: | ---: | ---: |
| [OpenStack manuals](#openstack-manuals) | 85530 | 52603 | 53826 |
| [XMark](#xmark) | 55164 | 27806 | 27807 |

### Reading DTDs, MB/s

![DTD reading speed](charts/dtd.svg)

| Dataset | exemplar | libxmljs2 |
| --- | ---: | ---: |
| [DocBook DTD with entity sets](#docbook-dtd-with-entity-sets) | 152.0 | 81.1 |

### Memory the trees hold

MB still in use once every document's tree has been built and kept: heap, native memory V8 is told of, and native memory a library reports itself. ‡ and FAILED mean the same as for speeds: a library that failed some documents holds fewer trees.

![Memory the trees hold](charts/memory.svg)

| Dataset | exemplar | fast-xml-parser | libxmljs2 | saxon-js-2 | saxon-js-3 | txml | @xmldom/xmldom |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](#freebsd-docs) | 242 | FAILED | 280 ‡ | FAILED | FAILED | FAILED | FAILED |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 449 | 459 ‡ | 556 | 963 | 963 | FAILED | 1559 |
| [PostgreSQL book](#postgresql-book) | 67 | FAILED | 73 | 133 | 133 | FAILED | 224 |
| [OpenStack manuals](#openstack-manuals) | 37 | FAILED | 59 | 74 | 74 | FAILED | 123 |
| [XMark](#xmark) | 634 | 662 | 730 | 1151 | 1150 | 542 | 2080 |
| [Expat recordsets](#expat-recordsets) | 608 | FAILED | 641 | 490 | 490 | 247 | 743 |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 59 | 40 | 61 | 82 | 82 | 33 | 143 |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 596 | 400 | 614 | 813 | 813 | 330 | 1435 |

### Memory the XDM trees hold

MB still in use once every document's tree has been built and kept: heap, native memory V8 is told of, and native memory a library reports itself. ‡ and FAILED mean the same as for speeds: a library that failed some documents holds fewer trees.

![Memory the XDM trees hold](charts/memory-xdm.svg)

| Dataset | exemplar | saxon-js-2 | saxon-js-3 |
| --- | ---: | ---: | ---: |
| [FreeBSD docs](#freebsd-docs) | 90 | FAILED | FAILED |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 200 | 963 | 963 |
| [PostgreSQL book](#postgresql-book) | 31 | 133 | 133 |
| [OpenStack manuals](#openstack-manuals) | 16 | 74 | 74 |
| [XMark](#xmark) | 209 | 1151 | 1150 |
| [Expat recordsets](#expat-recordsets) | 139 | 490 | 494 |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 18 | 82 | 82 |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 172 | 813 | 813 |

## How much each library checks

A library that checks less of XML can be faster. From the conformance reports: "Rejects malformed" is the share of the not-well-formed test documents a library rejects, and "Correct data" the share of the expected outputs it matches.

![How much each library checks](charts/checking.svg)

| Library | Rejects malformed | Correct data |
| --- | ---: | ---: |
| exemplar | 99.7% | 100.0% |
| fast-xml-parser | 41.0% | 68.5% |
| htmlparser2 | 12.7% | 53.1% |
| libxmljs2 | 94.5% | 91.0% |
| sax | 48.6% | 62.5% |
| saxen | 30.9% | 52.1% |
| saxes | 70.3% | 91.4% |
| saxon-js-2 | 47.7% | 89.6% |
| saxon-js-3 | 47.7% | 89.6% |
| stax-xml | 70.2% | 61.0% |
| txml | 14.0% | 49.3% |
| @xmldom/xmldom | 84.7% | 89.7% |

## Datasets

Preparing a dataset checks every document with the JDK's Xerces and keeps only those it accepts.

| Dataset | Documents | MB | Left out in preparation | Version | Licence |
| --- | ---: | ---: | ---: | --- | --- |
| [FreeBSD docs](#freebsd-docs) | 1,830 | 40.7 | 734 | release/12.2.0 (6525fd04), LF turned into CRLF | FreeBSD Documentation License |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | 1,715 | 92.6 | 38 | release/12.2.0 (6525fd04), entities resolved and DOCTYPE removed by xmllint | FreeBSD Documentation License |
| [PostgreSQL book](#postgresql-book) | 1 | 12.2 | 0 | REL_18_0, assembled into one document by xmllint | PostgreSQL Licence |
| [OpenStack manuals](#openstack-manuals) | 966 | 6.5 | 50 | juno-eol (304d14ff) | Apache-2.0, CC BY 3.0 and CC BY-SA 3.0, by book |
| [XMark](#xmark) | 1 | 116.5 | 0 | xmlgen from CWI, factor 1 | Unclear; generated locally and never redistributed |
| [Expat recordsets](#expat-recordsets) | 2 | 66.0 | 0 | libexpat b8fedbbf | MIT |
| [DocBook DTD with entity sets](#docbook-dtd-with-entity-sets) | 20 | 46.2 | 0 | release/12.2.0 (6525fd04); xmlcharent 0.3 | FreeBSD Documentation License; xmlcharent under its OASIS notice |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | 1 | 6.2 | 0 | seed 1 | generated |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | 1 | 61.7 | 0 | seed 1 | generated |

## FreeBSD docs

- The FreeBSD documentation as published at release 12.2.0, with its LF line endings turned into CRLF, so that reading normalizes them.
- Internal subsets, eight encodings including Japanese in EUC-JP, and documents of every size.
- Read standalone, as every dataset is: no library reads the external DocBook and FreeBSD DTDs, so references to the entities they declare, such as `&os;`, are not expanded.
- Where such a reference makes a document malformed, preparation leaves the document out; where an unread part of the DTD could declare it, the reference is skipped, as the XML specification allows.

1,830 documents, 40.7 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `small` | `tree` | `xdm` | `xpath` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 205.9 | 155.2 | 92.0 | 101.3 | 89.3 | 93.0 | 124.2 | 134.3 | 242 | 90 |
| fast-xml-parser | 11% | – | – | – | – | FAILED | – | – | – | FAILED | – |
| htmlparser2 | <1% | FAILED | FAILED | FAILED | FAILED | – | – | – | – | – | – |
| libxmljs2 | 84% | – | – | – | – | 86.0 ‡ | – | – | – | 280 ‡ | – |
| sax | <1% | FAILED | FAILED | FAILED | FAILED | – | – | – | – | – | – |
| saxen | <1% | FAILED | FAILED | FAILED | FAILED | – | – | – | – | – | – |
| saxes | 37% | FAILED | FAILED | FAILED | FAILED | – | – | – | – | – | – |
| saxon-js-2 | 14% | – | – | – | – | FAILED | FAILED | FAILED | – | FAILED | FAILED |
| saxon-js-3 | 14% | – | – | – | – | FAILED | FAILED | FAILED | – | FAILED | FAILED |
| stax-xml | <1% | FAILED | FAILED | FAILED | FAILED | – | – | – | FAILED | – | – |
| txml | <1% | – | – | – | – | FAILED | – | – | – | FAILED | – |
| @xmldom/xmldom | 37% | – | – | – | – | FAILED | – | – | – | FAILED | – |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 198 | 206 | 5.7% | 0 of 1,830 | 0 | n/a | 123 | n/a |
| htmlparser2 12.0.0 | walk | 241 | 243 | 5.0% | 0 of 1,830 | 877 | n/a | 150 | n/a |
| sax 1.6.1 | walk | 381 | 386 | 1.4% | 1,556 of 1,830 | 196 | n/a | 237 | n/a |
| saxen 11.2.0 | walk | 95 | 96 | 2.1% | 0 of 1,830 | 877 | n/a | 59 | n/a |
| saxes 6.0.0 | walk | 134 | 135 | 1.5% | 1,571 of 1,830 | 0 | n/a | 84 | n/a |
| stax-xml 1.1.2 | walk | 122 | 126 | 3.6% | 1,571 of 1,830 | 189 | n/a | 76 | n/a |
| exemplar 0.4.0 | read | 262 | 266 | 2.1% | 0 of 1,830 | 0 | 0 | 163 | n/a |
| htmlparser2 12.0.0 | read | 266 | 269 | 1.8% | 0 of 1,830 | 877 | 1,807 | 165 | n/a |
| sax 1.6.1 | read | 393 | 395 | 1.4% | 1,556 of 1,830 | 196 | 268 | 244 | n/a |
| saxen 11.2.0 | read | 180 | 180 | 1.5% | 0 of 1,830 | 877 | 1,807 | 112 | n/a |
| saxes 6.0.0 | read | 163 | 163 | 0.9% | 1,571 of 1,830 | 0 | 0 | 101 | n/a |
| stax-xml 1.1.2 | read | 136 | 137 | 1.6% | 1,571 of 1,830 | 189 | 253 | 84 | n/a |
| exemplar 0.4.0 | tree | 456 | 458 | 6.0% | 0 of 1,830 | 0 | n/a | 283 | 242 |
| fast-xml-parser 5.11.2 | tree | 715 | 723 | 1.3% | 128 of 1,830 | 436 | n/a | 445 | 189 |
| libxmljs2 0.37.0 | tree | 428 | 428 | 1.8% | 512 of 1,830 | 7 | n/a | 266 | 280 |
| saxon-js-2 2.7.0 | tree | 343 | 347 | 3.3% | 1,578 of 1,830 | 0 | n/a | 213 | 84 |
| saxon-js-3 3.0.0-beta2 | tree | 382 | 384 | 1.0% | 1,578 of 1,830 | 0 | n/a | 238 | 84 |
| txml 6.0.3 | tree | 88 | 89 | 0.4% | 259 of 1,830 | 711 | n/a | 55 | 84 |
| @xmldom/xmldom 0.9.12 | tree | 979 | 988 | 1.4% | 1,571 of 1,830 | 0 | n/a | 609 | 343 |
| exemplar 0.4.0 | xdm | 438 | 439 | 2.5% | 0 of 1,830 | 0 | n/a | 272 | 90 |
| saxon-js-2 2.7.0 | xdm | 345 | 349 | 1.4% | 1,578 of 1,830 | 0 | n/a | 215 | 84 |
| saxon-js-3 3.0.0-beta2 | xdm | 389 | 391 | 3.5% | 1,578 of 1,830 | 0 | n/a | 242 | 84 |
| exemplar 0.4.0 | xpath | 328 | 335 | 2.3% | 0 of 1,830 | 0 | 0 | 204 | n/a |
| saxon-js-2 2.7.0 | xpath | 1020 | 1066 | 5.6% | 1,578 of 1,830 | 0 | 0 | 634 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 1020 | 1039 | 3.0% | 1,578 of 1,830 | 0 | 0 | 634 | n/a |
| exemplar 0.4.0 | stream | 442 | 444 | 1.1% | 0 of 1,830 | 0 | 0 | 275 | n/a |
| htmlparser2 12.0.0 | stream | 406 | 411 | 10.0% | 947 of 1,830 | 877 | 866 | 252 | n/a |
| sax 1.6.1 | stream | 577 | 584 | 6.4% | 1,628 of 1,830 | 196 | 196 | 359 | n/a |
| saxen 11.2.0 | stream | 390 | 411 | 7.2% | 947 of 1,830 | 877 | 866 | 242 | n/a |
| saxes 6.0.0 | stream | 346 | 356 | 4.8% | 1,635 of 1,830 | 0 | 0 | 215 | n/a |
| stax-xml 1.1.2 | stream | 341 | 342 | 3.2% | 1,635 of 1,830 | 189 | 189 | 212 | n/a |
| exemplar 0.4.0 | small | 70 | 73 | 4.9% | 0 of 991 | 0 | 0 | 44 | n/a |
| htmlparser2 12.0.0 | small | 57 | 60 | 5.6% | 0 of 991 | 877 | 990 | 36 | n/a |
| sax 1.6.1 | small | 46 | 46 | 0.9% | 903 of 991 | 196 | 87 | 29 | n/a |
| saxen 11.2.0 | small | 45 | 45 | 4.9% | 0 of 991 | 877 | 990 | 28 | n/a |
| saxes 6.0.0 | small | 26 | 26 | 0.8% | 905 of 991 | 0 | 0 | 16 | n/a |
| stax-xml 1.1.2 | small | 26 | 26 | 3.3% | 905 of 991 | 189 | 85 | 16 | n/a |
| exemplar 0.4.0 | write | 303 | 308 | 2.1% | 0 of 1,830 | 0 | n/a | 188 | n/a |
| stax-xml 1.1.2 | write | 228 | 229 | 2.2% | 1,711 of 1,830 | 189 | n/a | 142 | n/a |

fast-xml-parser first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: ` at 27353: got "&amp;nbsp; Associates, 1993,&#10;      I", expected " Associates, 1993,&#10;      ISBN 0-9371" `

htmlparser2 first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: ` at 107: got "3;&#10;  <info><title>BSD কি, কেন,&#13;&", expected "0;  <info><title>BSD কি, কেন,&#10;      " `

libxmljs2 first differs in ` de_DE.ISO8859-1/htdocs/art.xml `: rejects it

sax first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: ` at 107: got "3;&#10;  <info><title>BSD কি, কেন,&#13;&", expected "0;  <info><title>BSD কি, কেন,&#10;      " `

saxen first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: ` at 107: got "3;&#10;  <info><title>BSD কি, কেন,&#13;&", expected "0;  <info><title>BSD কি, কেন,&#10;      " `

saxes first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it

saxon-js-2 first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it

saxon-js-3 first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it

stax-xml first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: ` at 107: got "3;&#10;  <info><title>BSD কি, কেন,&#13;&", expected "0;  <info><title>BSD কি, কেন,&#10;      " `

txml first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: rejects it

@xmldom/xmldom first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it

</details>

## FreeBSD docs (simplified)

- The FreeBSD docs documents rewritten by xmllint as plain XML, so that every library can read the same content. As published, they need DTDs that most libraries cannot read, so those libraries fail on most documents.
- xmllint first checks each document with its DTDs, read through the DocBook and FreeBSD catalogs, and replaces every entity with its text.
- The DOCTYPE, with its internal subset, is removed.
- Every document is re-encoded as UTF-8, the Japanese ones in EUC-JP included.
- Each namespace is declared once, where it comes into force, rather than on every element, as the DTDs' attribute defaults would give it.
- Line endings are LF, as reading normalizes them.
- Left out, and counted in preparation: documents xmllint finds malformed when read with their DTDs, or that use entities no DTD declares, or that need a DTD the archive does not hold, and documents with references Xerces cannot resolve once the DOCTYPE is gone. Documents without a DOCTYPE are not rewritten: most are parts of books that other documents include.

1,715 documents, 92.6 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `small` | `tree` | `xdm` | `xpath` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 401.4 | 320.2 | 198.2 | 259.2 | 173.2 | 164.5 | 155.3 | 145.2 | 449 | 200 |
| fast-xml-parser | 76% | – | – | – | – | 40.7 ‡ | – | – | – | 459 ‡ | – |
| htmlparser2 | 100% | 194.4 | 179.0 | 112.0 | 127.8 | – | – | – | – | – | – |
| libxmljs2 | 100% | – | – | – | – | 168.5 | – | – | – | 556 | – |
| sax | 100% | 57.1 | 54.3 | 44.4 ‡ | 50.5 | – | – | – | – | – | – |
| saxen | 100% | 426.9 | 267.3 | 97.5 | 180.8 | – | – | – | – | – | – |
| saxes | 100% | 194.7 | 157.5 | 101.6 | 108.8 | – | – | – | – | – | – |
| saxon-js-2 | 100% | – | – | – | – | 32.4 | 31.7 | 6.5 | – | 963 | 963 |
| saxon-js-3 | 100% | – | – | – | – | 31.9 | 32.1 | 6.3 | – | 963 | 963 |
| stax-xml | 76% | 227.2 ‡ | 184.0 ‡ | 83.3 ‡ | 116.7 ‡ | – | – | – | 91.7 ‡ | – | – |
| txml | 17% | – | – | – | – | FAILED | – | – | – | FAILED | – |
| @xmldom/xmldom | 100% | – | – | – | – | 22.3 | – | – | – | 1559 | – |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 231 | 233 | 3.6% | 0 of 1,715 | 0 | n/a | 64 | n/a |
| htmlparser2 12.0.0 | walk | 477 | 477 | 0.3% | 0 of 1,715 | 0 | n/a | 131 | n/a |
| sax 1.6.1 | walk | 1623 | 1636 | 2.0% | 0 of 1,715 | 0 | n/a | 446 | n/a |
| saxen 11.2.0 | walk | 217 | 218 | 0.9% | 0 of 1,715 | 0 | n/a | 60 | n/a |
| saxes 6.0.0 | walk | 476 | 482 | 2.7% | 0 of 1,715 | 0 | n/a | 131 | n/a |
| stax-xml 1.1.2 | walk | 413 | 413 | 0.1% | 0 of 1,715 | 44 | n/a | 113 | n/a |
| exemplar 0.4.0 | read | 290 | 294 | 2.0% | 0 of 1,715 | 0 | 0 | 80 | n/a |
| htmlparser2 12.0.0 | read | 518 | 521 | 1.1% | 0 of 1,715 | 0 | 0 | 142 | n/a |
| sax 1.6.1 | read | 1705 | 1710 | 0.4% | 0 of 1,715 | 0 | 0 | 469 | n/a |
| saxen 11.2.0 | read | 347 | 351 | 2.9% | 0 of 1,715 | 0 | 0 | 95 | n/a |
| saxes 6.0.0 | read | 588 | 597 | 2.8% | 0 of 1,715 | 0 | 0 | 162 | n/a |
| stax-xml 1.1.2 | read | 508 | 511 | 1.0% | 0 of 1,715 | 44 | 44 | 140 | n/a |
| exemplar 0.4.0 | tree | 548 | 550 | 3.0% | 0 of 1,715 | 0 | n/a | 151 | 449 |
| fast-xml-parser 5.11.2 | tree | 2214 | 2218 | 1.1% | 4 of 1,715 | 43 | n/a | 609 | 459 |
| libxmljs2 0.37.0 | tree | 550 | 553 | 1.0% | 0 of 1,715 | 0 | n/a | 151 | 556 |
| saxon-js-2 2.7.0 | tree | 2862 | 2912 | 2.0% | 0 of 1,715 | 0 | n/a | 787 | 963 |
| saxon-js-3 3.0.0-beta2 | tree | 2907 | 2919 | 0.7% | 0 of 1,715 | 0 | n/a | 799 | 963 |
| txml 6.0.3 | tree | 86 | 86 | 0.9% | 262 of 1,715 | 4 | n/a | 24 | 77 |
| @xmldom/xmldom 0.9.12 | tree | 4148 | 4178 | 0.8% | 0 of 1,715 | 0 | n/a | 1141 | 1559 |
| exemplar 0.4.0 | xdm | 563 | 571 | 3.3% | 0 of 1,715 | 0 | n/a | 155 | 200 |
| saxon-js-2 2.7.0 | xdm | 2920 | 2957 | 1.8% | 0 of 1,715 | 0 | n/a | 803 | 963 |
| saxon-js-3 3.0.0-beta2 | xdm | 2884 | 2914 | 1.0% | 0 of 1,715 | 0 | n/a | 793 | 963 |
| exemplar 0.4.0 | xpath | 597 | 599 | 0.4% | 0 of 1,715 | 0 | 0 | 164 | n/a |
| saxon-js-2 2.7.0 | xpath | 14318 | 14379 | 0.7% | 0 of 1,715 | 0 | 0 | 3938 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 14591 | 14607 | 0.4% | 0 of 1,715 | 0 | 0 | 4013 | n/a |
| exemplar 0.4.0 | stream | 468 | 478 | 2.7% | 0 of 1,715 | 0 | 0 | 129 | n/a |
| htmlparser2 12.0.0 | stream | 828 | 846 | 4.1% | 0 of 1,715 | 0 | 0 | 228 | n/a |
| sax 1.6.1 | stream | 2048 | 2057 | 1.1% | 1 of 1,715 | 0 | 0 | 563 | n/a |
| saxen 11.2.0 | stream | 951 | 956 | 0.6% | 0 of 1,715 | 0 | 0 | 262 | n/a |
| saxes 6.0.0 | stream | 913 | 930 | 3.9% | 0 of 1,715 | 0 | 0 | 251 | n/a |
| stax-xml 1.1.2 | stream | 1054 | 1087 | 4.4% | 0 of 1,715 | 44 | 44 | 290 | n/a |
| exemplar 0.4.0 | small | 25 | 25 | 1.8% | 0 of 867 | 0 | 0 | 7 | n/a |
| htmlparser2 12.0.0 | small | 49 | 51 | 2.6% | 0 of 867 | 0 | 0 | 14 | n/a |
| sax 1.6.1 | small | 125 | 126 | 1.3% | 0 of 867 | 0 | 0 | 34 | n/a |
| saxen 11.2.0 | small | 35 | 36 | 13.9% | 0 of 867 | 0 | 0 | 10 | n/a |
| saxes 6.0.0 | small | 58 | 59 | 2.3% | 0 of 867 | 0 | 0 | 16 | n/a |
| stax-xml 1.1.2 | small | 54 | 54 | 1.0% | 0 of 867 | 44 | 14 | 15 | n/a |
| exemplar 0.4.0 | write | 638 | 641 | 3.1% | 0 of 1,715 | 0 | n/a | 176 | n/a |
| stax-xml 1.1.2 | write | 1054 | 1054 | 2.7% | 0 of 1,715 | 44 | n/a | 290 | n/a |

fast-xml-parser first differs in ` de_DE.ISO8859-1/books/handbook/book.xml `: rejects it

stax-xml first differs in ` de_DE.ISO8859-1/books/handbook/book.xml `: ` at 836236: got "?>&#10;&#10;  <sect1 xml:id=\"linuxemu-ad", expected "\n  ?>&#10;&#10;  <sect1 xml:id=\"linuxemu" `

txml first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: rejects it

</details>

## PostgreSQL book

1 document, 12.2 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `tree` | `xdm` | `xpath` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 377.0 | 295.5 | 173.7 | 133.0 | 154.3 | 135.8 | 143.6 | 67 | 31 |
| fast-xml-parser | 0% | – | – | – | FAILED | – | – | – | FAILED | – |
| htmlparser2 | 100% | 146.1 | 138.4 | 116.8 | – | – | – | – | – | – |
| libxmljs2 | 100% | – | – | – | 275.4 | – | – | – | 73 | – |
| sax | 100% | 48.5 | 46.8 | 49.8 | – | – | – | – | – | – |
| saxen | 100% | 381.1 | 237.0 | 131.1 | – | – | – | – | – | – |
| saxes | 100% | 109.5 | 100.2 | 110.0 | – | – | – | – | – | – |
| saxon-js-2 | 100% | – | – | – | 29.8 | 29.3 | 5.1 | – | 133 | 133 |
| saxon-js-3 | 100% | – | – | – | 29.5 | 29.7 | 5.1 | – | 133 | 133 |
| stax-xml | 100% | 193.0 | 152.9 | 87.7 | – | – | – | 63.7 | – | – |
| txml | 0% | – | – | – | FAILED | – | – | – | FAILED | – |
| @xmldom/xmldom | 100% | – | – | – | 19.2 | – | – | – | 224 | – |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 32 | 32 | 1.7% | 0 of 1 | 0 | n/a | 61 | n/a |
| htmlparser2 12.0.0 | walk | 83 | 85 | 2.3% | 0 of 1 | 0 | n/a | 158 | n/a |
| sax 1.6.1 | walk | 251 | 252 | 0.9% | 0 of 1 | 0 | n/a | 477 | n/a |
| saxen 11.2.0 | walk | 32 | 32 | 2.2% | 0 of 1 | 0 | n/a | 61 | n/a |
| saxes 6.0.0 | walk | 111 | 112 | 3.8% | 0 of 1 | 0 | n/a | 211 | n/a |
| stax-xml 1.1.2 | walk | 63 | 63 | 3.1% | 0 of 1 | 0 | n/a | 120 | n/a |
| exemplar 0.4.0 | read | 41 | 42 | 4.3% | 0 of 1 | 0 | 0 | 78 | n/a |
| htmlparser2 12.0.0 | read | 88 | 90 | 2.7% | 0 of 1 | 0 | 0 | 167 | n/a |
| sax 1.6.1 | read | 260 | 264 | 8.5% | 0 of 1 | 0 | 0 | 494 | n/a |
| saxen 11.2.0 | read | 51 | 53 | 3.2% | 0 of 1 | 0 | 0 | 98 | n/a |
| saxes 6.0.0 | read | 121 | 124 | 2.7% | 0 of 1 | 0 | 0 | 231 | n/a |
| stax-xml 1.1.2 | read | 80 | 80 | 2.8% | 0 of 1 | 0 | 0 | 151 | n/a |
| exemplar 0.4.0 | tree | 91 | 96 | 8.2% | 0 of 1 | 0 | n/a | 174 | 67 |
| fast-xml-parser 5.11.2 | tree | 5 | 5 | 0.5% | 1 of 1 | 0 | n/a | n/a | n/a |
| libxmljs2 0.37.0 | tree | 44 | 44 | 1.4% | 0 of 1 | 0 | n/a | 84 | 73 |
| saxon-js-2 2.7.0 | tree | 408 | 414 | 1.6% | 0 of 1 | 0 | n/a | 777 | 133 |
| saxon-js-3 3.0.0-beta2 | tree | 412 | 416 | 7.2% | 0 of 1 | 0 | n/a | 783 | 133 |
| txml 6.0.3 | tree | 1 | 1 | 2.4% | 1 of 1 | 0 | n/a | n/a | n/a |
| @xmldom/xmldom 0.9.12 | tree | 634 | 634 | 0.3% | 0 of 1 | 0 | n/a | 1205 | 224 |
| exemplar 0.4.0 | xdm | 79 | 82 | 6.4% | 0 of 1 | 0 | n/a | 150 | 31 |
| saxon-js-2 2.7.0 | xdm | 415 | 416 | 0.9% | 0 of 1 | 0 | n/a | 790 | 133 |
| saxon-js-3 3.0.0-beta2 | xdm | 410 | 412 | 1.0% | 0 of 1 | 0 | n/a | 779 | 133 |
| exemplar 0.4.0 | xpath | 90 | 92 | 2.9% | 0 of 1 | 0 | 0 | 170 | n/a |
| saxon-js-2 2.7.0 | xpath | 2375 | 2396 | 1.0% | 0 of 1 | 0 | 0 | 4518 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 2375 | 2388 | 0.9% | 0 of 1 | 0 | 0 | 4518 | n/a |
| exemplar 0.4.0 | stream | 70 | 71 | 4.4% | 0 of 1 | 0 | 0 | 133 | n/a |
| htmlparser2 12.0.0 | stream | 104 | 106 | 3.5% | 0 of 1 | 0 | 0 | 198 | n/a |
| sax 1.6.1 | stream | 244 | 254 | 7.7% | 0 of 1 | 0 | 0 | 465 | n/a |
| saxen 11.2.0 | stream | 93 | 95 | 3.6% | 0 of 1 | 0 | 0 | 177 | n/a |
| saxes 6.0.0 | stream | 111 | 111 | 1.9% | 0 of 1 | 0 | 0 | 210 | n/a |
| stax-xml 1.1.2 | stream | 139 | 142 | 5.3% | 0 of 1 | 0 | 0 | 264 | n/a |
| exemplar 0.4.0 | write | 85 | 87 | 4.4% | 0 of 1 | 0 | n/a | 161 | n/a |
| stax-xml 1.1.2 | write | 191 | 195 | 3.9% | 0 of 1 | 0 | n/a | 363 | n/a |

fast-xml-parser first differs in ` doc/src/sgml/postgres.sgml `: rejects it

txml first differs in ` doc/src/sgml/postgres.sgml `: rejects it

</details>

## OpenStack manuals

966 documents, 6.5 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `small` | `tree` | `xdm` | `xpath` | `compile` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 271.4 | 227.1 | 113.9 | 227.5 | 130.4 | 107.1 | 63.7 | 85530 | 95.9 | 37 | 16 |
| fast-xml-parser | 44% | – | – | – | – | FAILED | – | – | – | – | FAILED | – |
| htmlparser2 | 98% | 134.7 ‡ | 129.8 ‡ | 37.1 ‡ | 97.0 ‡ | – | – | – | – | – | – | – |
| libxmljs2 | 100% | – | – | – | – | 215.3 | – | – | – | – | 59 | – |
| sax | 98% | 46.7 ‡ | 43.4 ‡ | 23.1 ‡ | 43.7 ‡ | – | – | – | – | – | – | – |
| saxen | 97% | 293.0 ‡ | 180.0 ‡ | 36.0 ‡ | 202.5 ‡ | – | – | – | – | – | – | – |
| saxes | 100% | 135.2 | 110.0 | 34.5 | 93.7 | – | – | – | – | – | – | – |
| saxon-js-2 | 100% | – | – | – | – | 27.7 | 27.7 | 5.9 | 52603 | – | 74 | 74 |
| saxon-js-3 | 100% | – | – | – | – | 27.8 | 27.5 | 5.8 | 53826 | – | 74 | 74 |
| stax-xml | 98% | 143.0 ‡ | 119.2 ‡ | 33.9 ‡ | 147.1 ‡ | – | – | – | – | 79.1 ‡ | – | – |
| txml | 30% | – | – | – | – | FAILED | – | – | – | – | FAILED | – |
| @xmldom/xmldom | 100% | – | – | – | – | 21.9 | – | – | – | – | 123 | – |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 24 | 24 | 2.6% | 0 of 966 | 0 | n/a | 96 | n/a |
| htmlparser2 12.0.0 | walk | 49 | 49 | 2.7% | 0 of 966 | 5 | n/a | 193 | n/a |
| sax 1.6.1 | walk | 139 | 147 | 8.2% | 0 of 966 | 5 | n/a | 552 | n/a |
| saxen 11.2.0 | walk | 22 | 22 | 1.0% | 0 of 966 | 9 | n/a | 89 | n/a |
| saxes 6.0.0 | walk | 48 | 48 | 1.0% | 0 of 966 | 0 | n/a | 191 | n/a |
| stax-xml 1.1.2 | walk | 46 | 46 | 1.3% | 0 of 966 | 5 | n/a | 182 | n/a |
| exemplar 0.4.0 | read | 29 | 30 | 7.0% | 0 of 966 | 0 | 0 | 114 | n/a |
| htmlparser2 12.0.0 | read | 50 | 54 | 18.0% | 0 of 966 | 5 | 0 | 200 | n/a |
| sax 1.6.1 | read | 149 | 150 | 2.4% | 0 of 966 | 5 | 0 | 594 | n/a |
| saxen 11.2.0 | read | 36 | 36 | 5.4% | 0 of 966 | 9 | 4 | 144 | n/a |
| saxes 6.0.0 | read | 59 | 60 | 6.3% | 0 of 966 | 0 | 0 | 235 | n/a |
| stax-xml 1.1.2 | read | 55 | 57 | 10.8% | 0 of 966 | 5 | 0 | 219 | n/a |
| exemplar 0.4.0 | tree | 50 | 50 | 2.6% | 0 of 966 | 0 | n/a | 198 | 37 |
| fast-xml-parser 5.11.2 | tree | 173 | 174 | 1.9% | 25 of 966 | 176 | n/a | 687 | 42 |
| libxmljs2 0.37.0 | tree | 30 | 30 | 1.2% | 0 of 966 | 0 | n/a | 120 | 59 |
| saxon-js-2 2.7.0 | tree | 234 | 240 | 2.4% | 0 of 966 | 0 | n/a | 933 | 74 |
| saxon-js-3 3.0.0-beta2 | tree | 234 | 235 | 3.4% | 0 of 966 | 0 | n/a | 929 | 74 |
| txml 6.0.3 | tree | 34 | 34 | 0.8% | 203 of 966 | 96 | n/a | 133 | 27 |
| @xmldom/xmldom 0.9.12 | tree | 296 | 299 | 2.9% | 0 of 966 | 0 | n/a | 1179 | 123 |
| exemplar 0.4.0 | xdm | 61 | 62 | 5.7% | 0 of 966 | 0 | n/a | 241 | 16 |
| saxon-js-2 2.7.0 | xdm | 234 | 235 | 3.1% | 0 of 966 | 0 | n/a | 931 | 74 |
| saxon-js-3 3.0.0-beta2 | xdm | 236 | 238 | 5.6% | 0 of 966 | 0 | n/a | 937 | 74 |
| exemplar 0.4.0 | xpath | 102 | 105 | 15.0% | 0 of 966 | 0 | 0 | 406 | n/a |
| saxon-js-2 2.7.0 | xpath | 1102 | 1103 | 2.0% | 0 of 966 | 0 | 0 | 4384 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 1121 | 1132 | 2.1% | 0 of 966 | 0 | 0 | 4460 | n/a |
| exemplar 0.4.0 | compile | 26 | 26 | 1.6% | 0 of 1 | 0 | n/a | 102 | n/a |
| saxon-js-2 2.7.0 | compile | 42 | 42 | 6.7% | 0 of 1 | 0 | n/a | 166 | n/a |
| saxon-js-3 3.0.0-beta2 | compile | 41 | 41 | 2.5% | 0 of 1 | 0 | n/a | 163 | n/a |
| exemplar 0.4.0 | stream | 57 | 58 | 18.7% | 0 of 966 | 0 | 0 | 227 | n/a |
| htmlparser2 12.0.0 | stream | 174 | 180 | 7.5% | 0 of 966 | 5 | 0 | 691 | n/a |
| sax 1.6.1 | stream | 279 | 290 | 4.1% | 0 of 966 | 5 | 0 | 1109 | n/a |
| saxen 11.2.0 | stream | 177 | 185 | 6.7% | 0 of 966 | 9 | 4 | 705 | n/a |
| saxes 6.0.0 | stream | 188 | 193 | 2.4% | 0 of 966 | 0 | 0 | 748 | n/a |
| stax-xml 1.1.2 | stream | 190 | 200 | 8.4% | 0 of 966 | 5 | 0 | 757 | n/a |
| exemplar 0.4.0 | small | 13 | 14 | 8.4% | 0 of 504 | 0 | 0 | 53 | n/a |
| htmlparser2 12.0.0 | small | 31 | 32 | 8.7% | 0 of 504 | 5 | 0 | 125 | n/a |
| sax 1.6.1 | small | 70 | 70 | 1.8% | 0 of 504 | 5 | 0 | 277 | n/a |
| saxen 11.2.0 | small | 15 | 16 | 3.1% | 0 of 504 | 9 | 2 | 60 | n/a |
| saxes 6.0.0 | small | 32 | 33 | 1.2% | 0 of 504 | 0 | 0 | 129 | n/a |
| stax-xml 1.1.2 | small | 21 | 21 | 4.0% | 0 of 504 | 5 | 0 | 82 | n/a |
| exemplar 0.4.0 | write | 68 | 69 | 4.0% | 0 of 966 | 0 | n/a | 269 | n/a |
| stax-xml 1.1.2 | write | 82 | 85 | 31.0% | 0 of 966 | 5 | n/a | 328 | n/a |

fast-xml-parser first differs in ` doc/admin-guide-cloud/bk-admin-guide-cloud.xml `: ` at 258: got "?>&#10;    <titleabbrev>Cloud Administra", expected "title.font.size=\"28px\" subtitle.font.siz" `

htmlparser2 first differs in ` doc/admin-guide-cloud/networking/section_networking-adv-config.xml `: ` at 24253: got "&#10;                        service\">ne", expected "                         service\">neutro" `

sax first differs in ` doc/admin-guide-cloud/networking/section_networking-adv-config.xml `: ` at 24253: got "&#10;                        service\">ne", expected "                         service\">neutro" `

saxen first differs in ` doc/admin-guide-cloud/networking/section_networking-adv-config.xml `: ` at 24253: got "&#10;                        service\">ne", expected "                         service\">neutro" `

stax-xml first differs in ` doc/admin-guide-cloud/networking/section_networking-adv-config.xml `: ` at 24253: got "&#10;                        service\">ne", expected "                         service\">neutro" `

txml first differs in ` doc/admin-guide-cloud/bk-admin-guide-cloud.xml `: ` at 258: got "?>&#10;    <titleabbrev>Cloud Administra", expected "title.font.size=\"28px\" subtitle.font.siz" `

</details>

## XMark

1 document, 116.5 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `tree` | `xdm` | `xpath` | `axes` | `compile` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 464.9 | 381.5 | 288.2 | 164.4 | 199.4 | 297.4 | 59.3 | 55164 | 212.0 | 634 | 209 |
| fast-xml-parser | 100% | – | – | – | 41.7 | – | – | – | – | – | 662 | – |
| htmlparser2 | 100% | 168.2 | 153.1 | 141.8 | – | – | – | – | – | – | – | – |
| libxmljs2 | 100% | – | – | – | 357.8 | – | – | – | – | – | 730 | – |
| sax | 100% | 74.6 | 69.3 | 69.9 | – | – | – | – | – | – | – | – |
| saxen | 100% | 490.6 | 304.9 | 208.6 | – | – | – | – | – | – | – | – |
| saxes | 100% | 191.2 | 147.7 | 133.3 | – | – | – | – | – | – | – | – |
| saxon-js-2 | 100% | – | – | – | 37.4 | 36.8 | 7.9 | 1.3 | 27806 | – | 1151 | 1151 |
| saxon-js-3 | 100% | – | – | – | 36.4 | 36.3 | 7.7 | 1.3 | 27807 | – | 1150 | 1150 |
| stax-xml | 100% | 254.4 | 214.0 | 121.1 | – | – | – | – | – | 68.7 | – | – |
| txml | 100% | – | – | – | 147.6 | – | – | – | – | – | 542 | – |
| @xmldom/xmldom | 100% | – | – | – | 22.9 | – | – | – | – | – | 2080 | – |

### Tree walks, one by one

Each query's best time over the rounds, in ms, and in brackets how many times exemplar's it is.

| Axis | Query | exemplar | saxon-js-2 | saxon-js-3 |
| --- | --- | ---: | ---: | ---: |
| child | ` /site/people/person ` | 2.2 | 16.8 (7.5×) | 17.6 (7.9×) |
| child | ` /site/*/*/* ` | 11.3 | 186.0 (16.5×) | 184.5 (16.4×) |
| child | ` //person/* ` | 19.1 | 1039.7 (54.4×) | 1021.9 (53.5×) |
| descendant | ` //bidder ` | 12.5 | 976.1 (78.1×) | 959.8 (76.8×) |
| descendant | ` //* ` | 74.6 | 929.1 (12.4×) | 926.5 (12.4×) |
| descendant | ` //text() ` | 140.9 | 951.0 (6.8×) | 946.2 (6.7×) |
| descendant | ` //node() ` | 185.9 | 1265.7 (6.8×) | 1255.4 (6.8×) |
| descendant | ` /site/descendant::keyword ` | 11.8 | 1021.2 (86.7×) | 1006.5 (85.5×) |
| descendant | ` //open_auction//bidder ` | 18.0 | 1327.9 (73.8×) | 1330.5 (73.9×) |
| descendant-or-self | ` //item/descendant-or-self::* ` | 61.9 | 1321.2 (21.3×) | 1300.9 (21.0×) |
| position after // | ` //bidder[1] ` | 14.3 | 1547.4 (108.1×) | 1532.3 (107.0×) |
| position after // | ` //bidder[last()] ` | 14.0 | 1589.8 (113.4×) | 1584.3 (113.0×) |
| position after // | ` //bidder[position() > 2] ` | 21.3 | 2006.2 (94.2×) | 2097.0 (98.5×) |
| position after // | ` //bidder[2] ` | 11.7 | 1507.6 (128.4×) | 1534.1 (130.7×) |
| position after // | ` //bidder[position() = last() - 1] ` | 22.6 | 2014.3 (89.1×) | 2038.6 (90.2×) |
| position after // | ` //*[1] ` | 28.6 | 1648.3 (57.7×) | 1671.1 (58.5×) |
| position on a step | ` //open_auction/bidder[1] ` | 12.9 | 988.2 (76.5×) | 979.2 (75.8×) |
| position on a step | ` //open_auction/bidder[last()] ` | 15.8 | 990.5 (62.6×) | 993.7 (62.8×) |
| position of a path | ` (//bidder)[1] \| (//bidder)[last()] ` | 18.2 | 1506.7 (82.8×) | 1482.5 (81.5×) |
| attribute | ` //@* ` | 6.4 | 1608.5 (252.7×) | 1653.8 (259.8×) |
| attribute | ` //person/@id ` | 12.5 | 998.3 (79.8×) | 995.8 (79.6×) |
| attribute | ` //*[@id] ` | 37.2 | 2083.1 (56.0×) | 2152.2 (57.9×) |
| attribute | ` //bidder/personref/@person ` | 17.2 | 1071.2 (62.2×) | 1076.9 (62.5×) |
| parent | ` //bidder/.. ` | 14.0 | 1005.0 (71.7×) | 1007.4 (71.9×) |
| parent | ` //keyword/parent::* ` | 19.0 | 1130.2 (59.3×) | 1124.5 (59.0×) |
| ancestor | ` //keyword/ancestor::* ` | 42.6 | 1447.7 (34.0×) | 1436.9 (33.7×) |
| ancestor | ` //keyword/ancestor::item ` | 20.3 | 1059.1 (52.1×) | 1059.8 (52.1×) |
| ancestor-or-self | ` //keyword/ancestor-or-self::* ` | 45.5 | 1599.5 (35.2×) | 1580.0 (34.8×) |
| ancestor in a predicate | ` //*[ancestor::*[3]] ` | 163.3 | 3660.3 (22.4×) | 3741.3 (22.9×) |
| following-sibling | ` //bidder/following-sibling::bidder ` | 27.8 | 1142.9 (41.2×) | 1144.1 (41.2×) |
| following-sibling | ` //bidder/following-sibling::*[1] ` | 26.6 | 1014.6 (38.2×) | 999.5 (37.6×) |
| preceding-sibling | ` //bidder/preceding-sibling::* ` | 31.4 | 1130.5 (36.0×) | 1119.4 (35.7×) |
| preceding-sibling | ` //bidder/preceding-sibling::bidder[1] ` | 16.4 | 1014.6 (62.0×) | 1013.8 (62.0×) |
| following | ` /site/regions/following::* ` | 47.3 | 892.5 (18.9×) | 883.2 (18.7×) |
| following | ` (//person)[1]/following::* ` | 52.3 | 937.7 (17.9×) | 947.5 (18.1×) |
| preceding | ` (//closed_auction)[last()]/preceding::* ` | 95.7 | 2731.5 (28.6×) | 2727.4 (28.5×) |
| preceding | ` //closed_auction[1]/preceding::keyword ` | 24.6 | 2888.6 (117.4×) | 2910.8 (118.3×) |
| self | ` //*/self::bidder ` | 89.4 | 1246.0 (13.9×) | 1207.4 (13.5×) |
| namespace | ` //person/namespace::* ` | 16.6 | 1004.0 (60.6×) | 994.0 (60.0×) |
| predicate | ` //person[profile/@income > 50000] ` | 20.0 | 2011.5 (100.4×) | 2109.2 (105.3×) |
| predicate | ` //*[count(*) > 5] ` | 96.9 | 2348.1 (24.2×) | 2359.4 (24.3×) |
| predicate | ` //item[location = 'United States'] ` | 17.7 | 2013.9 (113.5×) | 2102.6 (118.5×) |
| union | ` //bidder \| //person ` | 25.5 | 1958.4 (76.7×) | 1940.3 (76.0×) |
| union | ` (//bidder, //person)/.. ` | 33.2 | 1996.1 (60.1×) | 1975.6 (59.5×) |
| string value | ` sum(//closed_auction/price) ` | 14.5 | 987.3 (68.0×) | 981.8 (67.6×) |
| string value | ` string-length(string-join(//person/name, ' ')) ` | 14.3 | 1023.6 (71.4×) | 1015.0 (70.8×) |
| existence | ` exists(//keyword) ` | 0.1 | 0.2 (1.5×) | 0.2 (1.6×) |
| existence | ` empty(//person[profile/@income > 1000000]) ` | 16.1 | 1993.3 (124.2×) | 2044.2 (127.3×) |
| existence | ` boolean(//item[location = 'United States']) ` | 0.2 | 2007.5 (13041.8×) | 2081.8 (13524.2×) |
| existence | ` not(//closed_auction[price > 1000000]) ` | 13.5 | 1984.3 (147.0×) | 2049.9 (151.8×) |
| first items | ` head(//bidder) ` | 5.9 | 526.4 (88.8×) | 520.0 (87.7×) |
| first items | ` (//item[quantity > 1])[1] ` | 0.1 | 2015.3 (19584.6×) | 2072.7 (20142.3×) |
| first items | ` (//keyword)[3] ` | 0.0 | 0.2 (6.9×) | 0.2 (7.2×) |
| first items | ` exactly-one(/site/regions) ` | 0.0 | 0.1 (2.2×) | 0.1 (2.1×) |
| count of a path | ` count(//open_auction/bidder) ` | 12.3 | 1003.0 (81.4×) | 993.5 (80.6×) |
| count of a path | ` count(//keyword/ancestor::*) ` | 37.1 | 1439.3 (38.8×) | 1419.1 (38.3×) |
| count of a path | ` count(//person//@*) ` | 14.2 | 1231.9 (86.9×) | 1230.1 (86.8×) |
| quantifier | ` some $person in //person satisfies $person/@id = 'person0' ` | 4.0 | 360.3 (90.0×) | 359.0 (89.6×) |
| quantifier | ` every $bidder in //bidder satisfies $bidder/increase ` | 17.4 | 1022.9 (58.8×) | 1014.7 (58.3×) |
| position after // | ` //keyword[2] ` | 15.2 | 1552.1 (101.9×) | 1582.3 (103.9×) |
| position after // | ` //*:keyword[1] ` | 28.7 | 1668.0 (58.0×) | 1669.6 (58.1×) |
| predicate | ` //person[homepage] ` | 14.4 | 2046.7 (142.0×) | 2022.5 (140.3×) |
| attribute | ` //@id[starts-with(., 'person1')] ` | 7.8 | 1835.6 (235.2×) | 1936.4 (248.1×) |
| long path | ` /site/closed_auctions/closed_auction/annotation/description/parlist/listitem/parlist/listitem/text/emph/keyword ` | 1.6 | 47.8 (30.6×) | 45.9 (29.4×) |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 251 | 253 | 3.4% | 0 of 1 | 0 | n/a | 60 | n/a |
| htmlparser2 12.0.0 | walk | 693 | 708 | 5.8% | 0 of 1 | 0 | n/a | 165 | n/a |
| sax 1.6.1 | walk | 1562 | 1568 | 0.8% | 0 of 1 | 0 | n/a | 372 | n/a |
| saxen 11.2.0 | walk | 237 | 238 | 0.5% | 0 of 1 | 0 | n/a | 57 | n/a |
| saxes 6.0.0 | walk | 609 | 611 | 1.8% | 0 of 1 | 0 | n/a | 145 | n/a |
| stax-xml 1.1.2 | walk | 458 | 461 | 1.0% | 0 of 1 | 0 | n/a | 109 | n/a |
| exemplar 0.4.0 | read | 305 | 309 | 1.8% | 0 of 1 | 0 | 0 | 73 | n/a |
| htmlparser2 12.0.0 | read | 761 | 763 | 0.8% | 0 of 1 | 0 | 0 | 181 | n/a |
| sax 1.6.1 | read | 1681 | 1746 | 10.3% | 0 of 1 | 0 | 0 | 400 | n/a |
| saxen 11.2.0 | read | 382 | 384 | 0.8% | 0 of 1 | 0 | 0 | 91 | n/a |
| saxes 6.0.0 | read | 789 | 791 | 0.7% | 0 of 1 | 0 | 0 | 188 | n/a |
| stax-xml 1.1.2 | read | 544 | 547 | 1.1% | 0 of 1 | 0 | 0 | 130 | n/a |
| exemplar 0.4.0 | tree | 709 | 726 | 2.6% | 0 of 1 | 0 | n/a | 169 | 634 |
| fast-xml-parser 5.11.2 | tree | 2791 | 2795 | 1.3% | 0 of 1 | 0 | n/a | 664 | 662 |
| libxmljs2 0.37.0 | tree | 326 | 328 | 0.9% | 0 of 1 | 0 | n/a | 78 | 730 |
| saxon-js-2 2.7.0 | tree | 3112 | 3120 | 1.2% | 0 of 1 | 0 | n/a | 741 | 1151 |
| saxon-js-3 3.0.0-beta2 | tree | 3197 | 3220 | 1.2% | 0 of 1 | 0 | n/a | 761 | 1150 |
| txml 6.0.3 | tree | 789 | 799 | 39.1% | 0 of 1 | 0 | n/a | 188 | 542 |
| @xmldom/xmldom 0.9.12 | tree | 5082 | 5092 | 0.3% | 0 of 1 | 0 | n/a | 1210 | 2080 |
| exemplar 0.4.0 | xdm | 584 | 603 | 4.9% | 0 of 1 | 0 | n/a | 139 | 209 |
| saxon-js-2 2.7.0 | xdm | 3162 | 3174 | 0.7% | 0 of 1 | 0 | n/a | 753 | 1151 |
| saxon-js-3 3.0.0-beta2 | xdm | 3207 | 3212 | 0.9% | 0 of 1 | 0 | n/a | 763 | 1150 |
| exemplar 0.4.0 | xpath | 392 | 410 | 5.3% | 0 of 1 | 0 | 0 | 93 | n/a |
| saxon-js-2 2.7.0 | xpath | 14775 | 15014 | 2.0% | 0 of 1 | 0 | 0 | 3517 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 15114 | 15148 | 3.2% | 0 of 1 | 0 | 0 | 3598 | n/a |
| exemplar 0.4.0 | axes | 1965 | 1977 | 1.3% | 0 of 1 | 0 | 0 | 468 | n/a |
| saxon-js-2 2.7.0 | axes | 86385 | 86467 | 0.3% | 0 of 1 | 0 | 0 | 20564 | n/a |
| saxon-js-3 3.0.0-beta2 | axes | 86604 | 87163 | 2.4% | 0 of 1 | 0 | 0 | 20616 | n/a |
| exemplar 0.4.0 | compile | 51 | 51 | 1.3% | 0 of 1 | 0 | n/a | 12 | n/a |
| saxon-js-2 2.7.0 | compile | 101 | 101 | 2.5% | 0 of 1 | 0 | n/a | 24 | n/a |
| saxon-js-3 3.0.0-beta2 | compile | 101 | 101 | 0.9% | 0 of 1 | 0 | n/a | 24 | n/a |
| exemplar 0.4.0 | stream | 404 | 420 | 8.2% | 0 of 1 | 0 | 0 | 96 | n/a |
| htmlparser2 12.0.0 | stream | 822 | 828 | 1.3% | 0 of 1 | 0 | 0 | 196 | n/a |
| sax 1.6.1 | stream | 1666 | 1686 | 1.3% | 0 of 1 | 0 | 0 | 397 | n/a |
| saxen 11.2.0 | stream | 558 | 563 | 2.2% | 0 of 1 | 0 | 0 | 133 | n/a |
| saxes 6.0.0 | stream | 874 | 874 | 0.2% | 0 of 1 | 0 | 0 | 208 | n/a |
| stax-xml 1.1.2 | stream | 962 | 976 | 1.5% | 0 of 1 | 0 | 0 | 229 | n/a |
| exemplar 0.4.0 | write | 550 | 554 | 3.0% | 0 of 1 | 0 | n/a | 131 | n/a |
| stax-xml 1.1.2 | write | 1695 | 1723 | 1.7% | 0 of 1 | 0 | n/a | 404 | n/a |

</details>

## Expat recordsets

2 documents, 66.0 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `tree` | `xdm` | `xpath` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 153.2 | 133.8 | 107.7 | 85.6 | 75.8 | 1246.4 | 124.1 | 608 | 139 |
| fast-xml-parser | 0% | – | – | – | FAILED | – | – | – | FAILED | – |
| htmlparser2 | 100% | 110.8 | 77.2 | 74.2 | – | – | – | – | – | – |
| libxmljs2 | 100% | – | – | – | 109.9 | – | – | – | 641 | – |
| sax | 100% | 31.4 | 27.8 | 27.8 | – | – | – | – | – | – |
| saxen | 100% | 657.8 | 77.9 | 62.5 | – | – | – | – | – | – |
| saxes | 100% | 102.5 | 73.7 | 69.1 | – | – | – | – | – | – |
| saxon-js-2 | 100% | – | – | – | 23.0 | 23.1 | 43.1 | – | 490 | 490 |
| saxon-js-3 | 100% | – | – | – | 22.8 | 23.1 | 43.1 | – | 490 | 494 |
| stax-xml | 100% | 140.9 | 102.1 | 89.2 | – | – | – | 48.6 | – | – |
| txml | 100% | – | – | – | 88.6 | – | – | – | 247 | – |
| @xmldom/xmldom | 100% | – | – | – | 37.5 | – | – | – | 743 | – |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 431 | 432 | 0.6% | 0 of 2 | 0 | n/a | 4303 | n/a |
| htmlparser2 12.0.0 | walk | 596 | 600 | 1.0% | 0 of 2 | 0 | n/a | 5949 | n/a |
| sax 1.6.1 | walk | 2104 | 2131 | 1.3% | 0 of 2 | 0 | n/a | 21018 | n/a |
| saxen 11.2.0 | walk | 100 | 100 | 0.5% | 0 of 2 | 0 | n/a | 1002 | n/a |
| saxes 6.0.0 | walk | 644 | 649 | 1.5% | 0 of 2 | 0 | n/a | 6431 | n/a |
| stax-xml 1.1.2 | walk | 468 | 468 | 1.8% | 0 of 2 | 0 | n/a | 4678 | n/a |
| exemplar 0.4.0 | read | 493 | 496 | 0.9% | 0 of 2 | 0 | 0 | 4926 | n/a |
| htmlparser2 12.0.0 | read | 855 | 858 | 2.2% | 0 of 2 | 0 | 0 | 8542 | n/a |
| sax 1.6.1 | read | 2371 | 2374 | 2.3% | 0 of 2 | 0 | 0 | 23686 | n/a |
| saxen 11.2.0 | read | 847 | 848 | 0.4% | 0 of 2 | 0 | 0 | 8464 | n/a |
| saxes 6.0.0 | read | 895 | 908 | 1.7% | 0 of 2 | 0 | 0 | 8942 | n/a |
| stax-xml 1.1.2 | read | 646 | 657 | 3.6% | 0 of 2 | 0 | 0 | 6457 | n/a |
| exemplar 0.4.0 | tree | 771 | 778 | 1.0% | 0 of 2 | 0 | n/a | 7703 | 608 |
| fast-xml-parser 5.11.2 | tree | 1276 | 1278 | 0.6% | 0 of 2 | 2 | n/a | 12747 | 314 |
| libxmljs2 0.37.0 | tree | 600 | 605 | 1.8% | 0 of 2 | 0 | n/a | 5998 | 641 |
| saxon-js-2 2.7.0 | tree | 2868 | 2912 | 2.1% | 0 of 2 | 0 | n/a | 28647 | 490 |
| saxon-js-3 3.0.0-beta2 | tree | 2888 | 2928 | 1.5% | 0 of 2 | 0 | n/a | 28848 | 490 |
| txml 6.0.3 | tree | 745 | 755 | 2.0% | 0 of 2 | 0 | n/a | 7438 | 247 |
| @xmldom/xmldom 0.9.12 | tree | 1757 | 1786 | 1.7% | 0 of 2 | 0 | n/a | 17556 | 743 |
| exemplar 0.4.0 | xdm | 870 | 881 | 2.2% | 0 of 2 | 0 | n/a | 8693 | 139 |
| saxon-js-2 2.7.0 | xdm | 2859 | 2866 | 1.7% | 0 of 2 | 0 | n/a | 28558 | 490 |
| saxon-js-3 3.0.0-beta2 | xdm | 2853 | 2876 | 2.0% | 0 of 2 | 0 | n/a | 28498 | 494 |
| exemplar 0.4.0 | xpath | 53 | 55 | 8.3% | 0 of 2 | 0 | 0 | 529 | n/a |
| saxon-js-2 2.7.0 | xpath | 1531 | 1549 | 7.7% | 0 of 2 | 0 | 0 | 15291 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 1530 | 1537 | 2.1% | 0 of 2 | 0 | 0 | 15284 | n/a |
| exemplar 0.4.0 | stream | 613 | 615 | 0.8% | 0 of 2 | 0 | 0 | 6119 | n/a |
| htmlparser2 12.0.0 | stream | 889 | 891 | 0.8% | 0 of 2 | 0 | 0 | 8877 | n/a |
| sax 1.6.1 | stream | 2373 | 2398 | 1.5% | 0 of 2 | 0 | 0 | 23705 | n/a |
| saxen 11.2.0 | stream | 1055 | 1059 | 0.5% | 0 of 2 | 0 | 0 | 10539 | n/a |
| saxes 6.0.0 | stream | 956 | 958 | 0.5% | 0 of 2 | 0 | 0 | 9545 | n/a |
| stax-xml 1.1.2 | stream | 740 | 748 | 3.9% | 0 of 2 | 0 | 0 | 7390 | n/a |
| exemplar 0.4.0 | write | 532 | 546 | 4.5% | 0 of 2 | 0 | n/a | 5313 | n/a |
| stax-xml 1.1.2 | write | 1356 | 1366 | 1.4% | 0 of 2 | 0 | n/a | 13548 | n/a |

fast-xml-parser first differs in ` ns_att_test.xml `: ` at 24694: got "&amp;#x27;ANA\" tb3:SALESPERSONNAME=\"JANI", expected "'ANA\" tb3:SALESPERSONNAME=\"JANICE CARROL" `

</details>

## DocBook DTD with entity sets

- Twenty copies of a one-element document whose DTD is large and real: DocBook 5.0, with FreeBSD's author and manual-page entity sets and the 19 ISO character entity sets of xmlcharent, 2.3 MB of declarations read from files. Nearly all the time goes to the DTD, so the `dtd` workload alone reads it, and the copies give V8 the parses it needs to optimize.
- The element takes its namespace from DocBook's attribute defaults and holds an author's name and three characters, so a library that does not read the DTD expands nothing and counts differently.
- Speeds count the DTD files with each copy, as the bytes each parse reads.

20 documents, 46.2 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `dtd` |
| --- | ---: | ---: |
| exemplar | 100% | 152.0 |
| libxmljs2 | 100% | 81.1 |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | dtd | 304 | 310 | 5.0% | 0 of 20 | 0 | 0 | 3042505 | n/a |
| libxmljs2 0.37.0 | dtd | 570 | 587 | 9.8% | 0 of 20 | 0 | 0 | 5699375 | n/a |

</details>

## Synthetic, 100 K elements

1 document, 6.2 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `tree` | `xdm` | `xpath` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 272.0 | 184.2 | 136.8 | 97.7 | 91.3 | 89.1 | 96.7 | 59 | 18 |
| fast-xml-parser | 100% | – | – | – | 24.7 | – | – | – | 40 | – |
| htmlparser2 | 100% | 108.1 | 99.0 | 87.7 | – | – | – | – | – | – |
| libxmljs2 | 100% | – | – | – | 184.6 | – | – | – | 61 | – |
| sax | 100% | 48.1 | 43.7 | 42.1 | – | – | – | – | – | – |
| saxen | 100% | 267.2 | 119.3 | 93.6 | – | – | – | – | – | – |
| saxes | 100% | 105.7 | 72.7 | 64.0 | – | – | – | – | – | – |
| saxon-js-2 | 100% | – | – | – | 26.1 | 26.5 | 3.9 | – | 82 | 82 |
| saxon-js-3 | 100% | – | – | – | 26.1 | 26.2 | 3.9 | – | 82 | 82 |
| stax-xml | 100% | 155.8 | 108.2 | 66.6 | – | – | – | 48.3 | – | – |
| txml | 100% | – | – | – | 89.4 | – | – | – | 33 | – |
| @xmldom/xmldom | 100% | – | – | – | 16.2 | – | – | – | 143 | – |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 23 | 23 | 5.9% | 0 of 1 | 0 | n/a | 87 | n/a |
| htmlparser2 12.0.0 | walk | 57 | 57 | 1.5% | 0 of 1 | 0 | n/a | 219 | n/a |
| sax 1.6.1 | walk | 128 | 129 | 0.5% | 0 of 1 | 0 | n/a | 493 | n/a |
| saxen 11.2.0 | walk | 23 | 24 | 3.4% | 0 of 1 | 0 | n/a | 89 | n/a |
| saxes 6.0.0 | walk | 58 | 59 | 2.2% | 0 of 1 | 0 | n/a | 224 | n/a |
| stax-xml 1.1.2 | walk | 40 | 40 | 4.3% | 0 of 1 | 0 | n/a | 152 | n/a |
| exemplar 0.4.0 | read | 33 | 34 | 0.4% | 0 of 1 | 0 | 0 | 129 | n/a |
| htmlparser2 12.0.0 | read | 62 | 64 | 3.3% | 0 of 1 | 0 | 0 | 239 | n/a |
| sax 1.6.1 | read | 141 | 142 | 0.7% | 0 of 1 | 0 | 0 | 542 | n/a |
| saxen 11.2.0 | read | 52 | 52 | 0.6% | 0 of 1 | 0 | 0 | 199 | n/a |
| saxes 6.0.0 | read | 85 | 86 | 2.1% | 0 of 1 | 0 | 0 | 326 | n/a |
| stax-xml 1.1.2 | read | 57 | 57 | 2.3% | 0 of 1 | 0 | 0 | 219 | n/a |
| exemplar 0.4.0 | tree | 63 | 64 | 1.6% | 0 of 1 | 0 | n/a | 243 | 59 |
| fast-xml-parser 5.11.2 | tree | 250 | 253 | 2.7% | 0 of 1 | 0 | n/a | 960 | 40 |
| libxmljs2 0.37.0 | tree | 33 | 34 | 2.5% | 0 of 1 | 0 | n/a | 128 | 61 |
| saxon-js-2 2.7.0 | tree | 236 | 237 | 1.5% | 0 of 1 | 0 | n/a | 907 | 82 |
| saxon-js-3 3.0.0-beta2 | tree | 236 | 237 | 2.3% | 0 of 1 | 0 | n/a | 909 | 82 |
| txml 6.0.3 | tree | 69 | 70 | 5.6% | 0 of 1 | 0 | n/a | 265 | 33 |
| @xmldom/xmldom 0.9.12 | tree | 380 | 382 | 0.5% | 0 of 1 | 0 | n/a | 1462 | 143 |
| exemplar 0.4.0 | xdm | 68 | 68 | 2.1% | 0 of 1 | 0 | n/a | 260 | 18 |
| saxon-js-2 2.7.0 | xdm | 233 | 236 | 2.6% | 0 of 1 | 0 | n/a | 895 | 82 |
| saxon-js-3 3.0.0-beta2 | xdm | 235 | 240 | 4.3% | 0 of 1 | 0 | n/a | 905 | 82 |
| exemplar 0.4.0 | xpath | 69 | 70 | 4.0% | 0 of 1 | 0 | 0 | 266 | n/a |
| saxon-js-2 2.7.0 | xpath | 1562 | 1573 | 1.9% | 0 of 1 | 0 | 0 | 6006 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 1584 | 1601 | 1.6% | 0 of 1 | 0 | 0 | 6090 | n/a |
| exemplar 0.4.0 | stream | 45 | 45 | 3.4% | 0 of 1 | 0 | 0 | 173 | n/a |
| htmlparser2 12.0.0 | stream | 70 | 71 | 4.5% | 0 of 1 | 0 | 0 | 270 | n/a |
| sax 1.6.1 | stream | 146 | 150 | 3.1% | 0 of 1 | 0 | 0 | 562 | n/a |
| saxen 11.2.0 | stream | 66 | 66 | 1.8% | 0 of 1 | 0 | 0 | 253 | n/a |
| saxes 6.0.0 | stream | 96 | 97 | 9.7% | 0 of 1 | 0 | 0 | 370 | n/a |
| stax-xml 1.1.2 | stream | 93 | 93 | 4.9% | 0 of 1 | 0 | 0 | 356 | n/a |
| exemplar 0.4.0 | write | 64 | 64 | 1.2% | 0 of 1 | 0 | n/a | 245 | n/a |
| stax-xml 1.1.2 | write | 128 | 130 | 2.6% | 0 of 1 | 0 | n/a | 491 | n/a |

</details>

## Synthetic, 1 M elements

1 document, 61.7 MB. Speeds are in MB/s, except `compile`, in expressions per second.

| Library | Reads correctly | `walk` | `read` | `stream` | `tree` | `xdm` | `xpath` | `write` | Tree MB | XDM MB |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| exemplar | 100% | 303.3 | 209.5 | 152.7 | 93.0 | 101.2 | 123.5 | 118.6 | 596 | 172 |
| fast-xml-parser | 100% | – | – | – | 26.3 | – | – | – | 400 | – |
| htmlparser2 | 100% | 119.1 | 98.5 | 92.5 | – | – | – | – | – | – |
| libxmljs2 | 100% | – | – | – | 185.0 | – | – | – | 614 | – |
| sax | 100% | 48.4 | 43.7 | 44.7 | – | – | – | – | – | – |
| saxen | 100% | 329.9 | 129.4 | 101.2 | – | – | – | – | – | – |
| saxes | 100% | 111.1 | 76.7 | 69.8 | – | – | – | – | – | – |
| saxon-js-2 | 100% | – | – | – | 25.7 | 25.6 | 3.9 | – | 813 | 813 |
| saxon-js-3 | 100% | – | – | – | 25.5 | 25.5 | 3.9 | – | 813 | 813 |
| stax-xml | 100% | 178.7 | 121.0 | 84.2 | – | – | – | 44.0 | – | – |
| txml | 100% | – | – | – | 90.2 | – | – | – | 330 | – |
| @xmldom/xmldom | 100% | – | – | – | 16.0 | – | – | – | 1435 | – |

<details><summary>Raw measurements</summary>

Times here cover every document the workload reads, including those a library throws on or reads wrongly.

| Library | Workload | Best ms | Median ms | Noise | Threw on | Wrong output | Count differs | ns/event | Retained MB |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| exemplar 0.4.0 | walk | 203 | 207 | 2.6% | 0 of 1 | 0 | n/a | 78 | n/a |
| htmlparser2 12.0.0 | walk | 518 | 520 | 0.4% | 0 of 1 | 0 | n/a | 199 | n/a |
| sax 1.6.1 | walk | 1274 | 1437 | 23.0% | 0 of 1 | 0 | n/a | 490 | n/a |
| saxen 11.2.0 | walk | 187 | 188 | 1.9% | 0 of 1 | 0 | n/a | 72 | n/a |
| saxes 6.0.0 | walk | 555 | 566 | 17.8% | 0 of 1 | 0 | n/a | 213 | n/a |
| stax-xml 1.1.2 | walk | 345 | 348 | 3.2% | 0 of 1 | 0 | n/a | 133 | n/a |
| exemplar 0.4.0 | read | 294 | 310 | 5.8% | 0 of 1 | 0 | 0 | 113 | n/a |
| htmlparser2 12.0.0 | read | 626 | 630 | 22.9% | 0 of 1 | 0 | 0 | 241 | n/a |
| sax 1.6.1 | read | 1412 | 1493 | 6.7% | 0 of 1 | 0 | 0 | 543 | n/a |
| saxen 11.2.0 | read | 477 | 478 | 1.4% | 0 of 1 | 0 | 0 | 183 | n/a |
| saxes 6.0.0 | read | 804 | 923 | 16.6% | 0 of 1 | 0 | 0 | 309 | n/a |
| stax-xml 1.1.2 | read | 510 | 559 | 10.7% | 0 of 1 | 0 | 0 | 196 | n/a |
| exemplar 0.4.0 | tree | 663 | 666 | 1.6% | 0 of 1 | 0 | n/a | 255 | 596 |
| fast-xml-parser 5.11.2 | tree | 2346 | 2360 | 0.8% | 0 of 1 | 0 | n/a | 902 | 400 |
| libxmljs2 0.37.0 | tree | 333 | 338 | 3.9% | 0 of 1 | 0 | n/a | 128 | 614 |
| saxon-js-2 2.7.0 | tree | 2396 | 2416 | 1.3% | 0 of 1 | 0 | n/a | 921 | 813 |
| saxon-js-3 3.0.0-beta2 | tree | 2416 | 2446 | 1.9% | 0 of 1 | 0 | n/a | 929 | 813 |
| txml 6.0.3 | tree | 684 | 686 | 2.2% | 0 of 1 | 0 | n/a | 263 | 330 |
| @xmldom/xmldom 0.9.12 | tree | 3863 | 3864 | 2.0% | 0 of 1 | 0 | n/a | 1485 | 1435 |
| exemplar 0.4.0 | xdm | 609 | 612 | 2.0% | 0 of 1 | 0 | n/a | 234 | 172 |
| saxon-js-2 2.7.0 | xdm | 2406 | 2487 | 5.5% | 0 of 1 | 0 | n/a | 925 | 813 |
| saxon-js-3 3.0.0-beta2 | xdm | 2415 | 2452 | 1.7% | 0 of 1 | 0 | n/a | 929 | 813 |
| exemplar 0.4.0 | xpath | 499 | 502 | 2.1% | 0 of 1 | 0 | 0 | 192 | n/a |
| saxon-js-2 2.7.0 | xpath | 15618 | 15692 | 1.0% | 0 of 1 | 0 | 0 | 6006 | n/a |
| saxon-js-3 3.0.0-beta2 | xpath | 15803 | 15821 | 0.1% | 0 of 1 | 0 | 0 | 6077 | n/a |
| exemplar 0.4.0 | stream | 404 | 407 | 1.2% | 0 of 1 | 0 | 0 | 155 | n/a |
| htmlparser2 12.0.0 | stream | 666 | 672 | 1.4% | 0 of 1 | 0 | 0 | 256 | n/a |
| sax 1.6.1 | stream | 1379 | 1406 | 2.5% | 0 of 1 | 0 | 0 | 530 | n/a |
| saxen 11.2.0 | stream | 610 | 610 | 0.1% | 0 of 1 | 0 | 0 | 234 | n/a |
| saxes 6.0.0 | stream | 884 | 884 | 1.6% | 0 of 1 | 0 | 0 | 340 | n/a |
| stax-xml 1.1.2 | stream | 732 | 766 | 4.9% | 0 of 1 | 0 | 0 | 282 | n/a |
| exemplar 0.4.0 | write | 520 | 524 | 1.5% | 0 of 1 | 0 | n/a | 200 | n/a |
| stax-xml 1.1.2 | write | 1403 | 1406 | 0.8% | 0 of 1 | 0 | n/a | 540 | n/a |

</details>

## How this was measured

- **Correct output only.** Before anything is timed, each library's output for every document is compared with exemplar's, which the differential tests check against libxml2. When reading, streaming and reading DTDs, what each library counts in a document while timed must also equal exemplar's count. A library is timed only on the documents it reads correctly.
- **Coverage.** A library that reads only part of a dataset correctly is timed on that part. From half of the data, by size, its speed is shown with ‡, and its bars are orange from 95% and red below. Under half, it is shown as FAILED: a part chosen by what the library can read says little about the dataset.
- **Rounds.** Every round runs in a fresh process after a warm-up pass, and the best of 3 rounds is reported.
- **No DTDs, but in `dtd`.** Every library, exemplar included, reads each document standalone: without its external DTD or external entities, which most of the libraries cannot read. Entities an internal subset declares are expanded. The `dtd` workload alone reads the DTD and entities each document refers to, from the files beside it.
- **Prepared data.** Each dataset holds only the documents the JDK's Xerces accepts, read as the benchmarks read them.
- **The full method** is in [benchmarking.md](../../../docs/benchmarking.md).
