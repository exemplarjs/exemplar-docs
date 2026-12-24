# XPath

[Overview](README.md) · [Reading and writing XML](reading.md) · [Building trees](trees.md) · **XPath** · [XSLT](xslt.md) · [Datasets](datasets.md) · [How we measure](method.md)

Measured on 2026-12-23 on AMD Ryzen 9 7900 12-Core Processor, 6 cores, 12 GB, linux x64, with Node 26.15.0, V8 14.6.202.34-node.58. exemplar at commit 4779f72. Each number is the best of 3 rounds.

This page compares XPath processors. XPath runs on an XDM tree, the data model XPath, XSLT and XQuery share; exemplar builds a compact, read-only XDM tree designed for querying. Saxon-HE runs in Java and is shown as a reference.

‡ marks a library that read only part of a dataset correctly, and FAILED one that read less than half of it; – marks a test a library does not offer. [How we measure](method.md#reading-the-numbers) explains them.

## The libraries

| Library | Version | What is timed |
| --- | --- | --- |
| exemplar | 0.5.0 | XDM tree and XPath 3.1 |
| Saxon-HE (Java) | 12.10 | XPath 3.1 and XSLT 3.0 in Java, timed in its own JVM |
| Saxon-JS 2 | 2.7.0 | XDM tree, XPath 3.1 and XSLT 3.0, for JavaScript |

## Building an XDM tree

Each library parses each document into its XDM tree from the document's bytes in memory; Saxon-JS, which takes only strings, decodes them inside the timing.

![Building an XDM tree](charts/xdm.svg)

| Dataset | exemplar | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 85.9 | 101.8 | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 163.2 | 157.2 | 33.5 |
| [PostgreSQL book](datasets.md#postgresql-book) | 140.8 | 116.9 | 30.8 |
| [OpenStack manuals](datasets.md#openstack-manuals) | 106.8 | 46.6 | 32.4 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 123.2 | 92.0 | 29.4 |
| [XMark](datasets.md#xmark) | 173.4 | 197.6 | 38.2 |
| [Expat recordsets](datasets.md#expat-recordsets) | 69.7 | 82.0 | 22.3 |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 90.1 | 39.7 | 25.6 |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 87.1 | 105.3 | 25.8 |

## Memory the XDM trees hold

The memory in use once every document's XDM tree is built and all of them are kept, in MB and, in brackets, as a multiple of the documents' size. For Saxon-HE it is the Java heap its trees hold.

![Memory the XDM trees hold](charts/xdm-memory.svg)

| Dataset | exemplar | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 89 (2.2×) | 89 (2.2×) | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 200 (2.2×) | 181 (2.0×) | 1072 (11.6×) |
| [PostgreSQL book](datasets.md#postgresql-book) | 30 (2.5×) | 23 (1.9×) | 145 (12.0×) |
| [OpenStack manuals](datasets.md#openstack-manuals) | 16 (2.4×) | 15 (2.3×) | 81 (12.5×) |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 65 (2.6×) | 62 (2.5×) | 379 (15.2×) |
| [XMark](datasets.md#xmark) | 214 (1.8×) | 185 (1.6×) | 1268 (10.9×) |
| [Expat recordsets](datasets.md#expat-recordsets) | 139 (2.1×) | 195 (3.0×) | 494 (7.5×) |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 18 (2.9×) | 18 (3.0×) | 88 (14.2×) |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 173 (2.8×) | 207 (3.4×) | 879 (14.2×) |

## Running XPath queries

Each library runs a set of queries over every document, parsed before timing: XMark's own queries on XMark, and a general set on the other datasets.

![Running XPath queries](charts/xpath.svg)

| Dataset | exemplar | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: |
| [FreeBSD docs](datasets.md#freebsd-docs) | 141.1 | 114.7 | FAILED |
| [FreeBSD docs (simplified)](datasets.md#freebsd-docs-simplified) | 155.7 | 149.5 | 6.3 |
| [PostgreSQL book](datasets.md#postgresql-book) | 178.9 | 76.9 | 5.3 |
| [OpenStack manuals](datasets.md#openstack-manuals) | 84.7 | 30.3 | 6.3 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 156.0 | 97.3 | 9.5 |
| [XMark](datasets.md#xmark) | 289.4 | 321.2 | 7.3 |
| [Expat recordsets](datasets.md#expat-recordsets) | 1764.7 | 1595.0 | 45.4 |
| [Synthetic, 100 K elements](datasets.md#synthetic-100-k-elements) | 131.0 | 55.6 | 4.1 |
| [Synthetic, 1 M elements](datasets.md#synthetic-1-m-elements) | 156.6 | 86.3 | 4.1 |

## Compiling XPath

Each library compiles each of the dataset's queries 200 times, every copy made unique so that no cache can answer, and runs each once over a one-element document.

![Compiling XPath](charts/compile.svg)

| Dataset | exemplar | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: |
| [OpenStack manuals](datasets.md#openstack-manuals) | 183528 | 32431 | 90073 |
| [Oxygen XML user guide](datasets.md#oxygen-xml-user-guide) | 180603 | 32365 | 93953 |
| [XMark](datasets.md#xmark) | 91914 | 16934 | 37721 |

## Walking the tree

On XMark, each library runs 64 short queries one at a time: every axis, positions, predicates, unions and string values, and checks that need only part of a path, such as `exists()` and `count()`. The per-query times follow the chart.

![Walking the tree](charts/axes.svg)

| Dataset | exemplar | Saxon-HE (Java) | Saxon-JS 2 |
| --- | ---: | ---: | ---: |
| [XMark](datasets.md#xmark) | 121.6 | 44.3 | 1.4 |

### Each walk, one by one

- exemplar is faster than Saxon-HE (Java) on 45 of the 64 walks.
- exemplar is faster than Saxon-JS 2 on 64 of the 64 walks.

<details><summary>The 64 queries, with each library's best time</summary>

Each query's best time over the rounds, in ms; in brackets, how many times exemplar's time it is.

| Axis | Query | exemplar | Saxon-HE (Java) | Saxon-JS 2 |
| --- | --- | ---: | ---: | ---: |
| child | ` /site/people/person ` | 1.4 | 0.8 (0.5×) | 8.0 (5.7×) |
| child | ` /site/*/*/* ` | 10.5 | 9.4 (0.9×) | 177.1 (16.8×) |
| child | ` //person/* ` | 16.7 | 13.4 (0.8×) | 1018.9 (60.9×) |
| descendant | ` //bidder ` | 12.9 | 9.0 (0.7×) | 966.8 (75.0×) |
| descendant | ` //* ` | 29.0 | 24.3 (0.8×) | 911.5 (31.5×) |
| descendant | ` //text() ` | 44.0 | 44.1 (1.0×) | 951.1 (21.6×) |
| descendant | ` //node() ` | 74.3 | 64.2 (0.9×) | 1091.8 (14.7×) |
| descendant | ` /site/descendant::keyword ` | 12.7 | 15.3 (1.2×) | 1010.4 (79.4×) |
| descendant | ` //open_auction//bidder ` | 35.3 | 14.9 (0.4×) | 1325.7 (37.5×) |
| descendant-or-self | ` //item/descendant-or-self::* ` | 12.4 | 25.7 (2.1×) | 1297.3 (104.4×) |
| position after // | ` //bidder[1] ` | 1.9 | 142.4 (74.0×) | 1547.2 (803.7×) |
| position after // | ` //bidder[last()] ` | 3.3 | 5.5 (1.7×) | 1605.9 (483.2×) |
| position after // | ` //bidder[position() > 2] ` | 9.8 | 128.9 (13.1×) | 1991.5 (202.5×) |
| position after // | ` //bidder[2] ` | 2.2 | 139.9 (64.5×) | 1514.7 (698.1×) |
| position after // | ` //bidder[position() = last() - 1] ` | 14.4 | 203.5 (14.1×) | 1999.2 (138.9×) |
| position after // | ` //*[1] ` | 35.4 | 186.3 (5.3×) | 1630.8 (46.1×) |
| position on a step | ` //open_auction/bidder[1] ` | 2.2 | 2.7 (1.2×) | 979.3 (446.3×) |
| position on a step | ` //open_auction/bidder[last()] ` | 3.4 | 3.4 (1.0×) | 990.8 (294.9×) |
| position of a path | ` (//bidder)[1] \| (//bidder)[last()] ` | 0.5 | 0.3 (0.5×) | 1495.4 (2937.2×) |
| attribute | ` //@* ` | 3.6 | 43.2 (12.1×) | 1623.0 (454.5×) |
| attribute | ` //person/@id ` | 1.3 | 1.2 (0.9×) | 1000.5 (786.6×) |
| attribute | ` //*[@id] ` | 36.0 | 48.4 (1.3×) | 2098.0 (58.3×) |
| attribute | ` //bidder/personref/@person ` | 4.9 | 4.5 (0.9×) | 1064.0 (216.5×) |
| parent | ` //bidder/.. ` | 3.5 | 2.5 (0.7×) | 995.4 (286.3×) |
| parent | ` //keyword/parent::* ` | 7.3 | 15.5 (2.1×) | 1121.5 (153.8×) |
| ancestor | ` //keyword/ancestor::* ` | 28.0 | 42.7 (1.5×) | 1457.2 (52.1×) |
| ancestor | ` //keyword/ancestor::item ` | 9.6 | 10.2 (1.1×) | 1045.2 (108.7×) |
| ancestor-or-self | ` //keyword/ancestor-or-self::* ` | 30.7 | 41.6 (1.4×) | 1606.7 (52.3×) |
| ancestor in a predicate | ` //*[ancestor::*[3]] ` | 110.4 | 169.0 (1.5×) | 3676.4 (33.3×) |
| following-sibling | ` //bidder/following-sibling::bidder ` | 15.1 | 17.6 (1.2×) | 1139.4 (75.3×) |
| following-sibling | ` //bidder/following-sibling::*[1] ` | 3.3 | 4.7 (1.4×) | 1010.5 (309.6×) |
| preceding-sibling | ` //bidder/preceding-sibling::* ` | 14.4 | 32.3 (2.2×) | 1123.9 (77.9×) |
| preceding-sibling | ` //bidder/preceding-sibling::bidder[1] ` | 3.9 | 4.3 (1.1×) | 1000.6 (254.2×) |
| following | ` /site/regions/following::* ` | 15.5 | 33.8 (2.2×) | 872.6 (56.2×) |
| following | ` (//person)[1]/following::* ` | 18.0 | 18.0 (1.0×) | 921.8 (51.1×) |
| preceding | ` (//closed_auction)[last()]/preceding::* ` | 35.4 | 49.4 (1.4×) | 2718.7 (76.7×) |
| preceding | ` //closed_auction[1]/preceding::keyword ` | 13.8 | 167.1 (12.1×) | 2821.3 (204.8×) |
| self | ` //*/self::bidder ` | 74.6 | 59.8 (0.8×) | 1246.5 (16.7×) |
| namespace | ` //person/namespace::* ` | 4.4 | 1.1 (0.3×) | 1012.7 (229.1×) |
| predicate | ` //person[profile/@income > 50000] ` | 6.3 | 11.5 (1.8×) | 2004.3 (315.7×) |
| predicate | ` //*[count(*) > 5] ` | 66.5 | 71.1 (1.1×) | 2367.0 (35.6×) |
| predicate | ` //item[location = 'United States'] ` | 6.7 | 8.6 (1.3×) | 2046.2 (305.5×) |
| union | ` //bidder \| //person ` | 2.7 | 19.1 (7.1×) | 1977.1 (728.8×) |
| union | ` (//bidder, //person)/.. ` | 10.0 | 4.6 (0.5×) | 2003.8 (200.8×) |
| string value | ` sum(//closed_auction/price) ` | 3.7 | 6.2 (1.7×) | 1014.3 (271.9×) |
| string value | ` string-length(string-join(//person/name, ' ')) ` | 4.2 | 4.5 (1.1×) | 1016.3 (243.4×) |
| existence | ` exists(//keyword) ` | 0.1 | 0.1 (1.4×) | 0.2 (2.3×) |
| existence | ` empty(//person[profile/@income > 1000000]) ` | 5.7 | 4.2 (0.7×) | 2054.0 (363.2×) |
| existence | ` boolean(//item[location = 'United States']) ` | 0.1 | 0.2 (1.8×) | 2016.2 (16598.8×) |
| existence | ` not(//closed_auction[price > 1000000]) ` | 3.3 | 2.1 (0.6×) | 2020.4 (620.8×) |
| first items | ` head(//bidder) ` | 0.1 | 0.1 (2.3×) | 538.6 (9418.8×) |
| first items | ` (//item[quantity > 1])[1] ` | 0.1 | 0.3 (3.5×) | 2054.4 (26380.7×) |
| first items | ` (//keyword)[3] ` | 0.0 | 0.1 (3.5×) | 0.2 (6.9×) |
| first items | ` exactly-one(/site/regions) ` | 0.0 | 0.1 (3.8×) | 0.1 (2.4×) |
| count of a path | ` count(//open_auction/bidder) ` | 2.0 | 2.7 (1.4×) | 1018.4 (511.0×) |
| count of a path | ` count(//keyword/ancestor::*) ` | 25.6 | 44.6 (1.7×) | 1452.1 (56.6×) |
| count of a path | ` count(//person//@*) ` | 1.7 | 13.0 (7.5×) | 1226.7 (712.9×) |
| quantifier | ` some $person in //person satisfies $person/@id = 'person0' ` | 0.2 | 0.5 (2.5×) | 367.1 (1813.5×) |
| quantifier | ` every $bidder in //bidder satisfies $bidder/increase ` | 5.7 | 2.7 (0.5×) | 1025.1 (180.0×) |
| position after // | ` //keyword[2] ` | 5.3 | 152.1 (28.5×) | 1545.4 (289.3×) |
| position after // | ` //*:keyword[1] ` | 26.3 | 183.0 (7.0×) | 1652.8 (62.9×) |
| predicate | ` //person[homepage] ` | 1.9 | 1.8 (0.9×) | 1964.4 (1022.3×) |
| attribute | ` //@id[starts-with(., 'person1')] ` | 8.2 | 52.0 (6.3×) | 1846.2 (224.9×) |
| long path | ` /site/closed_auctions/closed_auction/annotation/description/parlist/listitem/parlist/listitem/text/emph/keyword ` | 1.5 | 2.0 (1.3×) | 57.1 (36.9×) |

</details>

## How these tests work

- **Trees first.** Each library parses every document into its own tree before timing, then runs the queries through its documented evaluation call. An index a library builds on a tree when first asked, such as one of elements by name, is built again in each timed pass.
- **The queries** are in [xpath-queries.ts](../../adapters/src/xpath-queries.ts). XMark's are those XPath 3.1 can state without element constructors, with its joins cut to 200 people and its `order by` written with `fn:sort`. The general set uses wildcard namespaces, so that it fits any vocabulary, and asks for names, attributes, text, positions and ancestors.
- **Checked results.** The number of items the queries return must equal exemplar's. A walk returns its nodes and the test counts them, so that every library visits each node rather than counting a path without walking it.
- **Memory** is measured as for [trees](trees.md#how-these-tests-work). Saxon-HE's is the Java heap its trees hold, measured the same way inside its JVM.
- **Compiling.** None of the libraries documents a call that only compiles, so each compiled expression runs once, over a document of one element, which costs next to nothing. Only XMark and the OpenStack manuals run this test, as only the query set matters. Saxon-HE runs with its cache of compiled expressions off.
- The rules every test follows are in [How we measure](method.md#the-rules-every-test-follows).

## Raw measurements

<details><summary>Times over every document, with errors and the spread between rounds</summary>

Times here cover every document the test reads, including those a library threw on or read wrongly. Noise is the difference between the slowest and fastest round, as a share of the fastest.

**`xdm`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs | exemplar | 472 | 477 | 2.0% | 100% | 0 of 1,823 |
| FreeBSD docs | Saxon-HE (Java) | 398 | 400 | 1.4% | 100% | 0 of 1,823 |
| FreeBSD docs | Saxon-JS 2 | 336 | 345 | 3.7% | 17% | 1,571 of 1,823 |
| FreeBSD docs (simplified) | exemplar | 568 | 569 | 1.6% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-HE (Java) | 589 | 590 | 0.8% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-JS 2 | 2767 | 2769 | 0.5% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 86 | 87 | 1.8% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-HE (Java) | 104 | 122 | 23.3% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-JS 2 | 395 | 396 | 2.4% | 100% | 0 of 1 |
| OpenStack manuals | exemplar | 61 | 62 | 2.3% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-HE (Java) | 139 | 141 | 2.6% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-JS 2 | 200 | 201 | 2.1% | 100% | 0 of 966 |
| Oxygen XML user guide | exemplar | 203 | 205 | 1.2% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-HE (Java) | 271 | 288 | 7.1% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-JS 2 | 850 | 859 | 1.1% | 100% | 0 of 2,058 |
| XMark | exemplar | 672 | 685 | 34.9% | 100% | 0 of 1 |
| XMark | Saxon-HE (Java) | 590 | 601 | 8.0% | 100% | 0 of 1 |
| XMark | Saxon-JS 2 | 3047 | 3061 | 1.4% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 947 | 960 | 2.7% | 100% | 0 of 2 |
| Expat recordsets | Saxon-HE (Java) | 805 | 814 | 1.4% | 100% | 0 of 2 |
| Expat recordsets | Saxon-JS 2 | 2956 | 2956 | 2.6% | 100% | 0 of 2 |
| Synthetic, 100 K elements | exemplar | 68 | 69 | 3.6% | 100% | 0 of 1 |
| Synthetic, 100 K elements | Saxon-HE (Java) | 155 | 158 | 6.4% | 100% | 0 of 1 |
| Synthetic, 100 K elements | Saxon-JS 2 | 241 | 244 | 1.1% | 100% | 0 of 1 |
| Synthetic, 1 M elements | exemplar | 708 | 717 | 2.5% | 100% | 0 of 1 |
| Synthetic, 1 M elements | Saxon-HE (Java) | 586 | 588 | 2.6% | 100% | 0 of 1 |
| Synthetic, 1 M elements | Saxon-JS 2 | 2389 | 2392 | 0.5% | 100% | 0 of 1 |

**`xpath`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| FreeBSD docs | exemplar | 288 | 289 | 0.6% | 100% | 0 of 1,823 |
| FreeBSD docs | Saxon-HE (Java) | 353 | 363 | 4.9% | 100% | 0 of 1,823 |
| FreeBSD docs | Saxon-JS 2 | 998 | 1000 | 0.4% | 17% | 1,571 of 1,823 |
| FreeBSD docs (simplified) | exemplar | 595 | 599 | 0.7% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-HE (Java) | 620 | 705 | 14.0% | 100% | 0 of 1,715 |
| FreeBSD docs (simplified) | Saxon-JS 2 | 14717 | 14759 | 1.8% | 100% | 0 of 1,715 |
| PostgreSQL book | exemplar | 68 | 69 | 2.0% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-HE (Java) | 158 | 159 | 2.1% | 100% | 0 of 1 |
| PostgreSQL book | Saxon-JS 2 | 2277 | 2283 | 1.1% | 100% | 0 of 1 |
| OpenStack manuals | exemplar | 77 | 77 | 1.1% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-HE (Java) | 214 | 222 | 6.6% | 100% | 0 of 966 |
| OpenStack manuals | Saxon-JS 2 | 1032 | 1034 | 2.0% | 100% | 0 of 966 |
| Oxygen XML user guide | exemplar | 160 | 164 | 3.3% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-HE (Java) | 256 | 261 | 4.2% | 100% | 0 of 2,058 |
| Oxygen XML user guide | Saxon-JS 2 | 2617 | 2633 | 1.3% | 100% | 0 of 2,058 |
| XMark | exemplar | 403 | 403 | 0.2% | 100% | 0 of 1 |
| XMark | Saxon-HE (Java) | 363 | 368 | 2.2% | 100% | 0 of 1 |
| XMark | Saxon-JS 2 | 16001 | 16326 | 3.0% | 100% | 0 of 1 |
| Expat recordsets | exemplar | 37 | 38 | 1.6% | 100% | 0 of 2 |
| Expat recordsets | Saxon-HE (Java) | 41 | 44 | 11.2% | 100% | 0 of 2 |
| Expat recordsets | Saxon-JS 2 | 1452 | 1455 | 2.2% | 100% | 0 of 2 |
| Synthetic, 100 K elements | exemplar | 47 | 48 | 4.8% | 100% | 0 of 1 |
| Synthetic, 100 K elements | Saxon-HE (Java) | 111 | 112 | 10.4% | 100% | 0 of 1 |
| Synthetic, 100 K elements | Saxon-JS 2 | 1497 | 1502 | 0.5% | 100% | 0 of 1 |
| Synthetic, 1 M elements | exemplar | 394 | 400 | 3.6% | 100% | 0 of 1 |
| Synthetic, 1 M elements | Saxon-HE (Java) | 714 | 715 | 28.3% | 100% | 0 of 1 |
| Synthetic, 1 M elements | Saxon-JS 2 | 14994 | 15132 | 1.3% | 100% | 0 of 1 |

**`compile`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| OpenStack manuals | exemplar | 12 | 12 | 2.5% | 100% | 0 of 1 |
| OpenStack manuals | Saxon-HE (Java) | 68 | 68 | 3.2% | 100% | 0 of 1 |
| OpenStack manuals | Saxon-JS 2 | 24 | 24 | 1.5% | 100% | 0 of 1 |
| Oxygen XML user guide | exemplar | 12 | 12 | 2.8% | 100% | 0 of 1 |
| Oxygen XML user guide | Saxon-HE (Java) | 68 | 69 | 3.1% | 100% | 0 of 1 |
| Oxygen XML user guide | Saxon-JS 2 | 23 | 23 | 0.7% | 100% | 0 of 1 |
| XMark | exemplar | 30 | 33 | 25.3% | 100% | 0 of 1 |
| XMark | Saxon-HE (Java) | 165 | 165 | 15.9% | 100% | 0 of 1 |
| XMark | Saxon-JS 2 | 74 | 77 | 30.4% | 100% | 0 of 1 |

**`axes`**

| Dataset | Library | Best ms | Median ms | Noise | Read correctly | Threw on |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| XMark | exemplar | 958 | 992 | 15.9% | 100% | 0 of 1 |
| XMark | Saxon-HE (Java) | 2631 | 2901 | 24.4% | 100% | 0 of 1 |
| XMark | Saxon-JS 2 | 85445 | 90993 | 8.3% | 100% | 0 of 1 |

</details>
