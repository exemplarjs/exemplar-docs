# XInclude conformance

[Conformance](index.md)

W3C XInclude Test Suite (XIncl20060927). Processors: exemplar 0.5.0, JDK 21.0.13.1.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Category | Tests | exemplar 0.5.0 | JDK 21.0.13.1 |
| --- | ---: | ---: | ---: |
| [Imaq](#imaq) | 11 | 90.9% ✅ · 9.1% ⚪ | 81.8% ✅ · 9.1% ❌ · 9.1% ⚪ |
| [Fourthought](#fourthought) | 7 | 42.9% ✅ · 57.1% ⚪ | 42.9% ✅ · 57.1% ⚪ |
| [NIST](#nist) | 52 | 90.4% ✅ · 9.6% ⚪ | 88.5% ✅ · 1.9% ❌ · 9.6% ⚪ |
| [University of Edinburgh](#university-of-edinburgh) | 3 | 100% ✅ | 100% ✅ |
| [Elliotte Rusty Harold](#elliotte-rusty-harold) | 93 | 100% ✅ | 91.4% ✅ · 8.6% ❌ |
| **All** | 166 | 94.0% ✅ · 6.0% ⚪ | 88.0% ✅ · 6.0% ❌ · 6.0% ⚪ |

## Claimed features

A failure counts as unsupported (⚪) when the test declares a dependency its processor does not claim here. The last column but one lists the claims not yet checked against the vendor's documentation.

| Processor | Claims | Does not claim | Unconfirmed | Source |
| --- | --- | --- | --- | --- |
| exemplar | unparsed-entities, lang-fixup | xpointer-scheme (The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are) | – | exemplar's own documentation of what it supports |
| JDK | unparsed-entities, lang-fixup | xpointer-scheme (The JDK's XInclude takes the element() scheme and shorthand pointers only) | xpointer-scheme | https://docs.oracle.com/en/java/javase/21/docs/api/java.xml/module-summary.html |

## exemplar and JDK

Both gave an output for 166 tests: 156 identical, 10 that differ.

| Status | Tests | Meaning |
| --- | --- | --- |
| triage | 0 | exemplar does not pass, and the difference is not listed: to look into |
| known | 0 | listed in `known-differences.json` with its reason |
| listed | 0 | exemplar fails the test as `expected-failures.json` lists |
| unsupported | 0 | the test needs a feature exemplar does not claim |
| suite | 10 | the suite requires exemplar's result, and the reference does not pass |
| allowed | 0 | both pass: the suite allows either result |

## Disputed tests

We believe these tests are invalid, so none counts towards any processor or the number of tests.

| Kind of test | Test | Reason |
| --- | --- | --- |
| NIST: success | ⚠️ Nist-include-21 | Expects two unparsed entities to count as duplicates, but gris.jpg resolves to different files (docs/ and ents/), which must be a fatal error. XInclude 1.0 §4.5.1: "It is a fatal error to include unparsed entity items with the same name, but which are not determined to be duplicates." |
| NIST: success | ⚠️ Nist-include-55 | Expects two unparsed entities to count as duplicates, but gris.jpg resolves to different files (docs/ and ents/), which must be a fatal error. XInclude 1.0 §4.5.1: "It is a fatal error to include unparsed entity items with the same name, but which are not determined to be duplicates." |

## Imaq

### Imaq: success

exemplar: 8 ✅ · 0 ❌ · 1 ⚪<br>JDK: 7 ✅ · 1 ❌ · 1 ⚪

9 tests, 1 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| imaq-include-xml-01 | ✅ | ✅ |  |
| imaq-include-xml-02 | ✅ | ✅ |  |
| imaq-include-xml-03 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/Imaq/test/XInclude/docs/nodes.xml 3:4)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href '../ents/something.xml'failed, and no fallback element was found.</details> |
| imaq-include-xml-04 | ✅ | ✅ |  |
| imaq-include-xml-05 | ✅ | ✅ |  |
| imaq-include-xml-06 | ✅ | ✅ |  |
| imaq-pex1-01 | ✅ | ✅ |  |
| imaq-pex6-03 | ✅ | ✅ |  |
| imaq-pex6-04 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar " added to the resulting document --&#62;&#92;n &#38;lt;t&#38;gt;0123456789&#38;lt;/t&#38;gt;&#92;n&#60;/x&#62;", JDK " added to the resulting document --&#62;&#92;n &#38;lt;t&#38;gt;0123456789&#38;lt;/t&#38;gt;&#92;n&#60;/x&#62;"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;x&#62; &#60;!-- Test that a BOM in UTF16LE is added to the resulting document --&#62; &#38;lt;t&#38;gt;0123456789&#38;lt;/t&#38;gt; &#60;/x&#62;</code><br><b>JDK</b>: accepted <code>&#60;x&#62; &#60;!-- Test that a BOM in UTF16LE is added to the resulting document --&#62; &#38;lt;t&#38;gt;0123456789&#38;lt;/t&#38;gt; &#60;/x&#62;</code><br><b>JDK</b> ❌ the result differs from the expected result</details> |

### Imaq: error

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>JDK: 2 ✅ · 0 ❌ · 0 ⚪

2 tests, all outputs identical.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| imaq-pex1-02 | ✅ | ✅ |  |
| imaq-pex11-05 | ✅ | ✅ |  |

## Fourthought

### Fourthought: success

exemplar: 3 ✅ · 0 ❌ · 4 ⚪<br>JDK: 3 ✅ · 0 ❌ · 4 ⚪

7 tests, all outputs identical.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| FourThought-include-01 | ✅ | ✅ |  |
| FourThought-include-02 | ✅ | ✅ |  |
| FourThought-include-03 | ✅ | ✅ |  |
| FourThought-include-04 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/FourThought/test/XInclude/docs/ft-include4.xml 2:1)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href 'include3.xml'failed, and no fallback element was found.</details> |
| FourThought-include-05 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/FourThought/test/XInclude/docs/ft-include5.xml 2:1)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href 'include4.xml'failed, and no fallback element was found.</details> |
| FourThought-include-06 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/FourThought/test/XInclude/docs/ft-include6.xml 2:1)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href 'include3.xml'failed, and no fallback element was found.</details> |
| FourThought-include-07 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/FourThought/test/XInclude/docs/ft-include7.xml 2:1)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href 'include3.xml'failed, and no fallback element was found.</details> |

## NIST

### NIST: success

exemplar: 26 ✅ · 0 ❌ · 5 ⚪<br>JDK: 25 ✅ · 1 ❌ · 5 ⚪

32 tests, 1 with outputs that differ, and 2 disputed.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| Nist-include-01 | ✅ | ✅ |  |
| Nist-include-02 | ✅ | ✅ |  |
| Nist-include-04 | ✅ | ✅ |  |
| Nist-include-06 | ✅ | ✅ |  |
| Nist-include-07 | ✅ | ✅ |  |
| Nist-include-09 | ✅ | ✅ |  |
| Nist-include-10 | ✅ | ✅ |  |
| Nist-include-13 | ✅ | ✅ |  |
| Nist-include-14 | ✅ | ✅ |  |
| Nist-include-16 | ✅ | ✅ |  |
| Nist-include-17 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (An include with href 'null'failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;x&#62; &#60;!-- Test intra-document reference within include elements. --&#62; &#60;doc xml:base="../ents/something.xml"&#62; &#60;p&#62;something&#60;/p&#62; &#60;p&#62;really&#60;/p&#62; &#60;p&#62;simple&#60;/p&#62; &#60;/doc&#62; &#60;doc xml:base="../ents/something.xml"&#62; &#60;p&#62;something&#60;/p&#62; &#60;p&#62;really&#60;/p&#62; &#60;p&#62;simple&#60;/p&#62; &#60;/doc&#62; &#60;/x&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: An include with href 'null'failed, and no fallback element was found.</details> |
| Nist-include-18 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/Nist/test/docs/nist-include-18.xml 3:4)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href '../ents/books.xml'failed, and no fallback element was found.</details> |
| Nist-include-19 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/Nist/test/docs/nist-include-19.xml 3:4)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href '../ents/books.xml'failed, and no fallback element was found.</details> |
| Nist-include-20 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/Nist/test/docs/nist-include-20.xml 7:4)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href '../ents/books.xml'failed, and no fallback element was found.</details> |
| Nist-include-21 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects two unparsed entities to count as duplicates, but gris.jpg resolves to different files (docs/ and ents/), which must be a fatal error. XInclude 1.0 §4.5.1: "It is a fatal error to include unparsed entity items with the same name, but which are not determined to be duplicates." |
| Nist-include-22 | ✅ | ✅ |  |
| Nist-include-26 | ✅ | ✅ |  |
| Nist-include-27 | ✅ | ✅ |  |
| Nist-include-28 | ✅ | ✅ |  |
| Nist-include-29 | ✅ | ✅ |  |
| Nist-include-30 | ✅ | ✅ |  |
| Nist-include-31 | ✅ | ✅ |  |
| Nist-include-34 | ✅ | ✅ |  |
| Nist-include-35 | ✅ | ✅ |  |
| Nist-include-36 | ✅ | ✅ |  |
| Nist-include-37 | ✅ | ✅ |  |
| Nist-include-38 | ✅ | ✅ |  |
| nist-include-39 | ✅ | ✅ |  |
| nist-include-40 | ✅ | ✅ |  |
| Nist-include-49 | ➖ | ➖ | <details><summary>why</summary>The result keeps an entity reference unexpanded, which no canonical form holds, so it cannot be compared</details> |
| Nist-include-50 | ✅ | ✅ |  |
| Nist-include-51 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/Nist/test/docs/nist-include-51.xml 5:4)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href '../ents/getnodes.xml'failed, and no fallback element was found.</details> |
| Nist-include-52 | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs xpointer-scheme: The xpointer() scheme is not implemented; the element() scheme and shorthand pointers are. rejected: XINCLUDE&#95;POINTER: The pointer identifies nothing in the included document (data/conformance/xinclude/XIncl20060927/Nist/test/docs/nist-include-52.xml 5:4)<br><b>JDK</b> ⚪ needs xpointer-scheme: The JDK's XInclude takes the element() scheme and shorthand pointers only. rejected: An include with href '../ents/getnodes.xml'failed, and no fallback element was found.</details> |
| Nist-include-55 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects two unparsed entities to count as duplicates, but gris.jpg resolves to different files (docs/ and ents/), which must be a fatal error. XInclude 1.0 §4.5.1: "It is a fatal error to include unparsed entity items with the same name, but which are not determined to be duplicates." |

### NIST: error

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>JDK: 21 ✅ · 0 ❌ · 0 ⚪

22 tests, all outputs identical.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| Nist-include-03 | ✅ | ✅ |  |
| Nist-include-05 | ✅ | ✅ |  |
| Nist-include-08 | ✅ | ✅ |  |
| Nist-include-11 | ✅ | ✅ |  |
| Nist-include-12 | ✅ | ✅ |  |
| Nist-include-15 | ✅ | ✅ |  |
| Nist-include-23 | ✅ | ✅ |  |
| Nist-include-24 | ✅ | ✅ |  |
| Nist-include-25 | ✅ | ✅ |  |
| Nist-include-32 | ✅ | ✅ |  |
| Nist-include-33 | ✅ | ✅ |  |
| nist-include-41 | ✅ | ✅ |  |
| Nist-include-42 | ✅ | ✅ |  |
| Nist-include-43 | ✅ | ✅ |  |
| Nist-include-44 | ✅ | ✅ |  |
| Nist-include-45 | ✅ | ✅ |  |
| Nist-include-46 | ✅ | ✅ |  |
| Nist-include-47 | ✅ | ✅ |  |
| Nist-include-48 | ➖ | ➖ | <details><summary>why</summary>The result keeps an entity reference unexpanded, which no canonical form holds, so it cannot be compared</details> |
| Nist-include-53 | ✅ | ✅ |  |
| Nist-include-54 | ✅ | ✅ |  |
| Nist-include-56 | ✅ | ✅ |  |

## University of Edinburgh

### University of Edinburgh: success

exemplar: 3 ✅ · 0 ❌ · 0 ⚪<br>JDK: 3 ✅ · 0 ❌ · 0 ⚪

3 tests, all outputs identical.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| eduni-1 | ✅ | ✅ |  |
| eduni-2 | ✅ | ✅ |  |
| eduni-3 | ✅ | ✅ |  |

## Elliotte Rusty Harold

### Elliotte Rusty Harold: success

exemplar: 54 ✅ · 0 ❌ · 0 ⚪<br>JDK: 46 ✅ · 8 ❌ · 0 ⚪

58 tests, 8 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| harold-01 | ✅ | ✅ |  |
| harold-02 | ✅ | ✅ |  |
| harold-03 | ✅ | ✅ |  |
| harold-04 | ✅ | ✅ |  |
| harold-05 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (An include with href 'null'failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;root&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/root&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: An include with href 'null'failed, and no fallback element was found.</details> |
| harold-06 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (Error attempting to parse XML file (href='marshtest.xml'). Reason: An include with href 'null'failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;document&#62; &#60;root xml:base="marshtest.xml"&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/root&#62; &#60;/document&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: Error attempting to parse XML file (href='marshtest.xml'). Reason: An include with href 'null'failed, and no fallback element was found.</details> |
| harold-07 | ✅ | ✅ |  |
| harold-08 | ✅ | ✅ |  |
| harold-09 | ✅ | ✅ |  |
| harold-10 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (An include with href 'null'failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;root xml:base="http://www.example.org/"&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/root&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: An include with href 'null'failed, and no fallback element was found.</details> |
| harold-11 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (An include with href ''failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;root xml:base="http://www.example.org/"&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="foo"&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/x&#62; &#60;x id="bar"&#62;&#60;/x&#62; &#60;/root&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: An include with href ''failed, and no fallback element was found.</details> |
| harold-12 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (An include with href 'null'failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;test&#62; Make sure base URIs are preserved when including from the same document. &#60;data xml:base="http://www.example.org/"&#62;This should be duplicated&#60;/data&#62; &#60;data xml:base="http://www.example.org/"&#62;This should be duplicated&#60;/data&#62; &#60;/test&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: An include with href 'null'failed, and no fallback element was found.</details> |
| harold-15 | ✅ | ✅ |  |
| harold-18 | ✅ | ✅ |  |
| harold-19 | ✅ | ✅ |  |
| harold-20 | ✅ | ✅ |  |
| harold-21 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (Error attempting to parse XML file (href='fallbackinternalxpointer.xml'). Reason: An include with href ''failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;root&#62; &#60;data xml:base="fallbackinternalxpointer.xml"&#62;test&#60;/data&#62; &#60;/root&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: Error attempting to parse XML file (href='fallbackinternalxpointer.xml'). Reason: An include with href ''failed, and no fallback element was found.</details> |
| harold-22 | ✅ | ✅ |  |
| harold-27 | ✅ | ✅ |  |
| harold-28 | ✅ | ✅ |  |
| harold-29 | ✅ | ✅ |  |
| harold-32 | ✅ | ✅ |  |
| harold-34 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (An include with href 'null'failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;root&#62; Test that a document can include pieces of itself while recursively following xincludes &#60;data&#62; This will be copied &#60;/data&#62; &#60;data&#62; This will be copied &#60;/data&#62; &#60;data&#62; This will be copied &#60;/data&#62; &#60;/root&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: An include with href 'null'failed, and no fallback element was found.</details> |
| harold-35 | ✅ | ✅ |  |
| harold-36 | ✅ | ✅ |  |
| harold-39 | ✅ | ✅ |  |
| harold-40 | ✅ | ✅ |  |
| harold-41 | ✅ | ✅ |  |
| harold-42 | ✅ | ✅ |  |
| harold-54 | ✅ | ✅ |  |
| harold-55 | ✅ | ✅ |  |
| harold-56 | ✅ | ✅ |  |
| harold-57 | ✅ | ✅ |  |
| harold-59 | ✅ | ✅ |  |
| harold-60 | ✅ | ✅ |  |
| harold-63 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: accepted. JDK: rejected (An include with href 'null'failed, and no fallback element was found.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: accepted <code>&#60;root&#62; Test that a document can include a piece of itself using an xpointer attribute. &#60;data&#62; This will be copied &#60;/data&#62; &#60;data&#62; This will be copied &#60;/data&#62; &#60;/root&#62;</code><br><b>JDK</b>: rejected<br><b>JDK</b> ❌ rejected: An include with href 'null'failed, and no fallback element was found.</details> |
| harold-64 | ✅ | ✅ |  |
| harold-65 | ✅ | ✅ |  |
| harold-66 | ✅ | ✅ |  |
| harold-67 | ✅ | ✅ |  |
| harold-68 | ✅ | ✅ |  |
| harold-72 | ✅ | ✅ |  |
| harold-73 | ✅ | ✅ |  |
| harold-74 | ✅ | ✅ |  |
| harold-75 | ✅ | ✅ |  |
| harold-76 | ✅ | ✅ |  |
| harold-77 | ✅ | ✅ |  |
| harold-78 | ✅ | ✅ |  |
| harold-79 | ✅ | ✅ |  |
| harold-85 | ✅ | ✅ |  |
| harold-87 | ➖ | ➖ | It negotiates content with a live server |
| harold-88 | ➖ | ➖ | It negotiates content with a live server |
| harold-89 | ➖ | ➖ | It negotiates content with a live server |
| harold-90 | ➖ | ➖ | It negotiates content with a live server |
| harold-92 | ✅ | ✅ |  |
| harold-93 | ✅ | ✅ |  |
| harold-95 | ✅ | ✅ |  |
| harold-96 | ✅ | ✅ |  |

### Elliotte Rusty Harold: error

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>JDK: 39 ✅ · 0 ❌ · 0 ⚪

39 tests, all outputs identical.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| harold-13 | ✅ | ✅ |  |
| harold-14 | ✅ | ✅ |  |
| harold-16 | ✅ | ✅ |  |
| harold-17 | ✅ | ✅ |  |
| harold-23 | ✅ | ✅ |  |
| harold-24 | ✅ | ✅ |  |
| harold-25 | ✅ | ✅ |  |
| harold-26 | ✅ | ✅ |  |
| harold-30 | ✅ | ✅ |  |
| harold-31 | ✅ | ✅ |  |
| harold-33 | ✅ | ✅ |  |
| harold-37 | ✅ | ✅ |  |
| harold-38 | ✅ | ✅ |  |
| harold-43 | ✅ | ✅ |  |
| harold-44 | ✅ | ✅ |  |
| harold-45 | ✅ | ✅ |  |
| harold-46 | ✅ | ✅ |  |
| harold-47 | ✅ | ✅ |  |
| harold-48 | ✅ | ✅ |  |
| harold-49 | ✅ | ✅ |  |
| harold-50 | ✅ | ✅ |  |
| harold-51 | ✅ | ✅ |  |
| harold-52 | ✅ | ✅ |  |
| harold-53 | ✅ | ✅ |  |
| harold-58 | ✅ | ✅ |  |
| harold-61 | ✅ | ✅ |  |
| harold-62 | ✅ | ✅ |  |
| harold-69 | ✅ | ✅ |  |
| harold-70 | ✅ | ✅ |  |
| harold-71 | ✅ | ✅ |  |
| harold-80 | ✅ | ✅ |  |
| harold-81 | ✅ | ✅ |  |
| harold-82 | ✅ | ✅ |  |
| harold-83 | ✅ | ✅ |  |
| harold-84 | ✅ | ✅ |  |
| harold-86 | ✅ | ✅ |  |
| harold-91 | ✅ | ✅ |  |
| harold-94 | ✅ | ✅ |  |
| harold-97 | ✅ | ✅ |  |
