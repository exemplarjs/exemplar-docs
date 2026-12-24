# Conformance

How exemplar and the processors beside it do on the W3C test suites. Each processor runs every test of the suites it takes part in, but for those a suite rules out for all of them, such as tests of another version of a language.

Each cell gives the share of the tests a processor passed (✅), failed (❌), and failed while needing a feature it does not claim (⚪) of the row's tests. A test that needs an unclaimed feature and passes all the same counts as passed. Each test set's section gives the counts. What each processor claims is listed on each suite's page, from `claimed-features.json`. A disputed test (⚠️), one we believe is invalid, counts for no processor; each suite's page lists its own with the reasons.

## [XML](xmlts.md)

W3C XML Conformance Test Suite (xmlts20130923).

| Category | Tests | exemplar 0.5.0 | Xerces JDK 21.0.13.1 |
| --- | ---: | ---: | ---: |
| [James Clark (XMLTEST)](xmlts.md#james-clark-xmltest) | 1095 | 100% ✅ | 99.7% ✅ · 0.3% ❌ |
| [Fuji Xerox (Japanese documents)](xmlts.md#fuji-xerox-japanese-documents) | 36 | 100% ✅ | 100% ✅ |
| [Sun Microsystems](xmlts.md#sun-microsystems) | 477 | 100% ✅ | 100% ✅ |
| [OASIS and NIST](xmlts.md#oasis-and-nist) | 1044 | 100% ✅ | 100% ✅ |
| [IBM](xmlts.md#ibm) | 3408 | 100% ✅ | 99.8% ✅ · 0.2% ❌ |
| [University of Edinburgh: XML 1.0 second edition errata](xmlts.md#university-of-edinburgh-xml-10-second-edition-errata) | 102 | 100% ✅ | 95.1% ✅ · 4.9% ❌ |
| [University of Edinburgh: XML 1.1](xmlts.md#university-of-edinburgh-xml-11) | 171 | 100% ✅ | 93.0% ✅ · 7.0% ❌ |
| [University of Edinburgh: Namespaces in XML](xmlts.md#university-of-edinburgh-namespaces-in-xml) | 177 | 100% ✅ | 93.2% ✅ · 6.8% ❌ |
| [University of Edinburgh: XML 1.0 third edition errata](xmlts.md#university-of-edinburgh-xml-10-third-edition-errata) | 39 | 100% ✅ | 92.3% ✅ · 7.7% ❌ |
| [University of Edinburgh: XML 1.0 fourth edition errata](xmlts.md#university-of-edinburgh-xml-10-fourth-edition-errata) | 1176 | 100% ✅ | 100% ✅ |
| [University of Edinburgh: miscellaneous](xmlts.md#university-of-edinburgh-miscellaneous) | 27 | 100% ✅ | 88.9% ✅ · 11.1% ❌ |
| **All** | 6816 | 100% ✅ | 99.3% ✅ · 0.7% ❌ |

exemplar's output differs from the Java reference's on 89 tests, 0 of them to look into. [Details](xmlts.md)

## [DOM](dom.md)

W3C DOM Conformance Test Suite, Core, Levels 1 to 3.

| Category | Tests | exemplar 0.5.0 | JDK 21.0.13.1 |
| --- | ---: | ---: | ---: |
| [DOM Level 1 Core](dom.md#dom-level-1-core) | 527 | 100% ✅ | 96.8% ✅ · 3.2% ❌ |
| [DOM Level 2 Core](dom.md#dom-level-2-core) | 283 | 100% ✅ | 95.8% ✅ · 4.2% ❌ |
| [DOM Level 3 Core](dom.md#dom-level-3-core) | 662 | 89.4% ✅ · 10.6% ⚪ | 96.2% ✅ · 3.8% ❌ |
| **All** | 1472 | 95.2% ✅ · 4.8% ⚪ | 96.3% ✅ · 3.7% ❌ |

exemplar's output differs from the Java reference's on 53 tests, 0 of them to look into. [Details](dom.md)

## [XInclude](xinclude.md)

W3C XInclude Test Suite (XIncl20060927).

| Category | Tests | exemplar 0.5.0 | JDK 21.0.13.1 |
| --- | ---: | ---: | ---: |
| [Imaq](xinclude.md#imaq) | 11 | 90.9% ✅ · 9.1% ⚪ | 81.8% ✅ · 9.1% ❌ · 9.1% ⚪ |
| [Fourthought](xinclude.md#fourthought) | 7 | 42.9% ✅ · 57.1% ⚪ | 42.9% ✅ · 57.1% ⚪ |
| [NIST](xinclude.md#nist) | 52 | 90.4% ✅ · 9.6% ⚪ | 88.5% ✅ · 1.9% ❌ · 9.6% ⚪ |
| [University of Edinburgh](xinclude.md#university-of-edinburgh) | 3 | 100% ✅ | 100% ✅ |
| [Elliotte Rusty Harold](xinclude.md#elliotte-rusty-harold) | 93 | 100% ✅ | 91.4% ✅ · 8.6% ❌ |
| **All** | 166 | 94.0% ✅ · 6.0% ⚪ | 88.0% ✅ · 6.0% ❌ · 6.0% ⚪ |

exemplar's output differs from the Java reference's on 10 tests, 0 of them to look into. [Details](xinclude.md)

## [xml:id](xml-id.md)

W3C xml:id Test Suite.

| Category | Tests | exemplar 0.5.0 | JDK 21.0.13.1 |
| --- | ---: | ---: | ---: |
| [All tests](xml-id.md#all-tests) | 13 | 92.3% ✅ · 7.7% ⚪ | 15.4% ✅ · 84.6% ⚪ |

exemplar's output differs from the Java reference's on 11 tests, 0 of them to look into. [Details](xml-id.md)

## [XPath](qt3.md)

W3C QT3 test suite, run as XPath 3.1.

| Category | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Functions](qt3/fn.md) | 9770 | 98.9% ✅ · 1.1% ⚪ | 98.9% ✅ · 1.1% ⚪ | 98.7% ✅ · 0.1% ❌ · 1.3% ⚪ | 96.8% ✅ · 1.4% ❌ · 1.8% ⚪ |
| [Math functions](qt3/math.md) | 149 | 100% ✅ | 100% ✅ | 100% ✅ | 97.3% ✅ · 2.7% ❌ |
| [Map functions](qt3/map.md) | 219 | 100% ✅ | 100% ✅ | 100% ✅ | 98.2% ✅ · 1.8% ❌ |
| [Array functions](qt3/array.md) | 181 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [Schema type constructors](qt3/xs.md) | 140 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 100% ✅ | 77.1% ✅ · 21.4% ❌ · 1.4% ⚪ |
| [Operators](qt3/op.md) | 3545 | 100% ✅ | 100% ✅ | 100% ✅ | 99.5% ✅ · 0.5% ❌ |
| [Grammar productions](qt3/prod.md) | 7121 | 99.6% ✅ · 0.4% ⚪ | 99.6% ✅ · 0.4% ⚪ | 99.8% ✅ · 0.2% ⚪ | 99.2% ✅ · 0.4% ❌ · 0.4% ⚪ |
| [Miscellaneous](qt3/misc.md) | 170 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [Serialization](qt3/ser.md) | 0 | – | – | – | – |
| [Applications and use cases](qt3/app.md) | 962 | 100% ✅ | 100% ✅ | 97.9% ✅ · 2.1% ⚪ | 97.6% ✅ · 0.5% ❌ · 1.9% ⚪ |
| **All** | 22257 | 99.4% ✅ · 0.6% ⚪ | 99.4% ✅ · 0.6% ⚪ | 99.3% ✅ · 0.1% ❌ · 0.7% ⚪ | 98.0% ✅ · 1.0% ❌ · 1.0% ⚪ |

exemplar's output differs from the Java reference's on 677 tests, 0 of them to look into. [Details](qt3.md)

## [XSLT](xslt30.md)

W3C XSLT 3.0 test suite.

| Category | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Attributes](xslt30/attr.md) | 1480 | 78.4% ✅ · 21.6% ⚪ | 78.4% ✅ · 21.6% ⚪ | 78.4% ✅ · 0.1% ❌ · 21.5% ⚪ | 76.4% ✅ · 0.6% ❌ · 23.0% ⚪ |
| [Declarations](xslt30/decl.md) | 1329 | 83.1% ✅ · 16.9% ⚪ | 83.1% ✅ · 16.9% ⚪ | 83.1% ✅ · 16.9% ⚪ | 61.8% ✅ · 1.0% ❌ · 37.2% ⚪ |
| [Expressions](xslt30/expr.md) | 724 | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 90.5% ✅ · 1.5% ❌ · 8.0% ⚪ |
| [Functions](xslt30/fn.md) | 1224 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 98.8% ✅ · 0.2% ❌ · 1.0% ⚪ | 94.9% ✅ · 0.8% ❌ · 4.3% ⚪ |
| [Instructions](xslt30/insn.md) | 1653 | 95.6% ✅ · 4.4% ⚪ | 95.6% ✅ · 4.4% ⚪ | 95.0% ✅ · 0.1% ❌ · 5.0% ⚪ | 88.3% ✅ · 2.2% ❌ · 9.4% ⚪ |
| [Miscellaneous](xslt30/misc.md) | 2159 | 96.9% ✅ · 3.1% ⚪ | 96.9% ✅ · 3.1% ⚪ | 97.3% ✅ · 0.1% ❌ · 2.7% ⚪ | 93.5% ✅ · 0.8% ❌ · 5.7% ⚪ |
| [Streaming](xslt30/strm.md) | 2521 | 89.1% ✅ · 10.9% ⚪ | 89.1% ✅ · 10.9% ⚪ | 89.0% ✅ · 11.0% ⚪ | 73.0% ✅ · 27.0% ⚪ |
| [Types](xslt30/type.md) | 849 | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 95.8% ✅ · 0.7% ❌ · 3.5% ⚪ |
| **All** | 11935 | 91.1% ✅ · 8.9% ⚪ | 91.1% ✅ · 8.9% ⚪ | 91.1% ✅ · 0.1% ❌ · 8.8% ⚪ | 82.9% ✅ · 0.9% ❌ · 16.2% ⚪ |

exemplar's output differs from the Java reference's on 562 tests, 0 of them to look into. [Details](xslt30.md)
