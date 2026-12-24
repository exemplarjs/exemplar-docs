# Reading and writing XML

[Overview](README.md) · **Reading and writing XML** · [Building trees](trees.md) · [XPath](xpath.md) · [XSLT](xslt.md) · [Datasets](datasets.md) · [How we measure](method.md)

Measured on 2026-12-23 on AMD Ryzen 9 7900 12-Core Processor, 6 cores, 12 GB, linux x64, with Node 26.15.0, V8 14.6.202.34-node.58. exemplar at commit 4779f72. Each number is the best of 3 rounds.

This page compares streaming parsers: libraries that report a document as they parse it, without building a tree. exemplar is timed through its cursor, its pull API. The DTD test also times libxmljs4, the one other library here that reads DTDs.

‡ marks a library that read only part of a dataset correctly, and FAILED one that read less than half of it; – marks a test a library does not offer. [How we measure](method.md#reading-the-numbers) explains them.

## The libraries

| Library | Version | What is timed |
| --- | --- | --- |
| exemplar | 0.5.0 | Pull parser: the cursor |
| htmlparser2 | 12.0.0 | Push parser, run in XML mode |
| libxmljs4 | 2.1.0 | Node bindings for libxml2, the C library; DTD test only |
| sax | 1.6.1 | Push parser |
| saxen | 12.0.1 | Push parser |
| saxes | 6.0.0 | Push parser |
| stax-xml | 1.1.3 | Pull parser, with a writer |

## Reading a document in memory

Each library reads every element name, attribute name and value, and all text, fully decoded, from a document whose bytes are already in memory.

![Reading a document in memory](charts/read.svg)

| Dataset | exemplar | htmlparser2 | sax | saxen | saxes | stax-xml |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 110.1 | FAILED | FAILED | FAILED | FAILED | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 262.6 | 173.4 | 55.0 | 264.8 | 167.5 | 159.9 |
| [PostgreSQL book](datasets.md#postgresql-book) | 223.6 | 129.0 | 51.7 | 154.5 | 126.2 | 144.8 |
| [OpenStack manuals](datasets.md#openstack-manuals) | 157.8 | 159.4 ‡ | 53.9 ‡ | 203.5 ‡ | 168.2 | 158.4 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 208.0 | 132.2 | 52.2 | 166.0 | 125.9 | 143.8 |
| [XMark](datasets.md#xmark) | 318.2 | 148.3 | 72.3 | 261.4 | 155.3 | 179.3 |
| [Expat recordsets](datasets.md#expat-recordsets) | 106.4 | 74.0 | 27.7 | 89.2 | 85.8 | 85.9 |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 144.5 | 100.0 | 44.9 | 119.8 | 83.4 | 96.6 |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 160.3 | 95.5 | 45.0 | 123.1 | 83.9 | 99.9 |

## Streaming from a file

The same reading, from a file read in 64 KB chunks. Each library decodes the bytes itself.

![Streaming from a file](charts/stream.svg)

| Dataset | exemplar | htmlparser2 | sax | saxen | saxes | stax-xml |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 80.8 | FAILED | FAILED | FAILED | FAILED | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 171.9 | 150.9 | 52.1 ‡ | 141.8 | 150.2 | 109.4 |
| [PostgreSQL book](datasets.md#postgresql-book) | 184.9 | 149.8 | 56.4 | 187.4 | 148.4 | 110.9 |
| [OpenStack manuals](datasets.md#openstack-manuals) | 65.9 | 74.9 ‡ | 36.9 ‡ | 68.1 ‡ | 72.3 | 59.4 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 105.4 | 86.0 | 43.0 | 94.4 | 83.3 | 78.3 |
| [XMark](datasets.md#xmark) | 284.3 | 162.4 | 77.8 | 240.1 | 164.2 | 133.4 |
| [Expat recordsets](datasets.md#expat-recordsets) | 98.1 | 99.9 | 31.7 | 87.1 | 89.2 | 90.6 |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 128.0 | 105.3 | 48.0 | 116.0 | 86.3 | 81.7 |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 145.1 | 101.0 | 48.4 | 118.5 | 88.9 | 84.4 |

## Many small documents

The same reading, over only the documents of 2–20 KB in a dataset. With small documents, the fixed cost of starting each parse counts for more.

![Many small documents](charts/small.svg)

| Dataset | exemplar | htmlparser2 | sax | saxen | saxes | stax-xml |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 82.7 | FAILED | FAILED | FAILED | FAILED | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 160.1 | 169.9 | 55.8 | 197.5 | 157.8 | 148.3 |
| [OpenStack manuals](datasets.md#openstack-manuals) | 185.8 | 156.2 ‡ | 58.5 ‡ | 188.5 ‡ | 170.7 | 159.7 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 202.5 | 130.4 | 53.6 | 157.4 | 124.5 | 151.0 |

## Reading a large DTD

Each library reads a one-element document whose DTD is DocBook 5.0 with its entity sets: 2.3 MB of declarations, read from files. Nearly all the time goes to the DTD, and the speed counts the DTD's bytes with the document's.

![Reading a large DTD](charts/dtd.svg)

| Dataset | exemplar | libxmljs4 |
| --- | ---: | ---: |
| [DocBook DTD with entity sets](datasets.md#docbook-dtd-with-entity-sets) | 140.9 | 70.4 |

## Writing XML

Each library writes a document out as text, to a string, from its own events, read before timing.

![Writing XML](charts/write.svg)

| Dataset | exemplar | stax-xml |
| --- | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 149.9 | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 161.9 | 58.8 |
| [PostgreSQL book](datasets.md#postgresql-book) | 145.5 | 64.6 |
| [OpenStack manuals](datasets.md#openstack-manuals) | 134.4 | 98.6 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 163.1 | 125.0 |
| [XMark](datasets.md#xmark) | 186.9 | 61.7 |
| [Expat recordsets](datasets.md#expat-recordsets) | 129.5 | 50.4 |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 96.4 | 44.5 |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 114.0 | 41.4 |

## How these tests work

- **What is read.** Every element's local name, every attribute's local name and value, text and CDATA inside the root element, and processing instructions. Namespace declarations are left out. Each library adds up the lengths of what it read, and its total must equal exemplar's, or the document counts as read wrongly.
- **Input.** For reading from memory and for small documents, every library starts from the document's bytes, already in memory: exemplar and stax-xml parse them, and the push parsers, which take only strings, decode them with `TextDecoder` inside the timing, as a program that has read a file must. For streaming, every library reads the file as Node streams it, in 64 KB chunks: exemplar through its async reader, as its guide reads files, stax-xml through its async reader, and the push parsers, which take strings, through each chunk decoded by the encoding the document declares.
- **Settings.** Each library runs with its own defaults, except where they would give wrong data, and with namespace processing on wherever it has it, as exemplar does by default. htmlparser2 has no namespace processing. sax runs in strict mode and stax-xml in document mode.
- **Small documents** come from the datasets that have many of them: the FreeBSD documentation and the OpenStack manuals.
- **The DTD test** reads the DTD and its entity files from beside the document. exemplar reads through its cursor with a file resolver, under its default limits. libxmljs4 reads through `parseXml` with DTD loading on, which builds a tree, as its SAX parser does not read DTDs; a tree of one element costs next to nothing beside the DTD. The document is read 20 times, as separate copies, so that V8 has the parses it needs to optimize.
- **Writing** times exemplar's event writer and stax-xml's writer, each writing the events its own reader gave.
- The rules every test follows are in [How we measure](method.md#the-rules-every-test-follows).

## Raw measurements

<details><summary>Times over every document, with errors and the spread between rounds</summary>

Times here cover every document the test reads, including those a library threw on or read wrongly. Noise is the difference between the slowest and fastest round, as a share of the fastest.

**`read`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs | exemplar | 369 | 371 | 2.7% | 100% | 0 of 1,823 |
| FreeBSD docs | htmlparser2 | 255 | 256 | 0.3% | <1% | 0 of 1,823 |
| FreeBSD docs | sax | 369 | 371 | 1.1% | <1% | 1,564 of 1,823 |
| FreeBSD docs | saxen | 203 | 205 | 1.7% | <1% | 0 of 1,823 |
| FreeBSD docs | saxes | 141 | 142 | 7.8% | 40% | 1,564 of 1,823 |
| FreeBSD docs | stax-xml | 161 | 162 | 0.7% | 40% | 1,564 of 1,823 |
| FreeBSD docs (simplified) | exemplar | 353 | 357 | 1.5% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | htmlparser2 | 534 | 544 | 2.1% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | sax | 1684 | 1692 | 0.6% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | saxen | 350 | 357 | 2.8% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | saxes | 553 | 561 | 1.7% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | stax-xml | 580 | 581 | 3.9% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 54 | 56 | 3.0% | 100% | 0 of 1 |
| PostgreSQL book | htmlparser2 | 94 | 94 | 0.9% | 100% | 0 of 1 |
| PostgreSQL book | sax | 235 | 237 | 1.3% | 100% | 0 of 1 |
| PostgreSQL book | saxen | 79 | 80 | 1.4% | 100% | 0 of 1 |
| PostgreSQL book | saxes | 96 | 96 | 1.4% | 100% | 0 of 1 |
| PostgreSQL book | stax-xml | 84 | 84 | 0.5% | 100% | 0 of 1 |
| OpenStack manuals | exemplar | 41 | 42 | 1.5% | 100% | 0 of 966 |
| OpenStack manuals | htmlparser2 | 41 | 41 | 4.3% | 98% | 0 of 966 |
| OpenStack manuals | sax | 120 | 122 | 2.1% | 98% | 0 of 966 |
| OpenStack manuals | saxen | 33 | 33 | 1.1% | 97% | 0 of 966 |
| OpenStack manuals | saxes | 39 | 39 | 1.0% | 100% | 0 of 966 |
| OpenStack manuals | stax-xml | 41 | 41 | 4.7% | 100% | 0 of 966 |
| Oxygen XML user guide | exemplar | 120 | 122 | 3.9% | 100% | 0 of 2,058 |
| Oxygen XML user guide | htmlparser2 | 189 | 190 | 0.9% | 100% | 0 of 2,058 |
| Oxygen XML user guide | sax | 478 | 479 | 0.3% | 100% | 0 of 2,058 |
| Oxygen XML user guide | saxen | 151 | 151 | 1.0% | 100% | 0 of 2,058 |
| Oxygen XML user guide | saxes | 198 | 202 | 2.6% | 100% | 0 of 2,058 |
| Oxygen XML user guide | stax-xml | 174 | 174 | 1.5% | 100% | 0 of 2,058 |
| XMark | exemplar | 366 | 369 | 2.8% | 100% | 0 of 1 |
| XMark | htmlparser2 | 786 | 797 | 2.3% | 100% | 0 of 1 |
| XMark | sax | 1612 | 1634 | 3.3% | 100% | 0 of 1 |
| XMark | saxen | 446 | 453 | 2.4% | 100% | 0 of 1 |
| XMark | saxes | 750 | 757 | 0.9% | 100% | 0 of 1 |
| XMark | stax-xml | 650 | 654 | 1.1% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 620 | 621 | 0.7% | 100% | 0 of 2 |
| Expat recordsets | htmlparser2 | 891 | 895 | 0.4% | 100% | 0 of 2 |
| Expat recordsets | sax | 2386 | 2395 | 1.2% | 100% | 0 of 2 |
| Expat recordsets | saxen | 740 | 745 | 0.9% | 100% | 0 of 2 |
| Expat recordsets | saxes | 769 | 781 | 1.7% | 100% | 0 of 2 |
| Expat recordsets | stax-xml | 768 | 776 | 2.4% | 100% | 0 of 2 |
| Synthetic, 100 K elements | exemplar | 43 | 43 | 1.8% | 100% | 0 of 1 |
| Synthetic, 100 K elements | htmlparser2 | 62 | 62 | 2.1% | 100% | 0 of 1 |
| Synthetic, 100 K elements | sax | 137 | 138 | 1.2% | 100% | 0 of 1 |
| Synthetic, 100 K elements | saxen | 51 | 52 | 2.1% | 100% | 0 of 1 |
| Synthetic, 100 K elements | saxes | 74 | 75 | 2.1% | 100% | 0 of 1 |
| Synthetic, 100 K elements | stax-xml | 64 | 64 | 0.2% | 100% | 0 of 1 |
| Synthetic, 1 M elements | exemplar | 385 | 389 | 1.8% | 100% | 0 of 1 |
| Synthetic, 1 M elements | htmlparser2 | 646 | 656 | 2.4% | 100% | 0 of 1 |
| Synthetic, 1 M elements | sax | 1372 | 1379 | 1.5% | 100% | 0 of 1 |
| Synthetic, 1 M elements | saxen | 501 | 508 | 2.5% | 100% | 0 of 1 |
| Synthetic, 1 M elements | saxes | 735 | 738 | 1.7% | 100% | 0 of 1 |
| Synthetic, 1 M elements | stax-xml | 617 | 624 | 1.0% | 100% | 0 of 1 |

**`stream`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs | exemplar | 503 | 504 | 1.1% | 100% | 0 of 1,823 |
| FreeBSD docs | htmlparser2 | 336 | 338 | 0.6% | <1% | 0 of 1,823 |
| FreeBSD docs | sax | 472 | 477 | 1.1% | <1% | 1,564 of 1,823 |
| FreeBSD docs | saxen | 325 | 329 | 1.7% | <1% | 0 of 1,823 |
| FreeBSD docs | saxes | 241 | 242 | 1.2% | 40% | 1,564 of 1,823 |
| FreeBSD docs | stax-xml | 301 | 302 | 1.3% | 40% | 1,564 of 1,823 |
| FreeBSD docs (simplified) | exemplar | 540 | 544 | 2.0% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | htmlparser2 | 615 | 630 | 4.9% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | sax | 1742 | 1749 | 3.0% | 97% | 1 of 1,715 |
| FreeBSD docs (simplified) | saxen | 654 | 659 | 1.5% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | saxes | 617 | 624 | 2.2% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | stax-xml | 847 | 848 | 0.6% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 66 | 67 | 2.8% | 100% | 0 of 1 |
| PostgreSQL book | htmlparser2 | 81 | 81 | 0.4% | 100% | 0 of 1 |
| PostgreSQL book | sax | 216 | 216 | 2.1% | 100% | 0 of 1 |
| PostgreSQL book | saxen | 65 | 65 | 8.5% | 100% | 0 of 1 |
| PostgreSQL book | saxes | 82 | 83 | 2.1% | 100% | 0 of 1 |
| PostgreSQL book | stax-xml | 110 | 110 | 0.5% | 100% | 0 of 1 |
| OpenStack manuals | exemplar | 99 | 100 | 1.1% | 100% | 0 of 966 |
| OpenStack manuals | htmlparser2 | 86 | 89 | 3.7% | 98% | 0 of 966 |
| OpenStack manuals | sax | 175 | 177 | 15.5% | 98% | 0 of 966 |
| OpenStack manuals | saxen | 95 | 95 | 3.4% | 97% | 0 of 966 |
| OpenStack manuals | saxes | 90 | 90 | 3.1% | 100% | 0 of 966 |
| OpenStack manuals | stax-xml | 109 | 110 | 1.7% | 100% | 0 of 966 |
| Oxygen XML user guide | exemplar | 237 | 239 | 1.0% | 100% | 0 of 2,058 |
| Oxygen XML user guide | htmlparser2 | 291 | 294 | 2.1% | 100% | 0 of 2,058 |
| Oxygen XML user guide | sax | 581 | 587 | 5.0% | 100% | 0 of 2,058 |
| Oxygen XML user guide | saxen | 265 | 266 | 1.5% | 100% | 0 of 2,058 |
| Oxygen XML user guide | saxes | 300 | 303 | 2.0% | 100% | 0 of 2,058 |
| Oxygen XML user guide | stax-xml | 319 | 320 | 1.5% | 100% | 0 of 2,058 |
| XMark | exemplar | 410 | 412 | 3.8% | 100% | 0 of 1 |
| XMark | htmlparser2 | 718 | 720 | 6.0% | 100% | 0 of 1 |
| XMark | sax | 1497 | 1515 | 2.9% | 100% | 0 of 1 |
| XMark | saxen | 485 | 490 | 1.3% | 100% | 0 of 1 |
| XMark | saxes | 710 | 718 | 2.3% | 100% | 0 of 1 |
| XMark | stax-xml | 873 | 881 | 3.3% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 672 | 673 | 0.6% | 100% | 0 of 2 |
| Expat recordsets | htmlparser2 | 661 | 661 | 0.3% | 100% | 0 of 2 |
| Expat recordsets | sax | 2083 | 2089 | 0.7% | 100% | 0 of 2 |
| Expat recordsets | saxen | 758 | 795 | 15.8% | 100% | 0 of 2 |
| Expat recordsets | saxes | 740 | 747 | 3.3% | 100% | 0 of 2 |
| Expat recordsets | stax-xml | 728 | 731 | 0.4% | 100% | 0 of 2 |
| Synthetic, 100 K elements | exemplar | 48 | 49 | 5.0% | 100% | 0 of 1 |
| Synthetic, 100 K elements | htmlparser2 | 59 | 59 | 2.8% | 100% | 0 of 1 |
| Synthetic, 100 K elements | sax | 129 | 130 | 4.9% | 100% | 0 of 1 |
| Synthetic, 100 K elements | saxen | 53 | 55 | 6.5% | 100% | 0 of 1 |
| Synthetic, 100 K elements | saxes | 71 | 72 | 2.1% | 100% | 0 of 1 |
| Synthetic, 100 K elements | stax-xml | 76 | 80 | 21.8% | 100% | 0 of 1 |
| Synthetic, 1 M elements | exemplar | 425 | 427 | 2.5% | 100% | 0 of 1 |
| Synthetic, 1 M elements | htmlparser2 | 611 | 613 | 0.3% | 100% | 0 of 1 |
| Synthetic, 1 M elements | sax | 1274 | 1289 | 3.1% | 100% | 0 of 1 |
| Synthetic, 1 M elements | saxen | 520 | 523 | 0.6% | 100% | 0 of 1 |
| Synthetic, 1 M elements | saxes | 694 | 696 | 0.7% | 100% | 0 of 1 |
| Synthetic, 1 M elements | stax-xml | 731 | 740 | 2.1% | 100% | 0 of 1 |

**`small`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs | exemplar | 86 | 86 | 1.1% | 100% | 0 of 986 |
| FreeBSD docs | htmlparser2 | 44 | 44 | 1.8% | <1% | 0 of 986 |
| FreeBSD docs | sax | 32 | 33 | 0.8% | <1% | 900 of 986 |
| FreeBSD docs | saxen | 38 | 38 | 1.3% | <1% | 0 of 986 |
| FreeBSD docs | saxes | 17 | 17 | 0.2% | 11% | 900 of 986 |
| FreeBSD docs | stax-xml | 20 | 21 | 3.2% | 11% | 900 of 986 |
| FreeBSD docs (simplified) | exemplar | 40 | 40 | 5.1% | 100% | 0 of 867 |
| FreeBSD docs (simplified) | htmlparser2 | 37 | 37 | 0.6% | 100% | 0 of 867 |
| FreeBSD docs (simplified) | sax | 113 | 113 | 1.4% | 100% | 0 of 867 |
| FreeBSD docs (simplified) | saxen | 32 | 33 | 2.8% | 100% | 0 of 867 |
| FreeBSD docs (simplified) | saxes | 40 | 40 | 0.9% | 100% | 0 of 867 |
| FreeBSD docs (simplified) | stax-xml | 43 | 43 | 0.7% | 100% | 0 of 867 |
| OpenStack manuals | exemplar | 16 | 17 | 6.0% | 100% | 0 of 504 |
| OpenStack manuals | htmlparser2 | 20 | 20 | 27.3% | 99% | 0 of 504 |
| OpenStack manuals | sax | 52 | 52 | 3.4% | 99% | 0 of 504 |
| OpenStack manuals | saxen | 16 | 17 | 9.4% | 99% | 0 of 504 |
| OpenStack manuals | saxes | 18 | 18 | 1.3% | 100% | 0 of 504 |
| OpenStack manuals | stax-xml | 19 | 19 | 2.3% | 100% | 0 of 504 |
| Oxygen XML user guide | exemplar | 77 | 78 | 3.5% | 100% | 0 of 1,825 |
| Oxygen XML user guide | htmlparser2 | 120 | 123 | 3.3% | 100% | 0 of 1,825 |
| Oxygen XML user guide | sax | 292 | 296 | 2.1% | 100% | 0 of 1,825 |
| Oxygen XML user guide | saxen | 99 | 100 | 0.4% | 100% | 0 of 1,825 |
| Oxygen XML user guide | saxes | 126 | 126 | 1.1% | 100% | 0 of 1,825 |
| Oxygen XML user guide | stax-xml | 104 | 105 | 2.5% | 100% | 0 of 1,825 |

**`dtd`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| DocBook DTD with entity sets | exemplar | 328 | 328 | 0.0% | 100% | 0 of 20 |
| DocBook DTD with entity sets | libxmljs4 | 656 | 661 | 11.8% | 100% | 0 of 20 |

**`write`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs | exemplar | 271 | 274 | 1.5% | 100% | 0 of 1,823 |
| FreeBSD docs | stax-xml | 303 | 317 | 4.6% | 33% | 1,704 of 1,823 |
| FreeBSD docs (simplified) | exemplar | 573 | 575 | 1.9% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | stax-xml | 1576 | 1584 | 0.9% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 84 | 84 | 1.6% | 100% | 0 of 1 |
| PostgreSQL book | stax-xml | 188 | 190 | 3.6% | 100% | 0 of 1 |
| OpenStack manuals | exemplar | 48 | 49 | 1.3% | 100% | 0 of 966 |
| OpenStack manuals | stax-xml | 66 | 67 | 2.0% | 100% | 0 of 966 |
| Oxygen XML user guide | exemplar | 153 | 154 | 1.2% | 100% | 0 of 2,058 |
| Oxygen XML user guide | stax-xml | 200 | 201 | 2.1% | 100% | 0 of 2,058 |
| XMark | exemplar | 624 | 632 | 2.5% | 100% | 0 of 1 |
| XMark | stax-xml | 1889 | 1909 | 1.6% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 510 | 513 | 1.8% | 100% | 0 of 2 |
| Expat recordsets | stax-xml | 1310 | 1312 | 2.8% | 100% | 0 of 2 |
| Synthetic, 100 K elements | exemplar | 64 | 64 | 1.7% | 100% | 0 of 1 |
| Synthetic, 100 K elements | stax-xml | 138 | 143 | 5.8% | 100% | 0 of 1 |
| Synthetic, 1 M elements | exemplar | 541 | 543 | 1.1% | 100% | 0 of 1 |
| Synthetic, 1 M elements | stax-xml | 1492 | 1516 | 3.1% | 100% | 0 of 1 |

</details>
