# XSLT

[Overview](README.md) · [Reading and writing XML](reading.md) · [Building trees](trees.md) · [XPath](xpath.md) · **XSLT** · [Datasets](datasets.md) · [How we measure](method.md)

Measured on 2026-12-23 on AMD Ryzen 9 7900 12-Core Processor, 6 cores, 12 GB, linux x64, with Node 26.15.0, V8 14.6.202.34-node.58. exemplar at commit 4779f72. Each number is the best of 3 rounds.

This page compares XSLT 3.0 processors running real stylesheets over real documents. exemplar is timed through both its sync and its async API. Saxon-HE runs in Java and is shown as a reference.

‡ marks a library that read only part of a dataset correctly, and FAILED one that read less than half of it; – marks a test a library does not offer. [How we measure](method.md#reading-the-numbers) explains them.

## The libraries

| Library | Version | What is timed |
| --- | --- | --- |
| exemplar | 0.5.0 | XSLT 3.0, by `compile` and `transform` |
| exemplar (async) | 0.5.0 | XSLT 3.0, by `compileAsync` and `transformAsync` |
| Saxon-HE (Java) | 12.10 | XSLT 3.0 in Java, timed in its own JVM |
| Saxon-JS 2 | 2.7.0 | XSLT 3.0 for JavaScript |

## The stylesheets

The DocBook datasets run the DocBook project's own stylesheets, and the Oxygen user guide DITA-OT's. The others each have a stylesheet written for these tests in the way a publishing system would use XSLT: keys, accumulators, numbering and cross-references.

| Dataset | Stylesheet | What it does |
| --- | --- | --- |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | [docbook5.xsl](../stylesheets/docbook5.xsl) | DocBook 5 to HTML: a table of contents, numbered sections, figures, tables and examples, and cross-references that read the number of their target. |
| [PostgreSQL book](datasets.md#postgresql-book) | ` html/docbook.xsl ` of the DocBook XSL stylesheets | DocBook to one HTML page, by the stylesheets most DocBook publishing has used: XSLT 1.0, many small named templates, and text for each language read from files as it runs. |
| [OpenStack manuals](datasets.md#openstack-manuals) | ` html/docbook.xsl ` of the DocBook XSL stylesheets | DocBook to one HTML page, by the stylesheets most DocBook publishing has used: XSLT 1.0, many small named templates, and text for each language read from files as it runs. |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | ` plugins/org.dita.html5/xsl/dita2html5.xsl ` of the DITA Open Toolkit stylesheets | A DITA topic to an HTML5 page, by DITA-OT's own stylesheets: XSLT 3.0, templates that match on DITA's class attributes, modules imported by `plugin:` URIs through a catalog, and strings for each language read as it runs. |
| [XMark](datasets.md#xmark) | [xmark.xsl](../stylesheets/xmark.xsl) | The XMark auction site as an HTML catalogue: items, people and auctions, numbered and joined to one another through keys. |
| [Expat recordsets](datasets.md#expat-recordsets) | [rowset.xsl](../stylesheets/rowset.xsl) | A database rowset of newspaper advertisements as an HTML report: a summary for each day and salesperson, then every page with the advertisements placed on it. |

## Transforming to HTML

Each library runs the dataset's stylesheet over every document and serializes the result to a string by the HTML method.

![Transforming to HTML](charts/xslt-html.svg)

| Dataset | exemplar | exemplar (async) | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: | ---: |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 53.4 | 50.4 | 55.4 | 3.5 |
| [PostgreSQL book](datasets.md#postgresql-book) | 2.6 | 2.5 | 0.4 | FAILED |
| [OpenStack manuals](datasets.md#openstack-manuals) | 1.8 | 1.8 | 2.0 | FAILED |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 3.7 | 3.6 | 3.0 | FAILED |
| [XMark](datasets.md#xmark) | 43.1 | 42.3 | 44.4 | 2.8 |
| [Expat recordsets](datasets.md#expat-recordsets) | 15.0 | 14.8 | 16.9 | 0.5 |

## Transforming to XML

The same transforms, with the result serialized by the XML method.

![Transforming to XML](charts/xslt-xml.svg)

| Dataset | exemplar | exemplar (async) | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: | ---: |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 54.7 | 51.9 | 59.0 | 3.6 |
| [PostgreSQL book](datasets.md#postgresql-book) | 2.6 | 2.5 | 0.4 | FAILED |
| [OpenStack manuals](datasets.md#openstack-manuals) | 1.8 | 1.8 | 2.0 | FAILED |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 3.6 | 3.6 | 3.0 | FAILED |
| [XMark](datasets.md#xmark) | 46.6 | 45.8 | 48.5 | 3.0 |
| [Expat recordsets](datasets.md#expat-recordsets) | 15.3 | 15.2 | 17.2 | 0.5 |

## Compiling stylesheets

Each library compiles the dataset's stylesheet 10 times and runs each compiled stylesheet over a one-element document.

![Compiling stylesheets](charts/xslt-compile.svg)

| Dataset | exemplar | exemplar (async) | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: | ---: |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 234.6 | 235.3 | 89.3 | 1.7 |
| [PostgreSQL book](datasets.md#postgresql-book) | 8.8 | 8.9 | 5.3 | FAILED |
| [OpenStack manuals](datasets.md#openstack-manuals) | 8.6 | 8.6 | 5.3 | FAILED |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 21.9 | 21.7 | 11.6 | FAILED |
| [XMark](datasets.md#xmark) | 324.4 | 323.9 | 110.1 | 3.2 |
| [Expat recordsets](datasets.md#expat-recordsets) | 403.7 | 397.8 | 145.7 | 5.8 |

## How these tests work

- **Prepared first.** Each library parses every document into its own tree and compiles the stylesheet before timing. The test then transforms each document and serializes the result to a string, unindented. Each library is given the output method through its API, in place of the stylesheet's `xsl:output`.
- **Saxon-JS** compiles stylesheets only with its command-line compiler, which writes them as SEF files, or through `fn:transform`. The transforms run the SEF file its compiler wrote before timing; the compiling test goes through `fn:transform` with the stylesheet as text, which Saxon-JS does not cache.
- **exemplar** compiles with a new compiler each time in the compiling test, as a program compiling a stylesheet would.
- **Results are not compared** between libraries: processors may serialize the same result in different ways where XSLT leaves it open, and `generate-id()` gives different ids.
- **Compiling** runs from the first document of each dataset, as only the stylesheet matters.
- The rules every test follows are in [How we measure](method.md#the-rules-every-test-follows).

## Raw measurements

<details><summary>Times over every document, with errors and the spread between rounds</summary>

Times here cover every document the test reads, including those a library threw on or read wrongly. Noise is the difference between the slowest and fastest round, as a share of the fastest.

**`xslt-html`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs (simplified) | exemplar | 1734 | 1750 | 1.1% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | exemplar (async) | 1840 | 1842 | 0.3% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-HE (Java) | 1673 | 1692 | 1.7% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-JS 2 | 26452 | 26523 | 0.5% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 4760 | 4787 | 1.1% | 100% | 0 of 1 |
| PostgreSQL book | exemplar (async) | 4891 | 4919 | 0.8% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-HE (Java) | 27652 | 30504 | 17.5% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-JS 2 | 0 | 0 | 17.4% | 0% | 1 of 1 |
| OpenStack manuals | exemplar | 3558 | 3586 | 1.4% | 100% | 0 of 966 |
| OpenStack manuals | exemplar (async) | 3676 | 3686 | 1.5% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-HE (Java) | 3241 | 3259 | 2.3% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-JS 2 | 5 | 5 | 6.2% | 0% | 966 of 966 |
| Oxygen XML user guide | exemplar | 6739 | 6774 | 0.9% | 100% | 0 of 2,058 |
| Oxygen XML user guide | exemplar (async) | 6935 | 6992 | 2.4% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-HE (Java) | 8277 | 8394 | 3.1% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-JS 2 | 10 | 10 | 6.3% | 0% | 2,058 of 2,058 |
| XMark | exemplar | 2704 | 2726 | 28.8% | 100% | 0 of 1 |
| XMark | exemplar (async) | 2753 | 2800 | 21.2% | 100% | 0 of 1 |
| XMark | Saxon-HE (Java) | 2623 | 2654 | 7.7% | 100% | 0 of 1 |
| XMark | Saxon-JS 2 | 41429 | 41931 | 1.3% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 4395 | 4424 | 1.1% | 100% | 0 of 2 |
| Expat recordsets | exemplar (async) | 4462 | 4499 | 1.1% | 100% | 0 of 2 |
| Expat recordsets | Saxon-HE (Java) | 3912 | 3970 | 3.2% | 100% | 0 of 2 |
| Expat recordsets | Saxon-JS 2 | 145463 | 161435 | 27.7% | 100% | 0 of 2 |

**`xslt-xml`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs (simplified) | exemplar | 1694 | 1694 | 0.1% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | exemplar (async) | 1784 | 1801 | 1.7% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-HE (Java) | 1569 | 1595 | 2.0% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-JS 2 | 25926 | 26057 | 1.1% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 4768 | 4815 | 1.5% | 100% | 0 of 1 |
| PostgreSQL book | exemplar (async) | 4930 | 4931 | 0.2% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-HE (Java) | 27487 | 28034 | 25.1% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-JS 2 | 0 | 0 | 2.0% | 0% | 1 of 1 |
| OpenStack manuals | exemplar | 3563 | 3588 | 3.7% | 100% | 0 of 966 |
| OpenStack manuals | exemplar (async) | 3699 | 3706 | 0.4% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-HE (Java) | 3188 | 3287 | 3.5% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-JS 2 | 5 | 5 | 9.3% | 0% | 966 of 966 |
| Oxygen XML user guide | exemplar | 6846 | 6892 | 1.7% | 100% | 0 of 2,058 |
| Oxygen XML user guide | exemplar (async) | 6998 | 7018 | 0.4% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-HE (Java) | 8196 | 8218 | 0.5% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-JS 2 | 10 | 10 | 2.8% | 0% | 2,058 of 2,058 |
| XMark | exemplar | 2503 | 2521 | 1.7% | 100% | 0 of 1 |
| XMark | exemplar (async) | 2542 | 2563 | 0.9% | 100% | 0 of 1 |
| XMark | Saxon-HE (Java) | 2403 | 2403 | 0.9% | 100% | 0 of 1 |
| XMark | Saxon-JS 2 | 38963 | 39387 | 1.1% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 4311 | 4335 | 1.4% | 100% | 0 of 2 |
| Expat recordsets | exemplar (async) | 4354 | 4382 | 1.1% | 100% | 0 of 2 |
| Expat recordsets | Saxon-HE (Java) | 3834 | 3848 | 0.8% | 100% | 0 of 2 |
| Expat recordsets | Saxon-JS 2 | 139573 | 140692 | 27.8% | 100% | 0 of 2 |

**`xslt-compile`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs (simplified) | exemplar | 43 | 43 | 2.3% | 100% | 0 of 1 |
| FreeBSD docs (simplified) | exemplar (async) | 42 | 43 | 2.9% | 100% | 0 of 1 |
| FreeBSD docs (simplified) | Saxon-HE (Java) | 112 | 112 | 1.4% | 100% | 0 of 1 |
| FreeBSD docs (simplified) | Saxon-JS 2 | 5752 | 5799 | 1.0% | 100% | 0 of 1 |
| PostgreSQL book | exemplar | 1130 | 1132 | 0.5% | 100% | 0 of 1 |
| PostgreSQL book | exemplar (async) | 1130 | 1137 | 1.2% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-HE (Java) | 1900 | 1949 | 3.9% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-JS 2 | 147 | 147 | 0.8% | 0% | 1 of 1 |
| OpenStack manuals | exemplar | 1157 | 1171 | 1.5% | 100% | 0 of 1 |
| OpenStack manuals | exemplar (async) | 1163 | 1165 | 0.8% | 100% | 0 of 1 |
| OpenStack manuals | Saxon-HE (Java) | 1873 | 1949 | 11.1% | 100% | 0 of 1 |
| OpenStack manuals | Saxon-JS 2 | 143 | 148 | 3.3% | 0% | 1 of 1 |
| Oxygen XML user guide | exemplar | 457 | 464 | 1.5% | 100% | 0 of 1 |
| Oxygen XML user guide | exemplar (async) | 460 | 466 | 1.7% | 100% | 0 of 1 |
| Oxygen XML user guide | Saxon-HE (Java) | 866 | 875 | 1.1% | 100% | 0 of 1 |
| Oxygen XML user guide | Saxon-JS 2 | 12 | 13 | 5.1% | 0% | 1 of 1 |
| XMark | exemplar | 31 | 31 | 2.2% | 100% | 0 of 1 |
| XMark | exemplar (async) | 31 | 31 | 2.9% | 100% | 0 of 1 |
| XMark | Saxon-HE (Java) | 91 | 92 | 5.2% | 100% | 0 of 1 |
| XMark | Saxon-JS 2 | 3078 | 3124 | 2.0% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 25 | 25 | 1.6% | 100% | 0 of 1 |
| Expat recordsets | exemplar (async) | 25 | 25 | 1.1% | 100% | 0 of 1 |
| Expat recordsets | Saxon-HE (Java) | 69 | 70 | 2.8% | 100% | 0 of 1 |
| Expat recordsets | Saxon-JS 2 | 1739 | 1779 | 2.9% | 100% | 0 of 1 |

</details>
