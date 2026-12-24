# XPath conformance: Array functions

[Conformance](../index.md) › [XPath](../qt3.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [array-append](#array-append) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-filter](#array-filter) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-flatten](#array-flatten) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-fold-left](#array-fold-left) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-fold-right](#array-fold-right) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-for-each](#array-for-each) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-for-each-pair](#array-for-each-pair) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-get](#array-get) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-head](#array-head) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-insert-before](#array-insert-before) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-join](#array-join) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-put](#array-put) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-remove](#array-remove) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-reverse](#array-reverse) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-size](#array-size) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-sort](#array-sort) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-subarray](#array-subarray) | 16 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-tail](#array-tail) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 181 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |

## array-append

exemplar: 8 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 8 ✅ · 0 ❌ · 0 ⚪

8 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-append-101 | ✅ | ✅ | ✅ | ✅ |  |
| array-append-102 | ✅ | ✅ | ✅ | ✅ |  |
| array-append-103 | ✅ | ✅ | ✅ | ✅ |  |
| array-append-104 | ✅ | ✅ | ✅ | ✅ |  |
| array-append-105 | ✅ | ✅ | ✅ | ✅ |  |
| array-append-106 | ✅ | ✅ | ✅ | ✅ |  |
| array-append-107 | ✅ | ✅ | ✅ | ✅ |  |
| array-append-108 | ✅ | ✅ | ✅ | ✅ |  |

## array-filter

exemplar: 12 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 12 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 12 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 12 ✅ · 0 ❌ · 0 ⚪

12 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-filter-001 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-004 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-005 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-006 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-007 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-008 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-009 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-010 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-011 | ✅ | ✅ | ✅ | ✅ |  |
| array-filter-012 | ✅ | ✅ | ✅ | ✅ |  |

## array-flatten

exemplar: 7 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 7 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 7 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 7 ✅ · 0 ❌ · 0 ⚪

10 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-flatten-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4&#92;n6&#92;n5&#92;n3", Saxon-JS 2 "1 4 6 5 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4 6 5 3</code><br><b>Saxon-JS 2</b>: result <code>1 4 6 5 3</code></details> |
| array-flatten-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-flatten-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-flatten-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4&#92;n6&#92;n9", Saxon-JS 2 "1 4 6 9"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4 6 9</code><br><b>Saxon-JS 2</b>: result <code>1 4 6 9</code></details> |
| array-flatten-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4&#92;n6&#92;n9", Saxon-JS 2 "1 4 6 9"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4 6 9</code><br><b>Saxon-JS 2</b>: result <code>1 4 6 9</code></details> |
| array-flatten-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "map{}&#92;nmap{1:2}&#92;nmap{1:2,2:3}", Saxon-JS 2 "map{} map{1:2} map{1:2,2:3}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{} map{1:2} map{1:2,2:3}</code><br><b>Saxon-JS 2</b>: result <code>map{} map{1:2} map{1:2,2:3}</code></details> |
| array-flatten-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "map{}&#92;nmap{1:&#91;2,3&#93;}&#92;nmap{1:&#91;2&#93;,2:&#91;3&#93;}", Saxon-JS 2 "map{} map{1:&#91;2,3&#93;} map{1:&#91;2&#93;,2:&#91;3&#93;}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{} map{1:&#91;2,3&#93;} map{1:&#91;2&#93;,2:&#91;3&#93;}</code><br><b>Saxon-JS 2</b>: result <code>map{} map{1:&#91;2,3&#93;} map{1:&#91;2&#93;,2:&#91;3&#93;}</code></details> |
| array-flatten-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-flatten-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-flatten-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## array-fold-left

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-fold-left-101 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-102 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-103 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-104 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-105 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-107 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-108 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-109 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-left-110 | ✅ | ✅ | ✅ | ✅ |  |

## array-fold-right

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

10 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-fold-right-001 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-004 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-005 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-006 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-007 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-008 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-009 | ✅ | ✅ | ✅ | ✅ |  |
| array-fold-right-010 | ✅ | ✅ | ✅ | ✅ |  |

## array-for-each

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-for-each-001 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-004 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-005 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-006 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-007 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-008 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-009 | ✅ | ✅ | ✅ | ✅ |  |

## array-for-each-pair

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-for-each-pair-301 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-302 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-303 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-304 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-305 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-306 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-307 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-308 | ✅ | ✅ | ✅ | ✅ |  |
| array-for-each-pair-309 | ✅ | ✅ | ✅ | ✅ |  |

## array-get

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

10 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-get-001 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-004 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-005 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-006 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-007 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-008 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-009 | ✅ | ✅ | ✅ | ✅ |  |
| array-get-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## array-head

exemplar: 8 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 8 ✅ · 0 ❌ · 0 ⚪

9 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-head-601 | ✅ | ✅ | ✅ | ✅ |  |
| array-head-602 | ✅ | ✅ | ✅ | ✅ |  |
| array-head-603 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| array-head-604 | ✅ | ✅ | ✅ | ✅ |  |
| array-head-605 | ✅ | ✅ | ✅ | ✅ |  |
| array-head-606 | ✅ | ✅ | ✅ | ✅ |  |
| array-head-607 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-head-608 | ✅ | ✅ | ✅ | ✅ |  |
| array-head-609 | ✅ | ✅ | ✅ | ✅ |  |

## array-insert-before

exemplar: 7 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 7 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 7 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 7 ✅ · 0 ❌ · 0 ⚪

11 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-insert-before-501 | ✅ | ✅ | ✅ | ✅ |  |
| array-insert-before-502 | ✅ | ✅ | ✅ | ✅ |  |
| array-insert-before-503 | ✅ | ✅ | ✅ | ✅ |  |
| array-insert-before-504 | ✅ | ✅ | ✅ | ✅ |  |
| array-insert-before-505 | ✅ | ✅ | ✅ | ✅ |  |
| array-insert-before-506 | ✅ | ✅ | ✅ | ✅ |  |
| array-insert-before-507 | ✅ | ✅ | ✅ | ✅ |  |
| array-insert-before-508 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-insert-before-509 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-insert-before-510 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-insert-before-511 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## array-join

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

11 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-join-201 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-202 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-203 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-204 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-205 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-206 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-207 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-208 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-209 | ✅ | ✅ | ✅ | ✅ |  |
| array-join-210 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-join-211 | ✅ | ✅ | ✅ | ✅ |  |

## array-put

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

13 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-put-001 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-004 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-005 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-006 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-007 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-put-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-put-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-put-011 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-012 | ✅ | ✅ | ✅ | ✅ |  |
| array-put-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## array-remove

exemplar: 15 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 15 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 15 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 15 ✅ · 0 ❌ · 0 ⚪

16 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-remove-401 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-402 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-403 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-404 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-405 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-406 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-407 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-408 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-409 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-410 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-412 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-413 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-414 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-415 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-416 | ✅ | ✅ | ✅ | ✅ |  |
| array-remove-417 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## array-reverse

exemplar: 4 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 0 ❌ · 0 ⚪

4 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-reverse-801 | ✅ | ✅ | ✅ | ✅ |  |
| array-reverse-802 | ✅ | ✅ | ✅ | ✅ |  |
| array-reverse-803 | ✅ | ✅ | ✅ | ✅ |  |
| array-reverse-804 | ✅ | ✅ | ✅ | ✅ |  |

## array-size

exemplar: 7 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 7 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 7 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 7 ✅ · 0 ❌ · 0 ⚪

7 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-size-001 | ✅ | ✅ | ✅ | ✅ |  |
| array-size-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-size-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-size-004 | ✅ | ✅ | ✅ | ✅ |  |
| array-size-005 | ✅ | ✅ | ✅ | ✅ |  |
| array-size-006 | ✅ | ✅ | ✅ | ✅ |  |
| array-size-007 | ✅ | ✅ | ✅ | ✅ |  |

## array-sort

exemplar: 27 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 27 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 27 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 27 ✅ · 0 ❌ · 0 ⚪

37 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-sort-001 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-002 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-003 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-004 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-005 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-006 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-007 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-008 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-009 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-010 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-011 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-012 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-012a | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-013 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-014 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-015 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-016 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-017 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-sort-019 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-sort-021 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#91;&#91;xs:float(&#92;"NaN&#92;"),1&#93;,&#91;xs:float(&#92;"NaN&#92;"),1&#93;,&#91;xs:float(&#92;"NaN&#92;"),2&#93;,&#91;xs:float(&#92;"NaN&#92;"),2&#93;&#93;", Saxon-JS 2 "&#91;&#91;NaN,1&#93;,&#91;NaN,1&#93;,&#91;NaN,2&#93;,&#91;NaN,2&#93;&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;&#91;xs:float("NaN"),1&#93;,&#91;xs:float("NaN"),1&#93;,&#91;xs:float("NaN"),2&#93;,&#91;xs:float("NaN"),2&#93;&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;&#91;NaN,1&#93;,&#91;NaN,1&#93;,&#91;NaN,2&#93;,&#91;NaN,2&#93;&#93;</code></details> |
| array-sort-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-sort-023 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "8.9e1&#92;n3.3e1&#92;n2.1e1", Saxon-JS 2 "89 33 21"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>8.9e1 3.3e1 2.1e1</code><br><b>Saxon-JS 2</b>: result <code>89 33 21</code></details> |
| array-sort-024 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-025 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-sort-027 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-028 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-collation-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-sort-collation-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-sort-collation-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-sort-collation-4 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares collation |
| array-sort-collation-5 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares collation |
| array-sort-collation-6 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-collation-7 | ✅ | ✅ | ✅ | ✅ |  |
| array-sort-collation-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## array-subarray

exemplar: 16 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 16 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 16 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 16 ✅ · 0 ❌ · 0 ⚪

18 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-subarray-301 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-302 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-303 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-304 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-305 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-306 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-307 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-308 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-309 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-310 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-311 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-312 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-313 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-314 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-315 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-316 | ✅ | ✅ | ✅ | ✅ |  |
| array-subarray-317 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| array-subarray-318 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## array-tail

exemplar: 5 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 5 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 5 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 5 ✅ · 0 ❌ · 0 ⚪

6 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| array-tail-701 | ✅ | ✅ | ✅ | ✅ |  |
| array-tail-702 | ✅ | ✅ | ✅ | ✅ |  |
| array-tail-703 | ✅ | ✅ | ✅ | ✅ |  |
| array-tail-704 | ✅ | ✅ | ✅ | ✅ |  |
| array-tail-705 | ✅ | ✅ | ✅ | ✅ |  |
| array-tail-706 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
