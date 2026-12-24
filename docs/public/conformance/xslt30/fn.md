# XSLT conformance: Functions

[Conformance](../index.md) › [XSLT](../xslt30.md)

W3C XSLT 3.0 test suite. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [accessor](#accessor) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [available-system-properties](#available-system-properties) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [base-uri](#base-uri) | 54 | 100% ✅ | 100% ✅ | 100% ✅ | 92.6% ✅ · 1.9% ❌ · 5.6% ⚪ |
| [collection](#collection) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 75.0% ✅ · 25.0% ⚪ |
| [core-function](#core-function) | 90 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [copy-of](#copy-of) | 13 | 76.9% ✅ · 23.1% ⚪ | 76.9% ✅ · 23.1% ⚪ | 76.9% ✅ · 23.1% ⚪ | 76.9% ✅ · 23.1% ⚪ |
| [current](#current) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [current-output-uri](#current-output-uri) | 17 | 100% ✅ | 100% ✅ | 100% ✅ | 88.2% ✅ · 11.8% ❌ |
| [deep-equal](#deep-equal) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [document](#document) | 63 | 100% ✅ | 100% ✅ | 100% ✅ | 96.8% ✅ · 3.2% ⚪ |
| [extension-functions](#extension-functions) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [format-date](#format-date) | 37 | 100% ✅ | 100% ✅ | 100% ✅ | 94.6% ✅ · 5.4% ❌ |
| [format-date-en](#format-date-en) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [format-number](#format-number) | 69 | 100% ✅ | 100% ✅ | 100% ✅ | 94.2% ✅ · 2.9% ❌ · 2.9% ⚪ |
| [function-available](#function-available) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [function-lookup](#function-lookup) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 62.5% ✅ · 37.5% ⚪ |
| [id](#id) | 43 | 100% ✅ | 100% ✅ | 100% ✅ | 86.0% ✅ · 14.0% ⚪ |
| [innermost](#innermost) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [json-to-xml](#json-to-xml) | 59 | 88.1% ✅ · 11.9% ⚪ | 88.1% ✅ · 11.9% ⚪ | 88.1% ✅ · 11.9% ⚪ | 88.1% ✅ · 11.9% ⚪ |
| [key](#key) | 98 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [load-xquery-module](#load-xquery-module) | 4 | 100% ✅ | 100% ✅ | 25.0% ✅ · 75.0% ❌ | 100% ✅ |
| [normalize-unicode](#normalize-unicode) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [outermost](#outermost) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [position](#position) | 211 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [resolve-uri](#resolve-uri) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 87.5% ✅ · 4.2% ❌ · 8.3% ⚪ |
| [root](#root) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [snapshot](#snapshot) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [stream-available](#stream-available) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 75.0% ✅ · 25.0% ❌ |
| [system-property](#system-property) | 24 | 95.8% ✅ · 4.2% ⚪ | 95.8% ✅ · 4.2% ⚪ | 95.8% ✅ · 4.2% ⚪ | 91.7% ✅ · 4.2% ❌ · 4.2% ⚪ |
| [transform](#transform) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 66.7% ✅ · 33.3% ⚪ |
| [type-available](#type-available) | 6 | 80.0% ✅ · 20.0% ⚪ | 80.0% ✅ · 20.0% ⚪ | 83.3% ✅ · 16.7% ⚪ | 60.0% ✅ · 40.0% ⚪ |
| [unparsed-entity-uri](#unparsed-entity-uri) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ⚪ |
| [unparsed-text](#unparsed-text) | 6 | 66.7% ✅ · 33.3% ⚪ | 66.7% ✅ · 33.3% ⚪ | 100% ✅ | 66.7% ✅ · 33.3% ⚪ |
| [unparsed-text-lines](#unparsed-text-lines) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xml-to-json](#xml-to-json) | 153 | 98.0% ✅ · 2.0% ⚪ | 98.0% ✅ · 2.0% ⚪ | 100% ✅ | 98.0% ✅ · 2.0% ⚪ |
| **All** | 1224 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 98.8% ✅ · 0.2% ❌ · 1.0% ⚪ | 94.9% ✅ · 0.8% ❌ · 4.3% ⚪ |

## accessor

exemplar: 52 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 52 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 52 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 52 ✅ · 0 ❌ · 0 ⚪

53 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| accessor-001 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-002 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-003 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-004 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-005 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-006 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-007 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-008 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-009 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-010 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-011 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-012 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-013 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-014 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-015 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-016 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-017 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-018 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-019 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-020 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-021 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-022 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-023 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-024 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-025 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-026 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-027 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-028 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-029 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-030 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-031 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-032 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-033 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-034 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| accessor-035 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-036 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-037 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-038 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-050 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-051 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-052 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-053 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-054 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-055 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-056 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-057 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-058 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-059 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-060 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-061 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-062 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-063 | ✅ | ✅ | ✅ | ✅ |  |
| accessor-064 | ✅ | ✅ | ✅ | ✅ |  |

## available-system-properties

exemplar: 29 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 29 ✅ · 0 ❌ · 0 ⚪

29 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| available-system-properties-001 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-002 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-003 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-004 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-005 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-006 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-007 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-008 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-009 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-010 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-011 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-012 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-013 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-014 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-015 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-016 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-017 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-018 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-019 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-020 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-021 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-022 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-023 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-024 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-025 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-026 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-027 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-028 | ✅ | ✅ | ✅ | ✅ |  |
| available-system-properties-101 | ✅ | ✅ | ✅ | ✅ |  |

## base-uri

exemplar: 54 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 54 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 54 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 50 ✅ · 1 ❌ · 3 ⚪

54 tests, 6 with outputs that differ, and 1 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| base-uri-001 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-002 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-003 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-004 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-005 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-006 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "g/&#60;/out4&#62;&#92;n&#60;out5&#62;http://a/g&#60;/out5&#62;&#92;n&#60;out6&#62;http://g&#60;/out6&#62;&#92;n&#60;out8&#62;http://a/b/c/g?y&#60;/out8&#62;&#92;n&#60;out9&#62;http://a/b/c/d;p?q#g&#60;/out9&#62;&#92;n&#60;out10&#62;http://a/b/c/g#s&#60;/out10&#62;&#92;n&#60;out11&#62;h", Saxon-JS 2 "g/&#60;/out4&#62;&#92;n&#60;out5&#62;http://a/g&#60;/out5&#62;&#92;n&#60;out6&#62;//g&#60;/out6&#62;&#92;n&#60;out8&#62;http://a/b/c/g?y&#60;/out8&#62;&#92;n&#60;out9&#62;http://a/b/c/d;p?q#g&#60;/out9&#62;&#92;n&#60;out10&#62;http://a/b/c/g#s&#60;/out10&#62;&#92;n&#60;out11&#62;http:/"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;output&#62; &#60;out1&#62;g:h&#60;/out1&#62; &#60;out2&#62;http://a/b/c/g&#60;/out2&#62; &#60;out3&#62;http://a/b/c/g&#60;/out3&#62; &#60;out4&#62;http://a/b/c/g/&#60;/out4&#62; &#60;out5&#62;http://a/g&#60;/out5&#62; &#60;out6&#62;http://g&#60;/out6&#62; &#60;out8&#62;http://a/b/c/g?y&#60;/out8&#62; &#60;out9&#62;http://a/b/c/d;p?q#g&#60;/out9&#62; &#60;out10&#62;http://a/b/c/g#s&#60;/out10&#62; &#60;out11&#62;http://a/b/c/g?y#s&#60;/out11&#62; &#60;out12&#62;http:/…</code><br><b>Saxon-JS 2</b>: result <code>&#60;output&#62; &#60;out1&#62;g:h&#60;/out1&#62; &#60;out2&#62;http://a/b/c/g&#60;/out2&#62; &#60;out3&#62;http://a/b/c/g&#60;/out3&#62; &#60;out4&#62;http://a/b/c/g/&#60;/out4&#62; &#60;out5&#62;http://a/g&#60;/out5&#62; &#60;out6&#62;//g&#60;/out6&#62; &#60;out8&#62;http://a/b/c/g?y&#60;/out8&#62; &#60;out9&#62;http://a/b/c/d;p?q#g&#60;/out9&#62; &#60;out10&#62;http://a/b/c/g#s&#60;/out10&#62; &#60;out11&#62;http://a/b/c/g?y#s&#60;/out11&#62; &#60;out12&#62;http://a/b/…</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;output&#62; &#60;out1&#62;g:h&#60;/out1&#62; &#60;out2&#62;http://a/b/c/g&#60;/out2&#62; &#60;out3&#62;http://a/b/c/g&#60;/out3&#62; &#60;out4&#62;http://a/b/c/g/&#60;/out4&#62; &#60;out5&#62;http://a/g&#60;/out5&#62; &#60;out6&#62;//g&#60;/out6&#62; &#60;out8&#62;http://a/b/c/g?y&#60;/out8&#62; &#60;out9&#62;http://a/b/c/d;p?q#g&#60;/out9&#62; &#60;out10&#62;http://a/b/c/g#s&#60;/out10&#62; &#60;out11&#62;http://a/b/c/g?y#s&#60;/out11&#62; &#60;out12&#62;ht…</details> |
| base-uri-007 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-008 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-009 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-010 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-011 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-012 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-013 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-014 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-015 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-016 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-017 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-018 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-019 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-020 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-021 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-022 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-023 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-024 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-025 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-026 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-027 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-028 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-029 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-030 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-031 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-032 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-033 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-034 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-035 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-036 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-037 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-038 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-039 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-040 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-041 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-042 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-043 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-044 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-045 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-046 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-047 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-048 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-049 | ✅ | ✅ | ✅ | ✅ |  |
| base-uri-050 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;initial base=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests", Saxon-HE "&#60;out&#62;&#60;initial base=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/f"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;initial base="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/base-uri-050.xsl"/&#62;&#60;a base="data/conformance/xslt30/xslt30-test-fddf1…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;initial base="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/base-uri-050.xsl"/&#62;&#60;a base="data/conformance/xslt30/xslt30-test-fddf1cf92…</code></details> |
| base-uri-051 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-u", Saxon-HE "&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/baseuri051.xml&#60;/one&#62;&#60;two&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/baseuri051.xml&#60;/one&#62;&#60;two&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f1331…</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. FODC0002: Reference to unknown entity &#38;e; at line 8 column 11</details> |
| base-uri-051a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-u", Saxon-HE "&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/baseuri051.xml&#60;/one&#62;&#60;two&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/baseuri051.xml&#60;/one&#62;&#60;two&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f1331…</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. FODC0002: Reference to unknown entity &#38;e; at line 8 column 11</details> |
| base-uri-051b | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-u", Saxon-HE "&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/baseuri051.xml&#60;/one&#62;&#60;two&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;one&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/baseuri051.xml&#60;/one&#62;&#60;two&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f1331…</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. FODC0002: Reference to unknown entity &#38;e; at line 8 column 11</details> |
| base-uri-052 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects XInclude not to update the xml:base of the included element. The catalog itself says "Xerces doesn't appear to do this". XInclude 1.0 §4.5.5: "If an xml:base attribute information item is already present, it is replaced by the new attribute." |
| base-uri-053 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;initial-doc a=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/test", Saxon-HE "&#60;out&#62;&#60;initial-doc a=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;initial-doc a="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/base-uri-001.out" b="data/conformance/xslt30/xslt30-test-fddf1cf9200…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;initial-doc a="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/base-uri/base-uri-001.out" b="data/conformance/xslt30/xslt30-test-fddf1cf920087e7…</code></details> |

## collection

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 3 ✅ · 0 ❌ · 1 ⚪

6 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| collection-001 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ fn:transform gives the stylesheet no default collection |
| collection-002 | ✅ | ✅ | ✅ | ✅ |  |
| collection-003 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ fn:transform gives the stylesheet no default collection |
| collection-004 | ✅ | ✅ | ✅ | ✅ |  |
| collection-005 | ✅ | ✅ | ✅ | ✅ |  |
| collection-006 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;pack-b&#62;&#60;doc&#62; &#60;a&#62; &#60;/a&#62; &#60;b&#62; &#60;/b&#62; &#60;c&#62; &#60;/c&#62; &#60;/doc&#62;&#60;/pack-b&#62;&#60;pack-a&#62;&#60;doc&#62;&#60;a/&#62;&#60;b/&#62;&#60;c/&#62;&#60;/doc&#62;&#60;/pack-a&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. XTSE3000: xsl:use-package - not currently supported</details> |

## core-function

exemplar: 90 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 90 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 90 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 90 ✅ · 0 ❌ · 0 ⚪

90 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| core-function-001 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-002 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-003 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-004 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-005 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-006 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-007 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-008 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-009 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-010 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-011 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-012 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-013 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-014 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-015 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-016 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-017 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-018 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-019 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-020 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-021 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-022 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-023 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-024 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-025 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-026 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-027 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-028 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-029 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-030 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-031 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-032 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-033 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-034 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-035 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-036 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-037 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-038 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-039 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-040 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-041 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-042 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-043 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-044 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-045 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-046 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-047 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-048 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-049 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-050 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-051 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-052 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-053 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-054 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-055 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-056 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-057 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-058 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-059 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-060 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-061 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-062 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-063 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-064 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-065 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-066 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-067 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-068 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-069 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-070 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-071 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-072 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-073 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-074 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-075 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-076 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-077 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-078 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-079 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-080 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-081 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-082 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-083 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-084 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-085 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-086 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-087 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-088 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-089 | ✅ | ✅ | ✅ | ✅ |  |
| core-function-090 | ✅ | ✅ | ✅ | ✅ |  |

## copy-of

exemplar: 10 ✅ · 0 ❌ · 3 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 3 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 3 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 3 ⚪

13 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| copy-of-001 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-002 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-003 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-004 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-005 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1660: type="xs:date" needs a schema-aware processor at line 12, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/copy-of/copy-of-005.xsl, in the type attribute<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1660: type="xs:date" needs a schema-aware processor at line 12, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/copy-of/copy-of-005.xsl, in the type attribute<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1660: The @type attribute is available only with a schema-aware XSLT processor<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| copy-of-006 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1660: type="xs:date" needs a schema-aware processor at line 12, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/copy-of/copy-of-006.xsl, in the type attribute<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1660: type="xs:date" needs a schema-aware processor at line 12, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/copy-of/copy-of-006.xsl, in the type attribute<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1660: The @type attribute is available only with a schema-aware XSLT processor<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1660: Attribute @&#91;xsl:&#93;type is not allowed (SaxonJS is not schema-aware)</details> |
| copy-of-007 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-008 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-009 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0950, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 1 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/copy-of/copy-of-009.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTTE0950, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 1 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/copy-of/copy-of-009.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTTE0950, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTTE0950, got XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| copy-of-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out&#62;&#60;p:subelem xmlns:p=&#92;"http://two.com/&#92;" xmlns=&#92;"http://one.com/&#92;"&#62;a&#60;/p:subelem&#62;&#60;p:subelem xmlns:p=&#92;"http://two.com/&#92;" xmlns=&#92;"http://one.com/&#92;"&#62;b&#60;/p:subelem&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;p:subelem xmlns=&#92;"http://one.com/&#92;" xmlns:p=&#92;"http://two.com/&#92;"&#62;a&#60;/p:subelem&#62;&#60;p:subelem xmlns=&#92;"http://one.com/&#92;" xmlns:p=&#92;"http://two.com/&#92;"&#62;b&#60;/p:subelem&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;p:subelem xmlns:p="http://two.com/" xmlns="http://one.com/"&#62;a&#60;/p:subelem&#62;&#60;p:subelem xmlns:p="http://two.com/" xmlns="http://one.com/"&#62;b&#60;/p:subelem&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;p:subelem xmlns="http://one.com/" xmlns:p="http://two.com/"&#62;a&#60;/p:subelem&#62;&#60;p:subelem xmlns="http://one.com/" xmlns:p="http://two.com/"&#62;b&#60;/p:subelem&#62;&#60;/out&#62;</code></details> |
| copy-of-011 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-012 | ✅ | ✅ | ✅ | ✅ |  |
| copy-of-013 | ✅ | ✅ | ✅ | ✅ |  |

## current

exemplar: 1 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 1 ✅ · 0 ❌ · 0 ⚪

1 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| current-001 | ✅ | ✅ | ✅ | ✅ |  |

## current-output-uri

exemplar: 17 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 17 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 17 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 15 ✅ · 2 ❌ · 0 ⚪

17 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| current-output-uri-001 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-out", Saxon-HE "&#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-outpu"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/current-output-uri-002.xml&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/current-output-uri-002.xml&#60;/out&#62;</code></details> |
| current-output-uri-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#91;current-output-uri-003.xml&#93;&#92;n&#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe87", Saxon-HE "&#91;current-output-uri-003.xml&#93;&#92;n&#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;first&#60;/out&#62; &#91;current-output-uri-003.xml&#93; &#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/second/current-output-uri-003.xml&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;first&#60;/out&#62; &#91;current-output-uri-003.xml&#93; &#60;out&#62;data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/second/current-output-uri-003.xml&#60;/out&#62;</code></details> |
| current-output-uri-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;n&#91;row1.xml&#93;&#92;n&#60;row&#62;&#60;col base=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc", Saxon-HE "&#92;n&#91;row1.xml&#93;&#92;n&#60;row&#62;&#60;col base=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#91;row1.xml&#93; &#60;row&#62;&#60;col base="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/current-output-uri-004.xml"/&#62;&#60;/row&#62;</code><br><b>Saxon-HE</b>: result <code>&#91;row1.xml&#93; &#60;row&#62;&#60;col base="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/current-output-uri-004.xml"/&#62;&#60;/row&#62;</code></details> |
| current-output-uri-005 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-006 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-007 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;result&#62;&#92;n &#60;output-uri value=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97", Saxon-HE "&#60;result&#62;&#92;n &#60;output-uri value=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97d"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;result&#62; &#60;output-uri value="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/current-output-uri-008.xml" from="initial-template"/&#62; &#60;output-uri value="" from="variable"/&#62; &#60;output-…</code><br><b>Saxon-HE</b>: result <code>&#60;result&#62; &#60;output-uri value="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/current-output-uri-008.xml" from="initial-template"/&#62; &#60;output-uri value="" from="variable"/&#62; &#60;output-ur…</code><br><b>Saxon-JS 2</b>: result <code>&#60;result&#62; &#60;output-uri value="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/results/current-output-uri-008.xml" from="initial-template"/&#62; &#60;output-uri value="" from="variable"/&#62; &#60;output-…</code></details> |
| current-output-uri-009 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-010 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-013 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;base-output-uri: data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tes", Saxon-HE "&#60;out&#62;base-output-uri: data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;base-output-uri: data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;base-output-uri: data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/&#60;/out&#62;</code></details> |
| current-output-uri-015 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-016 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-017 | ✅ | ✅ | ✅ | ✅ |  |
| current-output-uri-901 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0017 (XPST0017: There is no function current-output-uri#0: a static expression cannot call it near "current-output-uri" at line 7, column 36 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/current-output-uri-901.xsl, at character 2 of the &#95;href attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0017<br><b>Saxon-JS 2</b>: result <code>&#60;out/&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XPST0017, got a result</details> |
| current-output-uri-902 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE3160 (XTDE3160: There is no function current-output-uri#0 at line 10, column 13 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/current-output-uri/current-output-uri-902.xsl). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE3160<br><b>Saxon-JS 2</b>: result <code>&#60;out/&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XTDE3160, got a result</details> |

## deep-equal

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 2 ✅ · 0 ❌ · 0 ⚪

2 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| deep-equal-001 | ✅ | ✅ | ✅ | ✅ |  |
| deep-equal-002 | ✅ | ✅ | ✅ | ✅ |  |

## document

exemplar: 63 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 63 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 63 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 61 ✅ · 0 ❌ · 2 ⚪

63 tests, 3 with outputs that differ, and 1 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| document-0105 | ✅ | ✅ | ✅ | ✅ |  |
| document-0106 | ✅ | ✅ | ✅ | ✅ |  |
| document-0107 | ✅ | ✅ | ✅ | ✅ |  |
| document-0108 | ✅ | ✅ | ✅ | ✅ |  |
| document-0109 | ✅ | ✅ | ✅ | ✅ |  |
| document-0110 | ✅ | ✅ | ✅ | ✅ |  |
| document-0111 | ✅ | ✅ | ✅ | ✅ |  |
| document-0112 | ✅ | ✅ | ✅ | ✅ |  |
| document-0113 | ✅ | ✅ | ✅ | ✅ |  |
| document-0114 | ✅ | ✅ | ✅ | ✅ |  |
| document-0115 | ✅ | ✅ | ✅ | ✅ |  |
| document-0116 | ✅ | ✅ | ✅ | ✅ |  |
| document-0117 | ✅ | ✅ | ✅ | ✅ |  |
| document-0118 | ✅ | ✅ | ✅ | ✅ |  |
| document-0119 | ✅ | ✅ | ✅ | ✅ |  |
| document-0120 | ✅ | ✅ | ✅ | ✅ |  |
| document-0201 | ✅ | ✅ | ✅ | ✅ |  |
| document-0202 | ✅ | ✅ | ✅ | ✅ |  |
| document-0203 | ✅ | ✅ | ✅ | ✅ |  |
| document-0204 | ✅ | ✅ | ✅ | ✅ |  |
| document-0301 | ✅ | ✅ | ✅ | ✅ |  |
| document-0302 | ✅ | ✅ | ✅ | ✅ |  |
| document-0303 | ✅ | ✅ | ✅ | ✅ |  |
| document-0304 | ✅ | ✅ | ✅ | ✅ |  |
| document-0305 | ✅ | ✅ | ✅ | ✅ |  |
| document-0306 | ✅ | ✅ | ✅ | ✅ |  |
| document-0307 | ✅ | ✅ | ✅ | ✅ |  |
| document-0308 | ✅ | ✅ | ✅ | ✅ |  |
| document-0309 | ✅ | ✅ | ✅ | ✅ |  |
| document-0401 | ✅ | ✅ | ✅ | ✅ |  |
| document-0501 | ✅ | ✅ | ✅ | ✅ |  |
| document-0502 | ✅ | ✅ | ✅ | ✅ |  |
| document-0503 | ✅ | ✅ | ✅ | ✅ |  |
| document-0504 | ✅ | ✅ | ✅ | ✅ |  |
| document-0601 | ✅ | ✅ | ✅ | ✅ |  |
| document-0701 | ✅ | ✅ | ✅ | ✅ |  |
| document-0801 | ✅ | ✅ | ✅ | ✅ |  |
| document-0802 | ✅ | ✅ | ✅ | ✅ |  |
| document-0803 | ✅ | ✅ | ✅ | ✅ |  |
| document-0901 | ✅ | ✅ | ✅ | ✅ |  |
| document-1001 | ✅ | ✅ | ✅ | ✅ |  |
| document-1002 | ✅ | ✅ | ✅ | ✅ |  |
| document-1003 | ✅ | ✅ | ✅ | ✅ |  |
| document-1004 | ✅ | ✅ | ✅ | ✅ |  |
| document-1101 | ✅ | ✅ | ✅ | ✅ |  |
| document-1102 | ✅ | ✅ | ✅ | ✅ |  |
| document-1201 | ✅ | ✅ | ✅ | ✅ |  |
| document-1202 | ✅ | ✅ | ✅ | ✅ |  |
| document-1301 | ✅ | ✅ | ✅ | ✅ |  |
| document-1401 | ✅ | ✅ | ✅ | ✅ |  |
| document-1501 | ✅ | ✅ | ✅ | ✅ |  |
| document-1502 | ✅ | ✅ | ✅ | ✅ |  |
| document-1503 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Needs fragment identifiers to work in document(), but does not declare it, as id-001 does. A processor that does not recognise the media type raises XTDE1160. XSLT 3.0 §20.1: "The set of media types recognized by a processor is implementation-defined." |
| document-1601 | ✅ | ✅ | ✅ | ✅ |  |
| document-1901 | ✅ | ✅ | ✅ | ✅ |  |
| document-2002 | ✅ | ✅ | ✅ | ✅ |  |
| document-2003 | ✅ | ✅ | ✅ | ✅ |  |
| document-2009 | ✅ | ✅ | ✅ | ✅ |  |
| document-2011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;test prod=&#92;"0.5.0&#92;"&#62;&#92;n &#60;doc id=&#92;"t12374k9i0&#92;" uri=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f", Saxon-HE "&#60;test prod=&#92;"HE 12.10&#92;"&#62;&#92;n &#60;doc id=&#92;"d19389&#92;" uri=&#92;"&#92;"/&#62;&#92;n&#60;/test&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;test prod="0.5.0"&#62; &#60;doc id="t12374k9i0" uri="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/document/&#95;document-test-set.xml"/&#62; &#60;doc id="t12374k9i0" uri="file:///home/runner/work/exemplar/exemplar/exempl…</code><br><b>Saxon-HE</b>: result <code>&#60;test prod="HE 12.10"&#62; &#60;doc id="d19389" uri=""/&#62; &#60;/test&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;test prod="2.7"&#62; &#60;doc id="d25981a" uri=""/&#62; &#60;/test&#62;</code></details> |
| document-2101 | ✅ | ✅ | ✅ | ✅ |  |
| document-2201 | ✅ | ✅ | ✅ | ✅ |  |
| document-2301 | ✅ | ✅ | ✅ | ✅ |  |
| document-2401 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;stripped&#62;0&#60;/stripped&#62;&#60;unstripped&#62;4&#60;/unstripped&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. XTSE3000: xsl:use-package - not currently supported</details> |
| document-2402 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;stripped&#62;0&#60;/stripped&#62;&#60;unstripped&#62;4&#60;/unstripped&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. XTSE3000: xsl:use-package - not currently supported</details> |

## extension-functions

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 0 ⚪

6 tests, all outputs identical, and 1 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| extension-functions-0101 | ✅ | ✅ | ✅ | ✅ |  |
| extension-functions-0102 | ✅ | ✅ | ✅ | ✅ |  |
| extension-functions-0103 | ✅ | ✅ | ✅ | ✅ |  |
| extension-functions-0104 | ✅ | ✅ | ✅ | ✅ |  |
| extension-functions-0105 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects XTSE0800, a code that XSLT 3.0 no longer has. The rule is now XTSE0085, which math-3702 in the same suite expects. XSLT 3.0 §24: "It is a static error to use a prefix bound to a reserved namespace in the &#91;xsl:&#93;extension-element-prefixes attribute." |
| extension-functions-0106 | ✅ | ✅ | ✅ | ✅ |  |
| extension-functions-0201 | ✅ | ✅ | ✅ | ✅ |  |

## format-date

exemplar: 37 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 37 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 37 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 35 ✅ · 2 ❌ · 0 ⚪

40 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| format-date-001 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-002 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| format-date-002a | ✅ | ✅ | ✅ | ✅ |  |
| format-date-003 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| format-date-003a | ✅ | ✅ | ✅ | ✅ |  |
| format-date-004 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-005 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-006 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar ";&#92;n &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x=&#92;"&#38;#3666;&#38;#3664;&#38;#3664;&#38;#3667;-&#38;#3664;&#38;#3673;-&#38;#3671;&#92;"/&#62;&#60;/tr&#62;;&#92;n &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x=&#92;"&#38;#3673;-&#38;#3671;-&#38;#3666;&#38;#3", Saxon-HE ";&#92;n &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x=&#92;"&#38;#xe52;&#38;#xe50;&#38;#xe50;&#38;#xe53;-&#38;#xe50;&#38;#xe59;-&#38;#xe57;&#92;"/&#62;&#60;/tr&#62;;&#92;n &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x=&#92;"&#38;#xe59;-&#38;#xe57;-&#38;#xe52;&#38;#x"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x="&#38;#3666;&#38;#3664;&#38;#3664;&#38;#3667;-&#38;#3664;&#38;#3673;-&#38;#3671;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x="&#38;#3673;-&#38;#3671;-&#38;#3666;&#38;#3664;&#38;#3664;&#38;#3667;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;(03-09-07)&#60;/code&#62;&#60;code x="(&#38;#3664;&#38;#3667;-&#38;#3664;&#38;#3673;-&#38;#3664;&#38;#3671;)"/&#62;&#60;/tr&#62;; &#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;; &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x="&#38;#xe52;&#38;#xe50;&#38;#xe50;&#38;#xe53;-&#38;#xe50;&#38;#xe59;-&#38;#xe57;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x="&#38;#xe59;-&#38;#xe57;-&#38;#xe52;&#38;#xe50;&#38;#xe50;&#38;#xe53;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;(03-09-07)&#60;/code&#62;&#60;code x="(&#38;#xe50;&#38;#xe53;-&#38;#xe50;&#38;#xe59;-&#38;#xe50;&#38;#xe57;)"/&#62;&#60;/tr&#62;; &#60;/out&#62;</code></details> |
| format-date-008 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar ";&#92;n &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x=&#92;"&#38;#66722;&#38;#66720;&#38;#66720;&#38;#66723;-&#38;#66720;&#38;#66729;-&#38;#66727;&#92;"/&#62;&#60;/tr&#62;;&#92;n &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x=&#92;"&#38;#66729;-&#38;#66727;-&#38;", Saxon-HE ";&#92;n &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x=&#92;"&#38;#x104a2;&#38;#x104a0;&#38;#x104a0;&#38;#x104a3;-&#38;#x104a0;&#38;#x104a9;-&#38;#x104a7;&#92;"/&#62;&#60;/tr&#62;;&#92;n &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x=&#92;"&#38;#x104a9;-&#38;#"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;; &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x="&#38;#66722;&#38;#66720;&#38;#66720;&#38;#66723;-&#38;#66720;&#38;#66729;-&#38;#66727;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x="&#38;#66729;-&#38;#66727;-&#38;#66722;&#38;#66720;&#38;#66720;&#38;#66723;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;(03-09-07)&#60;/code&#62;&#60;code x="(&#38;#66720;&#38;#66723;-&#38;#66720;&#38;#66729;-&#38;#66720;&#38;#66727;)"/&#62;&#60;/tr&#62;…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;; &#60;tr&#62;&#60;code&#62;2003-09-7&#60;/code&#62;&#60;code x="&#38;#x104a2;&#38;#x104a0;&#38;#x104a0;&#38;#x104a3;-&#38;#x104a0;&#38;#x104a9;-&#38;#x104a7;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;9-7-2003&#60;/code&#62;&#60;code x="&#38;#x104a9;-&#38;#x104a7;-&#38;#x104a2;&#38;#x104a0;&#38;#x104a0;&#38;#x104a3;"/&#62;&#60;/tr&#62;; &#60;tr&#62;&#60;code&#62;(03-09-07)&#60;/code&#62;&#60;code x="(&#38;#x104a0;&#38;#x104a3;-&#38;#x104a0;&#38;#x104a9;-&#38;#x104a0…</code><br><b>Saxon-JS 2</b>: error SXJS0002<br><b>Saxon-JS 2</b> ❌ SXJS0002: Cannot handle non-BMP characters in date/time formatting picture</details> |
| format-date-009 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-010 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-011 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-012 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-013 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| format-date-013a | ✅ | ✅ | ✅ | ✅ |  |
| format-date-014 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-015 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-016 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-017 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;;&#92;n&#60;x&#62;0715GMT-14&#60;/x&#62;;&#92;n&#60;x&#62;0745GMT-13:30&#60;/x&#62;;&#92;n&#60;x&#62;0815GMT-13&#60;/x&#62;;&#92;n&#60;x&#62;0845GMT-12:30&#60;/x&#62;;&#92;n&#60;x&#62;0915GMT-12&#60;/x&#62;;&#92;n&#60;x&#62;0945GMT-11:30&#60;/x&#62;;&#92;n&#60;x&#62;1015GMT-11&#60;/x&#62;;&#92;n&#60;x&#62;1045GMT-", Saxon-JS 2 "&#60;out&#62;;&#92;n&#60;x&#62;0715GMT-14:00&#60;/x&#62;;&#92;n&#60;x&#62;0745GMT-13:30&#60;/x&#62;;&#92;n&#60;x&#62;0815GMT-13:00&#60;/x&#62;;&#92;n&#60;x&#62;0845GMT-12:30&#60;/x&#62;;&#92;n&#60;x&#62;0915GMT-12:00&#60;/x&#62;;&#92;n&#60;x&#62;0945GMT-11:30&#60;/x&#62;;&#92;n&#60;x&#62;1015GMT-11:00&#60;/x&#62;;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;; &#60;x&#62;0715GMT-14&#60;/x&#62;; &#60;x&#62;0745GMT-13:30&#60;/x&#62;; &#60;x&#62;0815GMT-13&#60;/x&#62;; &#60;x&#62;0845GMT-12:30&#60;/x&#62;; &#60;x&#62;0915GMT-12&#60;/x&#62;; &#60;x&#62;0945GMT-11:30&#60;/x&#62;; &#60;x&#62;1015GMT-11&#60;/x&#62;; &#60;x&#62;1045GMT-10:30&#60;/x&#62;; &#60;x&#62;1115GMT-10&#60;/x&#62;; &#60;x&#62;1145GMT-09:30&#60;/x&#62;; &#60;x&#62;1215GMT-09&#60;/x&#62;; &#60;x&#62;1245GMT-08:30&#60;/x&#62;; &#60;x&#62;0115GMT-08&#60;/x&#62;; &#60;x&#62;0145GMT-07:30&#60;/x&#62;; &#60;x&#62;021…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;x&#62;0715GMT-14:00&#60;/x&#62;; &#60;x&#62;0745GMT-13:30&#60;/x&#62;; &#60;x&#62;0815GMT-13:00&#60;/x&#62;; &#60;x&#62;0845GMT-12:30&#60;/x&#62;; &#60;x&#62;0915GMT-12:00&#60;/x&#62;; &#60;x&#62;0945GMT-11:30&#60;/x&#62;; &#60;x&#62;1015GMT-11:00&#60;/x&#62;; &#60;x&#62;1045GMT-10:30&#60;/x&#62;; &#60;x&#62;1115GMT-10:00&#60;/x&#62;; &#60;x&#62;1145GMT-09:30&#60;/x&#62;; &#60;x&#62;1215GMT-09:00&#60;/x&#62;; &#60;x&#62;1245GMT-08:30&#60;/x&#62;; &#60;x&#62;0115GMT-08:00&#60;/x&#62;; &#60;x&#62;0145…</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;; &#60;x&#62;0715GMT-14:00&#60;/x&#62;; &#60;x&#62;0745GMT-13:30&#60;/x&#62;; &#60;x&#62;0815GMT-13:00&#60;/x&#62;; &#60;x&#62;0845GMT-12:30&#60;/x&#62;; &#60;x&#62;0915GMT-12:00&#60;/x&#62;; &#60;x&#62;0945GMT-11:30&#60;/x&#62;; &#60;x&#62;1015GMT-11:00&#60;/x&#62;; &#60;x&#62;1045GMT-10:30&#60;/x&#62;; &#60;x&#62;1115GMT-10:00&#60;/x&#62;; &#60;x&#62;1145GMT-09:30&#60;/x&#62;; &#60;x&#62;1215GMT-09:00&#60;/x&#62;; &#60;x&#62;1245GMT-08:30&#60;/x&#62;; &#60;x&#62;0115GMT-08:00&#60;/x&#62;…</details> |
| format-date-018 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-019 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-020 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-021 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-022 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-023 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-024 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-025 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-026 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-027 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-028 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-029 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-030 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-031 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-032 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-033 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-034 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-035 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-036 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-037 | ✅ | ✅ | ✅ | ✅ |  |

## format-date-en

exemplar: 33 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 33 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 33 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 33 ✅ · 0 ❌ · 0 ⚪

33 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| format-date-en-001 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-002 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-003 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-004 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-005 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-006 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-007 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-008 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-009 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-010 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-011 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-012 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-013 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-014 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-015 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-016 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "NINETEEN&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY-ONE&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY-TWO&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY-THREE&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY-FOUR&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY-FIVE&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY-SIX&#60;/z&#62;;&#92;n &#60;z&#62;TW", Saxon-HE "NINETEEN&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY ONE&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY TWO&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY THREE&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY FOUR&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY FIVE&#60;/z&#62;;&#92;n &#60;z&#62;TWENTY SIX&#60;/z&#62;;&#92;n &#60;z&#62;TW"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;; &#60;z&#62;ONE&#60;/z&#62;; &#60;z&#62;TWO&#60;/z&#62;; &#60;z&#62;THREE&#60;/z&#62;; &#60;z&#62;FOUR&#60;/z&#62;; &#60;z&#62;FIVE&#60;/z&#62;; &#60;z&#62;SIX&#60;/z&#62;; &#60;z&#62;SEVEN&#60;/z&#62;; &#60;z&#62;EIGHT&#60;/z&#62;; &#60;z&#62;NINE&#60;/z&#62;; &#60;z&#62;TEN&#60;/z&#62;; &#60;z&#62;ELEVEN&#60;/z&#62;; &#60;z&#62;TWELVE&#60;/z&#62;; &#60;z&#62;THIRTEEN&#60;/z&#62;; &#60;z&#62;FOURTEEN&#60;/z&#62;; &#60;z&#62;FIFTEEN&#60;/z&#62;; &#60;z&#62;SIXTEEN&#60;/z&#62;; &#60;z&#62;SEVENTEEN&#60;/z&#62;; &#60;z&#62;EIGHTEEN&#60;/z&#62;; &#60;z&#62;NINETEEN&#60;/z&#62;; &#60;z&#62;TWENTY&#60;/z&#62;; &#60;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;z&#62;ONE&#60;/z&#62;; &#60;z&#62;TWO&#60;/z&#62;; &#60;z&#62;THREE&#60;/z&#62;; &#60;z&#62;FOUR&#60;/z&#62;; &#60;z&#62;FIVE&#60;/z&#62;; &#60;z&#62;SIX&#60;/z&#62;; &#60;z&#62;SEVEN&#60;/z&#62;; &#60;z&#62;EIGHT&#60;/z&#62;; &#60;z&#62;NINE&#60;/z&#62;; &#60;z&#62;TEN&#60;/z&#62;; &#60;z&#62;ELEVEN&#60;/z&#62;; &#60;z&#62;TWELVE&#60;/z&#62;; &#60;z&#62;THIRTEEN&#60;/z&#62;; &#60;z&#62;FOURTEEN&#60;/z&#62;; &#60;z&#62;FIFTEEN&#60;/z&#62;; &#60;z&#62;SIXTEEN&#60;/z&#62;; &#60;z&#62;SEVENTEEN&#60;/z&#62;; &#60;z&#62;EIGHTEEN&#60;/z&#62;; &#60;z&#62;NINETEEN&#60;/z&#62;; &#60;z&#62;TWENTY&#60;/z&#62;; &#60;…</code></details> |
| format-date-en-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "nineteen&#60;/z&#62;;&#92;n &#60;z&#62;twenty&#60;/z&#62;;&#92;n &#60;z&#62;twenty-one&#60;/z&#62;;&#92;n &#60;z&#62;twenty-two&#60;/z&#62;;&#92;n &#60;z&#62;twenty-three&#60;/z&#62;;&#92;n &#60;z&#62;twenty-four&#60;/z&#62;;&#92;n &#60;z&#62;twenty-five&#60;/z&#62;;&#92;n &#60;z&#62;twenty-six&#60;/z&#62;;&#92;n &#60;z&#62;tw", Saxon-HE "nineteen&#60;/z&#62;;&#92;n &#60;z&#62;twenty&#60;/z&#62;;&#92;n &#60;z&#62;twenty one&#60;/z&#62;;&#92;n &#60;z&#62;twenty two&#60;/z&#62;;&#92;n &#60;z&#62;twenty three&#60;/z&#62;;&#92;n &#60;z&#62;twenty four&#60;/z&#62;;&#92;n &#60;z&#62;twenty five&#60;/z&#62;;&#92;n &#60;z&#62;twenty six&#60;/z&#62;;&#92;n &#60;z&#62;tw"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;; &#60;z&#62;one&#60;/z&#62;; &#60;z&#62;two&#60;/z&#62;; &#60;z&#62;three&#60;/z&#62;; &#60;z&#62;four&#60;/z&#62;; &#60;z&#62;five&#60;/z&#62;; &#60;z&#62;six&#60;/z&#62;; &#60;z&#62;seven&#60;/z&#62;; &#60;z&#62;eight&#60;/z&#62;; &#60;z&#62;nine&#60;/z&#62;; &#60;z&#62;ten&#60;/z&#62;; &#60;z&#62;eleven&#60;/z&#62;; &#60;z&#62;twelve&#60;/z&#62;; &#60;z&#62;thirteen&#60;/z&#62;; &#60;z&#62;fourteen&#60;/z&#62;; &#60;z&#62;fifteen&#60;/z&#62;; &#60;z&#62;sixteen&#60;/z&#62;; &#60;z&#62;seventeen&#60;/z&#62;; &#60;z&#62;eighteen&#60;/z&#62;; &#60;z&#62;nineteen&#60;/z&#62;; &#60;z&#62;twenty&#60;/z&#62;; &#60;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;z&#62;one&#60;/z&#62;; &#60;z&#62;two&#60;/z&#62;; &#60;z&#62;three&#60;/z&#62;; &#60;z&#62;four&#60;/z&#62;; &#60;z&#62;five&#60;/z&#62;; &#60;z&#62;six&#60;/z&#62;; &#60;z&#62;seven&#60;/z&#62;; &#60;z&#62;eight&#60;/z&#62;; &#60;z&#62;nine&#60;/z&#62;; &#60;z&#62;ten&#60;/z&#62;; &#60;z&#62;eleven&#60;/z&#62;; &#60;z&#62;twelve&#60;/z&#62;; &#60;z&#62;thirteen&#60;/z&#62;; &#60;z&#62;fourteen&#60;/z&#62;; &#60;z&#62;fifteen&#60;/z&#62;; &#60;z&#62;sixteen&#60;/z&#62;; &#60;z&#62;seventeen&#60;/z&#62;; &#60;z&#62;eighteen&#60;/z&#62;; &#60;z&#62;nineteen&#60;/z&#62;; &#60;z&#62;twenty&#60;/z&#62;; &#60;…</code></details> |
| format-date-en-019 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "Nineteen&#60;/z&#62;;&#92;n &#60;z&#62;Twenty&#60;/z&#62;;&#92;n &#60;z&#62;Twenty-One&#60;/z&#62;;&#92;n &#60;z&#62;Twenty-Two&#60;/z&#62;;&#92;n &#60;z&#62;Twenty-Three&#60;/z&#62;;&#92;n &#60;z&#62;Twenty-Four&#60;/z&#62;;&#92;n &#60;z&#62;Twenty-Five&#60;/z&#62;;&#92;n &#60;z&#62;Twenty-Six&#60;/z&#62;;&#92;n &#60;z&#62;Tw", Saxon-HE "Nineteen&#60;/z&#62;;&#92;n &#60;z&#62;Twenty&#60;/z&#62;;&#92;n &#60;z&#62;Twenty One&#60;/z&#62;;&#92;n &#60;z&#62;Twenty Two&#60;/z&#62;;&#92;n &#60;z&#62;Twenty Three&#60;/z&#62;;&#92;n &#60;z&#62;Twenty Four&#60;/z&#62;;&#92;n &#60;z&#62;Twenty Five&#60;/z&#62;;&#92;n &#60;z&#62;Twenty Six&#60;/z&#62;;&#92;n &#60;z&#62;Tw"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;; &#60;z&#62;One&#60;/z&#62;; &#60;z&#62;Two&#60;/z&#62;; &#60;z&#62;Three&#60;/z&#62;; &#60;z&#62;Four&#60;/z&#62;; &#60;z&#62;Five&#60;/z&#62;; &#60;z&#62;Six&#60;/z&#62;; &#60;z&#62;Seven&#60;/z&#62;; &#60;z&#62;Eight&#60;/z&#62;; &#60;z&#62;Nine&#60;/z&#62;; &#60;z&#62;Ten&#60;/z&#62;; &#60;z&#62;Eleven&#60;/z&#62;; &#60;z&#62;Twelve&#60;/z&#62;; &#60;z&#62;Thirteen&#60;/z&#62;; &#60;z&#62;Fourteen&#60;/z&#62;; &#60;z&#62;Fifteen&#60;/z&#62;; &#60;z&#62;Sixteen&#60;/z&#62;; &#60;z&#62;Seventeen&#60;/z&#62;; &#60;z&#62;Eighteen&#60;/z&#62;; &#60;z&#62;Nineteen&#60;/z&#62;; &#60;z&#62;Twenty&#60;/z&#62;; &#60;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;z&#62;One&#60;/z&#62;; &#60;z&#62;Two&#60;/z&#62;; &#60;z&#62;Three&#60;/z&#62;; &#60;z&#62;Four&#60;/z&#62;; &#60;z&#62;Five&#60;/z&#62;; &#60;z&#62;Six&#60;/z&#62;; &#60;z&#62;Seven&#60;/z&#62;; &#60;z&#62;Eight&#60;/z&#62;; &#60;z&#62;Nine&#60;/z&#62;; &#60;z&#62;Ten&#60;/z&#62;; &#60;z&#62;Eleven&#60;/z&#62;; &#60;z&#62;Twelve&#60;/z&#62;; &#60;z&#62;Thirteen&#60;/z&#62;; &#60;z&#62;Fourteen&#60;/z&#62;; &#60;z&#62;Fifteen&#60;/z&#62;; &#60;z&#62;Sixteen&#60;/z&#62;; &#60;z&#62;Seventeen&#60;/z&#62;; &#60;z&#62;Eighteen&#60;/z&#62;; &#60;z&#62;Nineteen&#60;/z&#62;; &#60;z&#62;Twenty&#60;/z&#62;; &#60;…</code></details> |
| format-date-en-020 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar " &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-ONE&#60;/z&#62;;&#92;n &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-TWO&#60;/z&#62;;&#92;n &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-THREE&#60;/z&#62;;&#92;n &#60;z&#62;ONE ", Saxon-HE " &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY ONE&#60;/z&#62;;&#92;n &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY TWO&#60;/z&#62;;&#92;n &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY THREE&#60;/z&#62;;&#92;n &#60;z&#62;ONE "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-ONE&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-TWO&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-THREE&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-FOUR&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY-FIVE&#60;/z&#62;;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY ONE&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY TWO&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY THREE&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY FOUR&#60;/z&#62;; &#60;z&#62;ONE THOUSAND NINE HUNDRED AND NINETY FIVE&#60;/z&#62;;…</code></details> |
| format-date-en-021 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar " &#60;z&#62;one thousand nine hundred and ninety-one&#60;/z&#62;;&#92;n &#60;z&#62;one thousand nine hundred and ninety-two&#60;/z&#62;;&#92;n &#60;z&#62;one thousand nine hundred and ninety-three&#60;/z&#62;;&#92;n &#60;z&#62;one ", Saxon-HE " &#60;z&#62;one thousand nine hundred and ninety one&#60;/z&#62;;&#92;n &#60;z&#62;one thousand nine hundred and ninety two&#60;/z&#62;;&#92;n &#60;z&#62;one thousand nine hundred and ninety three&#60;/z&#62;;&#92;n &#60;z&#62;one "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;; &#60;z&#62;one thousand nine hundred and ninety&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety-one&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety-two&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety-three&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety-four&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety-five&#60;/z&#62;;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;z&#62;one thousand nine hundred and ninety&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety one&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety two&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety three&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety four&#60;/z&#62;; &#60;z&#62;one thousand nine hundred and ninety five&#60;/z&#62;;…</code></details> |
| format-date-en-022 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar " &#60;z&#62;One Thousand Nine Hundred and Ninety-One&#60;/z&#62;;&#92;n &#60;z&#62;One Thousand Nine Hundred and Ninety-Two&#60;/z&#62;;&#92;n &#60;z&#62;One Thousand Nine Hundred and Ninety-Three&#60;/z&#62;;&#92;n &#60;z&#62;One ", Saxon-HE " &#60;z&#62;One Thousand Nine Hundred and Ninety One&#60;/z&#62;;&#92;n &#60;z&#62;One Thousand Nine Hundred and Ninety Two&#60;/z&#62;;&#92;n &#60;z&#62;One Thousand Nine Hundred and Ninety Three&#60;/z&#62;;&#92;n &#60;z&#62;One "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety-One&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety-Two&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety-Three&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety-Four&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety-Five&#60;/z&#62;;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety One&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety Two&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety Three&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety Four&#60;/z&#62;; &#60;z&#62;One Thousand Nine Hundred and Ninety Five&#60;/z&#62;;…</code></details> |
| format-date-en-023 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-024 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-025 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-026 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-027 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-028 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-029 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-030 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-031 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-032 | ✅ | ✅ | ✅ | ✅ |  |
| format-date-en-033 | ✅ | ✅ | ✅ | ✅ |  |

## format-number

exemplar: 69 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 69 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 69 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 65 ✅ · 2 ❌ · 2 ⚪

74 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| format-number-001 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-002 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-003 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-004 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-005 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;485.7&#38;#8240;&#60;/out&#62;", Saxon-HE "&#60;out&#62;485.7&#38;#x2030;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;485.7&#38;#8240;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;485.7&#38;#x2030;&#60;/out&#62;</code></details> |
| format-number-007 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-008 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-009 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-010 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-011 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-012 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-013 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-014 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-015 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-016 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-017 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-018 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-019 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-020 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-021 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-022 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-023 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-024 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-025 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-026 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-027 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-028 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-029 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-030 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-031 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;#&#38;#1636;,&#38;#1632;&#38;#1635;&#38;#1632;,&#38;#1634;&#38;#1632;&#38;#1633;.&#38;#1632;&#38;#1637;&#38;#1632;&#38;#1638;&#38;#1632;&#38;#1632;0&#60;/out&#62;", Saxon-HE "&#60;out&#62;#&#38;#x664;,&#38;#x660;&#38;#x663;&#38;#x660;,&#38;#x662;&#38;#x660;&#38;#x661;.&#38;#x660;&#38;#x665;&#38;#x660;&#38;#x666;&#38;#x660;&#38;#x660;0&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;#&#38;#1636;,&#38;#1632;&#38;#1635;&#38;#1632;,&#38;#1634;&#38;#1632;&#38;#1633;.&#38;#1632;&#38;#1637;&#38;#1632;&#38;#1638;&#38;#1632;&#38;#1632;0&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;#&#38;#x664;,&#38;#x660;&#38;#x663;&#38;#x660;,&#38;#x662;&#38;#x660;&#38;#x661;.&#38;#x660;&#38;#x665;&#38;#x660;&#38;#x666;&#38;#x660;&#38;#x660;0&#60;/out&#62;</code></details> |
| format-number-032 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-033 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-034 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-035 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-036 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-037 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-038 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-039 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-040 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-041 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-042 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-043 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-044 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-045 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-046 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-047 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;123456789012345678901234567890.1234567890123456789&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;123456789012345680000000000000.0&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;123456789012345678901234567890.1234567890123456789&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;123456789012345680000000000000.0&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs maximum&#95;number&#95;of&#95;decimal&#95;digits 60. xml: got &#60;out&#62;123456789012345680000000000000.0&#60;/out&#62; &#124; want &#60;out&#62;123456789012345678901234567890.1234567890123456789&#60;/out&#62;</details> |
| format-number-048 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 00 00.0&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;12 34 56 78 90 12 34 56 80 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00.0&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 00 00.0&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;12 34 56 78 90 12 34 56 80 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00.0&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs maximum&#95;number&#95;of&#95;decimal&#95;digits 60. xml: got &#60;out&#62;12 34 56 78 90 12 34 56 80 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00.0&#60;/out&#62; &#124; want &#60;out&#62;12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 12 34 56 78 90 00 00.0&#60;/out&#62;</details> |
| format-number-049 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-050 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;1&#38;#110001;234&#38;#110001;567&#38;#110001;890&#38;#110000;123&#60;/out&#62;", Saxon-HE "&#60;out&#62;1&#38;#x1adb1;234&#38;#x1adb1;567&#38;#x1adb1;890&#38;#x1adb0;123&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;1&#38;#110001;234&#38;#110001;567&#38;#110001;890&#38;#110000;123&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;1&#38;#x1adb1;234&#38;#x1adb1;567&#38;#x1adb1;890&#38;#x1adb0;123&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FODF1310<br><b>Saxon-JS 2</b> ❌ FODF1310: Invalid picture: digit follows non-prefix passive character</details> |
| format-number-051 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#38;#66721;&#38;#66722;&#38;#66723;&#38;#66724;&#38;#66725;&#38;#66726;&#38;#66727;&#38;#66728;&#38;#66729;&#38;#66720;.&#38;#66721;&#38;#66722;&#38;#66723;&#38;#66724;&#38;#66725;&#38;#66726;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#38;#x104a1;&#38;#x104a2;&#38;#x104a3;&#38;#x104a4;&#38;#x104a5;&#38;#x104a6;&#38;#x104a7;&#38;#x104a8;&#38;#x104a9;&#38;#x104a0;.&#38;#x104a1;&#38;#x104a2;&#38;#x104a3;&#38;#x104a4;&#38;#x104a5;&#38;#x104a6;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#38;#66721;&#38;#66722;&#38;#66723;&#38;#66724;&#38;#66725;&#38;#66726;&#38;#66727;&#38;#66728;&#38;#66729;&#38;#66720;.&#38;#66721;&#38;#66722;&#38;#66723;&#38;#66724;&#38;#66725;&#38;#66726;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#38;#x104a1;&#38;#x104a2;&#38;#x104a3;&#38;#x104a4;&#38;#x104a5;&#38;#x104a6;&#38;#x104a7;&#38;#x104a8;&#38;#x104a9;&#38;#x104a0;.&#38;#x104a1;&#38;#x104a2;&#38;#x104a3;&#38;#x104a4;&#38;#x104a5;&#38;#x104a6;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FODF1310<br><b>Saxon-JS 2</b> ❌ FODF1310: Invalid picture: non-prefix passive character before decimal separator</details> |
| format-number-052 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-053 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-054 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-055 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-056 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-057 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| format-number-057n | ✅ | ✅ | ✅ | ✅ |  |
| format-number-058 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-059 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-060 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| format-number-060n | ✅ | ✅ | ✅ | ✅ |  |
| format-number-061 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-062 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-063 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-064 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-065 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-066 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-067 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-068 | ✅ | ✅ | ✅ | ✅ |  |
| format-number-069a | ✅ | ✅ | ✅ | ✅ |  |
| format-number-069b | ➖ | ➖ | ➖ | ➖ | for a processor without XPath&#95;3.1 |
| format-number-069c | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| format-number-070 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |

## function-available

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

10 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| function-available-0204 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-0801 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-1006 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-1008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns:str=&#92;"java:java.lang.String&#92;" xmlns:my=&#92;"http://ohmy/&#92;" a=&#92;"true&#92;" b=&#92;"true&#92;" c=&#92;"true&#92;" d=&#92;"true&#92;" e=&#92;"true&#92;" f=&#92;"true&#92;" g=&#92;"true&#92;" h=&#92;"false&#92;" i=&#92;"false&#92;" j=&#92;"false&#92;" k=&#92;"f", Saxon-HE "&#60;out xmlns:my=&#92;"http://ohmy/&#92;" xmlns:str=&#92;"java:java.lang.String&#92;" a=&#92;"true&#92;" b=&#92;"true&#92;" c=&#92;"true&#92;" d=&#92;"true&#92;" e=&#92;"true&#92;" f=&#92;"true&#92;" g=&#92;"true&#92;" h=&#92;"false&#92;" i=&#92;"false&#92;" j=&#92;"false&#92;" k=&#92;"f"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns:str="java:java.lang.String" xmlns:my="http://ohmy/" a="true" b="true" c="true" d="true" e="true" f="true" g="true" h="false" i="false" j="false" k="false" l="false" m="false"/&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out xmlns:my="http://ohmy/" xmlns:str="java:java.lang.String" a="true" b="true" c="true" d="true" e="true" f="true" g="true" h="false" i="false" j="false" k="false" l="false" m="false"/&#62;</code></details> |
| function-available-1010 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-1011 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-1015 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-1016 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-1017 | ✅ | ✅ | ✅ | ✅ |  |
| function-available-1018 | ✅ | ✅ | ✅ | ✅ |  |

## function-lookup

exemplar: 8 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 5 ✅ · 0 ❌ · 3 ⚪

8 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| function-lookup-001 | ✅ | ✅ | ✅ | ✅ |  |
| function-lookup-002 | ✅ | ✅ | ✅ | ✅ |  |
| function-lookup-003 | ✅ | ✅ | ✅ | ✅ |  |
| function-lookup-004 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:f="http://local/"&#62;false&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. XTSE3000: xsl:use-package - not currently supported</details> |
| function-lookup-005 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:f="http://local/"&#62;&#60;sub&#62;&#60;multiply exists="true"/&#62;&#60;divide exists="false"/&#62;&#60;add exists="true" effect="7"/&#62;&#60;subtract exists="false"/&#62;&#60;/sub&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. XTSE3000: xsl:use-package - not currently supported</details> |
| function-lookup-006 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTSE3000 (xsl:use-package - not currently supported).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:f="http://local/" result="7"/&#62;</code><br><b>Saxon-JS 2</b>: error XTSE3000<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. XTSE3000: xsl:use-package - not currently supported</details> |
| function-lookup-007 | ✅ | ✅ | ✅ | ✅ |  |
| function-lookup-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "ample&#62;abc&#60;/example&#62;&#92;n&#60;/root&#62;&#60;!--Run with exemplar 0.5.0--&#62;", Saxon-HE "ample&#62;abc&#60;/example&#62;&#92;n&#60;/root&#62;&#60;!--Run with SAXON HE 12.10--&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;root&#62; &#60;example&#62;abc&#60;/example&#62; &#60;/root&#62;&#60;!--Run with exemplar 0.5.0--&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;root&#62; &#60;example&#62;abc&#60;/example&#62; &#60;/root&#62;&#60;!--Run with SAXON HE 12.10--&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;root&#62; &#60;example&#62;abc&#60;/example&#62; &#60;/root&#62;&#60;!--Run with SaxonJS 2.7--&#62;</code></details> |

## id

exemplar: 43 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 43 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 43 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 37 ✅ · 0 ❌ · 6 ⚪

43 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| id-001 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODC0002 (Fragments not supported in external document URIs).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;H1&#62;Test for document using a fragment identifier().&#60;/H1&#62;; &#60;P&#62;&#60;a xmlns:zzz="http://zzz.uri/" id="a"/&#62;&#60;/P&#62;; &#60;P2&#62;&#60;a xmlns:zzz="http://zzz.uri/" id="b"/&#62;&#60;/P2&#62;; &#60;P3/&#62;; &#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs recognize&#95;id&#95;as&#95;uri&#95;fragment . FODC0002: Fragments not supported in external document URIs</details> |
| id-002 | ✅ | ✅ | ✅ | ✅ |  |
| id-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#60;non-id id=&#92;"a&#92;"/&#62;&#60;non-id id=&#92;"b&#92;"/&#62;&#60;id id=&#92;"c&#92;"/&#62;&#60;non-id id=&#92;"d&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#92;n &#60;non-id id=&#92;"a&#92;"/&#62;&#92;n &#60;non-id id=&#92;"b&#92;"/&#62;&#92;n &#60;id id=&#92;"c&#92;"/&#62;&#92;n &#60;non-id id=&#92;"d&#92;"/&#62;&#92;n&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;non-id id="a"/&#62;&#60;non-id id="b"/&#62;&#60;id id="c"/&#62;&#60;non-id id="d"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;non-id id="a"/&#62; &#60;non-id id="b"/&#62; &#60;id id="c"/&#62; &#60;non-id id="d"/&#62; &#60;/out&#62;</code></details> |
| id-004 | ✅ | ✅ | ✅ | ✅ |  |
| id-005 | ✅ | ✅ | ✅ | ✅ |  |
| id-006 | ✅ | ✅ | ✅ | ✅ |  |
| id-007 | ✅ | ✅ | ✅ | ✅ |  |
| id-008 | ✅ | ✅ | ✅ | ✅ |  |
| id-009 | ✅ | ✅ | ✅ | ✅ |  |
| id-010 | ✅ | ✅ | ✅ | ✅ |  |
| id-011 | ✅ | ✅ | ✅ | ✅ |  |
| id-012 | ✅ | ✅ | ✅ | ✅ |  |
| id-013 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "ame=&#92;"Susan&#92;" job=&#92;"Pilot&#92;" spouse=&#92;"Dave&#92;"/&#62;&#60;person name=&#92;"Jane&#92;" job=&#92;"Doctor&#92;" spouse=&#92;"Fred&#92;"/&#62;&#60;/result&#62;", Saxon-JS 2 "ame=&#92;"Susan&#92;" job=&#92;"Pilot&#92;" spouse=&#92;"Dave&#92;"/&#62;&#60;/result&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;result&#62;&#60;person name="Susan" job="Pilot" spouse="Dave"/&#62;&#60;person name="Jane" job="Doctor" spouse="Fred"/&#62;&#60;/result&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;result&#62;&#60;person name="Susan" job="Pilot" spouse="Dave"/&#62;&#60;/result&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;result&#62;&#60;person name="Susan" job="Pilot" spouse="Dave"/&#62;&#60;/result&#62; &#124; want &#60;result&#62;&#60;person name="Susan" job="Pilot" spouse="Dave"/&#62;&#60;person name="Jane" job="Doctor" spouse="Fred"/&#62;&#60;/result&#62;</details> |
| id-014 | ✅ | ✅ | ✅ | ✅ |  |
| id-015 | ✅ | ✅ | ✅ | ✅ |  |
| id-016 | ✅ | ✅ | ✅ | ✅ |  |
| id-017 | ✅ | ✅ | ✅ | ✅ |  |
| id-018 | ✅ | ✅ | ✅ | ✅ |  |
| id-019 | ✅ | ✅ | ✅ | ✅ |  |
| id-020 | ✅ | ✅ | ✅ | ✅ |  |
| id-021 | ✅ | ✅ | ✅ | ✅ |  |
| id-022 | ✅ | ✅ | ✅ | ✅ |  |
| id-023 | ✅ | ✅ | ✅ | ✅ |  |
| id-024 | ✅ | ✅ | ✅ | ✅ |  |
| id-025 | ✅ | ✅ | ✅ | ✅ |  |
| id-026 | ✅ | ✅ | ✅ | ✅ |  |
| id-027 | ✅ | ✅ | ✅ | ✅ |  |
| id-028 | ✅ | ✅ | ✅ | ✅ |  |
| id-029 | ✅ | ✅ | ✅ | ✅ |  |
| id-030 | ✅ | ✅ | ✅ | ✅ |  |
| id-031 | ✅ | ✅ | ✅ | ✅ |  |
| id-032 | ✅ | ✅ | ✅ | ✅ |  |
| id-033 | ✅ | ✅ | ✅ | ✅ |  |
| id-034 | ✅ | ✅ | ✅ | ✅ |  |
| id-035 | ✅ | ✅ | ✅ | ✅ |  |
| id-036 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "!&#60;/P&#62;&#60;HR/&#62;&#60;P&#62;Should say &#92;"c&#92;":&#60;/P&#62;&#60;P&#62;c&#60;/P&#62;&#60;/out&#62;", Saxon-JS 2 "!&#60;/P&#62;&#60;HR/&#62;&#60;P&#62;Should say &#92;"c&#92;":&#60;/P&#62;&#60;P&#62;c&#60;/P&#62;&#92;n &#92;n &#92;n &#92;n &#92;n&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;H1&#62;Test for id().&#60;/H1&#62;&#60;P&#62;Only worked with the XML4J 1.1.16 liaison at one time!&#60;/P&#62;&#60;HR/&#62;&#60;P&#62;Should say "c":&#60;/P&#62;&#60;P&#62;c&#60;/P&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;H1&#62;Test for id().&#60;/H1&#62;&#60;P&#62;Only worked with the XML4J 1.1.16 liaison at one time!&#60;/P&#62;&#60;HR/&#62;&#60;P&#62;Should say "c":&#60;/P&#62;&#60;P&#62;c&#60;/P&#62; &#60;/out&#62;</code></details> |
| id-037 | ✅ | ✅ | ✅ | ✅ |  |
| id-038 | ✅ | ✅ | ✅ | ✅ |  |
| id-039 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a id=&#92;"a&#92;" from=&#92;"d&#92;"/&#62;&#60;a id=&#92;"b&#92;" ref=&#92;"c&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"c&#92;" ref=&#92;"d&#92;" from=&#92;"b&#92;"/&#62;&#60;a id=&#92;"d&#92;" ref=&#92;"a&#92;" from=&#92;"c&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a id=&#92;"a&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"b&#92;" ref=&#92;"c&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"c&#92;" ref=&#92;"d&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"d&#92;" ref=&#92;"a&#92;" from=&#92;"&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a id="a" from="d"/&#62;&#60;a id="b" ref="c" from=""/&#62;&#60;a id="c" ref="d" from="b"/&#62;&#60;a id="d" ref="a" from="c"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a id="a" from=""/&#62;&#60;a id="b" ref="c" from=""/&#62;&#60;a id="c" ref="d" from=""/&#62;&#60;a id="d" ref="a" from=""/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;out&#62;&#60;a id="a" from=""/&#62;&#60;a id="b" ref="c" from=""/&#62;&#60;a id="c" ref="d" from=""/&#62;&#60;a id="d" ref="a" from=""/&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;a id="a" from="d"/&#62;&#60;a id="b" ref="c" from=""/&#62;&#60;a id="c" ref="d" from="b"/&#62;&#60;a id="d" ref="a" from="c"/&#62;&#60;/out&#62;</details> |
| id-040 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a id=&#92;"a&#92;" from=&#92;"c,d&#92;"/&#62;&#60;a id=&#92;"b&#92;" ref=&#92;"c d&#92;" from=&#92;"d&#92;"/&#62;&#60;a id=&#92;"c&#92;" ref=&#92;"d a&#92;" from=&#92;"b&#92;"/&#62;&#60;a id=&#92;"d&#92;" ref=&#92;"a b&#92;" from=&#92;"b,c&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a id=&#92;"a&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"b&#92;" ref=&#92;"c d&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"c&#92;" ref=&#92;"d a&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"d&#92;" ref=&#92;"a b&#92;" from=&#92;"&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a id="a" from="c,d"/&#62;&#60;a id="b" ref="c d" from="d"/&#62;&#60;a id="c" ref="d a" from="b"/&#62;&#60;a id="d" ref="a b" from="b,c"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a id="a" from=""/&#62;&#60;a id="b" ref="c d" from=""/&#62;&#60;a id="c" ref="d a" from=""/&#62;&#60;a id="d" ref="a b" from=""/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;out&#62;&#60;a id="a" from=""/&#62;&#60;a id="b" ref="c d" from=""/&#62;&#60;a id="c" ref="d a" from=""/&#62;&#60;a id="d" ref="a b" from=""/&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;a id="a" from="c,d"/&#62;&#60;a id="b" ref="c d" from="d"/&#62;&#60;a id="c" ref="d a" from="b"/&#62;&#60;a id="d" ref="a b" from="b,c"/&#62;&#60;/out&#62;</details> |
| id-041 | ✅ | ✅ | ✅ | ✅ |  |
| id-042 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a id=&#92;"a&#92;" from=&#92;"c,d&#92;"/&#62;&#60;a id=&#92;"b&#92;" ref=&#92;"c d&#92;" from=&#92;"c,d&#92;"/&#62;&#60;a id=&#92;"c&#92;" ref=&#92;"d a&#92;" from=&#92;"b,c,d&#92;"/&#62;&#60;a id=&#92;"d&#92;" ref=&#92;"a b&#92;" from=&#92;"b,c,d&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a id=&#92;"a&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"b&#92;" ref=&#92;"c d&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"c&#92;" ref=&#92;"d a&#92;" from=&#92;"&#92;"/&#62;&#60;a id=&#92;"d&#92;" ref=&#92;"a b&#92;" from=&#92;"&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a id="a" from="c,d"/&#62;&#60;a id="b" ref="c d" from="c,d"/&#62;&#60;a id="c" ref="d a" from="b,c,d"/&#62;&#60;a id="d" ref="a b" from="b,c,d"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a id="a" from=""/&#62;&#60;a id="b" ref="c d" from=""/&#62;&#60;a id="c" ref="d a" from=""/&#62;&#60;a id="d" ref="a b" from=""/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;out&#62;&#60;a id="a" from=""/&#62;&#60;a id="b" ref="c d" from=""/&#62;&#60;a id="c" ref="d a" from=""/&#62;&#60;a id="d" ref="a b" from=""/&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;a id="a" from="c,d"/&#62;&#60;a id="b" ref="c d" from="c,d"/&#62;&#60;a id="c" ref="d a" from="b,c,d"/&#62;&#60;a id="d" ref="a b" from="b,c,d"/&#62;&#60;/out&#62;</details> |
| id-043 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;idref for=&#92;"a&#92;" from=&#92;"c,d&#92;"/&#62;&#60;idref for=&#92;"b&#92;" from=&#92;"c,d&#92;"/&#62;&#60;idref for=&#92;"c&#92;" from=&#92;"b,c,d&#92;"/&#62;&#60;idref for=&#92;"d&#92;" from=&#92;"b,c,d&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;idref for=&#92;"a&#92;" from=&#92;"&#92;"/&#62;&#60;idref for=&#92;"b&#92;" from=&#92;"&#92;"/&#62;&#60;idref for=&#92;"c&#92;" from=&#92;"&#92;"/&#62;&#60;idref for=&#92;"d&#92;" from=&#92;"&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;idref for="a" from="c,d"/&#62;&#60;idref for="b" from="c,d"/&#62;&#60;idref for="c" from="b,c,d"/&#62;&#60;idref for="d" from="b,c,d"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;idref for="a" from=""/&#62;&#60;idref for="b" from=""/&#62;&#60;idref for="c" from=""/&#62;&#60;idref for="d" from=""/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;out&#62;&#60;idref for="a" from=""/&#62;&#60;idref for="b" from=""/&#62;&#60;idref for="c" from=""/&#62;&#60;idref for="d" from=""/&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;idref for="a" from="c,d"/&#62;&#60;idref for="b" from="c,d"/&#62;&#60;idref for="c" from="b,c,d"/&#62;&#60;idref for="d" from="b,c,d"/&#62;&#60;/out&#62;</details> |

## innermost

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 2 ✅ · 0 ❌ · 0 ⚪

2 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| innermost-001 | ✅ | ✅ | ✅ | ✅ |  |
| innermost-901 | ✅ | ✅ | ✅ | ✅ |  |

## json-to-xml

exemplar: 52 ✅ · 0 ❌ · 7 ⚪<br>exemplar (async): 52 ✅ · 0 ❌ · 7 ⚪<br>Saxon-HE: 52 ✅ · 0 ❌ · 7 ⚪<br>Saxon-JS 2: 52 ✅ · 0 ❌ · 7 ⚪

59 tests, 5 with outputs that differ, and 1 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| json-to-xml-001 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-002 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-003 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-004 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-005 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-006 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-007 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-008 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-009 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-010 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-011 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-012 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-101 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-escape-001 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-escape-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar ".w3.org/2005/xpath-functions&#92;" key=&#92;"Key &#38;quot; with quote&#92;"&#62;Data with &#92;" within it&#60;/string&#62;", Saxon-HE ".w3.org/2005/xpath-functions&#92;" key=&#92;"Key &#38;#34; with quote&#92;"&#62;Data with &#92;" within it&#60;/string&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;string xmlns="http://www.w3.org/2005/xpath-functions" key="Key &#38;quot; with quote"&#62;Data with " within it&#60;/string&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;string xmlns="http://www.w3.org/2005/xpath-functions" key="Key &#38;#34; with quote"&#62;Data with " within it&#60;/string&#62;</code></details> |
| json-to-xml-escape-003 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-escape-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar ".w3.org/2005/xpath-functions&#92;" key=&#92;"Key &#38;quot; with quote&#92;"&#62;Data with &#92;" within it&#60;/string&#62;", Saxon-HE ".w3.org/2005/xpath-functions&#92;" key=&#92;"Key &#38;#34; with quote&#92;"&#62;Data with &#92;" within it&#60;/string&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;string xmlns="http://www.w3.org/2005/xpath-functions" key="Key &#38;quot; with quote"&#62;Data with " within it&#60;/string&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;string xmlns="http://www.w3.org/2005/xpath-functions" key="Key &#38;#34; with quote"&#62;Data with " within it&#60;/string&#62;</code></details> |
| json-to-xml-escape-005 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-escape-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "http://www.w3.org/2005/xpath-functions&#92;" key=&#92;"Key &#92;&#92;f with special character&#92;" escaped-key=&#92;"true&#92;" escaped=&#92;"true&#92;"&#62;Data with &#92;&#92;f within it&#60;/string&#62;", Saxon-HE "http://www.w3.org/2005/xpath-functions&#92;" escaped-key=&#92;"true&#92;" key=&#92;"Key &#92;&#92;f with special character&#92;" escaped=&#92;"true&#92;"&#62;Data with &#92;&#92;f within it&#60;/string&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;string xmlns="http://www.w3.org/2005/xpath-functions" key="Key &#92;f with special character" escaped-key="true" escaped="true"&#62;Data with &#92;f within it&#60;/string&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;string xmlns="http://www.w3.org/2005/xpath-functions" escaped-key="true" key="Key &#92;f with special character" escaped="true"&#62;Data with &#92;f within it&#60;/string&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;string xmlns="http://www.w3.org/2005/xpath-functions" escaped="true" key="Key &#92;f with special character" escaped-key="true"&#62;Data with &#92;f within it&#60;/string&#62;</code></details> |
| json-to-xml-duplicates-001 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-duplicates-002 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-duplicates-003 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-duplicates-004 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-duplicates-005 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-typed-001 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| json-to-xml-typed-002 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| json-to-xml-typed-003 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| json-to-xml-typed-004 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| json-to-xml-typed-005 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| json-to-xml-typed-006 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| json-to-xml-typed-007 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 19, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-typed.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| json-to-xml-typed-010 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Is for processors without schema support, but the stylesheet has xsl:import-schema, so it must fail with XTSE1650 before the expected XTDE3245 can arise. XSLT 3.0 §27.2: "A non-schema-aware processor must signal a static error if a package includes an xsl:import-schema declaration." |
| json-to-xml-error-001 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-002 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-003 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-004 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-005 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-006 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-007 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-008 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-009 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-010 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-011 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-012 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-013 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-014 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-015 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-016 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FOJS0001 (FOJS0001: Expected a string key at offset 12 of the JSON text at line 156, column 9 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-E.xsl, at character 1 of the select attribute). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOJS0001<br><b>Saxon-HE</b>: result <code>&#60;map xmlns="http://www.w3.org/2005/xpath-functions"&#62;&#60;number key="key"&#62;123&#60;/number&#62;&#60;/map&#62;</code></details> |
| json-to-xml-error-018 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-019 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FOJS0001 (FOJS0001: Expected a JSON value at offset 11 of the JSON text at line 176, column 9 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/json-to-xml/json-to-xml-E.xsl, at character 1 of the select attribute). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOJS0001<br><b>Saxon-HE</b>: result <code>&#60;array xmlns="http://www.w3.org/2005/xpath-functions"&#62;&#60;string&#62;key&#60;/string&#62;&#60;number&#62;123&#60;/number&#62;&#60;/array&#62;</code></details> |
| json-to-xml-error-020 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-021 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-022 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-023 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-024 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-025 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-026 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-027 | ✅ | ✅ | ✅ | ✅ |  |
| json-to-xml-error-028 | ✅ | ✅ | ✅ | ✅ |  |

## key

exemplar: 98 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 98 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 98 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 98 ✅ · 0 ❌ · 0 ⚪

98 tests, 1 with outputs that differ, and 1 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| key-001 | ✅ | ✅ | ✅ | ✅ |  |
| key-002 | ✅ | ✅ | ✅ | ✅ |  |
| key-003 | ✅ | ✅ | ✅ | ✅ |  |
| key-004 | ✅ | ✅ | ✅ | ✅ |  |
| key-005 | ✅ | ✅ | ✅ | ✅ |  |
| key-006 | ✅ | ✅ | ✅ | ✅ |  |
| key-007 | ✅ | ✅ | ✅ | ✅ |  |
| key-008 | ✅ | ✅ | ✅ | ✅ |  |
| key-009 | ✅ | ✅ | ✅ | ✅ |  |
| key-010 | ✅ | ✅ | ✅ | ✅ |  |
| key-011 | ✅ | ✅ | ✅ | ✅ |  |
| key-012 | ✅ | ✅ | ✅ | ✅ |  |
| key-013 | ✅ | ✅ | ✅ | ✅ |  |
| key-014 | ✅ | ✅ | ✅ | ✅ |  |
| key-015 | ✅ | ✅ | ✅ | ✅ |  |
| key-016 | ✅ | ✅ | ✅ | ✅ |  |
| key-017 | ✅ | ✅ | ✅ | ✅ |  |
| key-018 | ✅ | ✅ | ✅ | ✅ |  |
| key-019 | ✅ | ✅ | ✅ | ✅ |  |
| key-020 | ✅ | ✅ | ✅ | ✅ |  |
| key-021 | ✅ | ✅ | ✅ | ✅ |  |
| key-022 | ✅ | ✅ | ✅ | ✅ |  |
| key-023 | ✅ | ✅ | ✅ | ✅ |  |
| key-024 | ✅ | ✅ | ✅ | ✅ |  |
| key-025 | ✅ | ✅ | ✅ | ✅ |  |
| key-026 | ✅ | ✅ | ✅ | ✅ |  |
| key-027 | ✅ | ✅ | ✅ | ✅ |  |
| key-028 | ✅ | ✅ | ✅ | ✅ |  |
| key-029 | ✅ | ✅ | ✅ | ✅ |  |
| key-030 | ✅ | ✅ | ✅ | ✅ |  |
| key-031 | ✅ | ✅ | ✅ | ✅ |  |
| key-032 | ✅ | ✅ | ✅ | ✅ |  |
| key-033 | ✅ | ✅ | ✅ | ✅ |  |
| key-034 | ✅ | ✅ | ✅ | ✅ |  |
| key-035 | ✅ | ✅ | ✅ | ✅ |  |
| key-036 | ✅ | ✅ | ✅ | ✅ |  |
| key-037 | ✅ | ✅ | ✅ | ✅ |  |
| key-038 | ✅ | ✅ | ✅ | ✅ |  |
| key-039 | ✅ | ✅ | ✅ | ✅ |  |
| key-040 | ✅ | ✅ | ✅ | ✅ |  |
| key-041 | ✅ | ✅ | ✅ | ✅ |  |
| key-042 | ✅ | ✅ | ✅ | ✅ |  |
| key-043 | ✅ | ✅ | ✅ | ✅ |  |
| key-044 | ✅ | ✅ | ✅ | ✅ |  |
| key-045 | ✅ | ✅ | ✅ | ✅ |  |
| key-046 | ✅ | ✅ | ✅ | ✅ |  |
| key-047 | ✅ | ✅ | ✅ | ✅ |  |
| key-048 | ✅ | ✅ | ✅ | ✅ |  |
| key-049 | ✅ | ✅ | ✅ | ✅ |  |
| key-050 | ✅ | ✅ | ✅ | ✅ |  |
| key-051 | ✅ | ✅ | ✅ | ✅ |  |
| key-052 | ✅ | ✅ | ✅ | ✅ |  |
| key-053 | ✅ | ✅ | ✅ | ✅ |  |
| key-054 | ✅ | ✅ | ✅ | ✅ |  |
| key-055 | ✅ | ✅ | ✅ | ✅ |  |
| key-056 | ✅ | ✅ | ✅ | ✅ |  |
| key-058 | ✅ | ✅ | ✅ | ✅ |  |
| key-059 | ✅ | ✅ | ✅ | ✅ |  |
| key-060 | ✅ | ✅ | ✅ | ✅ |  |
| key-061 | ✅ | ✅ | ✅ | ✅ |  |
| key-062 | ✅ | ✅ | ✅ | ✅ |  |
| key-063 | ✅ | ✅ | ✅ | ✅ |  |
| key-064 | ✅ | ✅ | ✅ | ✅ |  |
| key-065 | ✅ | ✅ | ✅ | ✅ |  |
| key-066 | ✅ | ✅ | ✅ | ✅ |  |
| key-067 | ✅ | ✅ | ✅ | ✅ |  |
| key-068 | ✅ | ✅ | ✅ | ✅ |  |
| key-069 | ✅ | ✅ | ✅ | ✅ |  |
| key-070 | ✅ | ✅ | ✅ | ✅ |  |
| key-071 | ✅ | ✅ | ✅ | ✅ |  |
| key-072 | ✅ | ✅ | ✅ | ✅ |  |
| key-073 | ✅ | ✅ | ✅ | ✅ |  |
| key-074 | ✅ | ✅ | ✅ | ✅ |  |
| key-075 | ✅ | ✅ | ✅ | ✅ |  |
| key-076 | ✅ | ✅ | ✅ | ✅ |  |
| key-077 | ✅ | ✅ | ✅ | ✅ |  |
| key-078 | ✅ | ✅ | ✅ | ✅ |  |
| key-079 | ✅ | ✅ | ✅ | ✅ |  |
| key-080 | ✅ | ✅ | ✅ | ✅ |  |
| key-081 | ✅ | ✅ | ✅ | ✅ |  |
| key-082 | ✅ | ✅ | ✅ | ✅ |  |
| key-083 | ✅ | ✅ | ✅ | ✅ |  |
| key-084 | ✅ | ✅ | ✅ | ✅ |  |
| key-085a | ✅ | ✅ | ✅ | ✅ |  |
| key-085b | ✅ | ✅ | ✅ | ✅ |  |
| key-086 | ✅ | ✅ | ✅ | ✅ |  |
| key-087 | ✅ | ✅ | ✅ | ✅ |  |
| key-088 | ✅ | ✅ | ✅ | ✅ |  |
| key-089 | ✅ | ✅ | ✅ | ✅ |  |
| key-090 | ✅ | ✅ | ✅ | ✅ |  |
| key-091 | ✅ | ✅ | ✅ | ✅ |  |
| key-092 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> xsl:key has a use attribute and also content (XTSE1205), and the content is not allowed there (XTSE0010). The test accepts only the second. XSLT 3.0 §20.2.1: "It is a static error if an xsl:key declaration has a use attribute and has non-empty content, or if it has empty content and no use attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| key-093 | ✅ | ✅ | ✅ | ✅ |  |
| key-094 | ✅ | ✅ | ✅ | ✅ |  |
| key-095 | ✅ | ✅ | ✅ | ✅ |  |
| key-096 | ✅ | ✅ | ✅ | ✅ |  |
| key-097 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "n&#95;information&#62;&#92;n &#60;action&#62;New&#60;/action&#62;&#92;n &#60;title&#62;Artist&#60;/title&#62;&#92;n &#60;/human&#95;information&#62;&#92;n ", Saxon-JS 2 "n&#95;information&#62;&#92;n &#60;title&#62;Artist&#60;/title&#62;&#92;n &#60;/human&#95;information&#62;&#92;n &#60;phone&#62;&#92;n &#60;phone"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;Message2&#62; &#60;Response&#62; &#60;CE&#62; &#60;id&#62;2&#60;/id&#62; &#60;human&#62; &#60;name&#62;Bob&#60;/name&#62; &#60;human&#95;information&#62; &#60;action&#62;New&#60;/action&#62; &#60;title&#62;Artist&#60;/title&#62; &#60;/human&#95;information&#62; &#60;phone&#62; &#60;phone&#95;number&#62;13579&#60;/phone&#95;number&#62; &#60;/phone&#62; &#60;phone&#62; &#60;phone&#95;number&#62;24680&#60;/phone&#95;number&#62; &#60;/phone&#62; &#60;/human&#62; &#60;/CE&#62; &#60;/Response&#62; &#60;Response&#62; &#60;CE&#62; &#60;id&#62;3&#60;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;Message2&#62; &#60;Response&#62; &#60;CE&#62; &#60;id&#62;2&#60;/id&#62; &#60;human&#62; &#60;name&#62;Bob&#60;/name&#62; &#60;human&#95;information&#62; &#60;title&#62;Artist&#60;/title&#62; &#60;/human&#95;information&#62; &#60;phone&#62; &#60;phone&#95;number&#62;13579&#60;/phone&#95;number&#62; &#60;/phone&#62; &#60;phone&#62; &#60;phone&#95;number&#62;24680&#60;/phone&#95;number&#62; &#60;/phone&#62; &#60;/human&#62; &#60;/CE&#62; &#60;/Response&#62; &#60;Response&#62; &#60;CE&#62; &#60;id&#62;3&#60;/id&#62; &#60;human&#62; &#60;name&#62;Al…</code></details> |
| key-098 | ✅ | ✅ | ✅ | ✅ |  |
| key-099 | ✅ | ✅ | ✅ | ✅ |  |

## load-xquery-module

exemplar: 4 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 1 ✅ · 3 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 0 ❌ · 0 ⚪

4 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| load-xquery-module-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FOQM0006 (FOQM0006: load-xquery-module() needs an XQuery processor, which is not available at line 7, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/load-xquery-module/load-xquery-module-001.xsl, at character 1 of the select attribute). Saxon-HE: error XQST0059 (Cannot locate module for namespace unknown-query).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOQM0006<br><b>Saxon-HE</b>: error XQST0059</details> |
| load-xquery-module-002 | ✅ | ✅ | ❌ Wrong error | ✅ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: error FOQM0006 (FOQM0006: load-xquery-module() needs an XQuery processor, which is not available at line 9, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/load-xquery-module/load-xquery-module-002.xsl, at character 1 of the select attribute). Saxon-HE: error XQST0059 (Cannot locate module for namespace http://www.w3.org/fots/fn/load-xquery-module/valid/module).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOQM0006<br><b>Saxon-HE</b>: error XQST0059<br><b>Saxon-HE</b> ❌ expected FOQM0006, got XQST0059: Cannot locate module for namespace http://www.w3.org/fots/fn/load-xquery-module/valid/module</details> |
| load-xquery-module-003 | ✅ | ✅ | ❌ Wrong error | ✅ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: error FOQM0006 (FOQM0006: load-xquery-module() needs an XQuery processor, which is not available at line 9, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/load-xquery-module/load-xquery-module-003.xsl, at character 1 of the select attribute). Saxon-HE: error XQST0059 (Cannot locate module for namespace http://www.w3.org/fots/fn/load-xquery-module/valid/module).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOQM0006<br><b>Saxon-HE</b>: error XQST0059<br><b>Saxon-HE</b> ❌ expected FOQM0006, got XQST0059: Cannot locate module for namespace http://www.w3.org/fots/fn/load-xquery-module/valid/module</details> |
| load-xquery-module-004 | ✅ | ✅ | ❌ Wrong error | ✅ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: error FOQM0006 (FOQM0006: load-xquery-module() needs an XQuery processor, which is not available at line 8, column 40 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/load-xquery-module/load-xquery-module-004.xsl, at character 1 of the select attribute). Saxon-HE: error XQST0059 (Error in variable expression. Cannot locate module for namespace http://www.w3.org/fots/fn/load-xquery-module/valid/module).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOQM0006<br><b>Saxon-HE</b>: error XQST0059<br><b>Saxon-HE</b> ❌ expected FOQM0006, got XQST0059: Error in variable expression. Cannot locate module for namespace http://www.w3.org/fots/fn/load-xquery-module/valid/module</details> |

## normalize-unicode

exemplar: 18 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 18 ✅ · 0 ❌ · 0 ⚪

18 tests, 14 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| normalize-unicode-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#92;n &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 10", Saxon-HE "&#60;out&#62;&#92;n &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#92;n &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenüberführung&#60;/a&#62; &#60;a&#62;8…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#x9;&#38;#xA;&#38;#xD;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenüberführung&#60;/a&#62; &#60;a&#62;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenüberführung&#60;/a&#62; &#60;a&#62;8…</code></details> |
| normalize-unicode-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#92;n &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 10", Saxon-HE "&#60;out&#62;&#92;n &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#92;n &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenüberführung&#60;/a&#62; &#60;a&#62;8…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#x9;&#38;#xA;&#38;#xD;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenüberführung&#60;/a&#62; &#60;a&#62;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenüberführung&#60;/a&#62; &#60;a&#62;8…</code></details> |
| normalize-unicode-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#92;n &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 10", Saxon-HE "&#60;out&#62;&#92;n &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#92;n &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenu&#38;#776;berfu&#38;#776;hr…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#x9;&#38;#xA;&#38;#xD;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenu&#38;#x308;berfu&#38;#x308…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62; &#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62; &#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62; &#60;a&#62;9 10 13&#60;/a&#62; &#60;a&#62;Straßenu&#38;#776;berfu&#38;#776;hr…</code></details> |
| normalize-unicode-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar " 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att=&#92;"&#38;#9;&#38;#10;&#38;#13;&#92;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 116 114 97 223 101 110 252 98 101 114 102 252 104 114 117 11", Saxon-HE " 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att=&#92;"&#38;#x9;&#38;#xA;&#38;#xD;&#92;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 116 114 97 223 101 110 252 98 101 114 102 252 104 114 117 1"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 116 …</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att="&#38;#x9;&#38;#xA;&#38;#xD;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 116…</code></details> |
| normalize-unicode-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar " 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att=&#92;"&#38;#9;&#38;#10;&#38;#13;&#92;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 116 114 97 223 101 110 117 776 98 101 114 102 117 776 104 ", Saxon-HE " 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att=&#92;"&#38;#x9;&#38;#xA;&#38;#xD;&#92;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 116 114 97 223 101 110 117 776 98 101 114 102 117 776 104"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att="&#38;#9;&#38;#10;&#38;#13;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 11…</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;The quick brown fox jumped over the lazy dog&#60;/a&#62;&#60;a&#62;84 104 101 32 113 117 105 99 107 32 98 114 111 119 110 32 102 111 120 32 106 117 109 112 101 100 32 111 118 101 114 32 116 104 101 32 108 97 122 121 32 100 111 103&#60;/a&#62;&#60;a att="&#38;#x9;&#38;#xA;&#38;#xD;"/&#62;&#60;a&#62;9 10 13&#60;/a&#62;&#60;a&#62;Straßenüberführung&#60;/a&#62;&#60;a&#62;83 1…</code></details> |
| normalize-unicode-006 | ✅ | ✅ | ✅ | ✅ |  |
| normalize-unicode-007 | ✅ | ✅ | ✅ | ✅ |  |
| normalize-unicode-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: line breaks inside tags. exemplar "out xmlns:f=&#92;"http://lohalhost/functions&#92;" xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;"/&#62;", Saxon-HE "out xmlns:f=&#92;"http://lohalhost/functions&#92;"&#92;n xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out xmlns:f="http://lohalhost/functions" xmlns:xs="http://www.w3.org/2001/XMLSchema"/&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out xmlns:f="http://lohalhost/functions" xmlns:xs="http://www.w3.org/2001/XMLSchema"/&#62;</code></details> |
| normalize-unicode-009 | ✅ | ✅ | ✅ | ✅ |  |
| normalize-unicode-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "fi&#92;"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm=&#92;"kd&#92;" ffi=&#92;"&#38;#64259;&#92;"&#62;A&#38;#64259;nity&#60;/ffi&#62;&#60;/doc&#62;", Saxon-HE "fi&#92;"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm=&#92;"kd&#92;" ffi=&#92;"&#38;#xfb03;&#92;"&#62;A&#38;#xfb03;nity&#60;/ffi&#62;&#60;/doc&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="üß"&#62;Straßenüberführung&#60;/de&#62;&#60;de norm="d" üss="üss"&#62;Straßenüberführung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#64259;"&#62;A&#38;#64259;nity&#60;/ffi&#62;&#60;/doc&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="üß"&#62;Straßenüberführung&#60;/de&#62;&#60;de norm="d" üss="üss"&#62;Straßenüberführung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#xfb03;"&#62;A&#38;#xfb03;nity&#60;/ffi&#62;&#60;/doc&#62;</code></details> |
| normalize-unicode-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "uick brown fox&#60;/en&#62;&#60;de norm=&#92;"c&#92;" üss=&#92;"u&#38;#776;ß&#92;"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#776;ss&#92;"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm=&#92;"kc&#92;"", Saxon-HE "uick brown fox&#60;/en&#62;&#60;de norm=&#92;"c&#92;" üss=&#92;"u&#38;#x308;ß&#92;"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#x308;ss&#92;"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi nor"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="u&#38;#776;ß"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#776;ss"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#64259;"&#62;A&#38;#64259;nity&#60;/ffi&#62;&#60;/doc&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="u&#38;#x308;ß"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#x308;ss"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#xfb03;"&#62;A&#38;#xfb03;nity&#60;/ffi&#62;&#60;/doc&#62;</code></details> |
| normalize-unicode-012 | ✅ | ✅ | ✅ | ✅ |  |
| normalize-unicode-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "uick brown fox&#60;/en&#62;&#60;de norm=&#92;"c&#92;" üss=&#92;"u&#38;#776;ß&#92;"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#776;ss&#92;"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm=&#92;"kc&#92;"", Saxon-HE "uick brown fox&#60;/en&#62;&#60;de norm=&#92;"c&#92;" üss=&#92;"u&#38;#x308;ß&#92;"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#x308;ss&#92;"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi nor"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="u&#38;#776;ß"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#776;ss"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;/doc&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="u&#38;#x308;ß"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#x308;ss"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;/doc&#62;</code></details> |
| normalize-unicode-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE. exemplar "&#60;!DOCTYPE html&#62;&#60;html&#62;&#60;head&#62;&#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=utf-16&#92;"&#62;&#60;title&#62;Normalised text&#60;/title&#62;&#60;/head&#62;&#60;body&#62;&#60;p class=&#92;"en&#92;"&#62;The quic", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#60;head&#62;&#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=utf-16&#92;"&#62;&#60;title&#62;Normalised text&#60;/title&#62;&#60;/head&#62;&#60;body&#62;&#60;p class=&#92;"en&#92;"&#62;The quic"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62;&#60;head&#62;&#60;meta http-equiv="Content-Type" content="text/html; charset=utf-16"&#62;&#60;title&#62;Normalised text&#60;/title&#62;&#60;/head&#62;&#60;body&#62;&#60;p class="en"&#62;The quick brown fox&#60;/p&#62;&#60;p class="de"&#62;&#60;span class="üss"&#62;üß&#60;/span&#62;Straßenüberführung&#60;/p&#62;&#60;p class="de"&#62;&#60;span class="üss"&#62;üss&#60;/span&#62;Straßenüberfu…</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#60;head&#62;&#60;meta http-equiv="Content-Type" content="text/html; charset=utf-16"&#62;&#60;title&#62;Normalised text&#60;/title&#62;&#60;/head&#62;&#60;body&#62;&#60;p class="en"&#62;The quick brown fox&#60;/p&#62;&#60;p class="de"&#62;&#60;span class="üss"&#62;üß&#60;/span&#62;Straßenüberführung&#60;/p&#62;&#60;p class="de"&#62;&#60;span class="üss"&#62;üss&#60;/span&#62;Straßenüberfu…</code></details> |
| normalize-unicode-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE, indentation. exemplar "&#60;!DOCTYPE html&#62;&#60;html&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=iso-8859-1&#92;"&#62;&#92;n &#60;title&#62;Normalized HTML output&#60;/title&#62;&#92;n &#60;/head&#62;&#92;n", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#92;n &#60;head&#62;&#92;n &#60;meta http-equiv=&#92;"Content-Type&#92;" content=&#92;"text/html; charset=iso-8859-1&#92;"&#62;&#92;n &#60;title&#62;Normalized HTML output&#60;/title&#62;&#92;n &#60;/"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"&#62; &#60;title&#62;Normalized HTML output&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;The quick brown fox&#60;/p&#62; &#60;p norm="c" üss="u&#38;#776;ß"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/p&#62; &#60;p norm="d" üss="u&#38;#776;ss"&#62;Straßenu&#38;#776;berfu&#38;#776;hru…</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;html&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"&#62; &#60;title&#62;Normalized HTML output&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;The quick brown fox&#60;/p&#62; &#60;p norm="c" üss="u&#38;#x308;ß"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/p&#62; &#60;p norm="d" üss="u&#38;#x308;ss"&#62;Straßenu&#38;#x308;berfu&#38;#x3…</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;head&#62; &#60;meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1"&#62; &#60;title&#62;Normalized HTML output&#60;/title&#62; &#60;/head&#62; &#60;body&#62; &#60;p&#62;The quick brown fox&#60;/p&#62; &#60;p norm="c" üss="u&#38;#776;ß"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/p&#62; &#60;p norm="d" üss="u&#38;#776;ss"&#62;Straßenu&#38;#776;berfu&#38;#776;hru…</code></details> |
| normalize-unicode-016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;html&#62;&#92;n &#60;body&#62;&#92;n &#60;div class=&#92;"doc&#92;"&#62;&#92;n &#60;div class=&#92;"en&#92;"&#62;The quick brown fox&#60;/div&#62;&#92;n &#60;div class=&#92;"de&#92;" norm=&#92;"c&#92;" üss=&#92;"üß&#92;"&#62;Straßenüberführung&#60;/div&#62;&#92;n &#60;di", Saxon-HE "&#60;html&#62;&#92;n &#60;body&#62;&#92;n &#60;div class=&#92;"doc&#92;"&#62;&#92;n &#92;n &#60;div class=&#92;"en&#92;"&#62;The quick brown fox&#60;/div&#62;&#92;n &#92;n &#60;div class=&#92;"de&#92;" norm=&#92;"c&#92;" üss=&#92;"üß&#92;"&#62;Straß"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;html&#62; &#60;body&#62; &#60;div class="doc"&#62; &#60;div class="en"&#62;The quick brown fox&#60;/div&#62; &#60;div class="de" norm="c" üss="üß"&#62;Straßenüberführung&#60;/div&#62; &#60;div class="de" norm="d" üss="üss"&#62;Straßenüberführung&#60;/div&#62; &#60;div class="ffi" norm="kc" ffi="ffi"&#62;Affinity&#60;/div&#62; &#60;div class="ffi" norm="kd" ffi="ﬃ"&#62;Aﬃnity&#60;/div&#62; &#60;/div&#62; …</code><br><b>Saxon-HE</b>: result <code>&#60;html&#62; &#60;body&#62; &#60;div class="doc"&#62; &#60;div class="en"&#62;The quick brown fox&#60;/div&#62; &#60;div class="de" norm="c" üss="üß"&#62;Straßenüberführung&#60;/div&#62; &#60;div class="de" norm="d" üss="üss"&#62;Straßenüberführung&#60;/div&#62; &#60;div class="ffi" norm="kc" ffi="ffi"&#62;Affinity&#60;/div&#62; &#60;div class="ffi" norm="kd" ffi="ﬃ"&#62;Aﬃnity&#60;/div&#62; &#60;/div&#62; …</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;body&#62; &#60;div class="doc"&#62; &#60;div class="en"&#62;The quick brown fox&#60;/div&#62; &#60;div class="de" norm="c" üss="üß"&#62;Straßenüberführung&#60;/div&#62; &#60;div class="de" norm="d" üss="üss"&#62;Straßenüberführung&#60;/div&#62; &#60;div class="ffi" norm="kc" ffi="ffi"&#62;Affinity&#60;/div&#62; &#60;div class="ffi" norm="kd" ffi="ﬃ"&#62;Aﬃnit…</code></details> |
| normalize-unicode-017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "ßenüberführung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#776;ss&#92;"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm=&#92;"kc&#92;" ffi=&#92;"ffi&#92;"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm=&#92;"kd&#92;" ffi=&#92;"&#38;#64259;&#92;"&#62;A&#38;#64259", Saxon-HE "ßenüberführung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#x308;ss&#92;"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi norm=&#92;"kc&#92;" ffi=&#92;"ffi&#92;"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm=&#92;"kd&#92;" ffi=&#92;"&#38;#xfb03;&#92;"&#62;A&#38;#xf"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;html&#62;&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="üß"&#62;Straßenüberführung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#776;ss"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#64259;"&#62;A&#38;#64259;nity&#60;/ffi&#62;&#60;/doc&#62;&#60;/html&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;html&#62;&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="üß"&#62;Straßenüberführung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#x308;ss"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#xfb03;"&#62;A&#38;#xfb03;nity&#60;/ffi&#62;&#60;/doc&#62;&#60;/html&#62;</code></details> |
| normalize-unicode-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "ßenüberführung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#776;ss&#92;"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm=&#92;"kc&#92;" ffi=&#92;"ffi&#92;"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm=&#92;"kd&#92;" ffi=&#92;"&#38;#64259;&#92;"&#62;A&#38;#64259", Saxon-HE "ßenüberführung&#60;/de&#62;&#60;de norm=&#92;"d&#92;" üss=&#92;"u&#38;#x308;ss&#92;"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi norm=&#92;"kc&#92;" ffi=&#92;"ffi&#92;"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm=&#92;"kd&#92;" ffi=&#92;"&#38;#xfb03;&#92;"&#62;A&#38;#xf"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;html&#62;&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="üß"&#62;Straßenüberführung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#776;ss"&#62;Straßenu&#38;#776;berfu&#38;#776;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#64259;"&#62;A&#38;#64259;nity&#60;/ffi&#62;&#60;/doc&#62;&#60;/html&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;html&#62;&#60;doc&#62;&#60;en&#62;The quick brown fox&#60;/en&#62;&#60;de norm="c" üss="üß"&#62;Straßenüberführung&#60;/de&#62;&#60;de norm="d" üss="u&#38;#x308;ss"&#62;Straßenu&#38;#x308;berfu&#38;#x308;hrung&#60;/de&#62;&#60;ffi norm="kc" ffi="ffi"&#62;Affinity&#60;/ffi&#62;&#60;ffi norm="kd" ffi="&#38;#xfb03;"&#62;A&#38;#xfb03;nity&#60;/ffi&#62;&#60;/doc&#62;&#60;/html&#62;</code></details> |

## outermost

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 26 ✅ · 0 ❌ · 0 ⚪

26 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| outermost-001 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-002 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-003 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-010 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-011 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-012 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-013 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-014 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-015 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-016 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-017 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-018 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-020 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-021 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-022 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-023 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-030 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-031 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-032 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-033 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-034 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-035 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-100 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-101 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-102 | ✅ | ✅ | ✅ | ✅ |  |
| outermost-103 | ✅ | ✅ | ✅ | ✅ |  |

## position

exemplar: 211 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 211 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 211 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 211 ✅ · 0 ❌ · 0 ⚪

211 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| position-0101 | ✅ | ✅ | ✅ | ✅ |  |
| position-0102 | ✅ | ✅ | ✅ | ✅ |  |
| position-0103 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;m&#62;&#92;n &#60;out pos=&#92;"1&#92;" name=&#92;"foo&#92;" value=&#92;"foo 1, 1&#92;"/&#62;&#92;n &#60;out pos=&#92;"1 8&#92;" name=&#92;"foo&#92;" value=&#92;"foo 1, 2&#92;"/&#62;&#92;n &#60;out pos=&#92;"1 8 27&#92;" name=&#92;"foo&#92;" value=&#92;"foo 2, 1&#92;"/&#62;&#92;n &#60;out pos=&#92;"1 ", Saxon-HE "&#60;m&#62;&#92;n &#60;out pos=&#92;"1&#92;" name=&#92;"foo&#92;" value=&#92;"foo 1, 1&#92;"/&#62;&#92;n &#60;out pos=&#92;"1 8&#92;" name=&#92;"foo&#92;" value=&#92;"foo 1, 2&#92;"/&#62;&#92;n &#60;out pos=&#92;"1 8 27&#92;" name=&#92;"foo&#92;" value=&#92;"foo 2, 1&#92;"/&#62;&#92;n &#60;out pos"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;m&#62; &#60;out pos="1" name="foo" value="foo 1, 1"/&#62; &#60;out pos="1 8" name="foo" value="foo 1, 2"/&#62; &#60;out pos="1 8 27" name="foo" value="foo 2, 1"/&#62; &#60;out pos="1 8 27 64" name="foo" value="foo 2, 2"/&#62; &#60;out pos="1 8 27 64 125" name="foo" value="foo 3, 2"/&#62; &#60;/m&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;m&#62; &#60;out pos="1" name="foo" value="foo 1, 1"/&#62; &#60;out pos="1 8" name="foo" value="foo 1, 2"/&#62; &#60;out pos="1 8 27" name="foo" value="foo 2, 1"/&#62; &#60;out pos="1 8 27 64" name="foo" value="foo 2, 2"/&#62; &#60;out pos="1 8 27 64 125" name="foo" value="foo 3, 2"/&#62; &#60;/m&#62;</code></details> |
| position-0201 | ✅ | ✅ | ✅ | ✅ |  |
| position-0202 | ✅ | ✅ | ✅ | ✅ |  |
| position-0301 | ✅ | ✅ | ✅ | ✅ |  |
| position-0302 | ✅ | ✅ | ✅ | ✅ |  |
| position-0401 | ✅ | ✅ | ✅ | ✅ |  |
| position-0501 | ✅ | ✅ | ✅ | ✅ |  |
| position-0601 | ✅ | ✅ | ✅ | ✅ |  |
| position-0701 | ✅ | ✅ | ✅ | ✅ |  |
| position-0702 | ✅ | ✅ | ✅ | ✅ |  |
| position-0801 | ✅ | ✅ | ✅ | ✅ |  |
| position-0901 | ✅ | ✅ | ✅ | ✅ |  |
| position-0902 | ✅ | ✅ | ✅ | ✅ |  |
| position-1001 | ✅ | ✅ | ✅ | ✅ |  |
| position-1002 | ✅ | ✅ | ✅ | ✅ |  |
| position-1101 | ✅ | ✅ | ✅ | ✅ |  |
| position-1102 | ✅ | ✅ | ✅ | ✅ |  |
| position-1103 | ✅ | ✅ | ✅ | ✅ |  |
| position-1104 | ✅ | ✅ | ✅ | ✅ |  |
| position-1105 | ✅ | ✅ | ✅ | ✅ |  |
| position-1106 | ✅ | ✅ | ✅ | ✅ |  |
| position-1107 | ✅ | ✅ | ✅ | ✅ |  |
| position-1108 | ✅ | ✅ | ✅ | ✅ |  |
| position-1109 | ✅ | ✅ | ✅ | ✅ |  |
| position-1110 | ✅ | ✅ | ✅ | ✅ |  |
| position-1111 | ✅ | ✅ | ✅ | ✅ |  |
| position-1112 | ✅ | ✅ | ✅ | ✅ |  |
| position-1113 | ✅ | ✅ | ✅ | ✅ |  |
| position-1114 | ✅ | ✅ | ✅ | ✅ |  |
| position-1115 | ✅ | ✅ | ✅ | ✅ |  |
| position-1116 | ✅ | ✅ | ✅ | ✅ |  |
| position-1117 | ✅ | ✅ | ✅ | ✅ |  |
| position-1118 | ✅ | ✅ | ✅ | ✅ |  |
| position-1119 | ✅ | ✅ | ✅ | ✅ |  |
| position-1120 | ✅ | ✅ | ✅ | ✅ |  |
| position-1121 | ✅ | ✅ | ✅ | ✅ |  |
| position-1122 | ✅ | ✅ | ✅ | ✅ |  |
| position-1123 | ✅ | ✅ | ✅ | ✅ |  |
| position-1124 | ✅ | ✅ | ✅ | ✅ |  |
| position-1125 | ✅ | ✅ | ✅ | ✅ |  |
| position-1126 | ✅ | ✅ | ✅ | ✅ |  |
| position-1127 | ✅ | ✅ | ✅ | ✅ |  |
| position-1128 | ✅ | ✅ | ✅ | ✅ |  |
| position-1129 | ✅ | ✅ | ✅ | ✅ |  |
| position-1130 | ✅ | ✅ | ✅ | ✅ |  |
| position-1131 | ✅ | ✅ | ✅ | ✅ |  |
| position-1132 | ✅ | ✅ | ✅ | ✅ |  |
| position-1201 | ✅ | ✅ | ✅ | ✅ |  |
| position-1202 | ✅ | ✅ | ✅ | ✅ |  |
| position-1203 | ✅ | ✅ | ✅ | ✅ |  |
| position-1204 | ✅ | ✅ | ✅ | ✅ |  |
| position-1205 | ✅ | ✅ | ✅ | ✅ |  |
| position-1206 | ✅ | ✅ | ✅ | ✅ |  |
| position-1207 | ✅ | ✅ | ✅ | ✅ |  |
| position-1208 | ✅ | ✅ | ✅ | ✅ |  |
| position-1209 | ✅ | ✅ | ✅ | ✅ |  |
| position-1210 | ✅ | ✅ | ✅ | ✅ |  |
| position-1211 | ✅ | ✅ | ✅ | ✅ |  |
| position-1212 | ✅ | ✅ | ✅ | ✅ |  |
| position-1213 | ✅ | ✅ | ✅ | ✅ |  |
| position-1214 | ✅ | ✅ | ✅ | ✅ |  |
| position-1215 | ✅ | ✅ | ✅ | ✅ |  |
| position-1216 | ✅ | ✅ | ✅ | ✅ |  |
| position-1217 | ✅ | ✅ | ✅ | ✅ |  |
| position-1218 | ✅ | ✅ | ✅ | ✅ |  |
| position-1301 | ✅ | ✅ | ✅ | ✅ |  |
| position-1302 | ✅ | ✅ | ✅ | ✅ |  |
| position-1303 | ✅ | ✅ | ✅ | ✅ |  |
| position-1304 | ✅ | ✅ | ✅ | ✅ |  |
| position-1305 | ✅ | ✅ | ✅ | ✅ |  |
| position-1306 | ✅ | ✅ | ✅ | ✅ |  |
| position-1307 | ✅ | ✅ | ✅ | ✅ |  |
| position-1308 | ✅ | ✅ | ✅ | ✅ |  |
| position-1309 | ✅ | ✅ | ✅ | ✅ |  |
| position-1310 | ✅ | ✅ | ✅ | ✅ |  |
| position-1311 | ✅ | ✅ | ✅ | ✅ |  |
| position-1312 | ✅ | ✅ | ✅ | ✅ |  |
| position-1313 | ✅ | ✅ | ✅ | ✅ |  |
| position-1314 | ✅ | ✅ | ✅ | ✅ |  |
| position-1315 | ✅ | ✅ | ✅ | ✅ |  |
| position-1316 | ✅ | ✅ | ✅ | ✅ |  |
| position-1317 | ✅ | ✅ | ✅ | ✅ |  |
| position-1318 | ✅ | ✅ | ✅ | ✅ |  |
| position-1319 | ✅ | ✅ | ✅ | ✅ |  |
| position-1320 | ✅ | ✅ | ✅ | ✅ |  |
| position-1401 | ✅ | ✅ | ✅ | ✅ |  |
| position-1402 | ✅ | ✅ | ✅ | ✅ |  |
| position-1403 | ✅ | ✅ | ✅ | ✅ |  |
| position-1404 | ✅ | ✅ | ✅ | ✅ |  |
| position-1501 | ✅ | ✅ | ✅ | ✅ |  |
| position-1502 | ✅ | ✅ | ✅ | ✅ |  |
| position-1503 | ✅ | ✅ | ✅ | ✅ |  |
| position-1504 | ✅ | ✅ | ✅ | ✅ |  |
| position-1505 | ✅ | ✅ | ✅ | ✅ |  |
| position-1506 | ✅ | ✅ | ✅ | ✅ |  |
| position-1507 | ✅ | ✅ | ✅ | ✅ |  |
| position-1508 | ✅ | ✅ | ✅ | ✅ |  |
| position-1509 | ✅ | ✅ | ✅ | ✅ |  |
| position-1510 | ✅ | ✅ | ✅ | ✅ |  |
| position-1601 | ✅ | ✅ | ✅ | ✅ |  |
| position-1602 | ✅ | ✅ | ✅ | ✅ |  |
| position-1701 | ✅ | ✅ | ✅ | ✅ |  |
| position-1702 | ✅ | ✅ | ✅ | ✅ |  |
| position-1703 | ✅ | ✅ | ✅ | ✅ |  |
| position-1801 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE, indentation. exemplar "&#60;!DOCTYPE html&#62;&#60;html&#62;&#92;n &#60;body&#62;&#60;P&#62;1&#60;/P&#62;&#60;P&#62;2&#60;/P&#62;&#60;P&#62;3&#60;/P&#62;4&#60;/body&#62;&#92;n&#60;/html&#62;", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#92;n &#60;body&#62;&#92;n &#60;P&#62;1&#60;/P&#62;&#92;n &#60;P&#62;2&#60;/P&#62;&#92;n &#60;P&#62;3&#60;/P&#62;4&#60;/body&#62;&#92;n&#60;/html&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;body&#62;&#60;P&#62;1&#60;/P&#62;&#60;P&#62;2&#60;/P&#62;&#60;P&#62;3&#60;/P&#62;4&#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;html&#62; &#60;body&#62; &#60;P&#62;1&#60;/P&#62; &#60;P&#62;2&#60;/P&#62; &#60;P&#62;3&#60;/P&#62;4&#60;/body&#62; &#60;/html&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;body&#62; &#60;P&#62;1&#60;/P&#62; &#60;P&#62;2&#60;/P&#62; &#60;P&#62;3&#60;/P&#62;4&#60;/body&#62; &#60;/html&#62;</code></details> |
| position-1901 | ✅ | ✅ | ✅ | ✅ |  |
| position-2001 | ✅ | ✅ | ✅ | ✅ |  |
| position-2101 | ✅ | ✅ | ✅ | ✅ |  |
| position-2201 | ✅ | ✅ | ✅ | ✅ |  |
| position-2301 | ✅ | ✅ | ✅ | ✅ |  |
| position-2401 | ✅ | ✅ | ✅ | ✅ |  |
| position-2402 | ✅ | ✅ | ✅ | ✅ |  |
| position-2501 | ✅ | ✅ | ✅ | ✅ |  |
| position-2601 | ✅ | ✅ | ✅ | ✅ |  |
| position-2701 | ✅ | ✅ | ✅ | ✅ |  |
| position-2801 | ✅ | ✅ | ✅ | ✅ |  |
| position-2802 | ✅ | ✅ | ✅ | ✅ |  |
| position-2803 | ✅ | ✅ | ✅ | ✅ |  |
| position-2804 | ✅ | ✅ | ✅ | ✅ |  |
| position-2805 | ✅ | ✅ | ✅ | ✅ |  |
| position-2806 | ✅ | ✅ | ✅ | ✅ |  |
| position-2901 | ✅ | ✅ | ✅ | ✅ |  |
| position-2902 | ✅ | ✅ | ✅ | ✅ |  |
| position-2903 | ✅ | ✅ | ✅ | ✅ |  |
| position-3001 | ✅ | ✅ | ✅ | ✅ |  |
| position-3002 | ✅ | ✅ | ✅ | ✅ |  |
| position-3003 | ✅ | ✅ | ✅ | ✅ |  |
| position-3004 | ✅ | ✅ | ✅ | ✅ |  |
| position-3101 | ✅ | ✅ | ✅ | ✅ |  |
| position-3102 | ✅ | ✅ | ✅ | ✅ |  |
| position-3103 | ✅ | ✅ | ✅ | ✅ |  |
| position-3104 | ✅ | ✅ | ✅ | ✅ |  |
| position-3201 | ✅ | ✅ | ✅ | ✅ |  |
| position-3301 | ✅ | ✅ | ✅ | ✅ |  |
| position-3302 | ✅ | ✅ | ✅ | ✅ |  |
| position-3303 | ✅ | ✅ | ✅ | ✅ |  |
| position-3304 | ✅ | ✅ | ✅ | ✅ |  |
| position-3305 | ✅ | ✅ | ✅ | ✅ |  |
| position-3306 | ✅ | ✅ | ✅ | ✅ |  |
| position-3307 | ✅ | ✅ | ✅ | ✅ |  |
| position-3308 | ✅ | ✅ | ✅ | ✅ |  |
| position-3309 | ✅ | ✅ | ✅ | ✅ |  |
| position-3401 | ✅ | ✅ | ✅ | ✅ |  |
| position-3402 | ✅ | ✅ | ✅ | ✅ |  |
| position-3501 | ✅ | ✅ | ✅ | ✅ |  |
| position-3601 | ✅ | ✅ | ✅ | ✅ |  |
| position-3701 | ✅ | ✅ | ✅ | ✅ |  |
| position-3801 | ✅ | ✅ | ✅ | ✅ |  |
| position-3901 | ✅ | ✅ | ✅ | ✅ |  |
| position-4001 | ✅ | ✅ | ✅ | ✅ |  |
| position-4101 | ✅ | ✅ | ✅ | ✅ |  |
| position-4102 | ✅ | ✅ | ✅ | ✅ |  |
| position-4103 | ✅ | ✅ | ✅ | ✅ |  |
| position-4104 | ✅ | ✅ | ✅ | ✅ |  |
| position-4105 | ✅ | ✅ | ✅ | ✅ |  |
| position-4201 | ✅ | ✅ | ✅ | ✅ |  |
| position-4301 | ✅ | ✅ | ✅ | ✅ |  |
| position-4401 | ✅ | ✅ | ✅ | ✅ |  |
| position-4501 | ✅ | ✅ | ✅ | ✅ |  |
| position-4601 | ✅ | ✅ | ✅ | ✅ |  |
| position-4602 | ✅ | ✅ | ✅ | ✅ |  |
| position-4701 | ✅ | ✅ | ✅ | ✅ |  |
| position-4702 | ✅ | ✅ | ✅ | ✅ |  |
| position-4801 | ✅ | ✅ | ✅ | ✅ |  |
| position-4901 | ✅ | ✅ | ✅ | ✅ |  |
| position-5001 | ✅ | ✅ | ✅ | ✅ |  |
| position-5002 | ✅ | ✅ | ✅ | ✅ |  |
| position-5101 | ✅ | ✅ | ✅ | ✅ |  |
| position-5201 | ✅ | ✅ | ✅ | ✅ |  |
| position-5301 | ✅ | ✅ | ✅ | ✅ |  |
| position-5302 | ✅ | ✅ | ✅ | ✅ |  |
| position-5401 | ✅ | ✅ | ✅ | ✅ |  |
| position-5501 | ✅ | ✅ | ✅ | ✅ |  |
| position-5601 | ✅ | ✅ | ✅ | ✅ |  |
| position-5701 | ✅ | ✅ | ✅ | ✅ |  |
| position-5801 | ✅ | ✅ | ✅ | ✅ |  |
| position-5901 | ✅ | ✅ | ✅ | ✅ |  |
| position-5902 | ✅ | ✅ | ✅ | ✅ |  |
| position-5903 | ✅ | ✅ | ✅ | ✅ |  |
| position-6001 | ✅ | ✅ | ✅ | ✅ |  |
| position-6002 | ✅ | ✅ | ✅ | ✅ |  |
| position-6101 | ✅ | ✅ | ✅ | ✅ |  |
| position-6201 | ✅ | ✅ | ✅ | ✅ |  |
| position-6301 | ✅ | ✅ | ✅ | ✅ |  |
| position-6302 | ✅ | ✅ | ✅ | ✅ |  |
| position-6401 | ✅ | ✅ | ✅ | ✅ |  |
| position-6501 | ✅ | ✅ | ✅ | ✅ |  |
| position-6601 | ✅ | ✅ | ✅ | ✅ |  |
| position-6701 | ✅ | ✅ | ✅ | ✅ |  |
| position-6801 | ✅ | ✅ | ✅ | ✅ |  |
| position-6802 | ✅ | ✅ | ✅ | ✅ |  |
| position-6901 | ✅ | ✅ | ✅ | ✅ |  |
| position-7001 | ✅ | ✅ | ✅ | ✅ |  |
| position-7002 | ✅ | ✅ | ✅ | ✅ |  |
| position-7101 | ✅ | ✅ | ✅ | ✅ |  |
| position-7201 | ✅ | ✅ | ✅ | ✅ |  |
| position-7301 | ✅ | ✅ | ✅ | ✅ |  |
| position-7302 | ✅ | ✅ | ✅ | ✅ |  |
| position-7401 | ✅ | ✅ | ✅ | ✅ |  |
| position-7501 | ✅ | ✅ | ✅ | ✅ |  |
| position-7601 | ✅ | ✅ | ✅ | ✅ |  |
| position-7701 | ✅ | ✅ | ✅ | ✅ |  |
| position-7801 | ✅ | ✅ | ✅ | ✅ |  |
| position-7901 | ✅ | ✅ | ✅ | ✅ |  |
| position-8001 | ✅ | ✅ | ✅ | ✅ |  |
| position-8101 | ✅ | ✅ | ✅ | ✅ |  |
| position-8201 | ✅ | ✅ | ✅ | ✅ |  |
| position-8202 | ✅ | ✅ | ✅ | ✅ |  |
| position-8301 | ✅ | ✅ | ✅ | ✅ |  |

## resolve-uri

exemplar: 24 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 1 ❌ · 2 ⚪

24 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| resolve-uri-001 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-002 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-003 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-004 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-005 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-006 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-007 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-008 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-009 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-010 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-011 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-012 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-013 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-014 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-015 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-016 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODC0002 (Reference to unknown entity &#38;extElement; at line 10 column 18).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;resolve-uri/reluri18.xml&#60;/a&#62;&#60;a/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. FODC0002: Reference to unknown entity &#38;extElement; at line 10 column 18</details> |
| resolve-uri-017 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-018 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0002 (FORG0002: "##some.uri" is not a URI at line 12, column 8 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/resolve-uri/resolve-uri-018.xsl, at character 1 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0002<br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;a&#62;http://localhost/base/##some.uri&#60;/a&#62; &#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error FORG0002, got a result</details> |
| resolve-uri-019 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-020 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-021 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODC0002 (Reference to unknown entity &#38;extElement; at line 10 column 18).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;e&#62;resolve-uri/level1/element.xml&#60;/e&#62;&#60;p&#62;resolve-uri/level1/pi.xml&#60;/p&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FODC0002<br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. FODC0002: Reference to unknown entity &#38;extElement; at line 10 column 18</details> |
| resolve-uri-022 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-023 | ✅ | ✅ | ✅ | ✅ |  |
| resolve-uri-024 | ✅ | ✅ | ✅ | ✅ |  |

## root

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

10 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| root-0101 | ✅ | ✅ | ✅ | ✅ |  |
| root-0102 | ✅ | ✅ | ✅ | ✅ |  |
| root-0103 | ✅ | ✅ | ✅ | ✅ |  |
| root-0104 | ✅ | ✅ | ✅ | ✅ |  |
| root-0201 | ✅ | ✅ | ✅ | ✅ |  |
| root-0301 | ✅ | ✅ | ✅ | ✅ |  |
| root-0401 | ✅ | ✅ | ✅ | ✅ |  |
| root-0501 | ✅ | ✅ | ✅ | ✅ |  |
| root-0502 | ✅ | ✅ | ✅ | ✅ |  |
| root-0601 | ✅ | ✅ | ✅ | ✅ |  |

## snapshot

exemplar: 19 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 19 ✅ · 0 ❌ · 0 ⚪

19 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| snapshot-0101a | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0101b | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0101c | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0101d | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0101e | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0101f | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0102 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0102a | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0103 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0103a | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0104 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0105 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0106 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0107 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0108 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0109 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0110 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0111 | ✅ | ✅ | ✅ | ✅ |  |
| snapshot-0112 | ✅ | ✅ | ✅ | ✅ |  |

## stream-available

exemplar: 4 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 3 ✅ · 1 ❌ · 0 ⚪

4 tests, 1 with outputs that differ, and 2 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| stream-available-001 | ✅ | ✅ | ✅ | ✅ |  |
| stream-available-002 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;true&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;false&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;true&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;false&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ assert /out = "true" &#124; got &#60;out&#62;false&#60;/out&#62;</details> |
| stream-available-003 | ✅ | ✅ | ✅ | ✅ |  |
| stream-available-004 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects true for a file that is not well-formed after its first tag, but false is allowed when streaming it would fail. XSLT 3.0 §18.1.3: "If the function returns false, the caller can conclude that either one of the above conditions is not satisfied, or the processor detected some other condition that would prevent a call on xsl:source-document with streamable="yes" executing successfully" |
| stream-available-005 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects true for a file that is not well-formed after its first tag, but false is allowed when streaming it would fail. XSLT 3.0 §18.1.3: "If the function returns false, the caller can conclude that either one of the above conditions is not satisfied, or the processor detected some other condition that would prevent a call on xsl:source-document with streamable="yes" executing successfully" |
| stream-available-006 | ✅ | ✅ | ✅ | ✅ |  |

## system-property

exemplar: 23 ✅ · 0 ❌ · 1 ⚪<br>exemplar (async): 23 ✅ · 0 ❌ · 1 ⚪<br>Saxon-HE: 23 ✅ · 0 ❌ · 1 ⚪<br>Saxon-JS 2: 22 ✅ · 1 ❌ · 1 ⚪

27 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| system-property-001 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-002 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-003 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-004 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-005 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-006 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-007 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-008 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-009 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-010 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-011 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-012 | ⚪ | ⚪ | ⚪ | ⚪ | assert /out = 'yes' &#124; got &#60;out&#62;no&#60;/out&#62; |
| system-property-013 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-014a | ✅ | ✅ | ✅ | ✅ |  |
| system-property-014b | ➖ | ➖ | ➖ | ➖ | for a processor without dynamic&#95;evaluation |
| system-property-015 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-016 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-017 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-018 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-019 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-019a | ➖ | ➖ | ➖ | ➖ | for a processor without backwards&#95;compatibility |
| system-property-020 | ➖ | ➖ | ➖ | ➖ | for a processor without backwards&#95;compatibility |
| system-property-021 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-022 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE3160 (XTDE3160: There is no function system-property#1 at line 12, column 10 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/system-property/system-property-022.xsl). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE3160<br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;3.0&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XTDE3160, got a result</details> |
| system-property-023 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-024 | ✅ | ✅ | ✅ | ✅ |  |
| system-property-025 | ✅ | ✅ | ✅ | ✅ |  |

## transform

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 3 ⚪

9 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| transform-001 | ✅ | ✅ | ✅ | ✅ |  |
| transform-002 | ✅ | ✅ | ✅ | ✅ |  |
| transform-003 | ✅ | ✅ | ✅ | ✅ |  |
| transform-004 | ✅ | ✅ | ✅ | ✅ |  |
| transform-005 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FOXT0002 (A stylesheet must be supplied as an option to fn:transform(), by exactly one of 'stylesheet-location', 'stylesheet-node', 'stylesheet-text', 'package-location', 'package-node' or 'package-text').<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;in/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FOXT0002<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. FOXT0002: A stylesheet must be supplied as an option to fn:transform(), by exactly one of 'stylesheet-location', 'stylesheet-node', 'stylesheet-text', 'package-location', 'package-node' or 'package-text'</details> |
| transform-006 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FOXT0002 (A stylesheet must be supplied as an option to fn:transform(), by exactly one of 'stylesheet-location', 'stylesheet-node', 'stylesheet-text', 'package-location', 'package-node' or 'package-text').<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;in&#62;1.0.5&#60;/in&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error FOXT0002<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. FOXT0002: A stylesheet must be supplied as an option to fn:transform(), by exactly one of 'stylesheet-location', 'stylesheet-node', 'stylesheet-text', 'package-location', 'package-node' or 'package-text'</details> |
| transform-007 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XTDE0040 (XTDE0040: The template Q{}subsid is not public, and a run cannot start with it at line 11, column 13 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/transform/transform-007.xsl, at character 1 of the select attribute). Saxon-JS 2: error FOXT0002 (A stylesheet must be supplied as an option to fn:transform(), by exactly one of 'stylesheet-location', 'stylesheet-node', 'stylesheet-text', 'package-location', 'package-node' or 'package-text').<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XTDE0040<br><b>Saxon-JS 2</b>: error FOXT0002<br><b>Saxon-JS 2</b> ⚪ needs packages: Saxon-JS runs packages but its own compiler does not compile them. expected XTDE0040, got FOXT0002: A stylesheet must be supplied as an option to fn:transform(), by exactly one of 'stylesheet-location', 'stylesheet-node', 'stylesheet-text', 'package-location', 'package-node' or 'package-text'</details> |
| transform-008 | ✅ | ✅ | ✅ | ✅ |  |
| transform-009 | ✅ | ✅ | ✅ | ✅ |  |

## type-available

exemplar: 4 ✅ · 0 ❌ · 1 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 1 ⚪<br>Saxon-HE: 5 ✅ · 0 ❌ · 1 ⚪<br>Saxon-JS 2: 3 ✅ · 0 ❌ · 2 ⚪

7 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| type-available-0146 | ✅ | ✅ | ✅ | ✅ |  |
| type-available-0147 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "nknownType&#62;false&#60;/unknownType&#62;&#60;ENTITIES&#62;true&#60;/ENTITIES&#62;&#60;IDREFS&#62;true&#60;/IDREFS&#62;&#60;unknownType&#62;false&#60;/unknownType&#62;&#60;unknownType&#62;false&#60;/unknownType&#62;&#60;/out&#62;", Saxon-JS 2 "nknownType&#62;false&#60;/unknownType&#62;&#60;ENTITIES&#62;false&#60;/ENTITIES&#62;&#60;IDREFS&#62;false&#60;/IDREFS&#62;&#60;unknownType&#62;false&#60;/unknownType&#62;&#60;unknownType&#62;false&#60;/unknownType&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;&#60;integer&#62;true&#60;/integer&#62;&#60;string&#62;true&#60;/string&#62;&#60;date&#62;true&#60;/date&#62;&#60;time&#62;true&#60;/time&#62;&#60;dayTimeDuration&#62;true&#60;/dayTimeDuration&#62;&#60;yearMonthDuration&#62;true&#60;/yearMonthDuration&#62;&#60;untypedAtomic&#62;true&#60;/untypedAtomic&#62;&#60;anyType&#62;true&#60;/anyType&#62;&#60;untyped&#62;true&#60;/untyped&#62;&#60;int&#62;true&#60;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;&#60;integer&#62;true&#60;/integer&#62;&#60;string&#62;true&#60;/string&#62;&#60;date&#62;true&#60;/date&#62;&#60;time&#62;true&#60;/time&#62;&#60;dayTimeDuration&#62;true&#60;/dayTimeDuration&#62;&#60;yearMonthDuration&#62;true&#60;/yearMonthDuration&#62;&#60;untypedAtomic&#62;true&#60;/untypedAtomic&#62;&#60;anyType&#62;true&#60;/anyType&#62;&#60;untyped&#62;true&#60;/untyped&#62;&#60;int&#62;true&#60;…</code><br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. xml: got &#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;&#60;integer&#62;true&#60;/integer&#62;&#60;string&#62;true&#60;/string&#62;&#60;date&#62;true&#60;/date&#62;&#60;time&#62;true&#60;/time&#62;&#60;dayTimeDuration&#62;true&#60;/dayTimeDuration&#62;&#60;yearMonthDuration&#62;true&#60;/yearMonthDuration&#62;&#60;untypedAtomic&#62;true&#60;/untypedAtomic&#62;&#60;anyType&#62;true&#60;/anyType&#62;&#60;untyped&#62;true&#60;/untyped&#62;&#60;…</details> |
| type-available-0148 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| type-available-0149 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/type-available/type-available-0149.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/type-available/type-available-0149.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-available-0150 | ✅ | ✅ | ✅ | ✅ |  |
| type-available-0151 | ➖ | ➖ | ✅ | ➖ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without XSD&#95;1.1<br><b>exemplar (async)</b> ➖ for a processor without XSD&#95;1.1<br><b>Saxon-JS 2</b> ➖ for a processor without XSD&#95;1.1</details> |
| type-available-0151a | ✅ | ✅ | ✅ | ✅ |  |

## unparsed-entity-uri

exemplar: 12 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 12 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 12 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 12 ⚪

12 tests, 12 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| unparsed-entity-01 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out actual=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/gra", Saxon-HE "&#60;out actual=&#92;"data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/grafi"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out actual="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/grafix/OpenHatch.gif"&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out actual="data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/grafix/OpenHatch.gif"&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out actual=""&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/a = 'true' &#124; got &#60;out actual=""&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</details> |
| unparsed-entity-02 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;true&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;false&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;true&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;false&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;out&#62;false&#60;/out&#62; &#124; want &#60;out&#62;true&#60;/out&#62;</details> |
| unparsed-entity-03 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/a = 'true' &#124; got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</details> |
| unparsed-entity-04 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;true&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;false&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;true&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;false&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;out&#62;false&#60;/out&#62; &#124; want &#60;out&#62;true&#60;/out&#62;</details> |
| unparsed-entity-05 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/a = 'true' &#124; got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</details> |
| unparsed-entity-06 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/a = 'true' &#124; got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</details> |
| unparsed-entity-07 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/a = 'true' &#124; got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</details> |
| unparsed-entity-08 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d&#62;-//Textuality//TEXT standard boilerplate//EN&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/a = 'true' &#124; got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;b/&#62;&#60;c&#62;false&#60;/c&#62;&#60;d/&#62;&#60;/out&#62;</details> |
| unparsed-entity-09 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;in&#62;true&#60;/in&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;in&#62;false&#60;/in&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;in&#62;true&#60;/in&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;in&#62;false&#60;/in&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/in = 'true' &#124; got &#60;out&#62;&#60;in&#62;false&#60;/in&#62;&#60;/out&#62;</details> |
| unparsed-entity-10 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;in&#62;true&#60;/in&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;in&#62;false&#60;/in&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;in&#62;true&#60;/in&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;in&#62;false&#60;/in&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out/in = 'true' &#124; got &#60;out&#62;&#60;in&#62;false&#60;/in&#62;&#60;/out&#62;</details> |
| unparsed-entity-11 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "s:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;true&#60;/out&#62;", Saxon-JS 2 "s:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;false&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;true&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;false&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert /out = 'true' &#124; got &#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;false&#60;/out&#62;</details> |
| unparsed-entity-50 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the case or layout of the DOCTYPE, indentation. exemplar "&#60;!DOCTYPE html&#62;&#60;html&#62;&#92;n &#60;title&#62;Entity Resolution Compliance Test&#60;/title&#62;&#92;n &#60;body style=&#92;"display:block;&#92;"&#62;&#92;n &#60;div style=&#92;"display:block;&#92;"&#62;&#92;n &#60;div style=&#92;"disp", Saxon-HE "&#60;!DOCTYPE HTML&#62;&#60;html&#62;&#92;n &#60;title&#62;Entity Resolution Compliance Test&#60;/title&#62;&#92;n &#60;body style=&#92;"display:block;&#92;"&#62;&#92;n &#60;div style=&#92;"display:block;&#92;"&#62;&#92;n &#60;div styl"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;title&#62;Entity Resolution Compliance Test&#60;/title&#62; &#60;body style="display:block;"&#62; &#60;div style="display:block;"&#62; &#60;div style="display:block;font-size: 150%;margin-bottom:12px;"&#62;Test Entity Resolution Compliance&#60;/div&#62; &#60;div style="display:block;margin-bottom:6px;"&#62;Extensible Markup Lan…</code><br><b>Saxon-HE</b>: result <code>&#60;!DOCTYPE HTML&#62;&#60;html&#62; &#60;title&#62;Entity Resolution Compliance Test&#60;/title&#62; &#60;body style="display:block;"&#62; &#60;div style="display:block;"&#62; &#60;div style="display:block;font-size: 150%;margin-bottom:12px;"&#62;Test Entity Resolution Compliance&#60;/div&#62; &#60;div style="display:block;margin-bottom:6px;"&#62;Extensible Markup Lan…</code><br><b>Saxon-JS 2</b>: result <code>&#60;!DOCTYPE html&#62;&#60;html&#62; &#60;title&#62;Entity Resolution Compliance Test&#60;/title&#62; &#60;body style="display:block;"&#62; &#60;div style="display:block;"&#62; &#60;div style="display:block;font-size: 150%;margin-bottom:12px;"&#62;Test Entity Resolution Compliance&#60;/div&#62; &#60;div style="display:block;margin-bottom:6px;"&#62;Extensible Markup Lan…</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. assert //img/@src="images&#92;epub&#92;dgr-en-08sdexample06-a.jpg" &#124; got &#60;html&#62;&#60;title&#62;Entity Resolution Compliance Test&#60;/title&#62;&#60;body style="display:block;"&#62;&#60;div style="display:block;"&#62; &#60;div style="display:block;font-size: 150%;margin-bottom:12px;"&#62;Test Entity Resolution Compliance&#60;/div&#62; &#60;div style="display:…</details> |

## unparsed-text

exemplar: 4 ✅ · 0 ❌ · 2 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 2 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 0 ❌ · 2 ⚪

6 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| unparsed-text-17 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-18 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-19 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-2001 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-2002 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: error FOUT1170 (FOUT1170: No resolver supplies https://www.w3.org/Consortium/mission.html at line 12, column 12 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/unparsed-text/unparsed-text-2002.xsl, at character 10 of the select attribute). Saxon-HE: result.<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs available&#95;documents https://www.w3.org/Consortium/mission.html; needs available&#95;documents https://www.w3.org/TR/1999/WD-font-19990902<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOUT1170<br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;utf-8&#62;false&#60;/utf-8&#62;&#60;iso-8859-1&#62;true&#60;/iso-8859-1&#62;&#60;/out&#62;</code><br><b>exemplar</b> ⚪ needs available&#95;documents https://www.w3.org/Consortium/mission.html; needs available&#95;documents https://www.w3.org/TR/1999/WD-font-19990902. FOUT1170: No resolver supplies https://www.w3.org/Consortium/mission.html at line 12, column 12 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/unparsed-text/unparsed-text-2002.xsl, at character 10 of …<br><b>exemplar (async)</b> ⚪ needs available&#95;documents https://www.w3.org/Consortium/mission.html; needs available&#95;documents https://www.w3.org/TR/1999/WD-font-19990902. FOUT1170: No resolver supplies https://www.w3.org/Consortium/mission.html at line 12, column 12 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/unparsed-text/unparsed-text-2002.xsl, at character 10 of …<br><b>Saxon-JS 2</b> ⚪ needs unparsed&#95;text&#95;encoding iso-8859-1; needs available&#95;documents https://www.w3.org/Consortium/mission.html; needs available&#95;documents https://www.w3.org/TR/1999/WD-font-19990902. FOUT1170: Cannot retrieve unparsed-text https://www.w3.org/Consortium/mission.html XError:Cannot read file https://www.w3.org/Consortium/mission.html - Synchronous access to non-file resources is not allowed; code:FODC0002</details> |
| unparsed-text-2003 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62;"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs available&#95;documents http://www.w3.org/Consortium/mission.html<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62;</code><br><b>exemplar</b> ⚪ needs available&#95;documents http://www.w3.org/Consortium/mission.html. xml: got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62;<br><b>exemplar (async)</b> ⚪ needs available&#95;documents http://www.w3.org/Consortium/mission.html. xml: got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62;<br><b>Saxon-JS 2</b> ⚪ needs available&#95;documents http://www.w3.org/Consortium/mission.html. xml: got &#60;out&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;true&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;a&#62;false&#60;/a&#62;&#60;/out&#62;</details> |

## unparsed-text-lines

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 0 ⚪

6 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| unparsed-text-lines-001 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-lines-002 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-lines-003 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-lines-004 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-lines-005 | ✅ | ✅ | ✅ | ✅ |  |
| unparsed-text-lines-006 | ✅ | ✅ | ✅ | ✅ |  |

## xml-to-json

exemplar: 150 ✅ · 0 ❌ · 3 ⚪<br>exemplar (async): 150 ✅ · 0 ❌ · 3 ⚪<br>Saxon-HE: 153 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 150 ✅ · 0 ❌ · 3 ⚪

153 tests, 28 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xml-to-json-A001 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A002 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A003 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A004 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A005 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A006 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A007 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A008 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A009 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A010 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A011 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A012 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A013 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A014 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A015 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A016 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A017 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A018 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A019 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-001 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-002 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-003 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-004 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-005 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-006 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-007 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-008 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-009 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-010 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-011 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-012 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-013 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-014 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-015 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-016 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-017 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-018 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-A2-019 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B001 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B002 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B003 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B004 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B005 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B006 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t007&#62;&#91;&#93;&#60;/t007&#62;", Saxon-HE "&#60;t007&#62;&#92;n &#91; &#93;&#60;/t007&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t007&#62;&#91;&#93;&#60;/t007&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t007&#62; &#91; &#93;&#60;/t007&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t007&#62;&#91; &#93;&#60;/t007&#62;</code></details> |
| xml-to-json-B008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t008&#62;&#91;&#92;n 34&#92;n&#93;&#60;/t008&#62;", Saxon-HE "&#60;t008&#62;&#92;n &#91; 34 &#93;&#60;/t008&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t008&#62;&#91; 34 &#93;&#60;/t008&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t008&#62; &#91; 34 &#93;&#60;/t008&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t008&#62;&#91; 34&#93;&#60;/t008&#62;</code></details> |
| xml-to-json-B009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t009&#62;&#91;&#92;n true,&#92;n false&#92;n&#93;&#60;/t009&#62;", Saxon-HE "&#60;t009&#62;&#92;n &#91; true,&#92;n false &#93;&#60;/t009&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t009&#62;&#91; true, false &#93;&#60;/t009&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t009&#62; &#91; true, false &#93;&#60;/t009&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t009&#62;&#91; true, false&#93;&#60;/t009&#62;</code></details> |
| xml-to-json-B010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t010&#62;&#91;&#92;n &#92;"A&#92;",&#92;n &#92;"B&#92;",&#92;n &#92;"C&#92;",&#92;n &#92;"D&#92;",&#92;n &#92;"E&#92;"&#92;n&#93;&#60;/t010&#62;", Saxon-HE "&#60;t010&#62;&#92;n &#91; &#92;"A&#92;",&#92;n &#92;"B&#92;",&#92;n &#92;"C&#92;",&#92;n &#92;"D&#92;",&#92;n &#92;"E&#92;" &#93;&#60;/t010&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t010&#62;&#91; "A", "B", "C", "D", "E" &#93;&#60;/t010&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t010&#62; &#91; "A", "B", "C", "D", "E" &#93;&#60;/t010&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t010&#62;&#91; "A", "B", "C", "D", "E"&#93;&#60;/t010&#62;</code></details> |
| xml-to-json-B011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t011&#62;{}&#60;/t011&#62;", Saxon-HE "&#60;t011&#62;&#92;n { }&#60;/t011&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t011&#62;{}&#60;/t011&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t011&#62; { }&#60;/t011&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t011&#62;{ }&#60;/t011&#62;</code></details> |
| xml-to-json-B012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t012&#62;{&#92;n &#92;"A&#92;": true&#92;n}&#60;/t012&#62;", Saxon-HE "&#60;t012&#62;&#92;n { &#92;"A&#92;" : true }&#60;/t012&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t012&#62;{ "A": true }&#60;/t012&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t012&#62; { "A" : true }&#60;/t012&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t012&#62;{ "A":true }&#60;/t012&#62;</code></details> |
| xml-to-json-B013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t013&#62;{&#92;n &#92;"A&#92;": 1,&#92;n &#92;"B&#92;": 2,&#92;n &#92;"C&#92;": 3,&#92;n &#92;"D&#92;": 4,&#92;n &#92;"E&#92;": 5&#92;n}&#60;/t013&#62;", Saxon-HE "&#60;t013&#62;&#92;n { &#92;"A&#92;" : 1,&#92;n &#92;"B&#92;" : 2,&#92;n &#92;"C&#92;" : 3,&#92;n &#92;"D&#92;" : 4,&#92;n &#92;"E&#92;" : 5 }&#60;/t013&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t013&#62;{ "A": 1, "B": 2, "C": 3, "D": 4, "E": 5 }&#60;/t013&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t013&#62; { "A" : 1, "B" : 2, "C" : 3, "D" : 4, "E" : 5 }&#60;/t013&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t013&#62;{ "A":1, "B":2, "C":3, "D":4, "E":5 }&#60;/t013&#62;</code></details> |
| xml-to-json-B014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t014&#62;{&#92;n &#92;"A&#92;": &#91;&#92;n 1,&#92;n 2&#92;n &#93;,&#92;n &#92;"B&#92;": &#91;&#92;n true,&#92;n false&#92;n &#93;,&#92;n &#92;"C&#92;": &#91;&#92;n &#92;"Paris&#92;",&#92;n &#92;"London&#92;",&#92;n &#92;"Berlin&#92;"&#92;n &#93;,&#92;n &#92;"D&#92;": &#91;&#92;n 1,&#92;n true,&#92;n &#92;"on&#92;"&#92;n ", Saxon-HE "&#60;t014&#62;&#92;n { &#92;"A&#92;" : &#92;n &#91; 1,&#92;n 2 &#93;,&#92;n &#92;"B&#92;" : &#92;n &#91; true,&#92;n false &#93;,&#92;n &#92;"C&#92;" : &#92;n &#91; &#92;"Paris&#92;",&#92;n &#92;"London&#92;",&#92;n &#92;"Berlin&#92;" &#93;,&#92;n &#92;"D&#92;" : &#92;n &#91; 1,&#92;n true,&#92;n &#92;"on&#92;" &#93;,&#92;n &#92;"E&#92;" : &#92;n "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t014&#62;{ "A": &#91; 1, 2 &#93;, "B": &#91; true, false &#93;, "C": &#91; "Paris", "London", "Berlin" &#93;, "D": &#91; 1, true, "on" &#93;, "E": &#91; null, null &#93; }&#60;/t014&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t014&#62; { "A" : &#91; 1, 2 &#93;, "B" : &#91; true, false &#93;, "C" : &#91; "Paris", "London", "Berlin" &#93;, "D" : &#91; 1, true, "on" &#93;, "E" : &#91; null, null &#93; }&#60;/t014&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t014&#62;{ "A":&#91; 1, 2&#93;, "B":&#91; true, false&#93;, "C":&#91; "Paris", "London", "Berlin"&#93;, "D":&#91; 1, true, "on"&#93;, "E":&#91; null, null&#93; }&#60;/t014&#62;</code></details> |
| xml-to-json-B015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t015&#62;&#91;&#92;n &#91;&#93;,&#92;n 1&#92;n&#93;&#60;/t015&#62;", Saxon-HE "&#60;t015&#62;&#92;n &#91; &#92;n &#91; &#93;,&#92;n 1 &#93;&#60;/t015&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t015&#62;&#91; &#91;&#93;, 1 &#93;&#60;/t015&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t015&#62; &#91; &#91; &#93;, 1 &#93;&#60;/t015&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t015&#62;&#91; &#91; &#93;, 1&#93;&#60;/t015&#62;</code></details> |
| xml-to-json-B016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t016&#62;&#91;&#92;n {},&#92;n 1&#92;n&#93;&#60;/t016&#62;", Saxon-HE "&#60;t016&#62;&#92;n &#91; &#92;n { },&#92;n 1 &#93;&#60;/t016&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t016&#62;&#91; {}, 1 &#93;&#60;/t016&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t016&#62; &#91; { }, 1 &#93;&#60;/t016&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t016&#62;&#91; { }, 1&#93;&#60;/t016&#62;</code></details> |
| xml-to-json-B017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t017&#62;{&#92;n &#92;"A&#92;": {},&#92;n &#92;"B&#92;": 1&#92;n}&#60;/t017&#62;", Saxon-HE "&#60;t017&#62;&#92;n { &#92;"A&#92;" : &#92;n { },&#92;n &#92;"B&#92;" : 1 }&#60;/t017&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t017&#62;{ "A": {}, "B": 1 }&#60;/t017&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t017&#62; { "A" : { }, "B" : 1 }&#60;/t017&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t017&#62;{ "A":{ }, "B":1 }&#60;/t017&#62;</code></details> |
| xml-to-json-B018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t018&#62;{&#92;n &#92;"A&#92;": &#91;&#93;,&#92;n &#92;"B&#92;": 1&#92;n}&#60;/t018&#62;", Saxon-HE "&#60;t018&#62;&#92;n { &#92;"A&#92;" : &#92;n &#91; &#93;,&#92;n &#92;"B&#92;" : 1 }&#60;/t018&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t018&#62;{ "A": &#91;&#93;, "B": 1 }&#60;/t018&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t018&#62; { "A" : &#91; &#93;, "B" : 1 }&#60;/t018&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t018&#62;{ "A":&#91; &#93;, "B":1 }&#60;/t018&#62;</code></details> |
| xml-to-json-B2-001 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B2-002 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B2-003 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B2-004 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B2-005 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B2-006 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-B2-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t007&#62;&#91;&#93;&#60;/t007&#62;", Saxon-HE "&#60;t007&#62;&#92;n &#91; &#93;&#60;/t007&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t007&#62;&#91;&#93;&#60;/t007&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t007&#62; &#91; &#93;&#60;/t007&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t007&#62;&#91; &#93;&#60;/t007&#62;</code></details> |
| xml-to-json-B2-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t008&#62;&#91;&#92;n 34&#92;n&#93;&#60;/t008&#62;", Saxon-HE "&#60;t008&#62;&#92;n &#91; 34 &#93;&#60;/t008&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t008&#62;&#91; 34 &#93;&#60;/t008&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t008&#62; &#91; 34 &#93;&#60;/t008&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t008&#62;&#91; 34&#93;&#60;/t008&#62;</code></details> |
| xml-to-json-B2-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t009&#62;&#91;&#92;n true,&#92;n false&#92;n&#93;&#60;/t009&#62;", Saxon-HE "&#60;t009&#62;&#92;n &#91; true,&#92;n false &#93;&#60;/t009&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t009&#62;&#91; true, false &#93;&#60;/t009&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t009&#62; &#91; true, false &#93;&#60;/t009&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t009&#62;&#91; true, false&#93;&#60;/t009&#62;</code></details> |
| xml-to-json-B2-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t010&#62;&#91;&#92;n &#92;"A&#92;",&#92;n &#92;"B&#92;",&#92;n &#92;"C&#92;",&#92;n &#92;"D&#92;",&#92;n &#92;"E&#92;"&#92;n&#93;&#60;/t010&#62;", Saxon-HE "&#60;t010&#62;&#92;n &#91; &#92;"A&#92;",&#92;n &#92;"B&#92;",&#92;n &#92;"C&#92;",&#92;n &#92;"D&#92;",&#92;n &#92;"E&#92;" &#93;&#60;/t010&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t010&#62;&#91; "A", "B", "C", "D", "E" &#93;&#60;/t010&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t010&#62; &#91; "A", "B", "C", "D", "E" &#93;&#60;/t010&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t010&#62;&#91; "A", "B", "C", "D", "E"&#93;&#60;/t010&#62;</code></details> |
| xml-to-json-B2-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t011&#62;{}&#60;/t011&#62;", Saxon-HE "&#60;t011&#62;&#92;n { }&#60;/t011&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t011&#62;{}&#60;/t011&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t011&#62; { }&#60;/t011&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t011&#62;{ }&#60;/t011&#62;</code></details> |
| xml-to-json-B2-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t012&#62;{&#92;n &#92;"A&#92;": true&#92;n}&#60;/t012&#62;", Saxon-HE "&#60;t012&#62;&#92;n { &#92;"A&#92;" : true }&#60;/t012&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t012&#62;{ "A": true }&#60;/t012&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t012&#62; { "A" : true }&#60;/t012&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t012&#62;{ "A":true }&#60;/t012&#62;</code></details> |
| xml-to-json-B2-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t013&#62;{&#92;n &#92;"A&#92;": 1,&#92;n &#92;"B&#92;": 2,&#92;n &#92;"C&#92;": 3,&#92;n &#92;"D&#92;": 4,&#92;n &#92;"E&#92;": 5&#92;n}&#60;/t013&#62;", Saxon-HE "&#60;t013&#62;&#92;n { &#92;"A&#92;" : 1,&#92;n &#92;"B&#92;" : 2,&#92;n &#92;"C&#92;" : 3,&#92;n &#92;"D&#92;" : 4,&#92;n &#92;"E&#92;" : 5 }&#60;/t013&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t013&#62;{ "A": 1, "B": 2, "C": 3, "D": 4, "E": 5 }&#60;/t013&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t013&#62; { "A" : 1, "B" : 2, "C" : 3, "D" : 4, "E" : 5 }&#60;/t013&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t013&#62;{ "A":1, "B":2, "C":3, "D":4, "E":5 }&#60;/t013&#62;</code></details> |
| xml-to-json-B2-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t014&#62;{&#92;n &#92;"A&#92;": &#91;&#92;n 1,&#92;n 2&#92;n &#93;,&#92;n &#92;"B&#92;": &#91;&#92;n true,&#92;n false&#92;n &#93;,&#92;n &#92;"C&#92;": &#91;&#92;n &#92;"Paris&#92;",&#92;n &#92;"London&#92;",&#92;n &#92;"Berlin&#92;"&#92;n &#93;,&#92;n &#92;"D&#92;": &#91;&#92;n 1,&#92;n true,&#92;n &#92;"on&#92;"&#92;n ", Saxon-HE "&#60;t014&#62;&#92;n { &#92;"A&#92;" : &#92;n &#91; 1,&#92;n 2 &#93;,&#92;n &#92;"B&#92;" : &#92;n &#91; true,&#92;n false &#93;,&#92;n &#92;"C&#92;" : &#92;n &#91; &#92;"Paris&#92;",&#92;n &#92;"London&#92;",&#92;n &#92;"Berlin&#92;" &#93;,&#92;n &#92;"D&#92;" : &#92;n &#91; 1,&#92;n true,&#92;n &#92;"on&#92;" &#93;,&#92;n &#92;"E&#92;" : &#92;n "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t014&#62;{ "A": &#91; 1, 2 &#93;, "B": &#91; true, false &#93;, "C": &#91; "Paris", "London", "Berlin" &#93;, "D": &#91; 1, true, "on" &#93;, "E": &#91; null, null &#93; }&#60;/t014&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t014&#62; { "A" : &#91; 1, 2 &#93;, "B" : &#91; true, false &#93;, "C" : &#91; "Paris", "London", "Berlin" &#93;, "D" : &#91; 1, true, "on" &#93;, "E" : &#91; null, null &#93; }&#60;/t014&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t014&#62;{ "A":&#91; 1, 2&#93;, "B":&#91; true, false&#93;, "C":&#91; "Paris", "London", "Berlin"&#93;, "D":&#91; 1, true, "on"&#93;, "E":&#91; null, null&#93; }&#60;/t014&#62;</code></details> |
| xml-to-json-B2-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t015&#62;&#91;&#92;n &#91;&#93;,&#92;n 1&#92;n&#93;&#60;/t015&#62;", Saxon-HE "&#60;t015&#62;&#92;n &#91; &#92;n &#91; &#93;,&#92;n 1 &#93;&#60;/t015&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t015&#62;&#91; &#91;&#93;, 1 &#93;&#60;/t015&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t015&#62; &#91; &#91; &#93;, 1 &#93;&#60;/t015&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t015&#62;&#91; &#91; &#93;, 1&#93;&#60;/t015&#62;</code></details> |
| xml-to-json-B2-016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t016&#62;&#91;&#92;n {},&#92;n 1&#92;n&#93;&#60;/t016&#62;", Saxon-HE "&#60;t016&#62;&#92;n &#91; &#92;n { },&#92;n 1 &#93;&#60;/t016&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t016&#62;&#91; {}, 1 &#93;&#60;/t016&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t016&#62; &#91; { }, 1 &#93;&#60;/t016&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t016&#62;&#91; { }, 1&#93;&#60;/t016&#62;</code></details> |
| xml-to-json-B2-017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t017&#62;{&#92;n &#92;"A&#92;": {},&#92;n &#92;"B&#92;": 1&#92;n}&#60;/t017&#62;", Saxon-HE "&#60;t017&#62;&#92;n { &#92;"A&#92;" : &#92;n { },&#92;n &#92;"B&#92;" : 1 }&#60;/t017&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t017&#62;{ "A": {}, "B": 1 }&#60;/t017&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t017&#62; { "A" : { }, "B" : 1 }&#60;/t017&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t017&#62;{ "A":{ }, "B":1 }&#60;/t017&#62;</code></details> |
| xml-to-json-B2-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;t018&#62;{&#92;n &#92;"A&#92;": &#91;&#93;,&#92;n &#92;"B&#92;": 1&#92;n}&#60;/t018&#62;", Saxon-HE "&#60;t018&#62;&#92;n { &#92;"A&#92;" : &#92;n &#91; &#93;,&#92;n &#92;"B&#92;" : 1 }&#60;/t018&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;t018&#62;{ "A": &#91;&#93;, "B": 1 }&#60;/t018&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;t018&#62; { "A" : &#91; &#93;, "B" : 1 }&#60;/t018&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;t018&#62;{ "A":&#91; &#93;, "B":1 }&#60;/t018&#62;</code></details> |
| xml-to-json-C001 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C002 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C003 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C004 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C005 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C006 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C007 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C008 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C009 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C010 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C011 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C012 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C013 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C014 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C015 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C016 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C017 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C018 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C019 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C020 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C021 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C022 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C023 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C024 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C100 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C101 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C102 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C103 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-C104 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: "2" is not a valid xs:boolean at line 155, column 15 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-C.xsl, at character 1 of the select attribute). Saxon-JS 2: error XPTY0004 (Invalid option: indent: must be boolean).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPTY0004</details> |
| xml-to-json-D001 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D002 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D003 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D004 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D005 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D006 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D007 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D008 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D009 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D010 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D011 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D012 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D013 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D014 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D015 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: error FOCH0001 (FOCH0001: 8 is not a valid XML character at line 17, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute). Saxon-HE: result.<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOCH0001<br><b>Saxon-HE</b>: result <code>&#60;t&#62;"-&#92;b-"&#60;/t&#62;</code><br><b>exemplar</b> ⚪ needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. FOCH0001: 8 is not a valid XML character at line 17, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute<br><b>exemplar (async)</b> ⚪ needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. FOCH0001: 8 is not a valid XML character at line 17, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. FOCH0001: Invalid XML character 0x8</details> |
| xml-to-json-D016 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D017 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: error FOCH0001 (FOCH0001: 7 is not a valid XML character at line 23, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute). Saxon-HE: result.<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOCH0001<br><b>Saxon-HE</b>: result <code>&#60;t&#62;"-&#92;u0007-"&#60;/t&#62;</code><br><b>exemplar</b> ⚪ needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. FOCH0001: 7 is not a valid XML character at line 23, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute<br><b>exemplar (async)</b> ⚪ needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. FOCH0001: 7 is not a valid XML character at line 23, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. FOCH0001: Invalid XML character 0x7</details> |
| xml-to-json-D018 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: error FOCH0001 (FOCH0001: 12 is not a valid XML character at line 29, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute). Saxon-HE: result.<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOCH0001<br><b>Saxon-HE</b>: result <code>&#60;t&#62;"-&#92;f-"&#60;/t&#62;</code><br><b>exemplar</b> ⚪ needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. FOCH0001: 12 is not a valid XML character at line 29, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute<br><b>exemplar (async)</b> ⚪ needs XML&#95;1.1: Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written. FOCH0001: 12 is not a valid XML character at line 29, column 56 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/fn/xml-to-json/xml-to-json-D2.xsl, at character 1 of the select attribute<br><b>Saxon-JS 2</b> ⚪ needs XML&#95;1.1: Saxon-JS's serializer does not write XML 1.1. FOCH0001: Invalid XML character 0xc</details> |
| xml-to-json-D019 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D101 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D102 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D103 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D104 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D201 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D202 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D203 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D204 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D205 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D206 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D301 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D302 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D303 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D401 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D402 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D403 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D404 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D405 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D406 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D407 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D501 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D502 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D503 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D504 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D505 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D506 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D507 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D508 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D509 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D510 | ✅ | ✅ | ✅ | ✅ |  |
| xml-to-json-D511 | ✅ | ✅ | ✅ | ✅ |  |
