# XSLT conformance: Miscellaneous

[Conformance](../index.md) › [XSLT](../xslt30.md)

W3C XSLT 3.0 test suite. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [backwards](#backwards) | 47 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [bug](#bug) | 83 | 100% ✅ | 100% ✅ | 100% ✅ | 98.8% ✅ · 1.2% ⚪ |
| [built-in-templates](#built-in-templates) | 6 | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ |
| [catalog](#catalog) | 13 | 69.2% ✅ · 30.8% ⚪ | 69.2% ✅ · 30.8% ⚪ | 69.2% ✅ · 30.8% ⚪ | 46.2% ✅ · 53.8% ⚪ |
| [collations](#collations) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 97.6% ✅ · 2.4% ❌ |
| [docbook](#docbook) | 2 | 100% ✅ | 100% ✅ | 50.0% ✅ · 50.0% ❌ | 100% ⚪ |
| [embedded-stylesheet](#embedded-stylesheet) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 16.7% ✅ · 83.3% ⚪ |
| [error](#error) | 543 | 93.9% ✅ · 6.1% ⚪ | 93.9% ✅ · 6.1% ⚪ | 94.3% ✅ · 5.7% ⚪ | 87.5% ✅ · 2.4% ❌ · 10.1% ⚪ |
| [forwards](#forwards) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [initial-function](#initial-function) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [initial-mode](#initial-mode) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 80.0% ✅ · 20.0% ❌ |
| [initial-template](#initial-template) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [regex-classes](#regex-classes) | 120 | 75.8% ✅ · 24.2% ⚪ | 75.8% ✅ · 24.2% ⚪ | 81.7% ✅ · 18.3% ⚪ | 81.7% ✅ · 18.3% ⚪ |
| [regex](#regex) | 65 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [regex-syntax](#regex-syntax) | 990 | 100% ✅ | 100% ✅ | 100% ✅ | 99.7% ✅ · 0.3% ❌ |
| [regex-syntax-xslt20](#regex-syntax-xslt20) | 0 | – | – | – | – |
| [seqtor](#seqtor) | 72 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [streaming-fallback](#streaming-fallback) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 66.7% ✅ · 33.3% ⚪ |
| [whitespace](#whitespace) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 96.4% ✅ · 3.6% ⚪ |
| [xml-version](#xml-version) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 59.5% ✅ · 40.5% ⚪ |
| [xslt-compat](#xslt-compat) | 13 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 2159 | 96.9% ✅ · 3.1% ⚪ | 96.9% ✅ · 3.1% ⚪ | 97.3% ✅ · 0.1% ❌ · 2.7% ⚪ | 93.5% ✅ · 0.8% ❌ · 5.7% ⚪ |

## backwards

exemplar: 47 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 47 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 47 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 47 ✅ · 0 ❌ · 0 ⚪

47 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| backwards-001 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-002 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-003 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-004 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-005 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-006 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-007 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-008 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-009 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-010 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-011 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-012 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-013 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-014 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-015 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-016 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-017 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;This should be XHTML&#60;/title&#62;", Saxon-HE "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;This should be XHTML&#60;/t"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;This should be XHTML&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;This link should be escaped: &#60;a href="file:///My Documents/page.html"&#62;click here&#60;/a&#62;&#60;/p&#62; &#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;This should be XHTML&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;This link should be escaped: &#60;a href="file:///My Documents/page.html"&#62;click here&#60;/a&#62;&#60;/p&#62; &#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;This should be XHTML&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;This link should be escaped: &#60;a href="file:///My Documents/page.html"&#62;click here&#60;/a&#62;&#60;/p&#62; &#60;/body&#62; &#60;/html&#62;</code></details> |
| backwards-019 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-019b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;In 1.0 mode this should be X", Saxon-HE "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;In 1.0 mode this should"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;In 1.0 mode this should be XML (not XHTML)&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;This link should therefore be escaped: &#60;a href="file:///My D%C3%B8cuments/page.html"&#62;click here&#60;/a&#62;&#60;/p&#62;…</code><br><b>Saxon-HE</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;In 1.0 mode this should be XML (not XHTML)&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;This link should therefore be escaped: &#60;a href="file:///My D%C3%B8cuments/page.html"&#62;click here&#60;/a&#62;&#60;/p&#62;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;In 1.0 mode this should be XML (not XHTML)&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;This link should therefore be escaped: &#60;a href="file:///My D%C3%B8cuments/page.html"&#62;cli…</code></details> |
| backwards-020 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-021 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-022 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-023 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-024 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-025 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-026 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-027 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-028 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-029 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-030 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-031 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-032 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-033 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-034 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-035 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-036 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-037 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-038 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-039 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-040 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-041 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-042 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-043 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-044 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-045 | ✅ | ✅ | ✅ | ✅ |  |
| backwards-046 | ✅ | ✅ | ✅ | ✅ |  |

## bug

exemplar: 83 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 83 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 83 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 82 ✅ · 0 ❌ · 1 ⚪

86 tests, 10 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| bug-0101 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0201 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0301 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0302 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://abc.uri/&#92;" xmlns:z=&#92;"http://z.uri/&#92;" changed=&#92;"2004-04-06&#92;"&#62;&#60;z:a a-foo=&#92;"a-bar&#92;"/&#62;&#60;z:b b-foo=&#92;"b-bar&#92;"/&#62;&#60;c c-foo=&#92;"c-bar&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:z=&#92;"http://z.uri/&#92;" xmlns=&#92;"http://abc.uri/&#92;" changed=&#92;"2004-04-06&#92;"&#62;&#60;z:a a-foo=&#92;"a-bar&#92;"/&#62;&#60;z:b b-foo=&#92;"b-bar&#92;"/&#62;&#60;c c-foo=&#92;"c-bar&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://abc.uri/" xmlns:z="http://z.uri/" changed="2004-04-06"&#62;&#60;z:a a-foo="a-bar"/&#62;&#60;z:b b-foo="b-bar"/&#62;&#60;c c-foo="c-bar"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:z="http://z.uri/" xmlns="http://abc.uri/" changed="2004-04-06"&#62;&#60;z:a a-foo="a-bar"/&#62;&#60;z:b b-foo="b-bar"/&#62;&#60;c c-foo="c-bar"/&#62;&#60;/out&#62;</code></details> |
| bug-0303 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0304 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE, indentation. exemplar "&#60;!DOCTYPE html&#62;&#60;html&#62;&#92;n &#60;body&#62;&#92;n &#60;h2 style=&#92;"clear: all&#92;"&#62;&#60;/h2&#62;&#92;n &#60;/body&#62;&#92;n&#60;/html&#62;", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#92;n &#60;body&#62;&#92;n &#60;h2 style=&#92;"clear: all&#92;"&#62;&#60;/h2&#62;&#92;n &#60;/body&#62;&#92;n&#60;/html&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;body&#62; &#60;h2 style="clear: all"&#62;&#60;/h2&#62; &#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;html&#62; &#60;body&#62; &#60;h2 style="clear: all"&#62;&#60;/h2&#62; &#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;body&#62; &#60;h2 style="clear: all"&#62;&#60;/h2&#62; &#60;/body&#62; &#60;/html&#62;</code></details> |
| bug-0305 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0401 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0501 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0502 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0601 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0701 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0801 | ✅ | ✅ | ✅ | ✅ |  |
| bug-0901 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODC0002 (Reference to unknown entity &#38;mdash; at line 86 column 17).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; &#42; div1 &#42; div1 &#42; div2 &#42; div2 &#42; div2 &#42; div2 &#42; div1 &#42; div2 &#42; div2 &#42; div2 &#42; div2 &#42; div2 &#42; div2 &#42; div2 &#42; div1 &#42; div2 &#42; div2 &#42; div1 &#42; div2 &#42; div2 &#42; div2 &#42; div2 &#42; div2 &#42; div1 &#42; div2 &#42; div2 &#42; div2&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. FODC0002: Reference to unknown entity &#38;mdash; at line 86 column 17</details> |
| bug-1001 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1101 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1201 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1202 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1203 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1301 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE, indentation. exemplar "&#60;!DOCTYPE html&#62;&#60;html&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;"&#62;&#92;n &#60;title&#62;Atomic Number vs. Atomic Weight&#60;/title&#62;&#92;n &#60;/he", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;"&#62;&#92;n &#60;title&#62;Atomic Number vs. Atomic Weight&#60;/title&#62;&#92;n "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8"&#62; &#60;title&#62;Atomic Number vs. Atomic Weight&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;h1&#62;Atomic Number vs. Atomic Weight&#60;/h1&#62; &#60;table&#62; &#60;th&#62;Element&#60;/th&#62; &#60;th&#62;Atomic Number&#60;/th&#62; &#60;th&#62;Atomic Weight&#60;/th&#62; &#60;tr&#62; &#60;td&#62;Aluminum&#60;/td&#62; &#60;td&#62;13…</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;html&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8"&#62; &#60;title&#62;Atomic Number vs. Atomic Weight&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;h1&#62;Atomic Number vs. Atomic Weight&#60;/h1&#62; &#60;table&#62; &#60;th&#62;Element&#60;/th&#62; &#60;th&#62;Atomic Number&#60;/th&#62; &#60;th&#62;Atomic Weight&#60;/th&#62; &#60;tr&#62; &#60;td&#62;Aluminum&#60;/td&#62; &#60;td&#62;13…</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8"&#62; &#60;title&#62;Atomic Number vs. Atomic Weight&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;h1&#62;Atomic Number vs. Atomic Weight&#60;/h1&#62; &#60;table&#62; &#60;th&#62;Element&#60;/th&#62; &#60;th&#62;Atomic Number&#60;/th&#62; &#60;th&#62;Atomic Weight&#60;/th&#62; &#60;tr&#62; &#60;td&#62;Aluminum&#60;/td&#62; &#60;td&#62;13…</code></details> |
| bug-1401 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1402 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1403 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1404 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1405 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1406 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1501 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1601 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1701 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE, indentation. exemplar "&#60;!DOCTYPE html&#62;&#60;html&#62;&#92;n &#60;body&#62;&#92;n &#60;h1&#62;Results of Group A&#60;/h1&#62;&#92;n &#60;table cellpadding=&#92;"5&#92;"&#62;&#92;n &#60;tr&#62;&#92;n &#60;td&#62;Team&#60;/td&#62;&#92;n &#60;td&#62;Played&#60;/td&#62;&#92;n &#60;td&#62;", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#92;n &#60;body&#62;&#92;n &#60;h1&#62;Results of Group A&#60;/h1&#62;&#92;n &#60;table cellpadding=&#92;"5&#92;"&#62;&#92;n &#60;tr&#62;&#92;n &#60;td&#62;Team&#60;/td&#62;&#92;n &#60;td&#62;Played&#60;/"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;body&#62; &#60;h1&#62;Results of Group A&#60;/h1&#62; &#60;table cellpadding="5"&#62; &#60;tr&#62; &#60;td&#62;Team&#60;/td&#62; &#60;td&#62;Played&#60;/td&#62; &#60;td&#62;Won&#60;/td&#62; &#60;td&#62;Drawn&#60;/td&#62; &#60;td&#62;Lost&#60;/td&#62; &#60;td&#62;For&#60;/td&#62; &#60;td&#62;Against&#60;/td&#62; &#60;/tr&#62; &#60;tr&#62; &#60;td&#62;Brazil&#60;/td&#62; &#60;td&#62;3&#60;/td&#62; &#60;td&#62;2&#60;/td&#62; &#60;td&#62;0&#60;/td&#62; &#60;td&#62;1&#60;/td&#62; &#60;td&#62;6&#60;/td&#62; &#60;td&#62;3&#60;/td&#62; &#60;/tr&#62; &#60;tr&#62; &#60;td&#62;Scot…</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;html&#62; &#60;body&#62; &#60;h1&#62;Results of Group A&#60;/h1&#62; &#60;table cellpadding="5"&#62; &#60;tr&#62; &#60;td&#62;Team&#60;/td&#62; &#60;td&#62;Played&#60;/td&#62; &#60;td&#62;Won&#60;/td&#62; &#60;td&#62;Drawn&#60;/td&#62; &#60;td&#62;Lost&#60;/td&#62; &#60;td&#62;For&#60;/td&#62; &#60;td&#62;Against&#60;/td&#62; &#60;/tr&#62; &#60;tr&#62; &#60;td&#62;Brazil&#60;/td&#62; &#60;td&#62;3&#60;/td&#62; &#60;td&#62;2&#60;/td&#62; &#60;td&#62;0&#60;/td&#62; &#60;td&#62;1&#60;/td&#62; &#60;td&#62;6&#60;/td&#62; &#60;td&#62;3&#60;/td&#62; &#60;/tr&#62; &#60;tr&#62; &#60;td&#62;Scot…</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;body&#62; &#60;h1&#62;Results of Group A&#60;/h1&#62; &#60;table cellpadding="5"&#62; &#60;tr&#62; &#60;td&#62;Team&#60;/td&#62; &#60;td&#62;Played&#60;/td&#62; &#60;td&#62;Won&#60;/td&#62; &#60;td&#62;Drawn&#60;/td&#62; &#60;td&#62;Lost&#60;/td&#62; &#60;td&#62;For&#60;/td&#62; &#60;td&#62;Against&#60;/td&#62; &#60;/tr&#62; &#60;tr&#62; &#60;td&#62;Brazil&#60;/td&#62; &#60;td&#62;3&#60;/td&#62; &#60;td&#62;2&#60;/td&#62; &#60;td&#62;0&#60;/td&#62; &#60;td&#62;1&#60;/td&#62; &#60;td&#62;6&#60;/td&#62; &#60;td&#62;3&#60;/td&#62; &#60;/tr&#62; &#60;tr&#62; &#60;td&#62;Scot…</code></details> |
| bug-1801 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;foo xmlns=&#92;"http://pre.uri/&#92;"&#62;&#60;bar xmlns:pre=&#92;"http://pre.uri/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;/foo&#62;", Saxon-HE "&#60;foo xmlns=&#92;"http://pre.uri/&#92;"&#62;&#60;bar xmlns=&#92;"&#92;" xmlns:pre=&#92;"http://pre.uri/&#92;"/&#62;&#60;/foo&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;foo xmlns="http://pre.uri/"&#62;&#60;bar xmlns:pre="http://pre.uri/" xmlns=""/&#62;&#60;/foo&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;foo xmlns="http://pre.uri/"&#62;&#60;bar xmlns="" xmlns:pre="http://pre.uri/"/&#62;&#60;/foo&#62;</code></details> |
| bug-1802 | ✅ | ✅ | ✅ | ✅ |  |
| bug-1901 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;test&#60;/title&#62;&#92;n &#60;/head&#62;&#92;n &#60;bo", Saxon-HE "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;test&#60;/title&#62;&#92;n &#60;/head&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;test&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;dl&#62; &#60;dt&#62;term in glossary-entries&#60;/dt&#62; &#60;dd&#62; &#60;div&#62;present to test the gathering functions&#60;/div&#62; &#60;/dd&#62; &#60;dt&#62;term in glossary-entries&#60;/dt&#62; &#60;dd&#62; &#60;div…</code><br><b>Saxon-HE</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;test&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;dl&#62; &#60;dt&#62;term in glossary-entries&#60;/dt&#62; &#60;dd&#62; &#60;div&#62;present to test the gathering functions&#60;/div&#62; &#60;/dd&#62; &#60;dt&#62;term in glossary-entries&#60;/dt&#62; &#60;dd&#62; &#60;div…</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;test&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;dl&#62; &#60;dt&#62;term in glossary-entries&#60;/dt&#62; &#60;dd&#62; &#60;div&#62;present to test the gathering functions&#60;/div&#62; &#60;/dd&#62; &#60;dt&#62;term in glossary-entries…</code></details> |
| bug-2001 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2101 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2102 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2201 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2301 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2401 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE, indentation. exemplar "&#60;!DOCTYPE html&#62;&#60;HTML&#62;&#92;n &#60;HEAD&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;"&#62;&#92;n &#60;TITLE&#62;About Author and Credits&#60;/TITLE&#62;&#92;n &#60;/HEAD&#62;&#92;n &#60;", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;HTML&#62;&#92;n &#60;HEAD&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;"&#62;&#92;n &#60;TITLE&#62;About Author and Credits&#60;/TITLE&#62;&#92;n &#60;/HEA"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;HTML&#62; &#60;HEAD&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8"&#62; &#60;TITLE&#62;About Author and Credits&#60;/TITLE&#62; &#60;/HEAD&#62; &#60;BODY&#62;&#60;H2&#62;Credits&#60;/H2&#62; &#60;TABLE&#62; &#60;TR&#62; &#60;TD&#62;&#60;B&#62;Acquisitions Editor&#60;/B&#62;: &#60;/TD&#62; &#60;TD&#62;John Osborne&#60;/TD&#62; &#60;/TR&#62; &#60;TR&#62; &#60;TD&#62;&#60;B&#62;Development Editor&#60;/B&#62;: &#60;/TD&#62; &#60;TD&#62;Terri V…</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;HTML&#62; &#60;HEAD&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8"&#62; &#60;TITLE&#62;About Author and Credits&#60;/TITLE&#62; &#60;/HEAD&#62; &#60;BODY&#62; &#60;H2&#62;Credits&#60;/H2&#62; &#60;TABLE&#62; &#60;TR&#62; &#60;TD&#62;&#60;B&#62;Acquisitions Editor&#60;/B&#62;: &#60;/TD&#62; &#60;TD&#62;John Osborne&#60;/TD&#62; &#60;/TR&#62; &#60;TR&#62; &#60;TD&#62;&#60;B&#62;Development Editor&#60;/B&#62;: &#60;/TD&#62; &#60;TD&#62;Terri …</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE HTML&#62; &#60;HTML&#62; &#60;HEAD&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8"&#62; &#60;TITLE&#62;About Author and Credits&#60;/TITLE&#62; &#60;/HEAD&#62; &#60;BODY&#62; &#60;H2&#62;Credits&#60;/H2&#62; &#60;TABLE&#62; &#60;TR&#62; &#60;TD&#62;&#60;B&#62;Acquisitions Editor&#60;/B&#62;: &#60;/TD&#62; &#60;TD&#62;John Osborne&#60;/TD&#62; &#60;/TR&#62; &#60;TR&#62; &#60;TD&#62;&#60;B&#62;Development Editor&#60;/B&#62;: &#60;/TD&#62; &#60;TD&#62;Terri…</code></details> |
| bug-2501 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2502 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2601 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2701 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2702 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2703 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2801 | ✅ | ✅ | ✅ | ✅ |  |
| bug-2901 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3001 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3101 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3102 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3201 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3301 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3401 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3501 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: a DOCTYPE only one writes. exemplar "&#60;html xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=ISO-8859-1&#92;" /&#62;&#92;n &#60;title&#62;1988-1990&#60;/title&#62;&#92;n ", Saxon-JS 2 "&#60;!DOCTYPE html&#62;&#60;html xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=ISO-8859-1&#92;" /&#62;&#92;n &#60;title&#62;1988-19"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62;&#60;meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1" /&#62; &#60;title&#62;1988-1990&#60;/title&#62; &#60;/head&#62; &#60;body bgcolor="#ffffff"&#62; &#60;font face="Georgia, Times New Roman, Times, serif"&#62; &#60;p&#62;&#60;img height="85" src="1988-1990words&#95;files/songbookcoverNAVI.…</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62;&#60;meta http-equiv="Content-Type" content="text/html; charset=ISO-8859-1" /&#62; &#60;title&#62;1988-1990&#60;/title&#62; &#60;/head&#62; &#60;body bgcolor="#ffffff"&#62; &#60;font face="Georgia, Times New Roman, Times, serif"&#62; &#60;p&#62;&#60;img height="85" src="1988-1990words&#95;files/son…</code></details> |
| bug-3601 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3701 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3801 | ✅ | ✅ | ✅ | ✅ |  |
| bug-3901 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4001 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4101 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4201 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4301 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4401 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4501 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4601 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4701 | ➖ | ➖ | ➖ | ➖ | for XSLT10 XSLT20 only |
| bug-4702 | ➖ | ➖ | ➖ | ➖ | for XSLT10 XSLT20 only |
| bug-4703 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| bug-4801 | ✅ | ✅ | ✅ | ✅ |  |
| bug-4901 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5001 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5101 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "ace-uri=&#92;"http://abc.com/&#92;"/&#62;&#93;&#92;n&#60;name xmlns=&#92;"http://abc.com/&#92;" xmlns:ZZZ=&#92;"http://def.com/&#92;" ZZZ:dasAttribut=&#92;"AttributWert&#92;"&#62;more text&#92;n &#60;/name&#62;;&#92;n&#60;/name&#62;;&#92;n&#92;n even ", Saxon-JS 2 "ace-uri=&#92;"http://abc.com/&#92;"/&#62;&#93;&#92;n&#60;name xmlns:ZZZ=&#92;"http://def.com/&#92;" xmlns=&#92;"http://abc.com/&#92;" ZZZ:dasAttribut=&#92;"AttributWert&#92;"&#62;more text&#92;n &#60;/name&#62;;&#92;n&#60;/name&#62;;&#92;n&#92;n even "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#91;&#60;diag name="test2" namespace-uri="http://xyz.com/"/&#62;&#93; &#60;test2 xmlns="http://xyz.com/"&#62;&#91;&#60;diag xmlns="" name="name" namespace-uri="http://xyz.com/"/&#62;&#93; &#60;name&#62;text &#91;&#60;diag xmlns="" name="name" namespace-uri="http://abc.com/"/&#62;&#93; &#60;name xmlns="http://abc.com/" xmlns:ZZZ="http://def.com/" ZZZ:dasAttribu…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#91;&#60;diag name="test2" namespace-uri="http://xyz.com/"/&#62;&#93; &#60;test2 xmlns="http://xyz.com/"&#62;&#91;&#60;diag xmlns="" name="name" namespace-uri="http://xyz.com/"/&#62;&#93; &#60;name&#62;text &#91;&#60;diag xmlns="" name="name" namespace-uri="http://abc.com/"/&#62;&#93; &#60;name xmlns:ZZZ="http://def.com/" xmlns="http://abc.com/" ZZZ:dasAttribu…</code></details> |
| bug-5201 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5301 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5302 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5401 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5501 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5601 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5701 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5801 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5802 | ✅ | ✅ | ✅ | ✅ |  |
| bug-5901 | ✅ | ✅ | ✅ | ✅ |  |
| bug-6001 | ✅ | ✅ | ✅ | ✅ |  |
| bug-6101 | ✅ | ✅ | ✅ | ✅ |  |
| bug-6201 | ✅ | ✅ | ✅ | ✅ |  |
| bug-6301 | ✅ | ✅ | ✅ | ✅ |  |
| bug-6401 | ✅ | ✅ | ✅ | ✅ |  |

## built-in-templates

exemplar: 5 ✅ · 0 ❌ · 1 ⚪<br>exemplar (async): 5 ✅ · 0 ❌ · 1 ⚪<br>Saxon-HE: 5 ✅ · 0 ❌ · 1 ⚪<br>Saxon-JS 2: 5 ✅ · 0 ❌ · 1 ⚪

6 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| built-in-templates-0101 | ✅ | ✅ | ✅ | ✅ |  |
| built-in-templates-0102 | ✅ | ✅ | ✅ | ✅ |  |
| built-in-templates-0201 | ✅ | ✅ | ✅ | ✅ |  |
| built-in-templates-0202 | ✅ | ✅ | ✅ | ✅ |  |
| built-in-templates-0301 | ✅ | ✅ | ✅ | ✅ |  |
| built-in-templates-0302 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1660: xsl:type needs a schema-aware processor at line 13, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/built-in-templates/built-in-templates-0302.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1660: xsl:type needs a schema-aware processor at line 13, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/built-in-templates/built-in-templates-0302.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1660: The xsl:type attribute is available only with a schema-aware XSLT processor<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |

## catalog

exemplar: 9 ✅ · 0 ❌ · 4 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 4 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 4 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 7 ⚪

13 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| catalog-001 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 7, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-001.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 7, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-001.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| catalog-002 | ✅ | ✅ | ✅ | ✅ |  |
| catalog-003 | ✅ | ✅ | ✅ | ✅ |  |
| catalog-004 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODC0002 (Reference to unknown entity &#38;version; at line 7 column 30).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out/&#62;</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. FODC0002: Reference to unknown entity &#38;version; at line 7 column 30</details> |
| catalog-005 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware; needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-005.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware; needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-005.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness; needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| catalog-005b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-005.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-005.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| catalog-006 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODC0002 (Reference to unknown entity &#38;version; at line 7 column 30).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out/&#62;</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. FODC0002: Reference to unknown entity &#38;version; at line 7 column 30</details> |
| catalog-006b | ✅ | ✅ | ✅ | ✅ |  |
| catalog-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;absent/&#62;&#92;n &#60;spurious/&#62;&#92;n&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#92;n &#60;absent/&#62;&#92;n &#60;spurious/&#62;&#92;n&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;absent/&#62; &#60;spurious/&#62; &#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;absent/&#62; &#60;spurious/&#62; &#60;/out&#62;</code></details> |
| catalog-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;absentFromSyntax/&#62;&#92;n &#60;absentFromSchema/&#62;&#92;n&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#92;n &#60;absentFromSyntax/&#62;&#92;n &#60;absentFromSchema/&#62;&#92;n&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;absentFromSyntax/&#62; &#60;absentFromSchema/&#62; &#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;absentFromSyntax/&#62; &#60;absentFromSchema/&#62; &#60;/out&#62;</code></details> |
| catalog-009 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-009.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/catalog/catalog-009.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| catalog-010 | ✅ | ✅ | ✅ | ✅ |  |
| catalog-012 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODC0002 (Reference to unknown entity &#38;version; at line 7 column 30).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out/&#62;</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. FODC0002: Reference to unknown entity &#38;version; at line 7 column 30</details> |

## collations

exemplar: 42 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 42 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 42 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 41 ✅ · 1 ❌ · 0 ⚪

42 tests, 1 with outputs that differ, and 1 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| collations-0101 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0102 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0103 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0104 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0105 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0106 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0107 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0108 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0109 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0110 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0111 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0112 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0113 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0114 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0115 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0116 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0117 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0118 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0119 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0120 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0121 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0122 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0123 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0124 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0125 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0126 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0127 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0128 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "ut&#62;&#60;one&#62;true&#60;/one&#62;&#60;two&#62;true&#60;/two&#62;&#60;three&#62;true&#60;/three&#62;&#60;/out&#62;", Saxon-JS 2 "ut&#62;&#60;one&#62;true&#60;/one&#62;&#60;two&#62;true&#60;/two&#62;&#60;three&#62;false&#60;/three&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;one&#62;true&#60;/one&#62;&#60;two&#62;true&#60;/two&#62;&#60;three&#62;true&#60;/three&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;one&#62;true&#60;/one&#62;&#60;two&#62;true&#60;/two&#62;&#60;three&#62;false&#60;/three&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;&#60;one&#62;true&#60;/one&#62;&#60;two&#62;true&#60;/two&#62;&#60;three&#62;false&#60;/three&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;one&#62;true&#60;/one&#62;&#60;two&#62;true&#60;/two&#62;&#60;three&#62;true&#60;/three&#62;&#60;/out&#62;</details> |
| collations-0201 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0301 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0401 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0402 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0403 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0501 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0502 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0503 | ✅ | ✅ | ✅ | ✅ |  |
| collations-0601 | ✅ | ✅ | ✅ | ✅ |  |
| collations-1001 | ✅ | ✅ | ✅ | ✅ |  |
| collations-1002 | ✅ | ✅ | ✅ | ✅ |  |
| collations-1003 | ✅ | ✅ | ✅ | ✅ |  |
| collations-1004 | ✅ | ✅ | ✅ | ✅ |  |
| collations-1005 | ✅ | ✅ | ✅ | ✅ |  |
| collations-1006 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> A processor without the collation that default-collation names raises the static error XTSE0125, but the test accepts only FOCH0002 from it. XSLT 3.0 §3.7.1: "It is a static error if the value of an &#91;xsl:&#93;default-collation attribute, after resolving against the base URI, contains no URI that the implementation recognizes as a collation URI."; XSLT 3.0 §13.4: "the error code should be the same as if the collation URI were not recognized" |

## docbook

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 1 ✅ · 1 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 2 ⚪

2 tests, 2 with outputs that differ, and 2 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| docbook-001 | ✅ | ✅ | ❌ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error XTMM9000 (Processing terminated by xsl:message at line 244 in chunker.xsl).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62;&#60;head&#62;&#60;title&#62;Transforming JSON using XSLT 3.0&#60;/title&#62;&#60;link rel="stylesheet" type="text/css" href="docbook.css"/&#62;&#60;meta name="generator" content="DocBook XSL Stylesheets V1.79.1"/&#62;&#60;meta name="description" content="The XSLT 3.0 and XPath 3.1 spe…</code><br><b>Saxon-HE</b>: error XTMM9000<br><b>Saxon-JS 2</b>: error XTSE0165<br><b>Saxon-HE</b> ❌ XTMM9000: Processing terminated by xsl:message at line 244 in chunker.xsl<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. XTSE0165: xsl:include of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/docbook/docbook-xsl-1.79.1/common/common.xsl failed:Reference to unknown entity &#38;lowercase; at line 2077 column 72</details> |
| docbook-002 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xtent=&#92;"0.4in&#92;" precedence=&#92;"true&#92;" dis… (91574 characters, sha256 1e44d1f1a78a927a)", Saxon-HE "xtent=&#92;"0.4in&#92;" precedence=&#92;"true&#92;" dis… (91497 characters, sha256 1c6f54e5c1f57ec5)"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;fo:root xmlns:fo="http://www.w3.org/1999/XSL/Format" font-family="serif,Symbol,ZapfDingbats" font-size="10pt" text-align="justify" line-height="normal" font-selection-strategy="character-by-character" line-height-shift-adjustment="disregard-shifts" writing-mode="lr-tb" language="en"&#62;&#60;fo:layout-mast…</code><br><b>Saxon-HE</b>: result <code>&#60;fo:root xmlns:fo="http://www.w3.org/1999/XSL/Format" font-family="serif,Symbol,ZapfDingbats" font-size="10pt" text-align="justify" line-height="normal" font-selection-strategy="character-by-character" line-height-shift-adjustment="disregard-shifts" writing-mode="lr-tb" language="en"&#62;&#60;fo:layout-mast…</code><br><b>Saxon-JS 2</b>: error XTSE0165<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. XTSE0165: xsl:include of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/docbook/docbook-xsl-1.79.1/common/common.xsl failed:Reference to unknown entity &#38;lowercase; at line 2077 column 72</details> |
| docbook-003 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Reads part of a document through a fragment identifier, whose effect is up to the processor. XSLT 3.0 §18.1: "The process of obtaining a document node given a URI is the same as for the docFO30 function."; Functions and Operators 3.1 §14.6.1: "The effect of a fragment identifier in the supplied URI is implementation-defined." |
| docbook-004 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Reads part of a document through a fragment identifier, whose effect is up to the processor. XSLT 3.0 §18.1: "The process of obtaining a document node given a URI is the same as for the docFO30 function."; Functions and Operators 3.1 §14.6.1: "The effect of a fragment identifier in the supplied URI is implementation-defined." |

## embedded-stylesheet

exemplar: 18 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 3 ✅ · 0 ❌ · 15 ⚪

18 tests, 15 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| embedded-stylesheet-001 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;item xmlns:xsl="http://www.w3.org/1999/XSL/Transform" attr="atr3"&#62;&#60;subitem&#62;c&#60;/subitem&#62;&#60;/item&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-002 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;Hello Goodbye&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-003 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;Hello Goodbye&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-004 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:foo="http://www.foo.com"&#62;Hello Goodbye&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-005 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;pre&#62;28&#60;/pre&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-006 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;pre&#62;28&#60;/pre&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-007 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62;&#60;head&#62;&#60;title&#62;Summary&#60;/title&#62;&#60;/head&#62;&#60;body&#62;&#60;p&#62;Total Amount: 100&#60;/p&#62;&#60;/body&#62;&#60;/html&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-008 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;Summary&#60;/title&#62;&#92;n &#60;/head&#62;&#92;n ", Saxon-HE "xmlns=&#92;"http://www.w3.org/1999/xhtml&#92;"&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=UTF-8&#92;" /&#62;&#92;n &#60;title&#62;Summary&#60;/title&#62;&#92;n &#60;/he"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;Summary&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;Total Amount: 100&#60;/p&#62; &#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;html xmlns="http://www.w3.org/1999/xhtml"&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=UTF-8" /&#62; &#60;title&#62;Summary&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;Total Amount: 100&#60;/p&#62; &#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-009 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;pre&#62;28&#60;/pre&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-010 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; &#60;in xmlns:foo="http://foo.test.com" xmlns:huh="http://unknown.com" att="att2"/&#62;&#60;inc1 xmlns:foo="http://foo.test.com"/&#62;&#60;inc2 xmlns:foo="http://foo.test.com" att="att2"/&#62; &#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-011 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;in xmlns:huh="http://unknown.com" att="att2"/&#62;&#60;inc1 xmlns:foo="http://foo.test.com"/&#62;&#60;inc2 xmlns:foo="http://foo.test.com" att="att2"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-012 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; &#60;elem&#62;1 Matched Item element: Inside main stylesheet&#60;/elem&#62; &#60;elem&#62;2 Matched Item element: Inside main stylesheet&#60;/elem&#62; &#60;elem&#62;3 Matched Item element: Inside main stylesheet&#60;/elem&#62; &#60;str&#62;1 Matched Str element: Inside main stylesheet&#60;/str&#62; &#60;str&#62;2 Matched Str element: Inside main stylesheet&#60;/str&#62;&#60;…</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-013 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; &#60;elem&#62;1 Matched Item element: Inside main stylesheet&#60;/elem&#62; &#60;elem&#62;2 Matched Item element: Inside main stylesheet&#60;/elem&#62; &#60;elem&#62;3 Matched Item element: Inside main stylesheet&#60;/elem&#62; &#60;str&#62;1 Matched Str element: Inside main stylesheet&#60;/str&#62; &#60;str&#62;2 Matched Str element: Inside main stylesheet&#60;/str&#62;&#60;…</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-014 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; &#60;print&#95;a&#62;From the main stylesheet&#60;/print&#95;a&#62; &#60;print&#95;a&#62;From the main stylesheet&#60;/print&#95;a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-015 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error none (The test names no stylesheet for the driver to give Saxon-JS).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; &#60;print&#95;a&#62;From the main stylesheet&#60;/print&#95;a&#62; &#60;print&#95;a&#62;From the main stylesheet&#60;/print&#95;a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error none<br><b>Saxon-JS 2</b> ⚪ needs xsl-stylesheet-processing-instruction. no code: The test names no stylesheet for the driver to give Saxon-JS</details> |
| embedded-stylesheet-016 | ✅ | ✅ | ✅ | ✅ |  |
| embedded-stylesheet-017 | ✅ | ✅ | ✅ | ✅ |  |
| embedded-stylesheet-018 | ✅ | ✅ | ✅ | ✅ |  |

## error

exemplar: 509 ✅ · 0 ❌ · 33 ⚪<br>exemplar (async): 509 ✅ · 0 ❌ · 33 ⚪<br>Saxon-HE: 512 ✅ · 0 ❌ · 31 ⚪<br>Saxon-JS 2: 474 ✅ · 13 ❌ · 55 ⚪

576 tests, 60 with outputs that differ, and 3 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| error-0010a | ✅ | ✅ | ✅ | ✅ |  |
| error-0010b | ✅ | ✅ | ✅ | ✅ |  |
| error-0010c | ✅ | ✅ | ✅ | ✅ |  |
| error-0010d | ✅ | ✅ | ✅ | ✅ |  |
| error-0010e | ✅ | ✅ | ✅ | ✅ |  |
| error-0010f | ✅ | ✅ | ✅ | ✅ |  |
| error-0010g | ✅ | ✅ | ✅ | ✅ |  |
| error-0010h | ✅ | ✅ | ✅ | ✅ |  |
| error-0010i | ✅ | ✅ | ✅ | ✅ |  |
| error-0010j | ✅ | ✅ | ✅ | ✅ |  |
| error-0010k | ✅ | ✅ | ✅ | ✅ |  |
| error-0010l | ✅ | ✅ | ✅ | ✅ |  |
| error-0010m | ✅ | ✅ | ✅ | ✅ |  |
| error-0010n | ✅ | ✅ | ✅ | ✅ |  |
| error-0010o | ✅ | ✅ | ✅ | ✅ |  |
| error-0010p | ✅ | ✅ | ✅ | ✅ |  |
| error-0010q | ✅ | ✅ | ✅ | ✅ |  |
| error-0010r | ✅ | ✅ | ✅ | ✅ |  |
| error-0010s | ✅ | ✅ | ✅ | ✅ |  |
| error-0010t | ✅ | ✅ | ✅ | ✅ |  |
| error-0010u | ✅ | ✅ | ✅ | ✅ |  |
| error-0010v | ✅ | ✅ | ✅ | ✅ |  |
| error-0010w | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0090 (XTSE0090: xsl:include cannot have the attribute iref at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0010w.xsl, in the iref attribute). Saxon-HE: error XTSE0010 (Missing href attribute on xsl:include).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: error XTSE0090<br><b>Saxon-HE, Saxon-JS 2</b>: error XTSE0010</details> |
| error-0010x | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0170 (XTSE0170: xsl:variable cannot contain xsl:include at line 12, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0010x.xsl). Saxon-HE: error XTSE0010 (An xsl:variable element must not contain an xsl:include element).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0170<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-0010y | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0090 (XTSE0090: xsl:import cannot have the attribute iref at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0010y.xsl, in the iref attribute). Saxon-HE: error XTSE0010 (Missing href attribute on xsl:import).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: error XTSE0090<br><b>Saxon-HE, Saxon-JS 2</b>: error XTSE0010</details> |
| error-0010z | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0190 (XTSE0190: xsl:variable cannot contain xsl:import at line 12, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0010z.xsl). Saxon-HE: error XTSE0010 (An xsl:variable element must not contain an xsl:import element).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0190<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-0010aa | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ab | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ac | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ad | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ae | ✅ | ✅ | ✅ | ✅ |  |
| error-0010af | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ag | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ah | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ai | ✅ | ✅ | ✅ | ✅ |  |
| error-0010aj | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ak | ✅ | ✅ | ✅ | ✅ |  |
| error-0010al | ✅ | ✅ | ✅ | ✅ |  |
| error-0010am | ✅ | ✅ | ✅ | ✅ |  |
| error-0010an | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ao | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ap | ✅ | ✅ | ✅ | ✅ |  |
| error-0010aq | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ar | ✅ | ✅ | ✅ | ✅ |  |
| error-0010as | ✅ | ✅ | ✅ | ✅ |  |
| error-0010at | ✅ | ✅ | ✅ | ✅ |  |
| error-0010au | ✅ | ✅ | ✅ | ✅ |  |
| error-0010av | ✅ | ✅ | ✅ | ✅ |  |
| error-0010aw | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ax | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ay | ✅ | ✅ | ✅ | ✅ |  |
| error-0010az | ✅ | ✅ | ✅ | ✅ |  |
| error-0010ba | ✅ | ✅ | ✅ | ✅ |  |
| error-0010bb | ✅ | ✅ | ✅ | ✅ |  |
| error-0020a | ✅ | ✅ | ✅ | ✅ |  |
| error-0020b | ✅ | ✅ | ✅ | ✅ |  |
| error-0020c | ✅ | ✅ | ✅ | ✅ |  |
| error-0020d | ✅ | ✅ | ✅ | ✅ |  |
| error-0020e | ✅ | ✅ | ✅ | ✅ |  |
| error-0020f | ✅ | ✅ | ✅ | ✅ |  |
| error-0020g | ✅ | ✅ | ✅ | ✅ |  |
| error-0020h | ✅ | ✅ | ✅ | ✅ |  |
| error-0020i | ✅ | ✅ | ✅ | ✅ |  |
| error-0020j | ✅ | ✅ | ✅ | ✅ |  |
| error-0020k | ✅ | ✅ | ✅ | ✅ |  |
| error-0030a | ✅ | ✅ | ✅ | ✅ |  |
| error-0040a | ✅ | ✅ | ✅ | ✅ |  |
| error-0041a | ✅ | ✅ | ✅ | ✅ |  |
| error-0044a | ✅ | ✅ | ✅ | ✅ |  |
| error-0044aa | ✅ | ✅ | ✅ | ✅ |  |
| error-0044ab | ✅ | ✅ | ✅ | ✅ |  |
| error-0044ac | ✅ | ✅ | ✅ | ✅ |  |
| error-0045a | ✅ | ✅ | ✅ | ✅ |  |
| error-0045aa | ✅ | ✅ | ✅ | ✅ |  |
| error-0045ab | ✅ | ✅ | ✅ | ✅ |  |
| error-0045b | ✅ | ✅ | ✅ | ✅ |  |
| error-0045ba | ✅ | ✅ | ✅ | ✅ |  |
| error-0045bb | ✅ | ✅ | ✅ | ✅ |  |
| error-0045bc | ✅ | ✅ | ✅ | ✅ |  |
| error-0047a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0050a | ✅ | ✅ | ✅ | ✅ |  |
| error-0080a | ✅ | ✅ | ✅ | ✅ |  |
| error-0090a | ✅ | ✅ | ✅ | ✅ |  |
| error-0090b | ✅ | ✅ | ✅ | ✅ |  |
| error-0090c | ✅ | ✅ | ✅ | ✅ |  |
| error-0090d | ✅ | ✅ | ✅ | ✅ |  |
| error-0090e | ✅ | ✅ | ✅ | ✅ |  |
| error-0090f | ✅ | ✅ | ✅ | ✅ |  |
| error-0090g | ✅ | ✅ | ✅ | ✅ |  |
| error-0090h | ✅ | ✅ | ✅ | ✅ |  |
| error-0090i | ✅ | ✅ | ✅ | ✅ |  |
| error-0090j | ✅ | ✅ | ✅ | ✅ |  |
| error-0090k | ✅ | ✅ | ✅ | ✅ |  |
| error-0090l | ✅ | ✅ | ✅ | ✅ |  |
| error-0090m | ✅ | ✅ | ✅ | ✅ |  |
| error-0090n | ✅ | ✅ | ✅ | ✅ |  |
| error-0110a | ✅ | ✅ | ✅ | ✅ |  |
| error-0120a | ✅ | ✅ | ✅ | ✅ |  |
| error-0120b | ✅ | ✅ | ✅ | ✅ |  |
| error-0125a | ✅ | ✅ | ✅ | ✅ |  |
| error-0130a | ✅ | ✅ | ✅ | ✅ |  |
| error-0150a | ✅ | ✅ | ✅ | ✅ |  |
| error-0150b | ✅ | ✅ | ✅ | ✅ |  |
| error-0150c | ✅ | ✅ | ✅ | ✅ |  |
| error-0150d | ✅ | ✅ | ✅ | ✅ |  |
| error-0150e | ✅ | ✅ | ✅ | ✅ |  |
| error-0160a | ➖ | ➖ | ➖ | ➖ | for a processor without backwards&#95;compatibility |
| error-0165a | ✅ | ✅ | ✅ | ✅ |  |
| error-0165b | ✅ | ✅ | ✅ | ✅ |  |
| error-0165c | ✅ | ✅ | ✅ | ✅ |  |
| error-0165d | ✅ | ✅ | ✅ | ✅ |  |
| error-0165e | ✅ | ✅ | ✅ | ✅ |  |
| error-0165f | ✅ | ✅ | ✅ | ✅ |  |
| error-0165g | ✅ | ✅ | ✅ | ✅ |  |
| error-0165h | ✅ | ✅ | ✅ | ✅ |  |
| error-0165i | ✅ | ✅ | ✅ | ✅ |  |
| error-0170a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0170 (XTSE0170: xsl:variable cannot contain xsl:include at line 10, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0170a.xsl). Saxon-HE: error XTSE0010 (An xsl:variable element must not contain an xsl:include element).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0170<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-0170b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0170 (XTSE0170: xsl:template cannot contain xsl:include at line 10, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0170b.xsl). Saxon-HE: error XTSE0010 (An xsl:template element must not contain an xsl:include element).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0170<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-0180a | ✅ | ✅ | ✅ | ✅ |  |
| error-0180b | ✅ | ✅ | ✅ | ✅ |  |
| error-0180c | ✅ | ✅ | ✅ | ✅ |  |
| error-0180d | ✅ | ✅ | ✅ | ✅ |  |
| error-0180e | ✅ | ✅ | ✅ | ✅ |  |
| error-0180f | ✅ | ✅ | ✅ | ✅ |  |
| error-0190a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0190 (XTSE0190: xsl:variable cannot contain xsl:import at line 9, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0190a.xsl). Saxon-HE: error XTSE0010 (An xsl:variable element must not contain an xsl:import element).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0190<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-0190b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0190 (XTSE0190: xsl:template cannot contain xsl:import at line 9, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0190b.xsl). Saxon-HE: error XTSE0010 (An xsl:template element must not contain an xsl:import element).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0190<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-0200a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0200b | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0200c | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0210a | ✅ | ✅ | ✅ | ✅ |  |
| error-0210b | ✅ | ✅ | ✅ | ✅ |  |
| error-0210c | ✅ | ✅ | ✅ | ✅ |  |
| error-0210d | ✅ | ✅ | ✅ | ✅ |  |
| error-0210e | ✅ | ✅ | ✅ | ✅ |  |
| error-0210f | ✅ | ✅ | ✅ | ✅ |  |
| error-0215a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0215, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0215a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0215, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0215a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE0215, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE0215, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-0215b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0215, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0215b.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0215, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0215b.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE0215, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE0215, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-0220a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0220, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0220a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0220, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0220a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE0220, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE0220, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-0260a | ✅ | ✅ | ✅ | ✅ |  |
| error-0260b | ✅ | ✅ | ✅ | ✅ |  |
| error-0260c | ✅ | ✅ | ✅ | ✅ |  |
| error-0260d | ✅ | ✅ | ✅ | ✅ |  |
| error-0265a | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE0265 (XTSE0265: One module strips type annotations and another preserves them at line 3, column 1 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0265a2.xsl, in the input-type-annotations attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE0265<br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XTSE0265, got a result</details> |
| error-0270a | ✅ | ✅ | ✅ | ✅ |  |
| error-0280a | ✅ | ✅ | ✅ | ✅ |  |
| error-0280b | ✅ | ✅ | ✅ | ✅ |  |
| error-0280c | ✅ | ✅ | ✅ | ✅ |  |
| error-0280d | ✅ | ✅ | ✅ | ✅ |  |
| error-0280e | ✅ | ✅ | ✅ | ✅ |  |
| error-0280f | ✅ | ✅ | ✅ | ✅ |  |
| error-0290a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTDE0290 (XTDE0290: The prefix your of "your:qname" is not declared at line 25, column 11 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0290a.xsl, in the format attribute). Saxon-HE: error XTDE1460 (The namespace prefix in the format name your:qname is undeclared).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-HE</b>: error XTDE1460</details> |
| error-0340a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0340b | ✅ | ✅ | ✅ | ✅ |  |
| error-0340c | ✅ | ✅ | ✅ | ✅ |  |
| error-0340d | ✅ | ✅ | ✅ | ✅ |  |
| error-0350a | ✅ | ✅ | ✅ | ✅ |  |
| error-0350b | ✅ | ✅ | ✅ | ✅ |  |
| error-0370a | ✅ | ✅ | ✅ | ✅ |  |
| error-0410a | ✅ | ✅ | ✅ | ✅ |  |
| error-0420a | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE0420 (XTDE0420: The attribute x cannot be added to a document node at line 12, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0420a.xsl). Saxon-JS 2: error XTDE0410 (Cannot write attribute (Q{}x=5) after writing child nodes (level=2, start tag = a)).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE0420<br><b>Saxon-JS 2</b>: error XTDE0410<br><b>Saxon-JS 2</b> ❌ expected XTDE0420, got XTDE0410: Cannot write attribute (Q{}x=5) after writing child nodes (level=2, start tag = a)</details> |
| error-0420b | ✅ | ✅ | ✅ | ✅ |  |
| error-0430a | ✅ | ✅ | ✅ | ✅ |  |
| error-0440a | ✅ | ✅ | ✅ | ✅ |  |
| error-0440b | ✅ | ✅ | ✅ | ✅ |  |
| error-0450a | ✅ | ✅ | ✅ | ✅ |  |
| error-0500a | ✅ | ✅ | ✅ | ✅ |  |
| error-0500b | ✅ | ✅ | ✅ | ✅ |  |
| error-0500c | ✅ | ✅ | ✅ | ✅ |  |
| error-0500d | ✅ | ✅ | ✅ | ✅ |  |
| error-0505a | ✅ | ✅ | ✅ | ✅ |  |
| error-0510a | ✅ | ✅ | ✅ | ✅ |  |
| error-0520a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0520b | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0520c | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0520d | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0530a | ✅ | ✅ | ✅ | ✅ |  |
| error-0540a | ✅ | ✅ | ✅ | ✅ |  |
| error-0545a | ✅ | ✅ | ✅ | ✅ |  |
| error-0545b | ✅ | ✅ | ✅ | ✅ |  |
| error-0550a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0550 (XTSE0550: mode must list modes, each once, or be #all at line 13, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0550a.xsl, in the mode attribute). Saxon-HE: error XTSE0020 (Invalid QName {name!1223}).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0550<br><b>Saxon-HE</b>: error XTSE0020</details> |
| error-0550b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0550 (XTSE0550: mode must list modes, each once, or be #all at line 22, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0550b.xsl, in the mode attribute). Saxon-HE: error XTSE0020 (Invalid QName {}).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0550<br><b>Saxon-HE</b>: error XTSE0020</details> |
| error-0550c | ✅ | ✅ | ✅ | ✅ |  |
| error-0550d | ✅ | ✅ | ✅ | ✅ |  |
| error-0550e | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0550 (XTSE0550: mode must list modes, each once, or be #all at line 22, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0550e.xsl, in the mode attribute). Saxon-HE: error XTSE0020 (Invalid QName {c#}).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0550<br><b>Saxon-HE</b>: error XTSE0020</details> |
| error-0550f | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE0550 (XTSE0550: mode must list modes, each once, or be #all at line 22, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0550f.xsl, in the mode attribute). Saxon-HE: error XTSE0020 (Invalid QName {c#}).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE0550<br><b>Saxon-HE</b>: error XTSE0020</details> |
| error-0555a | ✅ | ✅ | ✅ | ✅ |  |
| error-0555b | ✅ | ✅ | ✅ | ✅ |  |
| error-0555c | ✅ | ✅ | ✅ | ✅ |  |
| error-0560a | ✅ | ✅ | ✅ | ✅ |  |
| error-0560b | ✅ | ✅ | ✅ | ✅ |  |
| error-0560c | ✅ | ✅ | ✅ | ✅ |  |
| error-0560d | ✅ | ✅ | ✅ | ✅ |  |
| error-0570a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0570, got XTSE1660: type="xs:ID" needs a schema-aware processor at line 13, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0570a.xsl, in the type attribute<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0570, got XTSE1660: type="xs:ID" needs a schema-aware processor at line 13, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0570a.xsl, in the type attribute<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE0570, got XTSE1660: The @type attribute is available only with a schema-aware XSLT processor<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE0570, got XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| error-0570b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0570, got XTSE1660: type="xs:ID" needs a schema-aware processor at line 13, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0570b.xsl, in the type attribute<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0570, got XTSE1660: type="xs:ID" needs a schema-aware processor at line 13, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0570b.xsl, in the type attribute<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE0570, got XTSE1660: The @type attribute is available only with a schema-aware XSLT processor<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE0570, got XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| error-0570c | ✅ | ✅ | ✅ | ✅ |  |
| error-0570d | ✅ | ✅ | ✅ | ✅ |  |
| error-0580a | ✅ | ✅ | ✅ | ✅ |  |
| error-0580b | ✅ | ✅ | ✅ | ✅ |  |
| error-0590a | ✅ | ✅ | ✅ | ✅ |  |
| error-0600a | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects XTTE0600, an XSLT 2.0 code that XSLT 3.0 does not have. The default of a template parameter has the wrong type (XTTE0590). XSLT 3.0 §9.2.1: "If no value was supplied by the caller, and if the parameter is not mandatory, then the default value is used as the supplied value"; XSLT 3.0 §9.2.1: "It is a type error if the conversion of the supplied value of a parameter to its required type fails." |
| error-0610a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0610b | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE0700 (XTDE0700: The parameter &#36;p needs a value at line 20, column 9 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0610a.xsl). Saxon-JS 2: error XTTE0600 (Required cardinality of value in 'xsl:param name="Q{}p"' expression is exactly one; supplied value is empty).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE0700<br><b>Saxon-JS 2</b>: error XTTE0600<br><b>Saxon-JS 2</b> ❌ expected XTDE0700, got XTTE0600: Required cardinality of value in 'xsl:param name="Q{}p"' expression is exactly one; supplied value is empty</details> |
| error-0610c | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0610d | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects XTDE0700, the error for a template parameter with no value. The parameter is a stylesheet parameter, which is implicitly mandatory because it has no default and its type refuses the empty sequence (XTDE0050). XSLT 3.0 §2.3.2: "It is a dynamic error if a stylesheet declares a visible stylesheet parameter that is explicitly or implicitly mandatory, and no value for this parameter is supplied when the stylesheet is primed."; XSLT 3.0 §9.2.2: "It is a dynamic error if a template that has an explicitly mandatory or implicitly mandatory parameter is invoked without supplying a value for that parameter." |
| error-0620a | ✅ | ✅ | ✅ | ✅ |  |
| error-0620b | ✅ | ✅ | ✅ | ✅ |  |
| error-0630a | ✅ | ✅ | ✅ | ✅ |  |
| error-0630b | ✅ | ✅ | ✅ | ✅ |  |
| error-0630c | ✅ | ✅ | ✅ | ✅ |  |
| error-0640a | ✅ | ✅ | ✅ | ✅ |  |
| error-0640b | ✅ | ✅ | ✅ | ✅ |  |
| error-0640c | ✅ | ✅ | ✅ | ✅ |  |
| error-0640d | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE0640 (XTDE0640: The variable &#36;p depends on its own value at line 19, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0640d.xsl, at character 7 of the match attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE0640<br><b>Saxon-JS 2</b>: result <code>&#60;doc&#62;00&#60;/doc&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XTDE0640, got a result</details> |
| error-0640e-1 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0640e-2 | ✅ | ✅ | ✅ | ✅ |  |
| error-0640f | ✅ | ✅ | ✅ | ✅ |  |
| error-0640g | ✅ | ✅ | ✅ | ✅ |  |
| error-0640h | ✅ | ✅ | ✅ | ✅ |  |
| error-0640i | ✅ | ✅ | ✅ | ✅ |  |
| error-0640j | ✅ | ✅ | ✅ | ✅ |  |
| error-0640k | ✅ | ✅ | ✅ | ✅ |  |
| error-0640l | ✅ | ✅ | ✅ | ✅ |  |
| error-0640m | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error XTDE0640 (Circular dependency among variables: other depends on the value of circular, which depends directly or indirectly on the value of other).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns:err="http://www.w3.org/2005/xqt-errors" wrong="&#38;#10; B) You cannot catch this error!&#38;#10; "/&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: error XTDE0640</details> |
| error-0640n | ✅ | ✅ | ✅ | ✅ |  |
| error-0640o-1 | ✅ | ✅ | ✅ | ✅ |  |
| error-0640o-2 | ✅ | ✅ | ✅ | ✅ |  |
| error-0640p | ✅ | ✅ | ✅ | ✅ |  |
| error-0650a | ✅ | ✅ | ✅ | ✅ |  |
| error-0650b | ✅ | ✅ | ✅ | ✅ |  |
| error-0650c | ✅ | ✅ | ✅ | ✅ |  |
| error-0660a | ✅ | ✅ | ✅ | ✅ |  |
| error-0660b | ✅ | ✅ | ✅ | ✅ |  |
| error-0660c | ✅ | ✅ | ✅ | ✅ |  |
| error-0660d | ✅ | ✅ | ✅ | ✅ |  |
| error-0670a | ✅ | ✅ | ✅ | ✅ |  |
| error-0670b | ✅ | ✅ | ✅ | ✅ |  |
| error-0670c | ✅ | ✅ | ✅ | ✅ |  |
| error-0670d | ✅ | ✅ | ✅ | ✅ |  |
| error-0680a | ✅ | ✅ | ✅ | ✅ |  |
| error-0690a | ✅ | ✅ | ✅ | ✅ |  |
| error-0700a | ✅ | ✅ | ✅ | ✅ |  |
| error-0700b | ✅ | ✅ | ✅ | ✅ |  |
| error-0710a | ✅ | ✅ | ✅ | ✅ |  |
| error-0710b | ✅ | ✅ | ✅ | ✅ |  |
| error-0710c | ✅ | ✅ | ✅ | ✅ |  |
| error-0710d | ✅ | ✅ | ✅ | ✅ |  |
| error-0720a | ✅ | ✅ | ✅ | ✅ |  |
| error-0720b | ✅ | ✅ | ✅ | ✅ |  |
| error-0720c | ✅ | ✅ | ✅ | ✅ |  |
| error-0720d | ✅ | ✅ | ✅ | ✅ |  |
| error-0730a | ⚪ | ⚪ | ⚪ | ⚪ | expected error XTSE0730, got a result |
| error-0740a | ✅ | ✅ | ✅ | ✅ |  |
| error-0740b | ✅ | ✅ | ✅ | ✅ |  |
| error-0760a | ✅ | ✅ | ✅ | ✅ |  |
| error-0760b | ✅ | ✅ | ✅ | ✅ |  |
| error-0770a | ✅ | ✅ | ✅ | ✅ |  |
| error-0780a | ✅ | ✅ | ✅ | ✅ |  |
| error-0790a2 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-0790a3 | ✅ | ✅ | ✅ | ✅ |  |
| error-0805a | ✅ | ✅ | ✅ | ✅ |  |
| error-0808a | ✅ | ✅ | ✅ | ✅ |  |
| error-0808b | ✅ | ✅ | ✅ | ✅ |  |
| error-0808c | ✅ | ✅ | ✅ | ✅ |  |
| error-0809a | ✅ | ✅ | ✅ | ✅ |  |
| error-0810a | ✅ | ✅ | ✅ | ✅ |  |
| error-0810b | ✅ | ✅ | ✅ | ✅ |  |
| error-0812a | ✅ | ✅ | ✅ | ✅ |  |
| error-0820a | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE0820 (XTDE0820: "a bad name" is not a name at line 14, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0820a.xsl, in the name attribute). Saxon-JS 2: error FORG0001 (Invalid local name: 'a bad name' (prefix='', uri='')).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE0820<br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ expected XTDE0820, got FORG0001: Invalid local name: 'a bad name' (prefix='', uri='')</details> |
| error-0820b | ✅ | ✅ | ✅ | ✅ |  |
| error-0820c | ✅ | ✅ | ✅ | ✅ |  |
| error-0830a | ✅ | ✅ | ✅ | ✅ |  |
| error-0830b | ✅ | ✅ | ✅ | ✅ |  |
| error-0835a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error XTDE0835 (The value of the namespace attribute must be a valid URI).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;my:out xmlns:my="http://my.com/" xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;&#60;your:element xmlns:your="##not-a-uri"/&#62;&#60;/my:out&#62;</code><br><b>Saxon-HE</b>: error XTDE0835</details> |
| error-0840a | ✅ | ✅ | ✅ | ✅ |  |
| error-0850a | ✅ | ✅ | ✅ | ✅ |  |
| error-0855a | ✅ | ✅ | ✅ | ✅ |  |
| error-0860a | ✅ | ✅ | ✅ | ✅ |  |
| error-0865a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error XTDE0865 (The value of the namespace attribute must be a valid URI).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;my:out xmlns:my="http://my.com/" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:ns0="http://####/" ns0:att="value"/&#62;</code><br><b>Saxon-HE</b>: error XTDE0865<br><b>Saxon-JS 2</b>: result <code>&#60;my:out xmlns:my="http://my.com/" xmlns:ns0="http://####/" xmlns:xs="http://www.w3.org/2001/XMLSchema" ns0:att="value"/&#62;</code></details> |
| error-0870a | ✅ | ✅ | ✅ | ✅ |  |
| error-0880a | ✅ | ✅ | ✅ | ✅ |  |
| error-0890a | ✅ | ✅ | ✅ | ✅ |  |
| error-0890b | ✅ | ✅ | ✅ | ✅ |  |
| error-0905a | ➖ | ➖ | ✅ | ➖ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without XSD&#95;1.1<br><b>exemplar (async)</b> ➖ for a processor without XSD&#95;1.1<br><b>Saxon-JS 2</b> ➖ for a processor without XSD&#95;1.1</details> |
| error-0905b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;my:out xmlns:my=&#92;"http://my.com/&#92;" xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns:ns=&#92;"####&#92;"/&#62;", Saxon-HE "&#60;my:out xmlns:my=&#92;"http://my.com/&#92;" xmlns:ns=&#92;"####&#92;" xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;my:out xmlns:my="http://my.com/" xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:ns="####"/&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;my:out xmlns:my="http://my.com/" xmlns:ns="####" xmlns:xs="http://www.w3.org/2001/XMLSchema"/&#62;</code></details> |
| error-0905c | ✅ | ✅ | ✅ | ✅ |  |
| error-0910a | ✅ | ✅ | ✅ | ✅ |  |
| error-0920a | ✅ | ✅ | ✅ | ✅ |  |
| error-0920b | ✅ | ✅ | ✅ | ✅ |  |
| error-0925a | ✅ | ✅ | ✅ | ✅ |  |
| error-0925b | ✅ | ✅ | ✅ | ✅ |  |
| error-0930a | ✅ | ✅ | ✅ | ✅ |  |
| error-0940a | ✅ | ✅ | ✅ | ✅ |  |
| error-0945a | ✅ | ✅ | ✅ | ✅ |  |
| error-0950a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0950, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 22, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0950a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0950, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 22, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0950a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE0950, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE0950, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-0950b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0950, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 22, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0950b.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0950, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 22, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-0950b.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE0950, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE0950, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-0975a | ✅ | ✅ | ✅ | ✅ |  |
| error-0975b | ✅ | ✅ | ✅ | ✅ |  |
| error-0975c | ✅ | ✅ | ✅ | ✅ |  |
| error-0975d | ✅ | ✅ | ✅ | ✅ |  |
| error-0980a | ✅ | ✅ | ✅ | ✅ |  |
| error-0990a | ✅ | ✅ | ✅ | ✅ |  |
| error-1000a | ✅ | ✅ | ✅ | ✅ |  |
| error-1001a | ✅ | ✅ | ✅ | ✅ |  |
| error-1015a | ✅ | ✅ | ✅ | ✅ |  |
| error-1017a | ✅ | ✅ | ✅ | ✅ |  |
| error-1020a | ✅ | ✅ | ✅ | ✅ |  |
| error-1030a | ✅ | ✅ | ✅ | ✅ |  |
| error-1035a | ✅ | ✅ | ✅ | ✅ |  |
| error-1040a | ✅ | ✅ | ✅ | ✅ |  |
| error-1060a | ✅ | ✅ | ✅ | ✅ |  |
| error-1061a | ✅ | ✅ | ✅ | ✅ |  |
| error-1070a | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE1070 (XTSE1070: current-grouping-key() cannot be used in a pattern at line 14, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1070a.xsl, in the count attribute). Saxon-JS 2: error XTSE1060 (Static error in pattern on line 14 in error/error-1070a.xsl {&#42;&#91;empty(current-grouping-key())&#93;}: current-grouping-key() is not permitted in a pattern).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE1070<br><b>Saxon-JS 2</b>: error XTSE1060<br><b>Saxon-JS 2</b> ❌ expected XTSE1070, got XTSE1060: Static error in pattern on line 14 in error/error-1070a.xsl {&#42;&#91;empty(current-grouping-key())&#93;}: current-grouping-key() is not permitted in a pattern</details> |
| error-1071a | ✅ | ✅ | ✅ | ✅ |  |
| error-1071b | ✅ | ✅ | ✅ | ✅ |  |
| error-1080a | ✅ | ✅ | ✅ | ✅ |  |
| error-1080b | ✅ | ✅ | ✅ | ✅ |  |
| error-1080c | ✅ | ✅ | ✅ | ✅ |  |
| error-1090a | ✅ | ✅ | ✅ | ✅ |  |
| error-1100a | ✅ | ✅ | ✅ | ✅ |  |
| error-1100b | ✅ | ✅ | ✅ | ✅ |  |
| error-1110a | ✅ | ✅ | ✅ | ✅ |  |
| error-1120a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1130a | ✅ | ✅ | ✅ | ✅ |  |
| error-1140a | ✅ | ✅ | ✅ | ✅ |  |
| error-1145a | ✅ | ✅ | ✅ | ✅ |  |
| error-1150a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1160a | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE1160 (XTDE1160: #123456789 is not a fragment identifier XML allows at line 24, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1160a.xsl, at character 1 of the select attribute). Saxon-JS 2: error FODC0002 (Fragments not supported in external document URIs).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE1160<br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ❌ expected XTRE1160, got FODC0002: Fragments not supported in external document URIs</details> |
| error-1162a | ✅ | ✅ | ✅ | ✅ |  |
| error-1162b | ✅ | ✅ | ✅ | ✅ |  |
| error-1205a | ✅ | ✅ | ✅ | ✅ |  |
| error-1205b | ✅ | ✅ | ✅ | ✅ |  |
| error-1210a | ✅ | ✅ | ✅ | ✅ |  |
| error-1210b | ✅ | ✅ | ✅ | ✅ |  |
| error-1220a | ✅ | ✅ | ✅ | ✅ |  |
| error-1222a | ✅ | ✅ | ✅ | ✅ |  |
| error-1260a | ✅ | ✅ | ✅ | ✅ |  |
| error-1260b | ✅ | ✅ | ✅ | ✅ |  |
| error-1260c | ✅ | ✅ | ✅ | ✅ |  |
| error-1260d | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE1260 (Unknown key Q{}nokey).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out/&#62; &#60;out/&#62; &#60;out/&#62; &#60;out/&#62; &#60;out/&#62;</code><br><b>Saxon-JS 2</b>: error XTDE1260</details> |
| error-1260e | ✅ | ✅ | ✅ | ✅ |  |
| error-1260f | ✅ | ✅ | ✅ | ✅ |  |
| error-1270a | ✅ | ✅ | ✅ | ✅ |  |
| error-1270b | ✅ | ✅ | ✅ | ✅ |  |
| error-1270c | ✅ | ✅ | ✅ | ✅ |  |
| error-1280a-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1280a-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1280b-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1280b-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1280c-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1280c-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1290a | ✅ | ✅ | ✅ | ✅ |  |
| error-1290b | ✅ | ✅ | ✅ | ✅ |  |
| error-1295a | ✅ | ✅ | ✅ | ✅ |  |
| error-1295b | ✅ | ✅ | ✅ | ✅ |  |
| error-1300a | ✅ | ✅ | ✅ | ✅ |  |
| error-1300b | ✅ | ✅ | ✅ | ✅ |  |
| error-1300c | ✅ | ✅ | ✅ | ✅ |  |
| error-1310a-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310a-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310b-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310b-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310c-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310c-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310d-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310d-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310e-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310e-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310f-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310f-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310g-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310g-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310h-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310h-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1310i-20 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1310i-30 | ✅ | ✅ | ✅ | ✅ |  |
| error-1360a | ✅ | ✅ | ✅ | ✅ |  |
| error-1360b | ✅ | ✅ | ✅ | ✅ |  |
| error-1370a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE1370 (XTDE1370: fn:unparsed-entity-uri() needs a node of a document at line 22, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1370a.xsl, at character 1 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE1370<br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:my="http://my.com/" xmlns:xs="http://www.w3.org/2001/XMLSchema"/&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. expected error XTDE1370, got a result</details> |
| error-1370b | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE1370 (XTDE1370: fn:unparsed-entity-uri() needs a node of a document at line 21, column 13 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1370b.xsl, at character 1 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE1370<br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:my="http://my.com/" xmlns:xs="http://www.w3.org/2001/XMLSchema"/&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. expected error XTDE1370, got a result</details> |
| error-1380a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE1380 (XTDE1380: fn:unparsed-entity-public-id() needs a node of a document at line 25, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1380a.xsl, at character 1 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE1380<br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:my="http://my.com/" xmlns:xs="http://www.w3.org/2001/XMLSchema"/&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. expected error XTDE1380, got a result</details> |
| error-1380b | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE1380 (XTDE1380: fn:unparsed-entity-public-id() needs a node of a document at line 21, column 13 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1380b.xsl, at character 1 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE1380<br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:my="http://my.com/" xmlns:xs="http://www.w3.org/2001/XMLSchema"/&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. expected error XTDE1380, got a result</details> |
| error-1390a | ✅ | ✅ | ✅ | ✅ |  |
| error-1390b | ✅ | ✅ | ✅ | ✅ |  |
| error-1390c | ✅ | ✅ | ✅ | ✅ |  |
| error-1400a | ✅ | ✅ | ✅ | ✅ |  |
| error-1400b | ✅ | ✅ | ✅ | ✅ |  |
| error-1400c | ✅ | ✅ | ✅ | ✅ |  |
| error-1420a | ✅ | ✅ | ✅ | ✅ |  |
| error-1425a | ✅ | ✅ | ✅ | ✅ |  |
| error-1428a | ✅ | ✅ | ✅ | ✅ |  |
| error-1430a | ✅ | ✅ | ✅ | ✅ |  |
| error-1440a | ✅ | ✅ | ✅ | ✅ |  |
| error-1440b | ✅ | ✅ | ✅ | ✅ |  |
| error-1450a | ✅ | ✅ | ✅ | ✅ |  |
| error-1450b | ✅ | ✅ | ✅ | ✅ |  |
| error-1460a | ✅ | ✅ | ✅ | ✅ |  |
| error-1460b | ✅ | ✅ | ✅ | ✅ |  |
| error-1460c | ✅ | ✅ | ✅ | ✅ |  |
| error-1460d | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTDE0290 (XTDE0290: The prefix your of "your:qname" is not declared at line 25, column 11 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1460d.xsl, in the format attribute). Saxon-HE: error XTDE1460 (The namespace prefix in the format name your:qname is undeclared).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-HE</b>: error XTDE1460</details> |
| error-1480a | ✅ | ✅ | ✅ | ✅ |  |
| error-1480b | ✅ | ✅ | ✅ | ✅ |  |
| error-1490a | ✅ | ✅ | ✅ | ✅ |  |
| error-1490b | ✅ | ✅ | ✅ | ✅ |  |
| error-1490c | ✅ | ✅ | ✅ | ✅ |  |
| error-1495a | ✅ | ✅ | ✅ | ✅ |  |
| error-1500a | ✅ | ✅ | ✅ | ✅ |  |
| error-1505a | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1505, got XTSE1660: xsl:validation needs a schema-aware processor at line 20, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1505a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1505, got XTSE1660: xsl:validation needs a schema-aware processor at line 20, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1505a.xsl<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE1505, got XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| error-1505b | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1505, got XTSE1660: type="xs:anyType" needs a schema-aware processor at line 20, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1505b.xsl, in the type attribute<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1505, got XTSE1660: type="xs:anyType" needs a schema-aware processor at line 20, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1505b.xsl, in the type attribute<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE1505, got XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| error-1510a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 21, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1510a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 21, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1510a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1510, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1510, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1510b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1510b.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1510b.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1510, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1510, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1510c | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1510c.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1510c.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1510, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1510, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1512a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1512, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 18, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1512a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1512, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 18, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1512a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1512, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1512, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1515a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1515, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 18, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1515a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1515, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 18, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1515a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1515, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1515, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1520a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1520, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1520a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1520, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1520a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE1520, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE1520, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1520b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1520, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1520b.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1520, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1520b.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE1520, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE1520, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1520c | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1520, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1520c.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1520, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1520c.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE1520, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE1520, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1530a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1530, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1530a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE1530, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1530a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE1530, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE1530, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1535a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1535, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1535a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1535, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1535a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1535, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1535, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1535b | ✅ | ✅ | ✅ | ✅ |  |
| error-1540a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1540, got XTSE1660: xsl:type needs a schema-aware processor at line 18, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1540a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1540, got XTSE1660: xsl:type needs a schema-aware processor at line 18, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1540a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1540, got XTSE1660: The xsl:type attribute is available only with a schema-aware XSLT processor<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1540, got XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| error-1545a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1545, got XTSE1660: type="xs:QName" needs a schema-aware processor at line 20, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1545a.xsl, in the type attribute<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1545, got XTSE1660: type="xs:QName" needs a schema-aware processor at line 20, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1545a.xsl, in the type attribute<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1545, got XTSE1660: The @type attribute is available only with a schema-aware XSLT processor<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1545, got XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| error-1550a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1550, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1550a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1550, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1550a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1550, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1550, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1550b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1550, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1550b.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1550, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1550b.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1550, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1550, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1555a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1555, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1555a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1555, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1555a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1555, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1555, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1555b | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1555, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1555b.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1555, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1555b.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1555, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1555, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1555c | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 18, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1555c.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE1510, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 18, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1555c.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE1510, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE1510, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-1560a | ✅ | ✅ | ✅ | ✅ |  |
| error-1560b | ✅ | ✅ | ✅ | ✅ |  |
| error-1570a | ✅ | ✅ | ✅ | ✅ |  |
| error-1580a | ✅ | ✅ | ✅ | ✅ |  |
| error-1590a | ✅ | ✅ | ✅ | ✅ |  |
| error-1600a | ✅ | ✅ | ✅ | ✅ |  |
| error-1620a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1620b | ➖ | ➖ | ➖ | ➖ | for a processor without disabling&#95;output&#95;escaping |
| error-1630a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| error-1630b | ➖ | ➖ | ➖ | ➖ | for a processor without disabling&#95;output&#95;escaping |
| error-1650a | ✅ | ✅ | ✅ | ✅ |  |
| error-1660a | ✅ | ✅ | ✅ | ✅ |  |
| error-1660b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE1660 (XTSE1660: type="xs:untyped" needs a schema-aware processor at line 10, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1660b.xsl, in the type attribute). Saxon-HE: error XTSE0010 (Element must have an @name attribute).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE1660<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-1660c | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XTSE1660 (XTSE1660: validation="strict" needs a schema-aware processor at line 10, column 7 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-1660c.xsl, in the validation attribute). Saxon-HE: error XTSE0010 (Element must have an @name attribute).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XTSE1660<br><b>Saxon-HE</b>: error XTSE0010</details> |
| error-1660d | ✅ | ✅ | ✅ | ✅ |  |
| error-1660e | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> default-validation="strict" breaks two rules: it is not a permitted value (XTSE0020), and it needs a schema-aware processor (XTSE1660). The test accepts only the second. XSLT 3.0 §2.2: "It is a static error if an attribute (other than an attribute written using curly brackets in a position where an attribute value template is permitted) contains a value that is not one of the permitted values for that attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| error-1665a | ✅ | ✅ | ✅ | ✅ |  |
| error-2200a | ✅ | ✅ | ✅ | ✅ |  |
| error-2210a | ✅ | ✅ | ✅ | ✅ |  |
| error-2220a | ✅ | ✅ | ✅ | ✅ |  |
| error-2230a | ✅ | ✅ | ✅ | ✅ |  |
| error-3000a | ✅ | ✅ | ✅ | ✅ |  |
| error-3010a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3010 (XTSE3010: The template Q{}p cannot be exposed as public at line 16, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3010a.xsl). Saxon-JS 2: error XTSE0010 (xsl:package cannot contain element xsl:expose).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3010<br><b>Saxon-JS 2</b>: error XTSE0010<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3010, got XTSE0010: xsl:package cannot contain element xsl:expose</details> |
| error-3020a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3020 (XTSE3020: No template p matches, with its arity at line 17, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3020a.xsl). Saxon-JS 2: error XTSE0010 (xsl:package cannot contain element xsl:expose).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3020<br><b>Saxon-JS 2</b>: error XTSE0010<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3020, got XTSE0010: xsl:package cannot contain element xsl:expose</details> |
| error-3030a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3030 (XTSE3030: No template non-existent matches, with its arity at line 12, column 6 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3030a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3030<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3030, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3040a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3040 (XTSE3040: The template Q{}t-private cannot be accepted as public at line 12, column 6 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3040a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3040<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3040, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3050a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3050 (XTSE3050: The function Q{http://www.w3.org/xslt30tests/error-base-002}f#2 comes from two places at line 13, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3050a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3050<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3050, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3051a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3051 (XTSE3051: The template Q{}t-public is both accepted and overridden at line 11, column 6 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3051a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3051<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3051, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3051b | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3051 (XTSE3051: The template Q{}t-public is both accepted and overridden at line 14, column 6 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3051b.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3051<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3051, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3052a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE0650 (XTSE0650: There is no template named t-abstract at line 15, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3052a.xsl, in the name attribute). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE0650<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE0650, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3055a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3055 (XTSE3055: The template Q{}t-public is declared again beside its override at line 16, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3055a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3055<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3055, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3058a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3058 (XTSE3058: The used package has no template Q{}t-non-existent to override at line 13, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3058a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3058<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3058, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3060a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3060 (XTSE3060: The template Q{}t-private is private, and cannot be overridden at line 11, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3060a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3060<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3060, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3070a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3070 (XTSE3070: The override of the template Q{}t-public has another signature at line 11, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3070a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3070<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3070, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3080a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3080 (XTSE3080: The template Q{}t is abstract, and a stylesheet that runs cannot have one). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3080<br><b>Saxon-JS 2</b>: result <code>&#60;out/&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected error XTSE3080, got a result</details> |
| error-3085a | ✅ | ✅ | ✅ | ✅ |  |
| error-3090a | ✅ | ✅ | ✅ | ✅ |  |
| error-3100a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTTE3100 (XTTE3100: The mode #unnamed takes typed nodes, and the element foo is untyped at line 19, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3100a.xsl). Saxon-JS 2: error XTSE0805 (xsl:validation is not a permitted attribute in the XSLT namespace).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTTE3100<br><b>Saxon-JS 2</b>: error XTSE0805<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE3100, got XTSE0805: xsl:validation is not a permitted attribute in the XSLT namespace</details> |
| error-3105a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE3105, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3105a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE3105, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3105a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE3105, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE3105, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-3110a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE3110, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3110a.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE3110, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3110a.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE3110, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE3110, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| error-3120a | ✅ | ✅ | ✅ | ✅ |  |
| error-3125a | ✅ | ✅ | ✅ | ✅ |  |
| error-3125b | ✅ | ✅ | ✅ | ✅ |  |
| error-3130a | ✅ | ✅ | ✅ | ✅ |  |
| error-3140a | ✅ | ✅ | ✅ | ✅ |  |
| error-3150a | ✅ | ✅ | ✅ | ✅ |  |
| error-3155a | ⚪ | ⚪ | ⚪ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTSE3155 (Parameterless functions can only have @streamability=unclassified. Value given is absorbing).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:f="http://local.functions.net/"&#62;3&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error XTSE3155<br><b>exemplar</b> ⚪ needs streaming: Streaming is not implemented. expected error XTSE3155, got a result<br><b>exemplar (async)</b> ⚪ needs streaming: Streaming is not implemented. expected error XTSE3155, got a result<br><b>Saxon-HE</b> ⚪ needs streaming: Streaming needs Saxon-EE. expected error XTSE3155, got a result</details> |
| error-3160a | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE3160 (XTDE3160: A number must be followed by a space or a symbol at line 11, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3160a.xsl). Saxon-JS 2: error XPST0003 (Found name "Z" beyond end of expression).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE3160<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XTDE3160, got XPST0003: Found name "Z" beyond end of expression</details> |
| error-3170a | ✅ | ✅ | ✅ | ✅ |  |
| error-3175a | ➖ | ➖ | ➖ | ➖ | for a processor without dynamic&#95;evaluation |
| error-3180a | ✅ | ✅ | ✅ | ✅ |  |
| error-3185a | ✅ | ✅ | ✅ | ✅ |  |
| error-3190a | ✅ | ✅ | ✅ | ✅ |  |
| error-3195a | ✅ | ✅ | ✅ | ✅ |  |
| error-3200a | ✅ | ✅ | ✅ | ✅ |  |
| error-3210a | ✅ | ✅ | ✅ | ✅ |  |
| error-3240a | ✅ | ✅ | ✅ | ✅ |  |
| error-3245a | ✅ | ✅ | ✅ | ✅ |  |
| error-3250a | ✅ | ✅ | ✅ | ✅ |  |
| error-3255a | ✅ | ✅ | ✅ | ✅ |  |
| error-3260a | ✅ | ✅ | ✅ | ✅ |  |
| error-3265a | ✅ | ✅ | ✅ | ✅ |  |
| error-3280a | ✅ | ✅ | ✅ | ✅ |  |
| error-3340a | ✅ | ✅ | ✅ | ✅ |  |
| error-3340b | ✅ | ✅ | ✅ | ✅ |  |
| error-3340c | ✅ | ✅ | ✅ | ✅ |  |
| error-3340d | ✅ | ✅ | ✅ | ✅ |  |
| error-3340e | ✅ | ✅ | ✅ | ✅ |  |
| error-3340f | ✅ | ✅ | ✅ | ✅ |  |
| error-3350a | ✅ | ✅ | ✅ | ✅ |  |
| error-3360a | ✅ | ✅ | ✅ | ✅ |  |
| error-3360b | ✅ | ✅ | ✅ | ✅ |  |
| error-3360c | ✅ | ✅ | ✅ | ✅ |  |
| error-3362a | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE3362 (XTDE3362: The accumulator a does not apply to this tree at line 15, column 13 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3362a.xsl, at character 1 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE3362<br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;0 &#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XTDE3362, got a result</details> |
| error-3362b | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE3362 (XTDE3362: The accumulator a does not apply to this tree at line 16, column 13 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3362b.xsl, at character 1 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE3362<br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; 12&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XTDE3362, got a result</details> |
| error-3365a | ✅ | ✅ | ✅ | ✅ |  |
| error-3368a | ✅ | ✅ | ✅ | ✅ |  |
| error-3370a | ✅ | ✅ | ✅ | ✅ |  |
| error-3375a | ✅ | ✅ | ✅ | ✅ |  |
| error-3380a | ✅ | ✅ | ✅ | ✅ |  |
| error-3400a | ✅ | ✅ | ✅ | ✅ |  |
| error-3410a | ✅ | ✅ | ✅ | ✅ |  |
| error-3420a | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE3362 (XTDE3362: The accumulator a does not apply to this tree at line 21, column 12 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3420a.xsl, at character 1 of the select attribute). Saxon-JS 2: error XTDE3400 (Accumulator Q{}a refers to itself).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE3362<br><b>Saxon-JS 2</b>: error XTDE3400<br><b>exemplar</b> ⚪ needs streaming: Streaming is not implemented. expected XTSE3430, got XTDE3362: The accumulator a does not apply to this tree at line 21, column 12 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3420a.xsl, at character 1 of the selec…<br><b>exemplar (async)</b> ⚪ needs streaming: Streaming is not implemented. expected XTSE3430, got XTDE3362: The accumulator a does not apply to this tree at line 21, column 12 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3420a.xsl, at character 1 of the selec…<br><b>Saxon-HE</b> ⚪ needs streaming: Streaming needs Saxon-EE. expected XTSE3430, got XTDE3362: Accumulator a is not applicable to the current document<br><b>Saxon-JS 2</b> ⚪ needs streaming: Saxon-JS leaves out streaming. expected XTSE3430, got XTDE3400: Accumulator Q{}a refers to itself</details> |
| error-3430a | ⚪ | ⚪ | ⚪ | ⚪ | expected error XTSE3430, got a result |
| error-3440a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3440 (XTSE3440: An override cannot add rules to every mode at line 16, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3440a.xsl, in the mode attribute). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3440<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3440, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3440b | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3440 (XTSE3440: An override cannot add rules to the unnamed mode at line 16, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3440b.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3440<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3440, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3440c | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3440 (XTSE3440: An override cannot add rules to the unnamed mode at line 16, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3440c.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3440<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3440, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3440d | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3440 (XTSE3440: An override cannot add rules to the unnamed mode at line 16, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3440d.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3440<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3440, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3450a | ✅ | ✅ | ✅ | ✅ |  |
| error-3460a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3460 (XTSE3460: A rule in xsl:override cannot use xsl:apply-imports; it has xsl:original at line 15, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3460a.xsl). Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3460<br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTSE3460, got XTSE3000: xsl:use-package - not currently supported</details> |
| error-3470a | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3470 (XTSE3470: current-merge-group() cannot be used in a pattern at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3470a.xsl, in the match attribute). Saxon-JS 2: error XTSE1060 (Static error in pattern on line 14 in error/error-3470a.xsl {x&#91;. = current-merge-group()&#93;}: current-merge-group() is not permitted in a pattern).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3470<br><b>Saxon-JS 2</b>: error XTSE1060<br><b>Saxon-JS 2</b> ❌ expected XTSE3470, got XTSE1060: Static error in pattern on line 14 in error/error-3470a.xsl {x&#91;. = current-merge-group()&#93;}: current-merge-group() is not permitted in a pattern</details> |
| error-3480a | ✅ | ✅ | ✅ | ✅ |  |
| error-3490a | ✅ | ✅ | ✅ | ✅ |  |
| error-3500a | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTSE3500 (XTSE3500: current-merge-key() cannot be used in a pattern at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3500a.xsl, in the match attribute). Saxon-JS 2: error XTSE1060 (Static error in pattern on line 14 in error/error-3500a.xsl {x&#91;. = current-merge-key()&#93;}: current-merge-key() is not permitted in a pattern).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTSE3500<br><b>Saxon-JS 2</b>: error XTSE1060<br><b>Saxon-JS 2</b> ❌ expected XTSE3500, got XTSE1060: Static error in pattern on line 14 in error/error-3500a.xsl {x&#91;. = current-merge-key()&#93;}: current-merge-key() is not permitted in a pattern</details> |
| error-3510a | ✅ | ✅ | ✅ | ✅ |  |
| error-3520a | ✅ | ✅ | ✅ | ✅ |  |
| error-3530a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE3530 (XTDE3530: FOAR0001: Decimal division by zero at line 16, column 15 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3530a.xsl, at character 1 of the select attribute; rollback-output="no", and output was written at line 12, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-3530a.xsl). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE3530<br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;c&#62;caught&#60;/c&#62;&#60;/out&#62;</code></details> |
| error-9000a | ✅ | ✅ | ✅ | ✅ |  |
| error-9001a | ✅ | ✅ | ✅ | ✅ |  |
| error-FOAR0001a | ✅ | ✅ | ✅ | ✅ |  |
| error-FOAR0001b | ✅ | ✅ | ✅ | ✅ |  |
| error-FODC0002a | ✅ | ✅ | ✅ | ✅ |  |
| error-FODC0002a-ignore | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs ignore&#95;doc&#95;failure . FODC0002: No resolver supplies data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/note.xml at line 4, column 7 of data/conformance/xslt30/xsl…<br><b>exemplar (async)</b> ⚪ needs ignore&#95;doc&#95;failure . FODC0002: No resolver supplies data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/note.xml at line 4, column 7 of data/conformance/xslt30/xsl…<br><b>Saxon-HE</b> ⚪ needs ignore&#95;doc&#95;failure . FODC0002: I/O error reported by XML parser processing data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/note.xml<br><b>Saxon-JS 2</b> ⚪ needs ignore&#95;doc&#95;failure . FODC0002: Cannot read file data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/note.xml - ENOENT: no such file or directory, open 'data/conformance/x…</details> |
| error-FOER0001a | ✅ | ✅ | ✅ | ✅ |  |
| error-FORG0001a | ✅ | ✅ | ✅ | ✅ |  |
| error-FORG0006a | ✅ | ✅ | ✅ | ✅ |  |
| error-FORG0006b | ✅ | ✅ | ✅ | ✅ |  |
| error-FORX0002a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0002a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0002b | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0002c | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0002d | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0050a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0050b | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0050c | ✅ | ✅ | ✅ | ✅ |  |
| error-XPDY0050d | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003b | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003c | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003d | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003e | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003f | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003g | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003h | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003i | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003j | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003k | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003l | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003m | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003n | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003o | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Unexpected character "µ" near "µ" at line 10, column 29 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/error/error-XPST0003o.xsl, at character 1 of the select attribute). Saxon-JS 2: error FORG0001 (Static error in XPath on line 10 in error/error-XPST0003o.xsl {µ}: Supplied value "µ" is not a valid xs:QName).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0003<br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ expected XPST0003, got FORG0001: Static error in XPath on line 10 in error/error-XPST0003o.xsl {µ}: Supplied value "µ" is not a valid xs:QName</details> |
| error-XPST0003p | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003q | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0003r | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0008a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0008b | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0008c | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0017a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0017b | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0081a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST00081b | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0081c | ✅ | ✅ | ✅ | ✅ |  |
| error-XPST0081d | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0004a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0004b | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0004c | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0004d | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0004e | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0004f | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0004g | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0019a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0020a | ✅ | ✅ | ✅ | ✅ |  |
| error-XPTY0020b | ✅ | ✅ | ✅ | ✅ |  |

## forwards

exemplar: 23 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 23 ✅ · 0 ❌ · 0 ⚪

23 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| forwards-001 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-002 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-003 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-004 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-005 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-006 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-007 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-008 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-009 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-010 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-011 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-101 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-102 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-103 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-104 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-105 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-106 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-107 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-201 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-202 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-203 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-204 | ✅ | ✅ | ✅ | ✅ |  |
| forwards-205 | ✅ | ✅ | ✅ | ✅ |  |

## initial-function

exemplar: 35 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 35 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 35 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 35 ✅ · 0 ❌ · 0 ⚪

35 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| initial-function-001 | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-002 | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100a | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100b | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100c | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100d | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100e | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100f | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100g | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100h | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-100i | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101a | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101b | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101c | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101d | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101e | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101f | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101g | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-101h | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102a | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102b | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102c | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102d | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102e | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102f | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102g | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102h | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102i | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102j | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-102k | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-901 | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-902 | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-903 | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-904 | ✅ | ✅ | ✅ | ✅ |  |
| initial-function-905 | ✅ | ✅ | ✅ | ✅ |  |

## initial-mode

exemplar: 5 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 5 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 5 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 1 ❌ · 0 ⚪

5 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| initial-mode-001 | ✅ | ✅ | ✅ | ✅ |  |
| initial-mode-002 | ✅ | ✅ | ✅ | ✅ |  |
| initial-mode-003 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE0050 (XTDE0050: The stylesheet parameter &#36;limbo needs a value). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE0050<br><b>Saxon-JS 2</b>: result <code>&#60;bozo/&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XTDE0050, got a result</details> |
| initial-mode-004 | ✅ | ✅ | ✅ | ✅ |  |
| initial-mode-005 | ✅ | ✅ | ✅ | ✅ |  |

## initial-template

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 0 ⚪

11 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| initial-template-001 | ✅ | ✅ | ✅ | ✅ |  |
| initial-template-002 | ✅ | ✅ | ✅ | ✅ |  |
| initial-template-002a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| initial-template-003 | ✅ | ✅ | ✅ | ✅ |  |
| initial-template-003a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| initial-template-004 | ✅ | ✅ | ✅ | ✅ |  |
| initial-template-080 | ➖ | ➖ | ➖ | ➖ | for a processor without backwards&#95;compatibility |
| initial-template-081 | ➖ | ➖ | ➖ | ➖ | for a processor without backwards&#95;compatibility |
| initial-template-901 | ✅ | ✅ | ✅ | ✅ |  |
| initial-template-902 | ✅ | ✅ | ✅ | ✅ |  |
| initial-template-902a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |

## regex-classes

exemplar: 91 ✅ · 0 ❌ · 29 ⚪<br>exemplar (async): 91 ✅ · 0 ❌ · 29 ⚪<br>Saxon-HE: 98 ✅ · 0 ❌ · 22 ⚪<br>Saxon-JS 2: 98 ✅ · 0 ❌ · 22 ⚪

120 tests, 29 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| regex-classes-001 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "tch from=&#92;"888&#92;" to=&#92;"889&#92;"/&#62;&#60;match from=&#92;"896&#92;" to=&#92;"899&#92;"/&#62;&#60;match from=&#92;"907&#92;" to=&#92;"907&#92;"/&#62;&#60;match from=&#92;"909&#92;" to=&#92;"909&#92;"/&#62;&#60;match from=&#92;"930&#92;" to=&#92;"930&#92;"/&#62;&#60;match from=&#92;"1328&#92;" to=&#92;"", Saxon-HE "tch from=&#92;"888&#92;" to=&#92;"889&#92;"/&#62;&#60;match from=&#92;"895&#92;" to=&#92;"899&#92;"/&#62;&#60;match from=&#92;"907&#92;" to=&#92;"907&#92;"/&#62;&#60;match from=&#92;"909&#92;" to=&#92;"909&#92;"/&#62;&#60;match from=&#92;"930&#92;" to=&#92;"930&#92;"/&#62;&#60;match from=&#92;"1320&#92;" to=&#92;""<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;match from="1367" to="…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="895" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1320" to="1328"/&#62;&#60;match from="1367" to="…</code><br><b>Saxon-JS 2</b>: error XTDE1140<br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;mat…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;mat…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="895" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1320" to="1328"/&#62;&#60;mat…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. XTDE1140: Invalid regular expression /&#92;P{C}+/: : Invalid Unicode escape</details> |
| regex-classes-002 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-003 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "73&#92;" to=&#92;"173&#92;"/&#62;&#60;match from=&#92;"1536&#92;" to=&#92;"1541&#92;"/&#62;&#60;match from=&#92;"1564&#92;" to=&#92;"1564&#92;"/&#62;&#60;match from=&#92;"1757&#92;" to=&#92;"1757&#92;"/&#62;&#60;match from=&#92;"1807&#92;" to=&#92;"1807&#92;"/&#62;&#60;match from=&#92;"2192&#92;" to=&#92;"219", Saxon-HE "73&#92;" to=&#92;"173&#92;"/&#62;&#60;match from=&#92;"1536&#92;" to=&#92;"1540&#92;"/&#62;&#60;match from=&#92;"1757&#92;" to=&#92;"1757&#92;"/&#62;&#60;match from=&#92;"1807&#92;" to=&#92;"1807&#92;"/&#62;&#60;match from=&#92;"8203&#92;" to=&#92;"8207&#92;"/&#62;&#60;match from=&#92;"8234&#92;" to=&#92;"823"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Cf"&#62;&#60;match from="173" to="173"/&#62;&#60;match from="1536" to="1541"/&#62;&#60;match from="1564" to="1564"/&#62;&#60;match from="1757" to="1757"/&#62;&#60;match from="1807" to="1807"/&#62;&#60;match from="2192" to="2193"/&#62;&#60;match from="2274" to="2274"/&#62;&#60;match from="6158" to="6158"/&#62;&#60;match from="8203" to="8207"/&#62;&#60;matc…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Cf"&#62;&#60;match from="173" to="173"/&#62;&#60;match from="1536" to="1540"/&#62;&#60;match from="1757" to="1757"/&#62;&#60;match from="1807" to="1807"/&#62;&#60;match from="8203" to="8207"/&#62;&#60;match from="8234" to="8238"/&#62;&#60;match from="8288" to="8292"/&#62;&#60;match from="8298" to="8303"/&#62;&#60;match from="65279" to="65279"/&#62;&#60;ma…</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Cf"&#62;&#60;match from="173" to="173"/&#62;&#60;match from="1536" to="1541"/&#62;&#60;match from="1564" to="1564"/&#62;&#60;match from="1757" to="1757"/&#62;&#60;match from="1807" to="1807"/&#62;&#60;match from="2192" to="2193"/&#62;&#60;match from="2274" to="2274"/&#62;&#60;match from="6158" to="6158"/&#62;&#60;match from="820…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Cf"&#62;&#60;match from="173" to="173"/&#62;&#60;match from="1536" to="1541"/&#62;&#60;match from="1564" to="1564"/&#62;&#60;match from="1757" to="1757"/&#62;&#60;match from="1807" to="1807"/&#62;&#60;match from="2192" to="2193"/&#62;&#60;match from="2274" to="2274"/&#62;&#60;match from="6158" to="6158"/&#62;&#60;match from="820…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Cf"&#62;&#60;match from="173" to="173"/&#62;&#60;match from="1536" to="1540"/&#62;&#60;match from="1757" to="1757"/&#62;&#60;match from="1807" to="1807"/&#62;&#60;match from="8203" to="8207"/&#62;&#60;match from="8234" to="8238"/&#62;&#60;match from="8288" to="8292"/&#62;&#60;match from="8298" to="8303"/&#62;&#60;match from="652…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Cf"&#62;&#60;match from="173" to="173"/&#62;&#60;match from="1536" to="1540"/&#62;&#60;match from="1757" to="1757"/&#62;&#60;match from="1807" to="1807"/&#62;&#60;match from="8203" to="8207"/&#62;&#60;match from="8234" to="8238"/&#62;&#60;match from="8288" to="8292"/&#62;&#60;match from="8298" to="8303"/&#62;&#60;match from="652…</details> |
| regex-classes-004 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "tch from=&#92;"888&#92;" to=&#92;"889&#92;"/&#62;&#60;match from=&#92;"896&#92;" to=&#92;"899&#92;"/&#62;&#60;match from=&#92;"907&#92;" to=&#92;"907&#92;"/&#62;&#60;match from=&#92;"909&#92;" to=&#92;"909&#92;"/&#62;&#60;match from=&#92;"930&#92;" to=&#92;"930&#92;"/&#62;&#60;match from=&#92;"1328&#92;" to=&#92;"", Saxon-HE "tch from=&#92;"888&#92;" to=&#92;"889&#92;"/&#62;&#60;match from=&#92;"895&#92;" to=&#92;"899&#92;"/&#62;&#60;match from=&#92;"907&#92;" to=&#92;"907&#92;"/&#62;&#60;match from=&#92;"909&#92;" to=&#92;"909&#92;"/&#62;&#60;match from=&#92;"930&#92;" to=&#92;"930&#92;"/&#62;&#60;match from=&#92;"1320&#92;" to=&#92;""<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Cn"&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;match from="1367" to="1368"/&#62;&#60;match from="1419" to="1420"/&#62;&#60;match from="1424" to="1424"/&#62;&#60;match from="…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;ranges category="Cn"&#62;&#60;match from="888" to="889"/&#62;&#60;match from="895" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1320" to="1328"/&#62;&#60;match from="1367" to="1368"/&#62;&#60;match from="1376" to="1376"/&#62;&#60;match from="1416" to="1416"/&#62;&#60;match from="…</code><br><b>Saxon-JS 2</b>: error XTDE1140<br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Cn"&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;match from="1367" to="1368"/&#62;&#60;match from="1419" to="1420"/&#62;&#60;match from="1424" to="1…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Cn"&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;match from="1367" to="1368"/&#62;&#60;match from="1419" to="1420"/&#62;&#60;match from="1424" to="1…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Cn"&#62;&#60;match from="888" to="889"/&#62;&#60;match from="895" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1320" to="1328"/&#62;&#60;match from="1367" to="1368"/&#62;&#60;match from="1376" to="1376"/&#62;&#60;match from="1416" to="1…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. XTDE1140: Invalid regular expression /&#92;P{Cn}+/: : Invalid Unicode escape</details> |
| regex-classes-005 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-006 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "match from=&#92;"890&#92;" to=&#92;"893&#92;"/&#62;&#60;match from=&#92;"895&#92;" to=&#92;"895&#92;"/&#62;&#60;match from=&#92;"902&#92;" to=&#92;"902&#92;"/&#62;&#60;match from=&#92;"904&#92;" to=&#92;"906&#92;"/&#62;&#60;match from=&#92;"908&#92;" to=&#92;"908&#92;"/&#62;&#60;match from=&#92;"910&#92;" to=", Saxon-HE "match from=&#92;"890&#92;" to=&#92;"893&#92;"/&#62;&#60;match from=&#92;"902&#92;" to=&#92;"902&#92;"/&#62;&#60;match from=&#92;"904&#92;" to=&#92;"906&#92;"/&#62;&#60;match from=&#92;"908&#92;" to=&#92;"908&#92;"/&#62;&#60;match from=&#92;"910&#92;" to=&#92;"929&#92;"/&#62;&#60;match from=&#92;"931&#92;" to="<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="L"&#62;&#60;match from="65" to="90"/&#62;&#60;match from="97" to="122"/&#62;&#60;match from="170" to="170"/&#62;&#60;match from="181" to="181"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="192" to="214"/&#62;&#60;match from="216" to="246"/&#62;&#60;match from="248" to="705"/&#62;&#60;match from="710" to="721"/&#62;&#60;match from="736" to="740…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="L"&#62;&#60;match from="65" to="90"/&#62;&#60;match from="97" to="122"/&#62;&#60;match from="170" to="170"/&#62;&#60;match from="181" to="181"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="192" to="214"/&#62;&#60;match from="216" to="246"/&#62;&#60;match from="248" to="705"/&#62;&#60;match from="710" to="721"/&#62;&#60;match from="736" to="740…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="L"&#62;&#60;match from="65" to="90"/&#62;&#60;match from="97" to="122"/&#62;&#60;match from="170" to="170"/&#62;&#60;match from="181" to="181"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="192" to="214"/&#62;&#60;match from="216" to="246"/&#62;&#60;match from="248" to="705"/&#62;&#60;match from="710" to="721"/&#62;&#60;match…</details> |
| regex-classes-007 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar " to=&#92;"583&#92;"/&#62;&#60;match from=&#92;"585&#92;" to=&#92;"585&#92;"… (40352 characters, sha256 0bc3e9fda4a18c23)", Saxon-HE " to=&#92;"583&#92;"/&#62;&#60;match from=&#92;"585&#92;" to=&#92;"585&#92;"… (36980 characters, sha256 61d177bc531e3d79)"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Ll"&#62;&#60;match from="97" to="122"/&#62;&#60;match from="181" to="181"/&#62;&#60;match from="223" to="246"/&#62;&#60;match from="248" to="255"/&#62;&#60;match from="257" to="257"/&#62;&#60;match from="259" to="259"/&#62;&#60;match from="261" to="261"/&#62;&#60;match from="263" to="263"/&#62;&#60;match from="265" to="265"/&#62;&#60;match from="267" to="…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Ll"&#62;&#60;match from="97" to="122"/&#62;&#60;match from="181" to="181"/&#62;&#60;match from="223" to="246"/&#62;&#60;match from="248" to="255"/&#62;&#60;match from="257" to="257"/&#62;&#60;match from="259" to="259"/&#62;&#60;match from="261" to="261"/&#62;&#60;match from="263" to="263"/&#62;&#60;match from="265" to="265"/&#62;&#60;match from="267" to="…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Ll"&#62;&#60;match from="97" to="122"/&#62;&#60;match from="181" to="181"/&#62;&#60;match from="223" to="246"/&#62;&#60;match from="248" to="255"/&#62;&#60;match from="257" to="257"/&#62;&#60;match from="259" to="259"/&#62;&#60;match from="261" to="261"/&#62;&#60;match from="263" to="263"/&#62;&#60;match from="265" to="265"/&#62;&#60;ma…</details> |
| regex-classes-008 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "ch from=&#92;"2088&#92;" to=&#92;"2088&#92;"/&#62;&#60;match from=&#92;"2249&#92;" to=&#92;"2249&#92;"/&#62;&#60;match from=&#92;"2417&#92;" to=&#92;"2417&#92;"/&#62;&#60;match from=&#92;"3654&#92;" to=&#92;"3654&#92;"/&#62;&#60;match from=&#92;"3782&#92;" to=&#92;"3782&#92;"/&#62;&#60;match from=&#92;"4", Saxon-HE "ch from=&#92;"2088&#92;" to=&#92;"2088&#92;"/&#62;&#60;match from=&#92;"2417&#92;" to=&#92;"2417&#92;"/&#62;&#60;match from=&#92;"3654&#92;" to=&#92;"3654&#92;"/&#62;&#60;match from=&#92;"3782&#92;" to=&#92;"3782&#92;"/&#62;&#60;match from=&#92;"4348&#92;" to=&#92;"4348&#92;"/&#62;&#60;match from=&#92;"6"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Lm"&#62;&#60;match from="688" to="705"/&#62;&#60;match from="710" to="721"/&#62;&#60;match from="736" to="740"/&#62;&#60;match from="748" to="748"/&#62;&#60;match from="750" to="750"/&#62;&#60;match from="884" to="884"/&#62;&#60;match from="890" to="890"/&#62;&#60;match from="1369" to="1369"/&#62;&#60;match from="1600" to="1600"/&#62;&#60;match from="1765…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Lm"&#62;&#60;match from="688" to="705"/&#62;&#60;match from="710" to="721"/&#62;&#60;match from="736" to="740"/&#62;&#60;match from="748" to="748"/&#62;&#60;match from="750" to="750"/&#62;&#60;match from="884" to="884"/&#62;&#60;match from="890" to="890"/&#62;&#60;match from="1369" to="1369"/&#62;&#60;match from="1600" to="1600"/&#62;&#60;match from="1765…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Lm"&#62;&#60;match from="688" to="705"/&#62;&#60;match from="710" to="721"/&#62;&#60;match from="736" to="740"/&#62;&#60;match from="748" to="748"/&#62;&#60;match from="750" to="750"/&#62;&#60;match from="884" to="884"/&#62;&#60;match from="890" to="890"/&#62;&#60;match from="1369" to="1369"/&#62;&#60;match from="1600" to="1600"…</details> |
| regex-classes-009 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"448&#92;" to=&#92;"451&#92;"/&#62;&#60;match from=&#92;"660&#92;" to=&#92;"661&#92;"/&#62;&#60;match from=&#92;"1488&#92;" to=&#92;"1514&#92;"/&#62;&#60;match from=&#92;"1519&#92;" to=&#92;"1522&#92;"/&#62;&#60;match from=&#92;"1568&#92;" to=&#92;"1599&#92;"/&#62;&#60;match from=&#92;"1601&#92;" to=&#92;"161", Saxon-HE "&#92;"448&#92;" to=&#92;"451&#92;"/&#62;&#60;match from=&#92;"660&#92;" to=&#92;"660&#92;"/&#62;&#60;match from=&#92;"1488&#92;" to=&#92;"1514&#92;"/&#62;&#60;match from=&#92;"1520&#92;" to=&#92;"1522&#92;"/&#62;&#60;match from=&#92;"1568&#92;" to=&#92;"1599&#92;"/&#62;&#60;match from=&#92;"1601&#92;" to=&#92;"161"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Lo"&#62;&#60;match from="170" to="170"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="443" to="443"/&#62;&#60;match from="448" to="451"/&#62;&#60;match from="660" to="661"/&#62;&#60;match from="1488" to="1514"/&#62;&#60;match from="1519" to="1522"/&#62;&#60;match from="1568" to="1599"/&#62;&#60;match from="1601" to="1610"/&#62;&#60;match from="…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Lo"&#62;&#60;match from="170" to="170"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="443" to="443"/&#62;&#60;match from="448" to="451"/&#62;&#60;match from="660" to="660"/&#62;&#60;match from="1488" to="1514"/&#62;&#60;match from="1520" to="1522"/&#62;&#60;match from="1568" to="1599"/&#62;&#60;match from="1601" to="1610"/&#62;&#60;match from="…</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Lo"&#62;&#60;match from="170" to="170"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="443" to="443"/&#62;&#60;match from="448" to="451"/&#62;&#60;match from="660" to="661"/&#62;&#60;match from="1488" to="1514"/&#62;&#60;match from="1519" to="1522"/&#62;&#60;match from="1568" to="1599"/&#62;&#60;match from="1601" to="1…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Lo"&#62;&#60;match from="170" to="170"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="443" to="443"/&#62;&#60;match from="448" to="451"/&#62;&#60;match from="660" to="661"/&#62;&#60;match from="1488" to="1514"/&#62;&#60;match from="1519" to="1522"/&#62;&#60;match from="1568" to="1599"/&#62;&#60;match from="1601" to="1…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Lo"&#62;&#60;match from="170" to="170"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="443" to="443"/&#62;&#60;match from="448" to="451"/&#62;&#60;match from="660" to="660"/&#62;&#60;match from="1488" to="1514"/&#62;&#60;match from="1520" to="1522"/&#62;&#60;match from="1568" to="1599"/&#62;&#60;match from="1601" to="1…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Lo"&#62;&#60;match from="170" to="170"/&#62;&#60;match from="186" to="186"/&#62;&#60;match from="443" to="443"/&#62;&#60;match from="448" to="451"/&#62;&#60;match from="660" to="660"/&#62;&#60;match from="1488" to="1514"/&#62;&#60;match from="1520" to="1522"/&#62;&#60;match from="1568" to="1599"/&#62;&#60;match from="1601" to="1…</details> |
| regex-classes-010 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-011 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "o=&#92;"584&#92;"/&#62;&#60;match from=&#92;"586&#92;" to=&#92;"586&#92;"/… (39764 characters, sha256 214177c44a5a5ff6)", Saxon-HE "o=&#92;"584&#92;"/&#62;&#60;match from=&#92;"586&#92;" to=&#92;"586&#92;"/… (36792 characters, sha256 23fe2b8b93799b37)"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Lu"&#62;&#60;match from="65" to="90"/&#62;&#60;match from="192" to="214"/&#62;&#60;match from="216" to="222"/&#62;&#60;match from="256" to="256"/&#62;&#60;match from="258" to="258"/&#62;&#60;match from="260" to="260"/&#62;&#60;match from="262" to="262"/&#62;&#60;match from="264" to="264"/&#62;&#60;match from="266" to="266"/&#62;&#60;match from="268" to="2…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Lu"&#62;&#60;match from="65" to="90"/&#62;&#60;match from="192" to="214"/&#62;&#60;match from="216" to="222"/&#62;&#60;match from="256" to="256"/&#62;&#60;match from="258" to="258"/&#62;&#60;match from="260" to="260"/&#62;&#60;match from="262" to="262"/&#62;&#60;match from="264" to="264"/&#62;&#60;match from="266" to="266"/&#62;&#60;match from="268" to="2…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Lu"&#62;&#60;match from="65" to="90"/&#62;&#60;match from="192" to="214"/&#62;&#60;match from="216" to="222"/&#62;&#60;match from="256" to="256"/&#62;&#60;match from="258" to="258"/&#62;&#60;match from="260" to="260"/&#62;&#60;match from="262" to="262"/&#62;&#60;match from="264" to="264"/&#62;&#60;match from="266" to="266"/&#62;&#60;mat…</details> |
| regex-classes-012 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "h from=&#92;"2027&#92;" to=&#92;"2035&#92;"/&#62;&#60;match from=&#92;"2045&#92;" to=&#92;"2045&#92;"/&#62;&#60;match from=&#92;"2070&#92;" to=&#92;"2073&#92;"/&#62;&#60;match from=&#92;"2075&#92;" to=&#92;"2083&#92;"/&#62;&#60;match from=&#92;"2085&#92;" to=&#92;"2087&#92;"/&#62;&#60;match from=&#92;"20", Saxon-HE "h from=&#92;"2027&#92;" to=&#92;"2035&#92;"/&#62;&#60;match from=&#92;"2070&#92;" to=&#92;"2073&#92;"/&#62;&#60;match from=&#92;"2075&#92;" to=&#92;"2083&#92;"/&#62;&#60;match from=&#92;"2085&#92;" to=&#92;"2087&#92;"/&#62;&#60;match from=&#92;"2089&#92;" to=&#92;"2093&#92;"/&#62;&#60;match from=&#92;"21"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="M"&#62;&#60;match from="768" to="879"/&#62;&#60;match from="1155" to="1161"/&#62;&#60;match from="1425" to="1469"/&#62;&#60;match from="1471" to="1471"/&#62;&#60;match from="1473" to="1474"/&#62;&#60;match from="1476" to="1477"/&#62;&#60;match from="1479" to="1479"/&#62;&#60;match from="1552" to="1562"/&#62;&#60;match from="1611" to="1631"/&#62;&#60;match…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="M"&#62;&#60;match from="768" to="879"/&#62;&#60;match from="1155" to="1161"/&#62;&#60;match from="1425" to="1469"/&#62;&#60;match from="1471" to="1471"/&#62;&#60;match from="1473" to="1474"/&#62;&#60;match from="1476" to="1477"/&#62;&#60;match from="1479" to="1479"/&#62;&#60;match from="1552" to="1562"/&#62;&#60;match from="1611" to="1631"/&#62;&#60;match…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="M"&#62;&#60;match from="768" to="879"/&#62;&#60;match from="1155" to="1161"/&#62;&#60;match from="1425" to="1469"/&#62;&#60;match from="1471" to="1471"/&#62;&#60;match from="1473" to="1474"/&#62;&#60;match from="1476" to="1477"/&#62;&#60;match from="1479" to="1479"/&#62;&#60;match from="1552" to="1562"/&#62;&#60;match from="1611…</details> |
| regex-classes-013 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "h from=&#92;"3285&#92;" to=&#92;"3286&#92;"/&#62;&#60;match from=&#92;"3315&#92;" to=&#92;"3315&#92;"/&#62;&#60;match from=&#92;"3330&#92;" to=&#92;"3331&#92;"/&#62;&#60;match from=&#92;"3390&#92;" to=&#92;"3392&#92;"/&#62;&#60;match from=&#92;"3398&#92;" to=&#92;"3400&#92;"/&#62;&#60;match from=&#92;"34", Saxon-HE "h from=&#92;"3285&#92;" to=&#92;"3286&#92;"/&#62;&#60;match from=&#92;"3330&#92;" to=&#92;"3331&#92;"/&#62;&#60;match from=&#92;"3390&#92;" to=&#92;"3392&#92;"/&#62;&#60;match from=&#92;"3398&#92;" to=&#92;"3400&#92;"/&#62;&#60;match from=&#92;"3402&#92;" to=&#92;"3404&#92;"/&#62;&#60;match from=&#92;"34"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Mc"&#62;&#60;match from="2307" to="2307"/&#62;&#60;match from="2363" to="2363"/&#62;&#60;match from="2366" to="2368"/&#62;&#60;match from="2377" to="2380"/&#62;&#60;match from="2382" to="2383"/&#62;&#60;match from="2434" to="2435"/&#62;&#60;match from="2494" to="2496"/&#62;&#60;match from="2503" to="2504"/&#62;&#60;match from="2507" to="2508"/&#62;&#60;ma…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Mc"&#62;&#60;match from="2307" to="2307"/&#62;&#60;match from="2363" to="2363"/&#62;&#60;match from="2366" to="2368"/&#62;&#60;match from="2377" to="2380"/&#62;&#60;match from="2382" to="2383"/&#62;&#60;match from="2434" to="2435"/&#62;&#60;match from="2494" to="2496"/&#62;&#60;match from="2503" to="2504"/&#62;&#60;match from="2507" to="2508"/&#62;&#60;ma…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Mc"&#62;&#60;match from="2307" to="2307"/&#62;&#60;match from="2363" to="2363"/&#62;&#60;match from="2366" to="2368"/&#62;&#60;match from="2377" to="2380"/&#62;&#60;match from="2382" to="2383"/&#62;&#60;match from="2434" to="2435"/&#62;&#60;match from="2494" to="2496"/&#62;&#60;match from="2503" to="2504"/&#62;&#60;match from="2…</details> |
| regex-classes-014 | ⚪ | ⚪ | ✅ | ✅ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ranges category=&#92;"Me&#92;"&#62;&#60;match from=&#92;"1160&#92;" to=&#92;"1161&#92;"/&#62;&#60;match from=&#92;"6846&#92;" to=&#92;"6846&#92;"/&#62;&#60;match from=&#92;"8413&#92;" to=&#92;"8416&#92;"/&#62;&#60;match from=&#92;"8418&#92;" to=&#92;"8420&#92;"/&#62;&#60;match from=&#92;"", Saxon-HE "&#60;true/&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Me"&#62;&#60;match from="1160" to="1161"/&#62;&#60;match from="6846" to="6846"/&#62;&#60;match from="8413" to="8416"/&#62;&#60;match from="8418" to="8420"/&#62;&#60;match from="42608" to="42610"/&#62;&#60;/ranges&#62;&#60;ranges complement="Me"&#62;&#60;match from="9" to="1159"/&#62;&#60;match from="1162" to="6845"/&#62;&#60;match from="6847" to="8412"/&#62;&#60;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;true/&#62;</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Me"&#62;&#60;match from="1160" to="1161"/&#62;&#60;match from="6846" to="6846"/&#62;&#60;match from="8413" to="8416"/&#62;&#60;match from="8418" to="8420"/&#62;&#60;match from="42608" to="42610"/&#62;&#60;/ranges&#62;&#60;ranges complement="Me"&#62;&#60;match from="9" to="1159"/&#62;&#60;match from="1162" to="6845"/&#62;&#60;match from=…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Me"&#62;&#60;match from="1160" to="1161"/&#62;&#60;match from="6846" to="6846"/&#62;&#60;match from="8413" to="8416"/&#62;&#60;match from="8418" to="8420"/&#62;&#60;match from="42608" to="42610"/&#62;&#60;/ranges&#62;&#60;ranges complement="Me"&#62;&#60;match from="9" to="1159"/&#62;&#60;match from="1162" to="6845"/&#62;&#60;match from=…</details> |
| regex-classes-015 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "h from=&#92;"2027&#92;" to=&#92;"2035&#92;"/&#62;&#60;match from=&#92;"2045&#92;" to=&#92;"2045&#92;"/&#62;&#60;match from=&#92;"2070&#92;" to=&#92;"2073&#92;"/&#62;&#60;match from=&#92;"2075&#92;" to=&#92;"2083&#92;"/&#62;&#60;match from=&#92;"2085&#92;" to=&#92;"2087&#92;"/&#62;&#60;match from=&#92;"20", Saxon-HE "h from=&#92;"2027&#92;" to=&#92;"2035&#92;"/&#62;&#60;match from=&#92;"2070&#92;" to=&#92;"2073&#92;"/&#62;&#60;match from=&#92;"2075&#92;" to=&#92;"2083&#92;"/&#62;&#60;match from=&#92;"2085&#92;" to=&#92;"2087&#92;"/&#62;&#60;match from=&#92;"2089&#92;" to=&#92;"2093&#92;"/&#62;&#60;match from=&#92;"21"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Mn"&#62;&#60;match from="768" to="879"/&#62;&#60;match from="1155" to="1159"/&#62;&#60;match from="1425" to="1469"/&#62;&#60;match from="1471" to="1471"/&#62;&#60;match from="1473" to="1474"/&#62;&#60;match from="1476" to="1477"/&#62;&#60;match from="1479" to="1479"/&#62;&#60;match from="1552" to="1562"/&#62;&#60;match from="1611" to="1631"/&#62;&#60;matc…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Mn"&#62;&#60;match from="768" to="879"/&#62;&#60;match from="1155" to="1159"/&#62;&#60;match from="1425" to="1469"/&#62;&#60;match from="1471" to="1471"/&#62;&#60;match from="1473" to="1474"/&#62;&#60;match from="1476" to="1477"/&#62;&#60;match from="1479" to="1479"/&#62;&#60;match from="1552" to="1562"/&#62;&#60;match from="1611" to="1631"/&#62;&#60;matc…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Mn"&#62;&#60;match from="768" to="879"/&#62;&#60;match from="1155" to="1159"/&#62;&#60;match from="1425" to="1469"/&#62;&#60;match from="1471" to="1471"/&#62;&#60;match from="1473" to="1474"/&#62;&#60;match from="1476" to="1477"/&#62;&#60;match from="1479" to="1479"/&#62;&#60;match from="1552" to="1562"/&#62;&#60;match from="161…</details> |
| regex-classes-016 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "h from=&#92;"3302&#92;" to=&#92;"3311&#92;"/&#62;&#60;match from=&#92;"3416&#92;" to=&#92;"3422&#92;"/&#62;&#60;match from=&#92;"3430&#92;" to=&#92;"3448&#92;"/&#62;&#60;match from=&#92;"3558&#92;" to=&#92;"3567&#92;"/&#62;&#60;match from=&#92;"3664&#92;" to=&#92;"3673&#92;"/&#62;&#60;match from=&#92;"37", Saxon-HE "h from=&#92;"3302&#92;" to=&#92;"3311&#92;"/&#62;&#60;match from=&#92;"3430&#92;" to=&#92;"3445&#92;"/&#62;&#60;match from=&#92;"3664&#92;" to=&#92;"3673&#92;"/&#62;&#60;match from=&#92;"3792&#92;" to=&#92;"3801&#92;"/&#62;&#60;match from=&#92;"3872&#92;" to=&#92;"3891&#92;"/&#62;&#60;match from=&#92;"41"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="N"&#62;&#60;match from="48" to="57"/&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="1632" to="1641"/&#62;&#60;match from="1776" to="1785"/&#62;&#60;match from="1984" to="1993"/&#62;&#60;match from="2406" to="2415"/&#62;&#60;match from="2534" to="2543"/&#62;&#60;match from="2…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="N"&#62;&#60;match from="48" to="57"/&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="1632" to="1641"/&#62;&#60;match from="1776" to="1785"/&#62;&#60;match from="1984" to="1993"/&#62;&#60;match from="2406" to="2415"/&#62;&#60;match from="2534" to="2543"/&#62;&#60;match from="2…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="N"&#62;&#60;match from="48" to="57"/&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="1632" to="1641"/&#62;&#60;match from="1776" to="1785"/&#62;&#60;match from="1984" to="1993"/&#62;&#60;match from="2406" to="2415"/&#62;&#60;match from="2534" to="25…</details> |
| regex-classes-017 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "ch from=&#92;"3430&#92;" to=&#92;"3439&#92;"/&#62;&#60;match from=&#92;"3558&#92;" to=&#92;"3567&#92;"/&#62;&#60;match from=&#92;"3664&#92;" to=&#92;"3673&#92;"/&#62;&#60;match from=&#92;"3792&#92;" to=&#92;"3801&#92;"/&#62;&#60;match from=&#92;"3872&#92;" to=&#92;"3881&#92;"/&#62;&#60;match from=&#92;"4", Saxon-HE "ch from=&#92;"3430&#92;" to=&#92;"3439&#92;"/&#62;&#60;match from=&#92;"3664&#92;" to=&#92;"3673&#92;"/&#62;&#60;match from=&#92;"3792&#92;" to=&#92;"3801&#92;"/&#62;&#60;match from=&#92;"3872&#92;" to=&#92;"3881&#92;"/&#62;&#60;match from=&#92;"4160&#92;" to=&#92;"4169&#92;"/&#62;&#60;match from=&#92;"4"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Nd"&#62;&#60;match from="48" to="57"/&#62;&#60;match from="1632" to="1641"/&#62;&#60;match from="1776" to="1785"/&#62;&#60;match from="1984" to="1993"/&#62;&#60;match from="2406" to="2415"/&#62;&#60;match from="2534" to="2543"/&#62;&#60;match from="2662" to="2671"/&#62;&#60;match from="2790" to="2799"/&#62;&#60;match from="2918" to="2927"/&#62;&#60;match …</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Nd"&#62;&#60;match from="48" to="57"/&#62;&#60;match from="1632" to="1641"/&#62;&#60;match from="1776" to="1785"/&#62;&#60;match from="1984" to="1993"/&#62;&#60;match from="2406" to="2415"/&#62;&#60;match from="2534" to="2543"/&#62;&#60;match from="2662" to="2671"/&#62;&#60;match from="2790" to="2799"/&#62;&#60;match from="2918" to="2927"/&#62;&#60;match …</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Nd"&#62;&#60;match from="48" to="57"/&#62;&#60;match from="1632" to="1641"/&#62;&#60;match from="1776" to="1785"/&#62;&#60;match from="1984" to="1993"/&#62;&#60;match from="2406" to="2415"/&#62;&#60;match from="2534" to="2543"/&#62;&#60;match from="2662" to="2671"/&#62;&#60;match from="2790" to="2799"/&#62;&#60;match from="2918"…</details> |
| regex-classes-018 | ⚪ | ⚪ | ✅ | ✅ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ranges category=&#92;"Nl&#92;"&#62;&#60;match from=&#92;"5870&#92;" to=&#92;"5872&#92;"/&#62;&#60;match from=&#92;"8544&#92;" to=&#92;"8578&#92;"/&#62;&#60;match from=&#92;"8581&#92;" to=&#92;"8584&#92;"/&#62;&#60;match from=&#92;"12295&#92;" to=&#92;"12295&#92;"/&#62;&#60;match from", Saxon-HE "&#60;true/&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Nl"&#62;&#60;match from="5870" to="5872"/&#62;&#60;match from="8544" to="8578"/&#62;&#60;match from="8581" to="8584"/&#62;&#60;match from="12295" to="12295"/&#62;&#60;match from="12321" to="12329"/&#62;&#60;match from="12344" to="12346"/&#62;&#60;match from="42726" to="42735"/&#62;&#60;match from="65856" to="65908"/&#62;&#60;match from="66369" to=…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;true/&#62;</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Nl"&#62;&#60;match from="5870" to="5872"/&#62;&#60;match from="8544" to="8578"/&#62;&#60;match from="8581" to="8584"/&#62;&#60;match from="12295" to="12295"/&#62;&#60;match from="12321" to="12329"/&#62;&#60;match from="12344" to="12346"/&#62;&#60;match from="42726" to="42735"/&#62;&#60;match from="65856" to="65908"/&#62;&#60;mat…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Nl"&#62;&#60;match from="5870" to="5872"/&#62;&#60;match from="8544" to="8578"/&#62;&#60;match from="8581" to="8584"/&#62;&#60;match from="12295" to="12295"/&#62;&#60;match from="12321" to="12329"/&#62;&#60;match from="12344" to="12346"/&#62;&#60;match from="42726" to="42735"/&#62;&#60;match from="65856" to="65908"/&#62;&#60;mat…</details> |
| regex-classes-019 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "h from=&#92;"3192&#92;" to=&#92;"3198&#92;"/&#62;&#60;match from=&#92;"3416&#92;" to=&#92;"3422&#92;"/&#62;&#60;match from=&#92;"3440&#92;" to=&#92;"3448&#92;"/&#62;&#60;match from=&#92;"3882&#92;" to=&#92;"3891&#92;"/&#62;&#60;match from=&#92;"4969&#92;" to=&#92;"4988&#92;"/&#62;&#60;match from=&#92;"61", Saxon-HE "h from=&#92;"3192&#92;" to=&#92;"3198&#92;"/&#62;&#60;match from=&#92;"3440&#92;" to=&#92;"3445&#92;"/&#62;&#60;match from=&#92;"3882&#92;" to=&#92;"3891&#92;"/&#62;&#60;match from=&#92;"4969&#92;" to=&#92;"4988&#92;"/&#62;&#60;match from=&#92;"6128&#92;" to=&#92;"6137&#92;"/&#62;&#60;match from=&#92;"66"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="No"&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="2548" to="2553"/&#62;&#60;match from="2930" to="2935"/&#62;&#60;match from="3056" to="3058"/&#62;&#60;match from="3192" to="3198"/&#62;&#60;match from="3416" to="3422"/&#62;&#60;match from="3440" to="3448"/&#62;&#60;match fr…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="No"&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="2548" to="2553"/&#62;&#60;match from="2930" to="2935"/&#62;&#60;match from="3056" to="3058"/&#62;&#60;match from="3192" to="3198"/&#62;&#60;match from="3440" to="3445"/&#62;&#60;match from="3882" to="3891"/&#62;&#60;match fr…</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="No"&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="2548" to="2553"/&#62;&#60;match from="2930" to="2935"/&#62;&#60;match from="3056" to="3058"/&#62;&#60;match from="3192" to="3198"/&#62;&#60;match from="3416" to="3422"/&#62;&#60;match from="3440" t…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="No"&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="2548" to="2553"/&#62;&#60;match from="2930" to="2935"/&#62;&#60;match from="3056" to="3058"/&#62;&#60;match from="3192" to="3198"/&#62;&#60;match from="3416" to="3422"/&#62;&#60;match from="3440" t…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="No"&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="2548" to="2553"/&#62;&#60;match from="2930" to="2935"/&#62;&#60;match from="3056" to="3058"/&#62;&#60;match from="3192" to="3198"/&#62;&#60;match from="3440" to="3445"/&#62;&#60;match from="3882" t…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="No"&#62;&#60;match from="178" to="179"/&#62;&#60;match from="185" to="185"/&#62;&#60;match from="188" to="190"/&#62;&#60;match from="2548" to="2553"/&#62;&#60;match from="2930" to="2935"/&#62;&#60;match from="3056" to="3058"/&#62;&#60;match from="3192" to="3198"/&#62;&#60;match from="3440" to="3445"/&#62;&#60;match from="3882" t…</details> |
| regex-classes-020 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar " from=&#92;"1563&#92;" to=&#92;"1563&#92;"/&#62;&#60;match from=&#92;"1565&#92;" to=&#92;"1567&#92;"/&#62;&#60;match from=&#92;"1642&#92;" to=&#92;"1645&#92;"/&#62;&#60;match from=&#92;"1748&#92;" to=&#92;"1748&#92;"/&#62;&#60;match from=&#92;"1792&#92;" to=&#92;"1805&#92;"/&#62;&#60;match from=&#92;"203", Saxon-HE " from=&#92;"1563&#92;" to=&#92;"1563&#92;"/&#62;&#60;match from=&#92;"1566&#92;" to=&#92;"1567&#92;"/&#62;&#60;match from=&#92;"1642&#92;" to=&#92;"1645&#92;"/&#62;&#60;match from=&#92;"1748&#92;" to=&#92;"1748&#92;"/&#62;&#60;match from=&#92;"1792&#92;" to=&#92;"1805&#92;"/&#62;&#60;match from=&#92;"203"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="P"&#62;&#60;match from="33" to="35"/&#62;&#60;match from="37" to="42"/&#62;&#60;match from="44" to="47"/&#62;&#60;match from="58" to="59"/&#62;&#60;match from="63" to="64"/&#62;&#60;match from="91" to="93"/&#62;&#60;match from="95" to="95"/&#62;&#60;match from="123" to="123"/&#62;&#60;match from="125" to="125"/&#62;&#60;match from="161" to="161"/&#62;&#60;match f…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="P"&#62;&#60;match from="33" to="35"/&#62;&#60;match from="37" to="42"/&#62;&#60;match from="44" to="47"/&#62;&#60;match from="58" to="59"/&#62;&#60;match from="63" to="64"/&#62;&#60;match from="91" to="93"/&#62;&#60;match from="95" to="95"/&#62;&#60;match from="123" to="123"/&#62;&#60;match from="125" to="125"/&#62;&#60;match from="161" to="161"/&#62;&#60;match f…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="P"&#62;&#60;match from="33" to="35"/&#62;&#60;match from="37" to="42"/&#62;&#60;match from="44" to="47"/&#62;&#60;match from="58" to="59"/&#62;&#60;match from="63" to="64"/&#62;&#60;match from="91" to="93"/&#62;&#60;match from="95" to="95"/&#62;&#60;match from="123" to="123"/&#62;&#60;match from="125" to="125"/&#62;&#60;match from="161"…</details> |
| regex-classes-021 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-022 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar " from=&#92;"11834&#92;" to=&#92;"11835&#92;"/&#62;&#60;match from=&#92;"11840&#92;" to=&#92;"11840&#92;"/&#62;&#60;match from=&#92;"11869&#92;" to=&#92;"11869&#92;"/&#62;&#60;match from=&#92;"12316&#92;" to=&#92;"12316&#92;"/&#62;&#60;match from=&#92;"12336&#92;" to=&#92;"12336&#92;"/&#62;&#60;match", Saxon-HE " from=&#92;"11834&#92;" to=&#92;"11835&#92;"/&#62;&#60;match from=&#92;"12316&#92;" to=&#92;"12316&#92;"/&#62;&#60;match from=&#92;"12336&#92;" to=&#92;"12336&#92;"/&#62;&#60;match from=&#92;"12448&#92;" to=&#92;"12448&#92;"/&#62;&#60;match from=&#92;"65073&#92;" to=&#92;"65074&#92;"/&#62;&#60;match"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Pd"&#62;&#60;match from="45" to="45"/&#62;&#60;match from="1418" to="1418"/&#62;&#60;match from="1470" to="1470"/&#62;&#60;match from="5120" to="5120"/&#62;&#60;match from="6150" to="6150"/&#62;&#60;match from="8208" to="8213"/&#62;&#60;match from="11799" to="11799"/&#62;&#60;match from="11802" to="11802"/&#62;&#60;match from="11834" to="11835"/&#62;&#60;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Pd"&#62;&#60;match from="45" to="45"/&#62;&#60;match from="1418" to="1418"/&#62;&#60;match from="1470" to="1470"/&#62;&#60;match from="5120" to="5120"/&#62;&#60;match from="6150" to="6150"/&#62;&#60;match from="8208" to="8213"/&#62;&#60;match from="11799" to="11799"/&#62;&#60;match from="11802" to="11802"/&#62;&#60;match from="11834" to="11835"/&#62;&#60;…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Pd"&#62;&#60;match from="45" to="45"/&#62;&#60;match from="1418" to="1418"/&#62;&#60;match from="1470" to="1470"/&#62;&#60;match from="5120" to="5120"/&#62;&#60;match from="6150" to="6150"/&#62;&#60;match from="8208" to="8213"/&#62;&#60;match from="11799" to="11799"/&#62;&#60;match from="11802" to="11802"/&#62;&#60;match from="1…</details> |
| regex-classes-023 | ⚪ | ⚪ | ✅ | ✅ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ranges category=&#92;"Pe&#92;"&#62;&#60;match from=&#92;"41&#92;" to=&#92;"41&#92;"/&#62;&#60;match from=&#92;"93&#92;" to=&#92;"93&#92;"/&#62;&#60;match from=&#92;"125&#92;" to=&#92;"125&#92;"/&#62;&#60;match from=&#92;"3899&#92;" to=&#92;"3899&#92;"/&#62;&#60;match from=&#92;"3901&#92;" to=&#92;"", Saxon-HE "&#60;true/&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Pe"&#62;&#60;match from="41" to="41"/&#62;&#60;match from="93" to="93"/&#62;&#60;match from="125" to="125"/&#62;&#60;match from="3899" to="3899"/&#62;&#60;match from="3901" to="3901"/&#62;&#60;match from="5788" to="5788"/&#62;&#60;match from="8262" to="8262"/&#62;&#60;match from="8318" to="8318"/&#62;&#60;match from="8334" to="8334"/&#62;&#60;match from="…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;true/&#62;</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Pe"&#62;&#60;match from="41" to="41"/&#62;&#60;match from="93" to="93"/&#62;&#60;match from="125" to="125"/&#62;&#60;match from="3899" to="3899"/&#62;&#60;match from="3901" to="3901"/&#62;&#60;match from="5788" to="5788"/&#62;&#60;match from="8262" to="8262"/&#62;&#60;match from="8318" to="8318"/&#62;&#60;match from="8334" to="8…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Pe"&#62;&#60;match from="41" to="41"/&#62;&#60;match from="93" to="93"/&#62;&#60;match from="125" to="125"/&#62;&#60;match from="3899" to="3899"/&#62;&#60;match from="3901" to="3901"/&#62;&#60;match from="5788" to="5788"/&#62;&#60;match from="8262" to="8262"/&#62;&#60;match from="8318" to="8318"/&#62;&#60;match from="8334" to="8…</details> |
| regex-classes-024 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "tch from=&#92;"888&#92;" to=&#92;"889&#92;"/&#62;&#60;match from=&#92;"896&#92;" to=&#92;"899&#92;"/&#62;&#60;match from=&#92;"907&#92;" to=&#92;"907&#92;"/&#62;&#60;match from=&#92;"909&#92;" to=&#92;"909&#92;"/&#62;&#60;match from=&#92;"930&#92;" to=&#92;"930&#92;"/&#62;&#60;match from=&#92;"1328&#92;" to=&#92;"", Saxon-HE "tch from=&#92;"888&#92;" to=&#92;"889&#92;"/&#62;&#60;match from=&#92;"895&#92;" to=&#92;"899&#92;"/&#62;&#60;match from=&#92;"907&#92;" to=&#92;"907&#92;"/&#62;&#60;match from=&#92;"909&#92;" to=&#92;"909&#92;"/&#62;&#60;match from=&#92;"930&#92;" to=&#92;"930&#92;"/&#62;&#60;match from=&#92;"1320&#92;" to=&#92;""<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;match from="1367" to="…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="895" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1320" to="1328"/&#62;&#60;match from="1367" to="…</code><br><b>Saxon-JS 2</b>: error XTDE1140<br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;mat…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="896" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1328" to="1328"/&#62;&#60;mat…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="C"&#62;&#60;match from="9" to="13"/&#62;&#60;match from="127" to="159"/&#62;&#60;match from="173" to="173"/&#62;&#60;match from="888" to="889"/&#62;&#60;match from="895" to="899"/&#62;&#60;match from="907" to="907"/&#62;&#60;match from="909" to="909"/&#62;&#60;match from="930" to="930"/&#62;&#60;match from="1320" to="1328"/&#62;&#60;mat…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. XTDE1140: Invalid regular expression /&#92;P{C}+/: : Invalid Unicode escape</details> |
| regex-classes-025 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-026 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar " from=&#92;"1563&#92;" to=&#92;"1563&#92;"/&#62;&#60;match from=&#92;"1565&#92;" to=&#92;"1567&#92;"/&#62;&#60;match from=&#92;"1642&#92;" to=&#92;"1645&#92;"/&#62;&#60;match from=&#92;"1748&#92;" to=&#92;"1748&#92;"/&#62;&#60;match from=&#92;"1792&#92;" to=&#92;"1805&#92;"/&#62;&#60;match from=&#92;"203", Saxon-HE " from=&#92;"1563&#92;" to=&#92;"1563&#92;"/&#62;&#60;match from=&#92;"1566&#92;" to=&#92;"1567&#92;"/&#62;&#60;match from=&#92;"1642&#92;" to=&#92;"1645&#92;"/&#62;&#60;match from=&#92;"1748&#92;" to=&#92;"1748&#92;"/&#62;&#60;match from=&#92;"1792&#92;" to=&#92;"1805&#92;"/&#62;&#60;match from=&#92;"203"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Po"&#62;&#60;match from="33" to="35"/&#62;&#60;match from="37" to="39"/&#62;&#60;match from="42" to="42"/&#62;&#60;match from="44" to="44"/&#62;&#60;match from="46" to="47"/&#62;&#60;match from="58" to="59"/&#62;&#60;match from="63" to="64"/&#62;&#60;match from="92" to="92"/&#62;&#60;match from="161" to="161"/&#62;&#60;match from="167" to="167"/&#62;&#60;match fr…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Po"&#62;&#60;match from="33" to="35"/&#62;&#60;match from="37" to="39"/&#62;&#60;match from="42" to="42"/&#62;&#60;match from="44" to="44"/&#62;&#60;match from="46" to="47"/&#62;&#60;match from="58" to="59"/&#62;&#60;match from="63" to="64"/&#62;&#60;match from="92" to="92"/&#62;&#60;match from="161" to="161"/&#62;&#60;match from="167" to="167"/&#62;&#60;match fr…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Po"&#62;&#60;match from="33" to="35"/&#62;&#60;match from="37" to="39"/&#62;&#60;match from="42" to="42"/&#62;&#60;match from="44" to="44"/&#62;&#60;match from="46" to="47"/&#62;&#60;match from="58" to="59"/&#62;&#60;match from="63" to="64"/&#62;&#60;match from="92" to="92"/&#62;&#60;match from="161" to="161"/&#62;&#60;match from="167" …</details> |
| regex-classes-027 | ⚪ | ⚪ | ✅ | ✅ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ranges category=&#92;"Ps&#92;"&#62;&#60;match from=&#92;"40&#92;" to=&#92;"40&#92;"/&#62;&#60;match from=&#92;"91&#92;" to=&#92;"91&#92;"/&#62;&#60;match from=&#92;"123&#92;" to=&#92;"123&#92;"/&#62;&#60;match from=&#92;"3898&#92;" to=&#92;"3898&#92;"/&#62;&#60;match from=&#92;"3900&#92;" to=&#92;"", Saxon-HE "&#60;true/&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Ps"&#62;&#60;match from="40" to="40"/&#62;&#60;match from="91" to="91"/&#62;&#60;match from="123" to="123"/&#62;&#60;match from="3898" to="3898"/&#62;&#60;match from="3900" to="3900"/&#62;&#60;match from="5787" to="5787"/&#62;&#60;match from="8218" to="8218"/&#62;&#60;match from="8222" to="8222"/&#62;&#60;match from="8261" to="8261"/&#62;&#60;match from="…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;true/&#62;</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Ps"&#62;&#60;match from="40" to="40"/&#62;&#60;match from="91" to="91"/&#62;&#60;match from="123" to="123"/&#62;&#60;match from="3898" to="3898"/&#62;&#60;match from="3900" to="3900"/&#62;&#60;match from="5787" to="5787"/&#62;&#60;match from="8218" to="8218"/&#62;&#60;match from="8222" to="8222"/&#62;&#60;match from="8261" to="8…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Ps"&#62;&#60;match from="40" to="40"/&#62;&#60;match from="91" to="91"/&#62;&#60;match from="123" to="123"/&#62;&#60;match from="3898" to="3898"/&#62;&#60;match from="3900" to="3900"/&#62;&#60;match from="5787" to="5787"/&#62;&#60;match from="8218" to="8218"/&#62;&#60;match from="8222" to="8222"/&#62;&#60;match from="8261" to="8…</details> |
| regex-classes-028 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar " from=&#92;"1154&#92;" to=&#92;"1154&#92;"/&#62;&#60;match from=&#92;"1421&#92;" to=&#92;"1423&#92;"/&#62;&#60;match from=&#92;"1542&#92;" to=&#92;"1544&#92;"/&#62;&#60;match from=&#92;"1547&#92;" to=&#92;"1547&#92;"/&#62;&#60;match from=&#92;"1550&#92;" to=&#92;"1551&#92;"/&#62;&#60;match from=&#92;"175", Saxon-HE " from=&#92;"1154&#92;" to=&#92;"1154&#92;"/&#62;&#60;match from=&#92;"1423&#92;" to=&#92;"1423&#92;"/&#62;&#60;match from=&#92;"1542&#92;" to=&#92;"1544&#92;"/&#62;&#60;match from=&#92;"1547&#92;" to=&#92;"1547&#92;"/&#62;&#60;match from=&#92;"1550&#92;" to=&#92;"1551&#92;"/&#62;&#60;match from=&#92;"175"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="S"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="43" to="43"/&#62;&#60;match from="60" to="62"/&#62;&#60;match from="94" to="94"/&#62;&#60;match from="96" to="96"/&#62;&#60;match from="124" to="124"/&#62;&#60;match from="126" to="126"/&#62;&#60;match from="162" to="166"/&#62;&#60;match from="168" to="169"/&#62;&#60;match from="172" to="172"/&#62;&#60;mat…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="S"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="43" to="43"/&#62;&#60;match from="60" to="62"/&#62;&#60;match from="94" to="94"/&#62;&#60;match from="96" to="96"/&#62;&#60;match from="124" to="124"/&#62;&#60;match from="126" to="126"/&#62;&#60;match from="162" to="166"/&#62;&#60;match from="168" to="169"/&#62;&#60;match from="172" to="172"/&#62;&#60;mat…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="S"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="43" to="43"/&#62;&#60;match from="60" to="62"/&#62;&#60;match from="94" to="94"/&#62;&#60;match from="96" to="96"/&#62;&#60;match from="124" to="124"/&#62;&#60;match from="126" to="126"/&#62;&#60;match from="162" to="166"/&#62;&#60;match from="168" to="169"/&#62;&#60;match from="…</details> |
| regex-classes-029 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "ch from=&#92;"1547&#92;" to=&#92;"1547&#92;"/&#62;&#60;match from=&#92;"2046&#92;" to=&#92;"2047&#92;"/&#62;&#60;match from=&#92;"2546&#92;" to=&#92;"2547&#92;"/&#62;&#60;match from=&#92;"2555&#92;" to=&#92;"2555&#92;"/&#62;&#60;match from=&#92;"2801&#92;" to=&#92;"2801&#92;"/&#62;&#60;match from=&#92;"3", Saxon-HE "ch from=&#92;"1547&#92;" to=&#92;"1547&#92;"/&#62;&#60;match from=&#92;"2546&#92;" to=&#92;"2547&#92;"/&#62;&#60;match from=&#92;"2555&#92;" to=&#92;"2555&#92;"/&#62;&#60;match from=&#92;"2801&#92;" to=&#92;"2801&#92;"/&#62;&#60;match from=&#92;"3065&#92;" to=&#92;"3065&#92;"/&#62;&#60;match from=&#92;"3"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Sc"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="162" to="165"/&#62;&#60;match from="1423" to="1423"/&#62;&#60;match from="1547" to="1547"/&#62;&#60;match from="2046" to="2047"/&#62;&#60;match from="2546" to="2547"/&#62;&#60;match from="2555" to="2555"/&#62;&#60;match from="2801" to="2801"/&#62;&#60;match from="3065" to="3065"/&#62;&#60;match fr…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Sc"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="162" to="165"/&#62;&#60;match from="1423" to="1423"/&#62;&#60;match from="1547" to="1547"/&#62;&#60;match from="2546" to="2547"/&#62;&#60;match from="2555" to="2555"/&#62;&#60;match from="2801" to="2801"/&#62;&#60;match from="3065" to="3065"/&#62;&#60;match from="3647" to="3647"/&#62;&#60;match fr…</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Sc"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="162" to="165"/&#62;&#60;match from="1423" to="1423"/&#62;&#60;match from="1547" to="1547"/&#62;&#60;match from="2046" to="2047"/&#62;&#60;match from="2546" to="2547"/&#62;&#60;match from="2555" to="2555"/&#62;&#60;match from="2801" to="2801"/&#62;&#60;match from="3065" t…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Sc"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="162" to="165"/&#62;&#60;match from="1423" to="1423"/&#62;&#60;match from="1547" to="1547"/&#62;&#60;match from="2046" to="2047"/&#62;&#60;match from="2546" to="2547"/&#62;&#60;match from="2555" to="2555"/&#62;&#60;match from="2801" to="2801"/&#62;&#60;match from="3065" t…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Sc"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="162" to="165"/&#62;&#60;match from="1423" to="1423"/&#62;&#60;match from="1547" to="1547"/&#62;&#60;match from="2546" to="2547"/&#62;&#60;match from="2555" to="2555"/&#62;&#60;match from="2801" to="2801"/&#62;&#60;match from="3065" to="3065"/&#62;&#60;match from="3647" t…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Sc"&#62;&#60;match from="36" to="36"/&#62;&#60;match from="162" to="165"/&#62;&#60;match from="1423" to="1423"/&#62;&#60;match from="1547" to="1547"/&#62;&#60;match from="2546" to="2547"/&#62;&#60;match from="2555" to="2555"/&#62;&#60;match from="2801" to="2801"/&#62;&#60;match from="3065" to="3065"/&#62;&#60;match from="3647" t…</details> |
| regex-classes-030 | ⚪ | ⚪ | ✅ | ✅ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ranges category=&#92;"Sk&#92;"&#62;&#60;match from=&#92;"94&#92;" to=&#92;"94&#92;"/&#62;&#60;match from=&#92;"96&#92;" to=&#92;"96&#92;"/&#62;&#60;match from=&#92;"168&#92;" to=&#92;"168&#92;"/&#62;&#60;match from=&#92;"175&#92;" to=&#92;"175&#92;"/&#62;&#60;match from=&#92;"180&#92;" to=&#92;"180", Saxon-HE "&#60;true/&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Sk"&#62;&#60;match from="94" to="94"/&#62;&#60;match from="96" to="96"/&#62;&#60;match from="168" to="168"/&#62;&#60;match from="175" to="175"/&#62;&#60;match from="180" to="180"/&#62;&#60;match from="184" to="184"/&#62;&#60;match from="706" to="709"/&#62;&#60;match from="722" to="735"/&#62;&#60;match from="741" to="747"/&#62;&#60;match from="749" to="749…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;true/&#62;</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Sk"&#62;&#60;match from="94" to="94"/&#62;&#60;match from="96" to="96"/&#62;&#60;match from="168" to="168"/&#62;&#60;match from="175" to="175"/&#62;&#60;match from="180" to="180"/&#62;&#60;match from="184" to="184"/&#62;&#60;match from="706" to="709"/&#62;&#60;match from="722" to="735"/&#62;&#60;match from="741" to="747"/&#62;&#60;match…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Sk"&#62;&#60;match from="94" to="94"/&#62;&#60;match from="96" to="96"/&#62;&#60;match from="168" to="168"/&#62;&#60;match from="175" to="175"/&#62;&#60;match from="180" to="180"/&#62;&#60;match from="184" to="184"/&#62;&#60;match from="706" to="709"/&#62;&#60;match from="722" to="735"/&#62;&#60;match from="741" to="747"/&#62;&#60;match…</details> |
| regex-classes-031 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "h from=&#92;"8692&#92;" to=&#92;"8959&#92;"/&#62;&#60;match from=&#92;"8992&#92;" to=&#92;"8993&#92;"/&#62;&#60;match from=&#92;"9084&#92;" to=&#92;"9084&#92;"/&#62;&#60;match from=&#92;"9115&#92;" to=&#92;"9139&#92;"/&#62;&#60;match from=&#92;"9180&#92;" to=&#92;"9185&#92;"/&#62;&#60;match from=&#92;"96", Saxon-HE "h from=&#92;"8692&#92;" to=&#92;"8959&#92;"/&#62;&#60;match from=&#92;"8968&#92;" to=&#92;"8971&#92;"/&#62;&#60;match from=&#92;"8992&#92;" to=&#92;"8993&#92;"/&#62;&#60;match from=&#92;"9084&#92;" to=&#92;"9084&#92;"/&#62;&#60;match from=&#92;"9115&#92;" to=&#92;"9139&#92;"/&#62;&#60;match from=&#92;"91"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Sm"&#62;&#60;match from="43" to="43"/&#62;&#60;match from="60" to="62"/&#62;&#60;match from="124" to="124"/&#62;&#60;match from="126" to="126"/&#62;&#60;match from="172" to="172"/&#62;&#60;match from="177" to="177"/&#62;&#60;match from="215" to="215"/&#62;&#60;match from="247" to="247"/&#62;&#60;match from="1014" to="1014"/&#62;&#60;match from="1542" to="…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="Sm"&#62;&#60;match from="43" to="43"/&#62;&#60;match from="60" to="62"/&#62;&#60;match from="124" to="124"/&#62;&#60;match from="126" to="126"/&#62;&#60;match from="172" to="172"/&#62;&#60;match from="177" to="177"/&#62;&#60;match from="215" to="215"/&#62;&#60;match from="247" to="247"/&#62;&#60;match from="1014" to="1014"/&#62;&#60;match from="1542" to="…</code><br>assert /true &#124; got &#60;out&#62;&#60;ranges category="Sm"&#62;&#60;match from="43" to="43"/&#62;&#60;match from="60" to="62"/&#62;&#60;match from="124" to="124"/&#62;&#60;match from="126" to="126"/&#62;&#60;match from="172" to="172"/&#62;&#60;match from="177" to="177"/&#62;&#60;match from="215" to="215"/&#62;&#60;match from="247" to="247"/&#62;&#60;match from="1014" to="1014"/&#62;&#60;mat…</details> |
| regex-classes-032 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "ch from=&#92;"1154&#92;" to=&#92;"1154&#92;"/&#62;&#60;match from=&#92;"1421&#92;" to=&#92;"1422&#92;"/&#62;&#60;match from=&#92;"1550&#92;" to=&#92;"1551&#92;"/&#62;&#60;match from=&#92;"1758&#92;" to=&#92;"1758&#92;"/&#62;&#60;match from=&#92;"1769&#92;" to=&#92;"1769&#92;"/&#62;&#60;match from=&#92;"1", Saxon-HE "ch from=&#92;"1154&#92;" to=&#92;"1154&#92;"/&#62;&#60;match from=&#92;"1550&#92;" to=&#92;"1551&#92;"/&#62;&#60;match from=&#92;"1758&#92;" to=&#92;"1758&#92;"/&#62;&#60;match from=&#92;"1769&#92;" to=&#92;"1769&#92;"/&#62;&#60;match from=&#92;"1789&#92;" to=&#92;"1790&#92;"/&#62;&#60;match from=&#92;"2"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="So"&#62;&#60;match from="166" to="166"/&#62;&#60;match from="169" to="169"/&#62;&#60;match from="174" to="174"/&#62;&#60;match from="176" to="176"/&#62;&#60;match from="1154" to="1154"/&#62;&#60;match from="1421" to="1422"/&#62;&#60;match from="1550" to="1551"/&#62;&#60;match from="1758" to="1758"/&#62;&#60;match from="1769" to="1769"/&#62;&#60;match from…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ranges category="So"&#62;&#60;match from="166" to="166"/&#62;&#60;match from="169" to="169"/&#62;&#60;match from="174" to="174"/&#62;&#60;match from="176" to="176"/&#62;&#60;match from="1154" to="1154"/&#62;&#60;match from="1550" to="1551"/&#62;&#60;match from="1758" to="1758"/&#62;&#60;match from="1769" to="1769"/&#62;&#60;match from="1789" to="1790"/&#62;&#60;match from…</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="So"&#62;&#60;match from="166" to="166"/&#62;&#60;match from="169" to="169"/&#62;&#60;match from="174" to="174"/&#62;&#60;match from="176" to="176"/&#62;&#60;match from="1154" to="1154"/&#62;&#60;match from="1421" to="1422"/&#62;&#60;match from="1550" to="1551"/&#62;&#60;match from="1758" to="1758"/&#62;&#60;match from="1769" to=…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="So"&#62;&#60;match from="166" to="166"/&#62;&#60;match from="169" to="169"/&#62;&#60;match from="174" to="174"/&#62;&#60;match from="176" to="176"/&#62;&#60;match from="1154" to="1154"/&#62;&#60;match from="1421" to="1422"/&#62;&#60;match from="1550" to="1551"/&#62;&#60;match from="1758" to="1758"/&#62;&#60;match from="1769" to=…<br><b>Saxon-HE</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="So"&#62;&#60;match from="166" to="166"/&#62;&#60;match from="169" to="169"/&#62;&#60;match from="174" to="174"/&#62;&#60;match from="176" to="176"/&#62;&#60;match from="1154" to="1154"/&#62;&#60;match from="1550" to="1551"/&#62;&#60;match from="1758" to="1758"/&#62;&#60;match from="1769" to="1769"/&#62;&#60;match from="1789" to=…<br><b>Saxon-JS 2</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="So"&#62;&#60;match from="166" to="166"/&#62;&#60;match from="169" to="169"/&#62;&#60;match from="174" to="174"/&#62;&#60;match from="176" to="176"/&#62;&#60;match from="1154" to="1154"/&#62;&#60;match from="1550" to="1551"/&#62;&#60;match from="1758" to="1758"/&#62;&#60;match from="1769" to="1769"/&#62;&#60;match from="1789" to=…</details> |
| regex-classes-033 | ⚪ | ⚪ | ✅ | ✅ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ranges category=&#92;"Z&#92;"&#62;&#60;match from=&#92;"32&#92;" to=&#92;"32&#92;"/&#62;&#60;match from=&#92;"160&#92;" to=&#92;"160&#92;"/&#62;&#60;match from=&#92;"5760&#92;" to=&#92;"5760&#92;"/&#62;&#60;match from=&#92;"8192&#92;" to=&#92;"8202&#92;"/&#62;&#60;match from=&#92;"8232&#92;" t", Saxon-HE "&#60;true/&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Z"&#62;&#60;match from="32" to="32"/&#62;&#60;match from="160" to="160"/&#62;&#60;match from="5760" to="5760"/&#62;&#60;match from="8192" to="8202"/&#62;&#60;match from="8232" to="8233"/&#62;&#60;match from="8239" to="8239"/&#62;&#60;match from="8287" to="8287"/&#62;&#60;match from="12288" to="12288"/&#62;&#60;/ranges&#62;&#60;ranges complement="Z"&#62;&#60;match…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;true/&#62;</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Z"&#62;&#60;match from="32" to="32"/&#62;&#60;match from="160" to="160"/&#62;&#60;match from="5760" to="5760"/&#62;&#60;match from="8192" to="8202"/&#62;&#60;match from="8232" to="8233"/&#62;&#60;match from="8239" to="8239"/&#62;&#60;match from="8287" to="8287"/&#62;&#60;match from="12288" to="12288"/&#62;&#60;/ranges&#62;&#60;ranges co…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Z"&#62;&#60;match from="32" to="32"/&#62;&#60;match from="160" to="160"/&#62;&#60;match from="5760" to="5760"/&#62;&#60;match from="8192" to="8202"/&#62;&#60;match from="8232" to="8233"/&#62;&#60;match from="8239" to="8239"/&#62;&#60;match from="8287" to="8287"/&#62;&#60;match from="12288" to="12288"/&#62;&#60;/ranges&#62;&#60;ranges co…</details> |
| regex-classes-034 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-035 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-036 | ⚪ | ⚪ | ✅ | ✅ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ranges category=&#92;"Zs&#92;"&#62;&#60;match from=&#92;"32&#92;" to=&#92;"32&#92;"/&#62;&#60;match from=&#92;"160&#92;" to=&#92;"160&#92;"/&#62;&#60;match from=&#92;"5760&#92;" to=&#92;"5760&#92;"/&#62;&#60;match from=&#92;"8192&#92;" to=&#92;"8202&#92;"/&#62;&#60;match from=&#92;"8239&#92;" ", Saxon-HE "&#60;true/&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs unicode-version 6.0<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ranges category="Zs"&#62;&#60;match from="32" to="32"/&#62;&#60;match from="160" to="160"/&#62;&#60;match from="5760" to="5760"/&#62;&#60;match from="8192" to="8202"/&#62;&#60;match from="8239" to="8239"/&#62;&#60;match from="8287" to="8287"/&#62;&#60;match from="12288" to="12288"/&#62;&#60;/ranges&#62;&#60;ranges complement="Zs"&#62;&#60;match from="9" to="13"/&#62;&#60;match fr…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;true/&#62;</code><br><b>exemplar</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Zs"&#62;&#60;match from="32" to="32"/&#62;&#60;match from="160" to="160"/&#62;&#60;match from="5760" to="5760"/&#62;&#60;match from="8192" to="8202"/&#62;&#60;match from="8239" to="8239"/&#62;&#60;match from="8287" to="8287"/&#62;&#60;match from="12288" to="12288"/&#62;&#60;/ranges&#62;&#60;ranges complement="Zs"&#62;&#60;match from="9"…<br><b>exemplar (async)</b> ⚪ needs unicode-version 6.0. assert /true &#124; got &#60;out&#62;&#60;ranges category="Zs"&#62;&#60;match from="32" to="32"/&#62;&#60;match from="160" to="160"/&#62;&#60;match from="5760" to="5760"/&#62;&#60;match from="8192" to="8202"/&#62;&#60;match from="8239" to="8239"/&#62;&#60;match from="8287" to="8287"/&#62;&#60;match from="12288" to="12288"/&#62;&#60;/ranges&#62;&#60;ranges complement="Zs"&#62;&#60;match from="9"…</details> |
| regex-classes-037 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-038 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-039 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-040 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-041 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-042 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-043 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-044 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-045 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-046 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-047 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-048 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-049 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-050 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-051 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-052 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-053 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-054 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-055 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-056 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-057 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-058 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-059 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-060 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-061 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-062 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-063 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-064 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-065 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-066 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-067 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-068 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-069 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-070 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-071 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-072 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-073 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-074 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-075 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-076 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-077 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-078 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-079 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-080 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-081 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-082 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-083 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-084 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-085 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-086 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-087 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-088 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-089 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-090 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-091 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-092 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-093 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-094 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-095 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-096 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-097 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-098 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-099 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-100 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-101 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-102 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-103 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-104 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-105 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-106 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-107 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-108 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-109 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-110 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-111 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-112 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-113 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-114 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-115 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-116 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-117 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-118 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-119 | ✅ | ✅ | ✅ | ✅ |  |
| regex-classes-120 | ✅ | ✅ | ✅ | ✅ |  |

## regex

exemplar: 65 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 65 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 65 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 65 ✅ · 0 ❌ · 0 ⚪

65 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| regex-001 | ✅ | ✅ | ✅ | ✅ |  |
| regex-002 | ✅ | ✅ | ✅ | ✅ |  |
| regex-003 | ✅ | ✅ | ✅ | ✅ |  |
| regex-004 | ✅ | ✅ | ✅ | ✅ |  |
| regex-005 | ✅ | ✅ | ✅ | ✅ |  |
| regex-009 | ✅ | ✅ | ✅ | ✅ |  |
| regex-010 | ✅ | ✅ | ✅ | ✅ |  |
| regex-011 | ✅ | ✅ | ✅ | ✅ |  |
| regex-013 | ✅ | ✅ | ✅ | ✅ |  |
| regex-014 | ✅ | ✅ | ✅ | ✅ |  |
| regex-015 | ✅ | ✅ | ✅ | ✅ |  |
| regex-016 | ✅ | ✅ | ✅ | ✅ |  |
| regex-017 | ✅ | ✅ | ✅ | ✅ |  |
| regex-018 | ✅ | ✅ | ✅ | ✅ |  |
| regex-019 | ✅ | ✅ | ✅ | ✅ |  |
| regex-020 | ✅ | ✅ | ✅ | ✅ |  |
| regex-021 | ✅ | ✅ | ✅ | ✅ |  |
| regex-022 | ✅ | ✅ | ✅ | ✅ |  |
| regex-023 | ✅ | ✅ | ✅ | ✅ |  |
| regex-024 | ✅ | ✅ | ✅ | ✅ |  |
| regex-025 | ✅ | ✅ | ✅ | ✅ |  |
| regex-026 | ✅ | ✅ | ✅ | ✅ |  |
| regex-027 | ✅ | ✅ | ✅ | ✅ |  |
| regex-028 | ✅ | ✅ | ✅ | ✅ |  |
| regex-029 | ✅ | ✅ | ✅ | ✅ |  |
| regex-030 | ✅ | ✅ | ✅ | ✅ |  |
| regex-031 | ✅ | ✅ | ✅ | ✅ |  |
| regex-032 | ✅ | ✅ | ✅ | ✅ |  |
| regex-038 | ✅ | ✅ | ✅ | ✅ |  |
| regex-039 | ✅ | ✅ | ✅ | ✅ |  |
| regex-040 | ✅ | ✅ | ✅ | ✅ |  |
| regex-041 | ✅ | ✅ | ✅ | ✅ |  |
| regex-043 | ✅ | ✅ | ✅ | ✅ |  |
| regex-044 | ✅ | ✅ | ✅ | ✅ |  |
| regex-054 | ✅ | ✅ | ✅ | ✅ |  |
| regex-055 | ✅ | ✅ | ✅ | ✅ |  |
| regex-056 | ✅ | ✅ | ✅ | ✅ |  |
| regex-057 | ✅ | ✅ | ✅ | ✅ |  |
| regex-058 | ✅ | ✅ | ✅ | ✅ |  |
| regex-059 | ✅ | ✅ | ✅ | ✅ |  |
| regex-060 | ✅ | ✅ | ✅ | ✅ |  |
| regex-061 | ✅ | ✅ | ✅ | ✅ |  |
| regex-062 | ✅ | ✅ | ✅ | ✅ |  |
| regex-066 | ✅ | ✅ | ✅ | ✅ |  |
| regex-068 | ✅ | ✅ | ✅ | ✅ |  |
| regex-070a | ✅ | ✅ | ✅ | ✅ |  |
| regex-070b | ✅ | ✅ | ✅ | ✅ |  |
| regex-070c | ✅ | ✅ | ✅ | ✅ |  |
| regex-070d | ✅ | ✅ | ✅ | ✅ |  |
| regex-070e | ✅ | ✅ | ✅ | ✅ |  |
| regex-070f | ✅ | ✅ | ✅ | ✅ |  |
| regex-070g | ✅ | ✅ | ✅ | ✅ |  |
| regex-070h | ✅ | ✅ | ✅ | ✅ |  |
| regex-070i | ✅ | ✅ | ✅ | ✅ |  |
| regex-070j | ✅ | ✅ | ✅ | ✅ |  |
| regex-070k | ✅ | ✅ | ✅ | ✅ |  |
| regex-070l | ✅ | ✅ | ✅ | ✅ |  |
| regex-071 | ✅ | ✅ | ✅ | ✅ |  |
| regex-072 | ✅ | ✅ | ✅ | ✅ |  |
| regex-086a | ✅ | ✅ | ✅ | ✅ |  |
| regex-086b | ✅ | ✅ | ✅ | ✅ |  |
| regex-086c | ✅ | ✅ | ✅ | ✅ |  |
| regex-086d | ✅ | ✅ | ✅ | ✅ |  |
| regex-090 | ✅ | ✅ | ✅ | ✅ |  |
| regex-091 | ✅ | ✅ | ✅ | ✅ |  |

## regex-syntax

exemplar: 987 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 987 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 990 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 984 ✅ · 3 ❌ · 0 ⚪

990 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| regex-syntax-0001 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0002 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0003 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0004 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0005 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0006 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0007 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0008 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0009 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0010 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0011 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0012 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0013 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0014 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0015 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0016 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0017 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0018 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0019 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0020 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0021 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0022 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0023 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0024 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0025 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0026 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0027 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0028 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0029 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0030 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0031 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0032 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0033 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0034 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0035 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0036 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0037 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0038 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0039 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0040 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0041 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0042 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0043 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0044 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0045 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0046 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0047 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0048 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0049 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0050 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0051 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0052 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0053 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0054 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0055 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0056 | ➖ | ➖ | ✅ | ➖ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without XSD&#95;1.1<br><b>exemplar (async)</b> ➖ for a processor without XSD&#95;1.1<br><b>Saxon-JS 2</b> ➖ for a processor without XSD&#95;1.1</details> |
| regex-syntax-0056a | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0057 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0058 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0059 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0060 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0061 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0062 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0063 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0064 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0065 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0066 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0067 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0068 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0069 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0070 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0071 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0072 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0073 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0074 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0075 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0076 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0077 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0078 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0079 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0080 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0081 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0082 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0083 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0084 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0085 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0086 | ➖ | ➖ | ✅ | ➖ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without XSD&#95;1.1<br><b>exemplar (async)</b> ➖ for a processor without XSD&#95;1.1<br><b>Saxon-JS 2</b> ➖ for a processor without XSD&#95;1.1</details> |
| regex-syntax-0086a | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0087 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0088 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0089 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0090 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0091 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0092 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0093 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0094 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0095 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0096 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0097 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0098 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0099 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0100 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0101 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0102 | ➖ | ➖ | ✅ | ➖ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without XSD&#95;1.1<br><b>exemplar (async)</b> ➖ for a processor without XSD&#95;1.1<br><b>Saxon-JS 2</b> ➖ for a processor without XSD&#95;1.1</details> |
| regex-syntax-0102a | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0103 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0104 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0105 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0106 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0107 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0108 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0109 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0110 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0111 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0112 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0113 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0114 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0115 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0116 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0117 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0118 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0119 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0120 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0121 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0122 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0123 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0124 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0125 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0126 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0127 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0128 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0129 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0130 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0131 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0132 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0133 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0134 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0135 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0136 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0137 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0138 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0139 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0140 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0141 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0142 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0143 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0144 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0145 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0146 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0147 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0148 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0149 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0150 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0151 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0152 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0153 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0154 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0155 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0156 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0157 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0158 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0159 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0160 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0161 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0162 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0163 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0164 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0165 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0166 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0167 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0168 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0169 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0170 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0171 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0172 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0173 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0174 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0175 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0176 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0177 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0178 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0179 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0180 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0181 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0182 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0183 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0184 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0185 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0186 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0187 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0188 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0189 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0190 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0191 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0192 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0193 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0194 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0195 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0196 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0197 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0198 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0199 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0200 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0201 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0202 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0203 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0204 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0205 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0206 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0207 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0208 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORX0002 (Invalid regular expression /^(&#92;P{C}&#42;)&#36;/: : Invalid Unicode escape).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;true/&#62;</code><br><b>Saxon-JS 2</b>: error FORX0002<br><b>Saxon-JS 2</b> ❌ FORX0002: Invalid regular expression /^(&#92;P{C}&#42;)&#36;/: : Invalid Unicode escape</details> |
| regex-syntax-0209 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0210 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0211 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0212 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0213 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0214 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0215 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0216 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0217 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0218 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0219 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0220 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0221 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0222 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0223 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0224 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0225 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0226 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0227 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0228 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0229 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0230 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0231 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0232 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0233 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0234 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0235 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0236 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0237 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0238 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0239 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0240 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0241 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0242 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0243 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0244 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0245 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0246 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0247 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0248 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0249 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0250 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0251 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0252 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0253 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0254 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0255 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0256 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0257 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0258 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0259 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0260 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0261 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0262 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0263 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0264 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0265 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0266 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0267 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0268 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0269 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0270 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0271 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0272 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0273 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0274 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0275 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0276 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0277 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0278 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0279 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0280 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0281 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0282 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0283 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0284 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0285 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0286 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0287 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0288 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0288a | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0288b | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0289 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0290 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0291 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0292 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0293 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0294 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0295 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0296 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0297 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0298 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0299 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0300 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0301 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0302 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0303 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0304 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0305 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0306 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0307 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0308 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0309 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0310 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0311 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0312 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0313 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0314 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0315 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0316 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0317 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0318 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0319 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0320 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0321 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0322 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0323 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0324 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0325 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0326 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0327 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0328 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0329 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0330 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0331 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0332 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0333 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0334 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0335 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0336 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0337 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0338 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0339 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0340 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0341 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0342 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0343 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0344 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0345 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0346 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0347 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0348 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0349 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0350 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0351 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0352 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0353 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0354 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0355 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0356 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0357 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0358 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0359 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0360 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0361 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0362 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0363 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0364 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0365 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0366 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0367 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0368 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0370 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0370a | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0371 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0372 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0373 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0374 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0375 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0376 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0377 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0378 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0379 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0380 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0381 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0382 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0383 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0384 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0385 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0386 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0387 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0388 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0389 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0390 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0391 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0392 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0393 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0394 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0395 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0396 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0397 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0398 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0399 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0400 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0401 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0402 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0403 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0404 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0405 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0406 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0407 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0408 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0409 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0410 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0411 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0412 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0413 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0414 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0415 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0416 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0417 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0418 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0419 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0420 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0421 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0422 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0423 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0424 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0425 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0426 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0427 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0428 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0429 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0430 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0431 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0432 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0433 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0434 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0435 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0436 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0437 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0438 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0439 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0440 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0441 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0442 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0443 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0444 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0445 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0446 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0447 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0448 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0449 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0450 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0451 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0452 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0453 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0454 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0455 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0456 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0457 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0458 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0459 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0460 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0462 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0463 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0464 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0465 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0466 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0467 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0468 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0469 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0470 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0471 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0472 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0473 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0474 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0475 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0476 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0477 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0478 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0479 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0480 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0481 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0482 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0483 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0484 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0485 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0486 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0487 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0488 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0489 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0490 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0491 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0492 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0493 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0494 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0495 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0496 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0497 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0498 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0499 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0500 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0501 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0502 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0503 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0504 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;true/&#62;", Saxon-JS 2 "&#60;regex value=&#92;"&#92;&#92;D&#92;" cp=&#92;"92 68&#92;"&#62;&#92;n &#60;string value=&#92;"&#38;#1632;&#92;" cp=&#92;"1632&#92;" expected-match=&#92;"false&#92;" actual-match=&#92;"true&#92;"/&#62;&#92;n &#60;string value=&#92;"&#38;#1776;&#92;" cp=&#92;"1776&#92;" expected-ma"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;true/&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;regex value="&#92;D" cp="92 68"&#62; &#60;string value="&#38;#1632;" cp="1632" expected-match="false" actual-match="true"/&#62; &#60;string value="&#38;#1776;" cp="1776" expected-match="false" actual-match="true"/&#62; &#60;string value="&#38;#2406;" cp="2406" expected-match="false" actual-match="true"/&#62; &#60;string value="&#38;#2534;" cp="2534"…</code><br><b>Saxon-JS 2</b> ❌ assert /true &#124; got &#60;regex value="&#92;D" cp="92 68"&#62;&#60;string value="٠" cp="1632" expected-match="false" actual-match="true"/&#62;&#60;string value="۰" cp="1776" expected-match="false" actual-match="true"/&#62;&#60;string value="०" cp="2406" expected-match="false" actual-match="true"/&#62;&#60;string value="০" cp="2534" expected…</details> |
| regex-syntax-0505 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0506 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0507 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0508 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0509 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0510 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0511 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0512 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0513 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0514 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0515 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0516 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0517 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0518 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0519 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0520 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0521 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0522 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0523 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0524 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0525 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0526 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0527 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0528 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0529 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0530 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0531 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0532 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0533 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0534 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0535 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0536 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0537 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0538 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0539 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0540 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0541 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0542 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0543 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0544 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0545 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0546 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0547 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0548 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0549 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0550 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0551 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0552 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0553 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0554 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0555 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0556 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0557 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0558 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0559 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0560 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0561 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0562 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0563 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0564 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0565 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0566 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0567 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0568 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0569 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0570 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0571 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0572 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0573 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0574 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0575 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0576 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0577 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0578 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0579 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0580 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0581 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0582 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0583 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0584 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0585 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0586 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0587 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORX0002 (FORX0002: Invalid regular expression "^(foo(&#91;7-&#92;w&#93;&#42;))&#36;" at character 8: a range must end with a character, not a multi-character escape at line 33, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/misc/regex-syntax/re.xsl, at character 53 of the test attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORX0002<br><b>Saxon-JS 2</b>: result <code>&#60;regex value="foo(&#91;7-&#92;w&#93;&#42;)" cp="102 111 111 40 91 55 45 92 119 93 42 41"&#62; &#60;string value="----" cp="45 45 45 45" expected-match="true" actual-match="false"/&#62; &#60;/regex&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error FORX0002, got a result</details> |
| regex-syntax-0588 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0589 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0590 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0591 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0592 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0593 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0594 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0595 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0596 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0597 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0598 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0599 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0600 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0601 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0602 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0603 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0604 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0605 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0606 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0607 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0608 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0609 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0610 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0611 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0612 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0613 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0614 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0615 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0616 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0617 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0618 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0619 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0620 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0621 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0622 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0623 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0624 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0625 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0626 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0627 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0628 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0629 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0630 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0631 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0632 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0633 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0634 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0635 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0636 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0637 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0638 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0639 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0640 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0641 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0642 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0643 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0644 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0645 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0646 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0647 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0648 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0649 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0650 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0651 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0652 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0653 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0654 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0655 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0656 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0657 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0658 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0659 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0660 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0661 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0662 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0663 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0664 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0665 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0666 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0667 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0668 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0669 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0670 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0671 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0672 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0673 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0674 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0675 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0676 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0677 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0678 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0679 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0680 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0681 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0682 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0683 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0684 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0685 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0686 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0687 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0688 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0689 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0690 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0691 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0692 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0693 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0694 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0695 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0696 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0697 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0698 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0699 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0700 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0701 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0702 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0703 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0704 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0705 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0706 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0707 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0708 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0709 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0710 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0711 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0712 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0713 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0714 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0715 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0716 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0717 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0718 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0719 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0720 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0721 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0722 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0723 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0724 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0725 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0726 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0727 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0728 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0729 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0730 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0731 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0732 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0733 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0734 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0735 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0736 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0737 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0738 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0739 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0740 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0741 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0742 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0743 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0744 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0745 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0746 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0747 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0748 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0749 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0750 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0751 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0752 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0753 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0754 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0755 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0756 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0757 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0758 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0759 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0760 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0761 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0762 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0763 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0764 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0765 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0766 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0767 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0768 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0769 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0770 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0771 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0772 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0773 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0774 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0775 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0776 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0777 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0778 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0779 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0780 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0781 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0782 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0783 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0784 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0785 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0786 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0787 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0788 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0789 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0790 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0791 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0792 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0793 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0794 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0795 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0796 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0797 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0798 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0799 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0800 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0801 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0802 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0803 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0804 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0805 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0806 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0807 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0808 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0809 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0810 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0811 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0812 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0813 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0814 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0815 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0816 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0817 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0818 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0819 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0820 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0821 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0822 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0823 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0824 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0825 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0826 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0827 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0828 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0829 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0830 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0831 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0832 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0833 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0834 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0835 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0836 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0837 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0838 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0839 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0840 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0841 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0842 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0843 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0844 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0845 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0846 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0847 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0848 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0849 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0850 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0851 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0852 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0853 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0854 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0855 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0856 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0857 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0858 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0859 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0860 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0861 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0862 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0863 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0864 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0865 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0866 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0867 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0868 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0869 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0870 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0871 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0872 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0873 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0874 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0875 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0876 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0877 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0878 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0879 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0880 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0881 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0882 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0883 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0884 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0885 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0886 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0887 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0888 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0889 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0890 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0891 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0892 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0893 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0894 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0895 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0896 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0897 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0898 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0899 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0900 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0901 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0902 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0903 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0904 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0905 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0906 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0907 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0908 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0909 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0910 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0911 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0912 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0913 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0914 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0915 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0916 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0917 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0918 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0919 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0920 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0921 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0922 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0923 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0924 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0925 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0926 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0927 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0928 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0929 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0930 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0931 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0932 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0933 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0934 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0935 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0936 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0937 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0938 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0939 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0940 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0941 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0942 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0943 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0944 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0945 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0946 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0947 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0948 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0949 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0950 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0951 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0952 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0953 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0954 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0955 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0956 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0957 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0958 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0959 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0960 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0961 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0962 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0963 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0964 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0965 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0966 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0967 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0968 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0969 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0970 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0971 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0972 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0973 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0974 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0975 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0976 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0977 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0978 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0979 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0980 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0982 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0983 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0984 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0985 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0986 | ✅ | ✅ | ✅ | ✅ |  |
| regex-syntax-0987 | ✅ | ✅ | ✅ | ✅ |  |

## regex-syntax-xslt20

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

987 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| regex-syntax-xslt20-0001 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0002 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0003 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0004 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0005 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0006 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0007 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0008 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0009 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0010 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0011 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0012 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0013 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0014 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0015 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0016 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0017 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0018 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0019 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0020 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0021 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0022 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0023 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0024 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0025 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0026 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0027 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0028 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0029 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0030 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0031 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0032 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0033 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0034 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0035 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0036 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0037 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0038 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0039 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0040 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0041 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0042 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0043 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0044 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0045 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0046 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0047 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0048 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0049 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0050 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0051 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0052 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0053 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0054 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0055 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0056 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0057 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0058 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0059 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0060 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0061 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0062 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0063 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0064 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0065 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0066 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0067 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0068 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0069 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0070 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0071 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0072 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0073 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0074 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0075 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0076 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0077 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0078 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0079 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0080 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0081 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0082 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0083 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0084 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0085 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0086 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0087 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0088 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0089 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0090 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0091 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0092 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0093 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0094 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0095 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0096 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0097 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0098 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0099 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0100 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0101 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0102 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0103 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0104 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0105 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0106 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0107 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0108 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0109 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0110 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0111 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0112 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0113 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0114 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0115 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0116 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0117 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0118 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0119 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0120 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0121 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0122 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0123 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0124 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0125 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0126 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0127 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0128 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0129 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0130 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0131 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0132 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0133 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0134 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0135 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0136 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0137 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0138 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0139 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0140 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0141 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0142 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0143 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0144 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0145 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0146 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0147 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0148 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0149 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0150 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0151 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0152 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0153 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0154 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0155 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0156 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0157 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0158 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0159 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0160 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0161 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0162 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0163 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0164 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0165 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0166 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0167 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0168 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0169 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0170 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0171 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0172 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0173 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0174 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0175 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0176 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0177 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0178 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0179 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0180 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0181 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0182 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0183 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0184 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0185 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0186 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0187 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0188 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0189 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0190 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0191 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0192 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0193 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0194 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0195 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0196 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0197 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0198 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0199 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0200 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0201 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0202 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0203 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0204 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0205 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0206 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0207 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0208 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0209 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0210 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0211 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0212 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0213 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0214 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0215 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0216 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0217 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0218 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0219 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0220 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0221 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0222 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0223 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0224 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0225 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0226 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0227 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0228 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0229 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0230 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0231 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0232 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0233 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0234 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0235 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0236 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0237 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0238 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0239 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0240 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0241 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0242 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0243 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0244 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0245 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0246 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0247 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0248 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0249 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0250 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0251 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0252 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0253 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0254 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0255 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0256 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0257 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0258 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0259 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0260 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0261 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0262 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0263 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0264 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0265 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0266 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0267 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0268 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0269 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0270 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0271 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0272 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0273 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0274 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0275 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0276 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0277 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0278 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0279 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0280 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0281 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0282 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0283 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0284 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0285 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0286 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0287 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0288 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0289 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0290 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0291 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0292 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0293 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0294 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0295 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0296 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0297 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0298 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0299 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0300 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0301 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0302 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0303 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0304 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0305 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0306 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0307 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0308 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0309 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0310 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0311 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0312 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0313 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0314 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0315 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0316 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0317 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0318 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0319 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0320 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0321 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0322 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0323 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0324 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0325 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0326 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0327 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0328 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0329 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0330 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0331 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0332 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0333 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0334 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0335 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0336 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0337 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0338 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0339 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0340 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0341 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0342 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0343 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0344 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0345 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0346 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0347 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0348 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0349 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0350 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0351 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0352 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0353 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0354 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0355 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0356 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0357 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0358 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0359 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0360 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0361 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0362 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0363 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0364 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0365 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0366 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0367 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0368 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0369 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0370 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0371 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0372 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0373 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0374 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0375 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0376 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0377 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0378 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0379 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0380 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0381 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0382 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0383 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0384 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0385 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0386 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0387 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0388 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0389 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0390 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0391 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0392 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0393 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0394 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0395 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0396 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0397 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0398 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0399 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0400 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0401 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0402 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0403 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0404 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0405 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0406 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0407 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0408 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0409 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0410 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0411 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0412 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0413 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0414 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0415 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0416 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0417 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0418 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0419 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0420 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0421 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0422 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0423 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0424 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0425 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0426 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0427 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0428 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0429 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0430 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0431 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0432 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0433 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0434 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0435 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0436 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0437 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0438 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0439 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0440 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0441 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0442 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0443 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0444 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0445 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0446 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0447 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0448 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0449 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0450 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0451 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0452 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0453 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0454 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0455 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0456 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0457 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0458 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0459 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0460 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0461 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0462 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0463 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0464 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0465 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0466 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0467 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0468 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0469 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0470 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0471 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0472 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0473 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0474 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0475 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0476 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0477 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0478 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0479 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0480 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0481 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0482 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0483 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0484 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0485 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0486 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0487 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0488 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0489 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0490 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0491 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0492 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0493 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0494 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0495 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0496 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0497 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0498 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0499 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0500 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0501 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0502 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0503 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0504 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0505 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0506 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0507 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0508 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0509 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0510 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0511 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0512 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0513 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0514 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0515 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0516 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0517 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0518 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0519 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0520 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0521 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0522 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0523 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0524 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0525 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0526 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0527 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0528 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0529 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0530 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0531 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0532 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0533 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0534 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0535 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0536 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0537 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0538 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0539 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0540 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0541 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0542 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0543 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0544 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0545 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0546 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0547 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0548 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0549 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0550 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0551 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0552 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0553 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0554 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0555 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0556 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0557 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0558 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0559 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0560 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0561 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0562 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0563 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0564 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0565 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0566 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0567 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0568 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0569 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0570 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0571 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0572 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0573 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0574 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0575 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0576 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0577 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0578 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0579 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0580 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0581 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0582 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0583 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0584 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0585 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0586 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0587 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0588 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0589 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0590 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0591 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0592 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0593 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0594 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0595 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0596 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0597 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0598 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0599 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0600 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0601 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0602 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0603 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0604 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0605 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0606 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0607 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0608 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0609 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0610 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0611 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0612 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0613 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0614 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0615 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0616 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0617 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0618 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0619 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0620 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0621 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0622 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0623 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0624 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0625 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0626 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0627 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0628 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0629 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0630 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0631 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0632 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0633 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0634 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0635 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0636 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0637 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0638 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0639 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0640 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0641 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0642 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0643 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0644 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0645 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0646 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0647 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0648 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0649 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0650 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0651 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0652 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0653 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0654 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0655 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0656 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0657 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0658 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0659 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0660 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0661 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0662 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0663 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0664 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0665 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0666 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0667 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0668 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0669 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0670 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0671 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0672 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0673 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0674 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0675 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0676 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0677 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0678 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0679 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0680 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0681 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0682 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0683 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0684 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0685 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0686 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0687 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0688 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0689 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0690 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0691 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0692 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0693 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0694 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0695 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0696 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0697 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0698 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0699 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0700 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0701 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0702 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0703 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0704 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0705 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0706 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0707 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0708 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0709 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0710 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0711 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0712 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0713 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0714 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0715 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0716 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0717 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0718 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0719 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0720 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0721 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0722 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0723 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0724 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0725 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0726 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0727 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0728 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0729 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0730 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0731 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0732 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0733 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0734 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0735 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0736 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0737 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0738 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0739 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0740 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0741 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0742 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0743 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0744 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0745 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0746 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0747 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0748 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0749 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0750 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0751 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0752 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0753 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0754 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0755 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0756 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0757 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0758 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0759 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0760 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0761 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0762 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0763 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0764 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0765 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0766 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0767 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0768 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0769 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0770 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0771 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0772 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0773 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0774 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0775 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0776 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0777 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0778 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0779 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0780 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0781 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0782 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0783 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0784 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0785 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0786 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0787 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0788 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0789 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0790 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0791 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0792 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0793 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0794 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0795 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0796 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0797 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0798 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0799 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0800 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0801 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0802 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0803 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0804 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0805 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0806 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0807 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0808 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0809 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0810 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0811 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0812 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0813 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0814 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0815 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0816 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0817 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0818 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0819 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0820 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0821 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0822 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0823 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0824 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0825 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0826 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0827 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0828 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0829 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0830 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0831 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0832 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0833 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0834 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0835 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0836 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0837 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0838 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0839 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0840 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0841 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0842 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0843 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0844 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0845 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0846 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0847 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0848 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0849 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0850 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0851 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0852 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0853 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0854 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0855 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0856 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0857 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0858 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0859 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0860 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0861 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0862 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0863 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0864 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0865 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0866 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0867 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0868 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0869 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0870 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0871 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0872 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0873 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0874 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0875 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0876 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0877 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0878 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0879 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0880 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0881 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0882 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0883 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0884 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0885 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0886 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0887 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0888 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0889 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0890 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0891 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0892 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0893 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0894 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0895 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0896 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0897 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0898 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0899 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0900 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0901 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0902 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0903 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0904 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0905 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0906 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0907 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0908 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0909 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0910 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0911 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0912 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0913 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0914 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0915 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0916 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0917 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0918 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0919 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0920 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0921 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0922 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0923 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0924 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0925 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0926 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0927 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0928 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0929 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0930 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0931 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0932 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0933 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0934 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0935 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0936 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0937 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0938 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0939 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0940 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0941 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0942 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0943 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0944 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0945 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0946 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0947 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0948 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0949 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0950 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0951 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0952 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0953 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0954 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0955 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0956 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0957 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0958 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0959 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0960 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0961 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0962 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0963 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0964 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0965 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0966 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0967 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0968 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0969 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0970 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0971 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0972 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0973 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0974 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0975 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0976 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0977 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0978 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0979 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0980 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0981 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0982 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0983 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0984 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0985 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0986 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| regex-syntax-xslt20-0987 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |

## seqtor

exemplar: 72 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 72 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 72 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 72 ✅ · 0 ❌ · 0 ⚪

72 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| seqtor-001 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-002 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-003 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-004 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-005 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-006 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-007 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-008 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-009 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-010 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-011 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-012 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-013 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-014 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-015 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-016 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-017 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-018 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-019 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-020 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-021 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-022 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-023 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-024 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-025 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-026 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-027 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-028 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-029 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-030 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-031 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-032 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-033 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-034 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-035 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-036a | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-036b | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-036c | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-036d | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-036e | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-037a | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-037b | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-037c | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-037d | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-037e | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-038a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same tree, serialized differently. exemplar "&#60;bar xmlns:foo=&#92;" &#124; &#124; &#92;"/&#62;", Saxon-HE "&#60;bar xmlns:foo=&#92;"&#124; &#124;&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;bar xmlns:foo=" &#124; &#124; "/&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;bar xmlns:foo="&#124; &#124;"/&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0905</details> |
| seqtor-038b | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-038c | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same tree, serialized differently. exemplar "&#60;bar xmlns:foo=&#92;" &#124; &#124; &#92;"/&#62;", Saxon-HE "&#60;bar xmlns:foo=&#92;"&#124; &#124;&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;bar xmlns:foo=" &#124; &#124; "/&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;bar xmlns:foo="&#124; &#124;"/&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0905</details> |
| seqtor-038d | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same tree, serialized differently. exemplar "&#60;bar xmlns:foo=&#92;" &#124; &#124; &#92;"/&#62;", Saxon-HE "&#60;bar xmlns:foo=&#92;"&#124; &#124;&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;bar xmlns:foo=" &#124; &#124; "/&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;bar xmlns:foo="&#124; &#124;"/&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0905</details> |
| seqtor-038e | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-039a | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-039b | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-039c | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-039d | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-039e | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-040a | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-040b | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-040c | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-040d | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-040e | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-041 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-042 | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043a | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043b | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043c | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043d | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043e | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043f | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043g | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043h | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-043i | ✅ | ✅ | ✅ | ✅ |  |
| seqtor-101 | ✅ | ✅ | ✅ | ✅ |  |

## streaming-fallback

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 0 ❌ · 2 ⚪

6 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| streaming-fallback-001 | ✅ | ✅ | ✅ | ✅ |  |
| streaming-fallback-002 | ✅ | ✅ | ✅ | ✅ |  |
| streaming-fallback-003 | ✅ | ✅ | ✅ | ✅ |  |
| streaming-fallback-004 | ✅ | ✅ | ✅ | ✅ |  |
| streaming-fallback-005 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "ransaction T1234 started&#60;/event&#62;&#60;record&#62;&#60;time&#62;12:01:01-00:00&#60;/time&#62;&#60;message&#62;Temperature 15.4C&#60;/message&#62;&#60;/record&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp=&#92;"2009-08-20T12:0", Saxon-HE "ransaction T1234 started&#60;/event&#62;&#60;record&#62;&#92;n &#60;time&#62;12:01:01-00:00&#60;/time&#62;&#92;n &#60;message&#62;Temperature 15.4C&#60;/message&#62;&#92;n &#60;/record&#62;&#60;/group&#62;&#60;grou"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;record&#62;&#60;time&#62;12:01:01-00:00&#60;/time&#62;&#60;message&#62;Temperature 15.4C&#60;/message&#62;&#60;/record&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T…</code><br><b>Saxon-HE</b>: result <code>&#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;record&#62; &#60;time&#62;12:01:01-00:00&#60;/time&#62; &#60;message&#62;Temperature 15.4C&#60;/message&#62; &#60;/record&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-…</code><br><b>Saxon-JS 2</b>: result <code>&#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:12Z"&#62;Transaction T1235 ended&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-…</code><br><b>Saxon-JS 2</b> ⚪ needs streaming: Saxon-JS leaves out streaming; needs streaming-fallback. assert /events/group&#91;5&#93; &#124; got &#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:12Z"&#62;Transaction T1235 ended&#60;/event&#62;&#60;/group&#62;…</details> |
| streaming-fallback-006 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "ransaction T1234 started&#60;/event&#62;&#60;record&#62;&#60;time&#62;12:01:01-00:00&#60;/time&#62;&#60;message&#62;Temperature 15.4C&#60;/message&#62;&#60;/record&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp=&#92;"2009-08-20T12:0", Saxon-HE "ransaction T1234 started&#60;/event&#62;&#60;record&#62;&#92;n &#60;time&#62;12:01:01-00:00&#60;/time&#62;&#92;n &#60;message&#62;Temperature 15.4C&#60;/message&#62;&#92;n &#60;/record&#62;&#60;/group&#62;&#60;grou"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;record&#62;&#60;time&#62;12:01:01-00:00&#60;/time&#62;&#60;message&#62;Temperature 15.4C&#60;/message&#62;&#60;/record&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T…</code><br><b>Saxon-HE</b>: result <code>&#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;record&#62; &#60;time&#62;12:01:01-00:00&#60;/time&#62; &#60;message&#62;Temperature 15.4C&#60;/message&#62; &#60;/record&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-…</code><br><b>Saxon-JS 2</b>: result <code>&#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:12Z"&#62;Transaction T1235 ended&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-…</code><br><b>Saxon-JS 2</b> ⚪ needs streaming: Saxon-JS leaves out streaming; needs streaming-fallback. assert /events/group&#91;5&#93; &#124; got &#60;events&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:01Z"&#62;Transaction T1234 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:08Z"&#62;Transaction T1235 started&#60;/event&#62;&#60;/group&#62;&#60;group&#62;&#60;event timestamp="2009-08-20T12:01:12Z"&#62;Transaction T1235 ended&#60;/event&#62;&#60;/group&#62;…</details> |

## whitespace

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 27 ✅ · 0 ❌ · 1 ⚪

28 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| whitespace-001 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-002 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-003 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-004 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-005 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-006 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-007 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-008 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-009 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-010 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-011 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FOXT0002 (Error fetching stylesheet in fn:transform():FODC0002 Reference to unknown entity &#38;br; at line 14 column 36).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62; &#60;/a&#62;&#60;b&#62; test&#60;/b&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FOXT0002<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. FOXT0002: Error fetching stylesheet in fn:transform():FODC0002 Reference to unknown entity &#38;br; at line 14 column 36</details> |
| whitespace-012 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-013 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-014 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-015 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-016 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-017 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-018 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-019 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-020 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-021 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-022 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-023 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-024 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns:foo=&#92;"http://whatever&#92;"&#62;'test''test'&#60;/out&#62;", Saxon-HE "&#60;out xmlns:foo=&#92;"http://whatever&#92;" xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;'test''test'&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:foo="http://whatever"&#62;'test''test'&#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out xmlns:foo="http://whatever" xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;'test''test'&#60;/out&#62;</code></details> |
| whitespace-026 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-027 | ✅ | ✅ | ✅ | ✅ |  |
| whitespace-028 | ✅ | ✅ | ✅ | ✅ |  |

## xml-version

exemplar: 42 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 42 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 42 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 25 ✅ · 0 ❌ · 17 ⚪

42 tests, 40 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xml-version-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#92;n&#92;t&#92;t&#38;#133;&#92;n&#92;t&#92;t&#60;a1&#62;This is &#38;#133; gonna be fun!&#60;/a1&#62;&#92;n&#92;t&#92;t&#38;#133;&#92;n&#92;t&#92;t&#60;a2&#62;This is &#38;#133; gonna be more fun!&#60;/a2&#62;&#92;n&#92;t&#92;t&#38;#133;&#92;n&#92;t&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#92;n&#92;t&#92;t&#38;#x85;&#92;n&#92;t&#92;t&#60;a1&#62;This is &#38;#x85; gonna be fun!&#60;/a1&#62;&#92;n&#92;t&#92;t&#38;#x85;&#92;n&#92;t&#92;t&#60;a2&#62;This is &#38;#x85; gonna be more fun!&#60;/a2&#62;&#92;n&#92;t&#92;t&#38;#x85;&#92;n&#92;t&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#38;#133; &#60;a1&#62;This is &#38;#133; gonna be fun!&#60;/a1&#62; &#38;#133; &#60;a2&#62;This is &#38;#133; gonna be more fun!&#60;/a2&#62; &#38;#133; &#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62; &#38;#x85; &#60;a1&#62;This is &#38;#x85; gonna be fun!&#60;/a1&#62; &#38;#x85; &#60;a2&#62;This is &#38;#x85; gonna be more fun!&#60;/a2&#62; &#38;#x85; &#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#38;#1;&#38;#2;&#38;#3;&#38;#4;&#38;#5;&#38;#6;&#38;#7;&#38;#8;&#92;t&#92;n&#38;#11;&#38;#12;&#38;#13;&#38;#14;&#38;#15;&#38;#16;&#38;#17;&#38;#18;&#38;#19;&#38;#20;&#38;#21;&#38;#22;&#38;#23;&#38;#24;&#38;#25;&#38;#26;&#38;#27;&#38;#28;&#38;#29;&#38;#30;&#38;#31;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#38;#x1;&#38;#x2;&#38;#x3;&#38;#x4;&#38;#x5;&#38;#x6;&#38;#x7;&#38;#x8;&#92;t&#92;n&#38;#xb;&#38;#xc;&#38;#xD;&#38;#xe;&#38;#xf;&#38;#x10;&#38;#x11;&#38;#x12;&#38;#x13;&#38;#x14;&#38;#x15;&#38;#x16;&#38;#x17;&#38;#x18;&#38;#x19;&#38;#x1a;&#38;#x1b;&#38;#x1c;&#38;#x1d;&#38;#x1"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#38;#1;&#38;#2;&#38;#3;&#38;#4;&#38;#5;&#38;#6;&#38;#7;&#38;#8; &#38;#11;&#38;#12;&#38;#13;&#38;#14;&#38;#15;&#38;#16;&#38;#17;&#38;#18;&#38;#19;&#38;#20;&#38;#21;&#38;#22;&#38;#23;&#38;#24;&#38;#25;&#38;#26;&#38;#27;&#38;#28;&#38;#29;&#38;#30;&#38;#31;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#38;#x1;&#38;#x2;&#38;#x3;&#38;#x4;&#38;#x5;&#38;#x6;&#38;#x7;&#38;#x8; &#38;#xb;&#38;#xc;&#38;#xD;&#38;#xe;&#38;#xf;&#38;#x10;&#38;#x11;&#38;#x12;&#38;#x13;&#38;#x14;&#38;#x15;&#38;#x16;&#38;#x17;&#38;#x18;&#38;#x19;&#38;#x1a;&#38;#x1b;&#38;#x1c;&#38;#x1d;&#38;#x1e;&#38;#x1f;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;preØ xmlns="http://example.org/preÀ"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;Test character: &#38;#133;&#60;/out&#62;", Saxon-HE "&#60;out&#62;Test character: &#38;#x85;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;Test character: &#38;#133;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;Test character: &#38;#x85;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;Test character: &#38;#8232;&#60;/out&#62;", Saxon-HE "&#60;out&#62;Test character: &#38;#x2028;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;Test character: &#38;#8232;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;Test character: &#38;#x2028;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xml:space="preserve"&#62; &#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-007 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#60;a status=&#92;"&#38;#8;&#38;#31;&#92;"/&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;a status=&#92;"&#38;#x8;&#38;#x1f;&#92;"/&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;a status="&#38;#8;&#38;#31;"/&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a status="&#38;#x8;&#38;#x1f;"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code><br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. serialization:</details> |
| xml-version-008 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#60;a status=&#92;"&#38;#8;&#38;#31;&#92;"/&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;a status=&#92;"&#38;#x8;&#38;#x1f;&#92;"/&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;a status="&#38;#8;&#38;#31;"/&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a status="&#38;#x8;&#38;#x1f;"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code><br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. serialization:</details> |
| xml-version-009 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#60;a status=&#92;"&#38;#130;&#38;#143;&#92;"/&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;a status=&#92;"&#38;#x82;&#38;#x8f;&#92;"/&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;a status="&#38;#130;&#38;#143;"/&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a status="&#38;#x82;&#38;#x8f;"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code><br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. serialization:</details> |
| xml-version-010 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#60;a status=&#92;"&#38;#130;&#38;#143;&#92;"/&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;a status=&#92;"&#38;#x82;&#38;#x8f;&#92;"/&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;a status="&#38;#130;&#38;#143;"/&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a status="&#38;#x82;&#38;#x8f;"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code><br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. serialization:</details> |
| xml-version-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;testğ/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;pre:test͆ xmlns:pre="http://www.example.com/pre͆"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;pre:outÃ xmlns:pre="http://example.org/preÀ"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; The best is: rosé&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; The best is: rosé&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;pre:Ĭ&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a xmlns:pref="http://example.org/preÀ"&#62;&#60;b/&#62;&#60;/a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-018 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#60;a status=&#92;"&#38;#130;&#38;#143;&#92;"/&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;a status=&#92;"&#38;#x82;&#38;#x8f;&#92;"/&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;a status="&#38;#130;&#38;#143;"/&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a status="&#38;#x82;&#38;#x8f;"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code><br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. serialization:</details> |
| xml-version-019 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#60;a name=&#92;"&#38;#133;&#38;#8232;&#92;"/&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;a name=&#92;"&#38;#x85;&#38;#x2028;&#92;"/&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;a name="&#38;#133;&#38;#8232;"/&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a name="&#38;#x85;&#38;#x2028;"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-020 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#38;#1;&#38;#2;&#38;#3;&#38;#4;&#38;#5;&#38;#6;&#38;#7;&#38;#8;&#92;t&#92;n&#38;#11;&#38;#12;&#38;#13;&#38;#14;&#38;#15;&#38;#16;&#38;#17;&#38;#18;&#38;#19;&#38;#20;&#38;#21;&#38;#22;&#38;#23;&#38;#24;&#38;#25;&#38;#26;&#38;#27;&#38;#28;&#38;#29;&#38;#30;&#38;#31;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#38;#x1;&#38;#x2;&#38;#x3;&#38;#x4;&#38;#x5;&#38;#x6;&#38;#x7;&#38;#x8;&#92;t&#92;n&#38;#xb;&#38;#xc;&#38;#xD;&#38;#xe;&#38;#xf;&#38;#x10;&#38;#x11;&#38;#x12;&#38;#x13;&#38;#x14;&#38;#x15;&#38;#x16;&#38;#x17;&#38;#x18;&#38;#x19;&#38;#x1a;&#38;#x1b;&#38;#x1c;&#38;#x1d;&#38;#x1"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#38;#1;&#38;#2;&#38;#3;&#38;#4;&#38;#5;&#38;#6;&#38;#7;&#38;#8; &#38;#11;&#38;#12;&#38;#13;&#38;#14;&#38;#15;&#38;#16;&#38;#17;&#38;#18;&#38;#19;&#38;#20;&#38;#21;&#38;#22;&#38;#23;&#38;#24;&#38;#25;&#38;#26;&#38;#27;&#38;#28;&#38;#29;&#38;#30;&#38;#31;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#38;#x1;&#38;#x2;&#38;#x3;&#38;#x4;&#38;#x5;&#38;#x6;&#38;#x7;&#38;#x8; &#38;#xb;&#38;#xc;&#38;#xD;&#38;#xe;&#38;#xf;&#38;#x10;&#38;#x11;&#38;#x12;&#38;#x13;&#38;#x14;&#38;#x15;&#38;#x16;&#38;#x17;&#38;#x18;&#38;#x19;&#38;#x1a;&#38;#x1b;&#38;#x1c;&#38;#x1d;&#38;#x1e;&#38;#x1f;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-021 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "y&#62;UK &#60;/Country&#62;&#92;n&#60;Country/&#62;&#92;n&#60;Country&#62; &#38;#8232; &#60;/Country&#62;&#92;n&#60;/Countries&#62;", Saxon-HE "y&#62;UK &#60;/Country&#62;&#92;n&#60;Country/&#62;&#92;n&#60;Country&#62; &#38;#x2028; &#60;/Country&#62;&#92;n&#60;/Countries&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;Countries&#62; &#60;Country&#62; Canada&#60;/Country&#62; &#60;Country&#62; USA&#60;/Country&#62; &#60;Country&#62;UK &#60;/Country&#62; &#60;Country/&#62; &#60;Country&#62; &#38;#8232; &#60;/Country&#62; &#60;/Countries&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;Countries&#62; &#60;Country&#62; Canada&#60;/Country&#62; &#60;Country&#62; USA&#60;/Country&#62; &#60;Country&#62;UK &#60;/Country&#62; &#60;Country/&#62; &#60;Country&#62; &#38;#x2028; &#60;/Country&#62; &#60;/Countries&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-022 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;pre:out xmlns:pre=&#92;"http://example.org/preÀ&#92;" xmlns:ns0=&#92;"http://example.org/pre&#38;#140;&#92;" ns0:preØ=&#92;"&#38;#128; &#42;Ã&#42; &#38;#129; &#42;Ã&#42; &#38;#130; &#42;Ã&#42; &#38;#131; &#42;Ã&#42; &#38;#132;&#92;"/&#62;", Saxon-HE "&#60;pre:out xmlns:ns0=&#92;"http://example.org/pre&#38;#x8c;&#92;" xmlns:pre=&#92;"http://example.org/preÀ&#92;" ns0:preØ=&#92;"&#38;#x80; &#42;Ã&#42; &#38;#x81; &#42;Ã&#42; &#38;#x82; &#42;Ã&#42; &#38;#x83; &#42;Ã&#42; &#38;#x84;&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;pre:out xmlns:pre="http://example.org/preÀ" xmlns:ns0="http://example.org/pre&#38;#140;" ns0:preØ="&#38;#128; &#42;Ã&#42; &#38;#129; &#42;Ã&#42; &#38;#130; &#42;Ã&#42; &#38;#131; &#42;Ã&#42; &#38;#132;"/&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;pre:out xmlns:ns0="http://example.org/pre&#38;#x8c;" xmlns:pre="http://example.org/preÀ" ns0:preØ="&#38;#x80; &#42;Ã&#42; &#38;#x81; &#42;Ã&#42; &#38;#x82; &#42;Ã&#42; &#38;#x83; &#42;Ã&#42; &#38;#x84;"/&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-023 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;doc&#62;&#60;rĳk RĲk=&#92;"RIJK&#92;"&#62;&#60;bell&#62;&#38;#7;&#60;/bell&#62;&#60;nbh&#62;&#38;#131;&#60;/nbh&#62;&#60;nel&#62;&#38;#133;&#60;/nel&#62;&#60;plain&#62;vanilla&#60;/plain&#62;&#60;/rĳk&#62;&#60;/doc&#62;", Saxon-HE "&#60;doc&#62;&#60;rĳk RĲk=&#92;"RIJK&#92;"&#62;&#60;bell&#62;&#38;#x7;&#60;/bell&#62;&#60;nbh&#62;&#38;#x83;&#60;/nbh&#62;&#60;nel&#62;&#38;#x85;&#60;/nel&#62;&#60;plain&#62;vanilla&#60;/plain&#62;&#60;/rĳk&#62;&#60;/doc&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;doc&#62;&#60;rĳk RĲk="RIJK"&#62;&#60;bell&#62;&#38;#7;&#60;/bell&#62;&#60;nbh&#62;&#38;#131;&#60;/nbh&#62;&#60;nel&#62;&#38;#133;&#60;/nel&#62;&#60;plain&#62;vanilla&#60;/plain&#62;&#60;/rĳk&#62;&#60;/doc&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;doc&#62;&#60;rĳk RĲk="RIJK"&#62;&#60;bell&#62;&#38;#x7;&#60;/bell&#62;&#60;nbh&#62;&#38;#x83;&#60;/nbh&#62;&#60;nel&#62;&#38;#x85;&#60;/nel&#62;&#60;plain&#62;vanilla&#60;/plain&#62;&#60;/rĳk&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-024 | ✅ | ✅ | ✅ | ✅ |  |
| xml-version-025 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0008 (Static error in XPath on line 16 in xml-version/xml-version-025.xsl {2 + &#36;x:ĳ}: No binding for variable Q{}x).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:x="http://rijk.com/"&#62;7&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XPST0008<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XPST0008: Static error in XPath on line 16 in xml-version/xml-version-025.xsl {2 + &#36;x:ĳ}: No binding for variable Q{}x</details> |
| xml-version-026 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para xmlns:a=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-027 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-028 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-029 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result, then error SERE0006 serializing it (SERE0006: U+0007 is not allowed in XML). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: result, then error SERE0006 serializing it<br><b>Saxon-JS 2</b>: result <code>&#60;doc&#62;&#60;rĳk RĲk="RIJK"&#62;&#60;bell&#62;&#38;#7;&#60;/bell&#62;&#60;nbh&#62;&#38;#131;&#60;/nbh&#62;&#60;nel&#62;&#38;#133;&#60;/nel&#62;&#60;plain&#62;vanilla&#60;/plain&#62;&#60;/rĳk&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. expected serialization error SERE0005, got a result</details> |
| xml-version-030 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result, then error SERE0006 serializing it (SERE0006: U+0007 is not allowed in XML). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: result, then error SERE0006 serializing it<br><b>Saxon-JS 2</b>: result <code>&#60;bell&#62;&#38;#7;&#60;/bell&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. expected serialization error SERE0006, got a result</details> |
| xml-version-031 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para xmlns:a=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-032 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para xmlns:a=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-033 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a xmlns:pref="http://example.org/preÀ"&#62;&#60;b/&#62;&#60;/a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-034 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a xmlns:pref="http://example.org/preÀ"&#62;&#60;b/&#62;&#60;/a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-035 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para xmlns:a=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-036 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a xmlns:pref="http://example.org/preÀ"&#62;&#60;b/&#62;&#60;/a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-037 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para xmlns:a=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-038 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a xmlns:pref="http://example.org/preÀ"&#62;&#60;b/&#62;&#60;/a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-039 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para xmlns:a=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |
| xml-version-040 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a xmlns:pref="http://example.org/preÀ"&#62;&#60;b/&#62;&#60;/a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| xml-version-041 | ✅ | ✅ | ✅ | ✅ |  |
| xml-version-042 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: a).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns:a="http://a/"&#62;&#60;chap&#62;&#60;para/&#62;&#60;para xmlns:a=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. XTDE0290: Undeclared prefix: a</details> |

## xslt-compat

exemplar: 13 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 13 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 13 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 13 ✅ · 0 ❌ · 0 ⚪

13 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xslt-compat-001 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-002 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-003 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-004 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-005 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-006 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-007 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-008 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-009 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-010 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-011 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-012 | ✅ | ✅ | ✅ | ✅ |  |
| xslt-compat-013 | ✅ | ✅ | ✅ | ✅ |  |
