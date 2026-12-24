# Datasets

[Overview](README.md) · [Reading and writing XML](reading.md) · [Building trees](trees.md) · [XPath](xpath.md) · [XSLT](xslt.md) · **Datasets** · [How we measure](method.md)

Measured on 2026-12-23 on AMD Ryzen 9 7900 12-Core Processor, 6 cores, 12 GB, linux x64, with Node 26.15.0, V8 14.6.202.34-node.58. exemplar at commit 4779f72. Each number is the best of 3 rounds.

Every test reads one or more of these datasets. Most are real documents published under open licenses: technical documentation, a book and database exports. XMark is the standard XML benchmark, and the synthetic documents check that speed holds up as documents grow.

## How datasets are prepared

Every file of a dataset is pinned by its hash, or built from files that are. The JDK's Xerces parser then reads every document the way the benchmarks do. Only the documents it accepts, and reads as exemplar does, are used. The others are counted as left out in preparation.

## The datasets

| Dataset | What it is | Documents | MB | Used on |
| --- | --- | ---: | ---: | --- |
| [FreeBSD docs](#freebsd-docs) | The FreeBSD documentation as published: technical writing in DocBook 5, with DOCTYPEs, internal subsets and eight encodings. Most parsers cannot read all of it. | 1,823 | 40.5 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md) |
| [FreeBSD docs (simplified)](#freebsd-docs-simplified) | The same FreeBSD documents rewritten as plain XML, so that every library reads the same content. | 1,715 | 92.6 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md) |
| [PostgreSQL book](#postgresql-book) | The whole PostgreSQL manual as one large DocBook 4.5 document, without namespaces. | 1 | 12.2 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md) |
| [OpenStack manuals](#openstack-manuals) | Many small DocBook 5 documents from the OpenStack manuals. | 966 | 6.5 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md) |
| [Oxygen XML user guide](#oxygen-xml-user-guide) | About two thousand DITA topics of the Oxygen XML Editor user guide, as DITA Open Toolkit hands them to its HTML5 stylesheets. | 2,058 | 25.0 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md) |
| [XMark](#xmark) | XMark, the standard XML benchmark: one large generated document describing an auction site. | 1 | 116.5 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md) |
| [Expat recordsets](#expat-recordsets) | Two large database recordsets from Expat's test files: long runs of rows that keep their fields in attributes. | 2 | 66.0 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md) |
| [DocBook DTD with entity sets](#docbook-dtd-with-entity-sets) | Twenty copies of a one-element document with a large, real DTD: DocBook 5.0 with its entity sets. | 20 | 46.2 | [Reading and writing XML](reading.md) |
| [Synthetic, 100 K elements](#synthetic-100-k-elements) | A generated document shaped like technical documentation. The series runs at two sizes, and a library whose speed drops as documents grow shows it here. | 1 | 6.2 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md) |
| [Synthetic, 1 M elements](#synthetic-1-m-elements) | A generated document shaped like technical documentation. The series runs at two sizes, and a library whose speed drops as documents grow shows it here. | 1 | 61.7 | [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md) |

## FreeBSD docs

The FreeBSD documentation as published: technical writing in DocBook 5, with DOCTYPEs, internal subsets and eight encodings. Most parsers cannot read all of it.

- Every document of the FreeBSD documentation at release 12.2.0, from a few hundred bytes to several megabytes.
- Eight encodings, Japanese in EUC-JP among them, and internal subsets that declare entities.
- Line endings are turned from LF into CRLF, so that every parser has to normalize them.
- Read without the DocBook and FreeBSD DTDs, as every dataset is. A reference to an entity that only those DTDs declare, such as `&os;`, is not expanded; where that makes a document malformed, preparation leaves the document out.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 1,823 | 40.5 MB | 741 | release/12.2.0 (6525fd04), LF turned into CRLF | FreeBSD Documentation License |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| fast-xml-parser | 19% | 121 | 711 |
| htmlparser2 | <1% | 0 | 1,817 |
| libxmljs4 | 84% | 511 | 1 |
| sax | <1% | 1,564 | 253 |
| saxen | <1% | 0 | 1,817 |
| saxes | 40% | 1,564 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 17% | 1,571 | 0 |
| stax-xml | 40% | 1,564 | 0 |
| txml | <1% | 256 | 1,561 |
| @xmldom/xmldom | 40% | 1,564 | 0 |

<details><summary>Where each library's output first differs from exemplar's</summary>

- fast-xml-parser first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: ` at 27353: got "  Associates, 1993,&#10;      ISBN 0-937", expected " Associates, 1993,&#10;      ISBN 0-9371" `
- htmlparser2 first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: ` at 107: got "3;&#10;  <info><title>BSD কি, কেন,&#13;&", expected "0;  <info><title>BSD কি, কেন,&#10;      " `
- libxmljs4 first differs in ` de_DE.ISO8859-1/htdocs/art.xml `: rejects it
- sax first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: ` at 107: got "3;&#10;  <info><title>BSD কি, কেন,&#13;&", expected "0;  <info><title>BSD কি, কেন,&#10;      " `
- saxen first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: ` at 107: got "3;&#10;  <info><title>BSD কি, কেন,&#13;&", expected "0;  <info><title>BSD কি, কেন,&#10;      " `
- saxes first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it
- Saxon-JS 2 first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it
- stax-xml first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it
- txml first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: rejects it
- @xmldom/xmldom first differs in ` bn_BD.UTF-8/articles/new-users/article.xml `: rejects it

</details>

## FreeBSD docs (simplified)

The same FreeBSD documents rewritten as plain XML, so that every library reads the same content.

- As published, the documents need DTDs that most libraries cannot read, so those libraries fail on most of them. This copy compares every library on the same content.
- xmllint reads each document with its DTDs, through the DocBook and FreeBSD catalogs, which checks it, and replaces every entity with its text.
- The DOCTYPE is removed, every document is re-encoded as UTF-8, and each namespace is declared once, where it comes into force, rather than on every element.
- Left out: documents xmllint finds malformed, that use entities no DTD declares, or that need a DTD the archive does not hold. Documents without a DOCTYPE are parts of books that other documents include, and are not used.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 1,715 | 92.6 MB | 38 | release/12.2.0 (6525fd04), entities resolved and DOCTYPE removed by xmllint | FreeBSD Documentation License |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| exemplar (async) | 100% | 0 | n/a |
| fast-xml-parser | 76% | 4 | 43 |
| htmlparser2 | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 100% | 0 | 0 |
| saxen | 100% | 0 | 0 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 17% | 262 | 4 |
| @xmldom/xmldom | 100% | 0 | 0 |

<details><summary>Where each library's output first differs from exemplar's</summary>

- fast-xml-parser first differs in ` de_DE.ISO8859-1/books/handbook/book.xml `: rejects it
- txml first differs in ` bn_BD.UTF-8/articles/explaining-bsd/article.xml `: rejects it

</details>

## PostgreSQL book

The whole PostgreSQL manual as one large DocBook 4.5 document, without namespaces.

- Assembled by xmllint from the about 400 files that its internal subset includes as external entities, as PostgreSQL's own build does.
- It keeps its DOCTYPE, so every library reads an internal subset.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 1 | 12.2 MB | 0 | REL_18_0, assembled into one document by xmllint | PostgreSQL Licence |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| exemplar (async) | 100% | 0 | n/a |
| fast-xml-parser | 0% | 1 | 0 |
| htmlparser2 | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 100% | 0 | 0 |
| saxen | 100% | 0 | 0 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 0% | 1 | 0 |
| @xmldom/xmldom | 100% | 0 | 0 |

<details><summary>Where each library's output first differs from exemplar's</summary>

- fast-xml-parser first differs in ` doc/src/sgml/postgres.sgml `: rejects it
- txml first differs in ` doc/src/sgml/postgres.sgml `: rejects it

</details>

## OpenStack manuals

Many small DocBook 5 documents from the OpenStack manuals.

- Short documents, so the fixed cost of starting each parse counts for more than in the larger datasets.
- Half of them hold XInclude elements, which are read as ordinary elements.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 966 | 6.5 MB | 50 | juno-eol (304d14ff) | Apache-2.0, CC BY 3.0 and CC BY-SA 3.0, by book |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| exemplar (async) | 100% | 0 | n/a |
| fast-xml-parser | 44% | 25 | 174 |
| htmlparser2 | 98% | 0 | 5 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 98% | 0 | 5 |
| saxen | 97% | 0 | 9 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 30% | 203 | 96 |
| @xmldom/xmldom | 100% | 0 | 0 |

<details><summary>Where each library's output first differs from exemplar's</summary>

- fast-xml-parser first differs in ` doc/admin-guide-cloud/bk-admin-guide-cloud.xml `: ` at 258: got "?>&#10;    <titleabbrev>Cloud Administra", expected "title.font.size=\"28px\" subtitle.font.siz" `
- htmlparser2 first differs in ` doc/admin-guide-cloud/networking/section_networking-adv-config.xml `: ` at 24253: got "&#10;                        service\">ne", expected "                         service\">neutro" `
- sax first differs in ` doc/admin-guide-cloud/networking/section_networking-adv-config.xml `: ` at 24253: got "&#10;                        service\">ne", expected "                         service\">neutro" `
- saxen first differs in ` doc/admin-guide-cloud/networking/section_networking-adv-config.xml `: ` at 24253: got "&#10;                        service\">ne", expected "                         service\">neutro" `
- txml first differs in ` doc/admin-guide-cloud/bk-admin-guide-cloud.xml `: ` at 258: got "?>&#10;    <titleabbrev>Cloud Administra", expected "title.font.size=\"28px\" subtitle.font.siz" `

</details>

## Oxygen XML user guide

About two thousand DITA topics of the Oxygen XML Editor user guide, as DITA Open Toolkit hands them to its HTML5 stylesheets.

- The guide's book map, filtered for Oxygen XML Editor, preprocessed by DITA-OT 4.4.2: keys and content references resolved, and each element's DITA class written out in a `class` attribute.
- Topics of a few kilobytes each, so the fixed cost of each transform counts for much.
- The XSLT tests run DITA-OT's HTML5 stylesheets, which import their modules by `plugin:` URIs that DITA-OT's catalog maps to files, so each library that reads catalogs resolves them through that catalog.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 2,058 | 25.0 MB | 0 | master (fbb948f5), preprocessed by DITA-OT 4.4.2 for Oxygen XML Editor | CC BY-SA 4.0 |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| exemplar (async) | 100% | 0 | n/a |
| fast-xml-parser | 0% | 0 | 2,058 |
| htmlparser2 | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 100% | 0 | 0 |
| saxen | 100% | 0 | 0 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 0% | 1,985 | 73 |
| @xmldom/xmldom | 100% | 0 | 0 |

<details><summary>Where each library's output first differs from exemplar's</summary>

- fast-xml-parser first differs in ` dev_guide/add_custom_transformation_scenarios.dita `: ` at 15: got "?><?path2project-uri ?><?path2rootmap-ur", expected "../?><?path2project-uri ../?><?path2root" `
- txml first differs in ` dev_guide/add_custom_transformation_scenarios.dita `: rejects it

</details>

## XMark

XMark, the standard XML benchmark: one large generated document describing an auction site.

- Generated by CWI's xmlgen at factor 1, from source pinned by its hash. Its license is unclear, so it is generated on each machine and never redistributed.
- Long text, mixed content, and items, people and auctions that refer to one another by id, which its XPath queries and the XSLT stylesheet follow.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 1 | 116.5 MB | 0 | xmlgen from CWI, factor 1 | Unclear; generated locally and never redistributed |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| exemplar (async) | 100% | 0 | n/a |
| fast-xml-parser | 100% | 0 | 0 |
| htmlparser2 | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 100% | 0 | 0 |
| saxen | 100% | 0 | 0 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 100% | 0 | 0 |
| @xmldom/xmldom | 100% | 0 | 0 |

## Expat recordsets

Two large database recordsets from Expat's test files: long runs of rows that keep their fields in attributes.

- `recset.xml` and `ns_att_test.xml`, from libexpat's test data: ADO rowsets of newspaper advertisement placements.
- Each row is one element with its 28 fields as attributes, so reading attributes takes most of the time. In `ns_att_test.xml` the fields have prefixed names, in the namespace of the table each came from.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 2 | 66.0 MB | 0 | libexpat b8fedbbf | MIT |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md), [XSLT](xslt.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| exemplar (async) | 100% | 0 | n/a |
| fast-xml-parser | 100% | 0 | 0 |
| htmlparser2 | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 100% | 0 | 0 |
| saxen | 100% | 0 | 0 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 100% | 0 | 0 |
| @xmldom/xmldom | 100% | 0 | 0 |

## DocBook DTD with entity sets

Twenty copies of a one-element document with a large, real DTD: DocBook 5.0 with its entity sets.

- The DTD is DocBook 5.0 with FreeBSD's author and manual-page entity sets and the 19 ISO character entity sets of xmlcharent: 2.3 MB of declarations, read from files.
- The element takes its namespace from DocBook's attribute defaults and holds an author's name and three characters, so a library that skips the DTD reads it differently and is caught.
- Only the DTD test runs on it. The copies give V8 the repeated parses it needs to optimize.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 20 | 46.2 MB | 0 | release/12.2.0 (6525fd04); xmlcharent 0.3 | FreeBSD Documentation License; xmlcharent under its OASIS notice |

Used on: [Reading and writing XML](reading.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |

## Synthetic, 100 K elements

A generated document shaped like technical documentation. The series runs at two sizes, and a library whose speed drops as documents grow shows it here.

- Built by a generator with a fixed seed, so every run reads the same bytes.
- On average 1.2 attributes per element, text in 60% of elements, an entity reference in 5% of text runs and a non-ASCII word in 1% of them.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 1 | 6.2 MB | 0 | seed 1 | generated |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| fast-xml-parser | 100% | 0 | 0 |
| htmlparser2 | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 100% | 0 | 0 |
| saxen | 100% | 0 | 0 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 100% | 0 | 0 |
| @xmldom/xmldom | 100% | 0 | 0 |

## Synthetic, 1 M elements

A generated document shaped like technical documentation. The series runs at two sizes, and a library whose speed drops as documents grow shows it here.

- Built by a generator with a fixed seed, so every run reads the same bytes.
- On average 1.2 attributes per element, text in 60% of elements, an entity reference in 5% of text runs and a non-ASCII word in 1% of them.

| Documents | Size | Left out in preparation | Version | License |
| ---: | ---: | ---: | --- | --- |
| 1 | 61.7 MB | 0 | seed 1 | generated |

Used on: [Reading and writing XML](reading.md), [Building trees](trees.md), [XPath](xpath.md).

**How much each library read correctly**, by size, with the documents it threw on and those it read with wrong output:

| Library | Read correctly | Threw on | Wrong output |
| --- | ---: | ---: | ---: |
| exemplar | 100% | 0 | 0 |
| fast-xml-parser | 100% | 0 | 0 |
| htmlparser2 | 100% | 0 | 0 |
| libxmljs4 | 100% | 0 | 0 |
| sax | 100% | 0 | 0 |
| saxen | 100% | 0 | 0 |
| saxes | 100% | 0 | 0 |
| Saxon-HE (Java) | 100% | 0 | n/a |
| Saxon-JS 2 | 100% | 0 | 0 |
| stax-xml | 100% | 0 | 0 |
| txml | 100% | 0 | 0 |
| @xmldom/xmldom | 100% | 0 | 0 |
