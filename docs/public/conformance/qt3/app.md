# XPath conformance: Applications and use cases

[Conformance](../index.md) › [XPath](../qt3.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [app-CatalogCheck](#app-catalogcheck) | 0 | – | – | – | – |
| [app-Demos](#app-demos) | 0 | – | – | – | – |
| [app-Duplicates](#app-duplicates) | 0 | – | – | – | – |
| [app-FunctxFn](#app-functxfn) | 407 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [app-FunctxFunctx](#app-functxfunctx) | 0 | – | – | – | – |
| [app-UseCaseCompoundValues](#app-usecasecompoundvalues) | 0 | – | – | – | – |
| [app-UseCaseJSON](#app-usecasejson) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | – |
| [app-UseCaseNLP](#app-usecasenlp) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | – |
| [app-UseCaseNS](#app-usecasens) | 0 | – | – | – | – |
| [app-UseCasePARTS](#app-usecaseparts) | 0 | – | – | – | – |
| [app-UseCaseR](#app-usecaser) | 0 | – | – | – | – |
| [app-UseCaseR31](#app-usecaser31) | 0 | – | – | – | – |
| [app-UseCaseSEQ](#app-usecaseseq) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [app-UseCaseSGML](#app-usecasesgml) | 0 | – | – | – | – |
| [app-UseCaseSTRING](#app-usecasestring) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [app-UseCaseTREE](#app-usecasetree) | 0 | – | – | – | – |
| [app-UseCaseXMP](#app-usecasexmp) | 0 | – | – | – | – |
| [app-Walmsley](#app-walmsley) | 0 | – | – | – | – |
| [app-XMark](#app-xmark) | 0 | – | – | – | – |
| [app-spec-examples](#app-spec-examples) | 548 | 100% ✅ | 100% ✅ | 96.4% ✅ · 3.6% ⚪ | 95.8% ✅ · 0.9% ❌ · 3.3% ⚪ |
| **All** | 962 | 100% ✅ | 100% ✅ | 97.9% ✅ · 2.1% ⚪ | 97.6% ✅ · 0.5% ❌ · 1.9% ⚪ |

## app-CatalogCheck

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

14 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Catalog001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Catalog014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-Demos

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

5 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| sudoku | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| currencysvg | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| itunes | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| raytracer | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| RexParser | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-Duplicates

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

14 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| duplicates-index-of-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-index-of-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-index-of-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-for-each-pair-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-group-by-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-group-by-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-maps-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-maps-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-maps-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-maps-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-windows-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-filter-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-filter-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| duplicates-filter-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-FunctxFn

exemplar: 407 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 407 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 407 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 407 ✅ · 0 ❌ · 0 ⚪

502 tests, 120 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| functx-fn-abs-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-abs-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-abs-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"INF&#92;")", Saxon-JS 2 "INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("INF")</code><br><b>Saxon-JS 2</b>: result <code>INF</code></details> |
| functx-fn-abs-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.5&#92;n4&#92;nxs:float(&#92;"INF&#92;")", Saxon-JS 2 "3.5 4 INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.5 4 xs:float("INF")</code><br><b>Saxon-JS 2</b>: result <code>3.5 4 INF</code></details> |
| functx-fn-adjust-date-to-timezone-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2006-02-15-08:00&#92;")", Saxon-JS 2 "xs:date (&#92;"2006-02-15-08:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2006-02-15-08:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2006-02-15-08:00")</code></details> |
| functx-fn-adjust-date-to-timezone-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2006-02-14-08:00&#92;")", Saxon-JS 2 "xs:date (&#92;"2006-02-14-08:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2006-02-14-08:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2006-02-14-08:00")</code></details> |
| functx-fn-adjust-date-to-timezone-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2006-02-15&#92;")", Saxon-JS 2 "xs:date (&#92;"2006-02-15&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2006-02-15")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2006-02-15")</code></details> |
| functx-fn-adjust-date-to-timezone-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2006-02-15&#92;")", Saxon-JS 2 "xs:date (&#92;"2006-02-15&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2006-02-15")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2006-02-15")</code></details> |
| functx-fn-adjust-date-to-timezone-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2006-02-15-08:00&#92;")&#92;nxs:date(&#92;"2006-02-14-08:00&#92;")&#92;nxs:date(&#92;"2006-02-15&#92;")&#92;nxs:date(&#92;"2006-02-15&#92;")", Saxon-JS 2 "xs:date (&#92;"2006-02-15-08:00&#92;") xs:date (&#92;"2006-02-14-08:00&#92;") xs:date (&#92;"2006-02-15&#92;") xs:date (&#92;"2006-02-15&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2006-02-15-08:00") xs:date("2006-02-14-08:00") xs:date("2006-02-15") xs:date("2006-02-15")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2006-02-15-08:00") xs:date ("2006-02-14-08:00") xs:date ("2006-02-15") xs:date ("2006-02-15")</code></details> |
| functx-fn-adjust-dateTime-to-timezone-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2006-02-15T17:00:00-07:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2006-02-15T17:00:00-07:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2006-02-15T17:00:00-07:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2006-02-15T17:00:00-07:00")</code></details> |
| functx-fn-adjust-dateTime-to-timezone-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2006-02-15T13:00:00-07:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2006-02-15T13:00:00-07:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2006-02-15T13:00:00-07:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2006-02-15T13:00:00-07:00")</code></details> |
| functx-fn-adjust-dateTime-to-timezone-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2006-02-15T17:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2006-02-15T17:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2006-02-15T17:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2006-02-15T17:00:00")</code></details> |
| functx-fn-adjust-dateTime-to-timezone-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2006-02-15T17:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2006-02-15T17:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2006-02-15T17:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2006-02-15T17:00:00")</code></details> |
| functx-fn-adjust-dateTime-to-timezone-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2006-02-14T21:00:00-07:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2006-02-14T21:00:00-07:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2006-02-14T21:00:00-07:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2006-02-14T21:00:00-07:00")</code></details> |
| functx-fn-adjust-dateTime-to-timezone-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2006-02-15T17:00:00-07:00&#92;")&#92;nxs:dateTime(&#92;"2006-02-15T13:00:00-07:00&#92;")&#92;nxs:dateTime(&#92;"2006-02-15T17:00:00&#92;")&#92;nxs:dateTime(&#92;"2006-02-15T17:00:00&#92;")&#92;nxs:dateT", Saxon-JS 2 "xs:dateTime (&#92;"2006-02-15T17:00:00-07:00&#92;") xs:dateTime (&#92;"2006-02-15T13:00:00-07:00&#92;") xs:dateTime (&#92;"2006-02-15T17:00:00&#92;") xs:dateTime (&#92;"2006-02-15T17:00:00&#92;") xs:d"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2006-02-15T17:00:00-07:00") xs:dateTime("2006-02-15T13:00:00-07:00") xs:dateTime("2006-02-15T17:00:00") xs:dateTime("2006-02-15T17:00:00") xs:dateTime("2006-02-14T21:00:00-07:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2006-02-15T17:00:00-07:00") xs:dateTime ("2006-02-15T13:00:00-07:00") xs:dateTime ("2006-02-15T17:00:00") xs:dateTime ("2006-02-15T17:00:00") xs:dateTime ("2006-02-14T21:00:00-07:00")</code></details> |
| functx-fn-adjust-time-to-timezone-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"17:00:00-07:00&#92;")", Saxon-JS 2 "xs:time (&#92;"17:00:00-07:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("17:00:00-07:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("17:00:00-07:00")</code></details> |
| functx-fn-adjust-time-to-timezone-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:00:00-07:00&#92;")", Saxon-JS 2 "xs:time (&#92;"13:00:00-07:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:00:00-07:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:00:00-07:00")</code></details> |
| functx-fn-adjust-time-to-timezone-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"17:00:00&#92;")", Saxon-JS 2 "xs:time (&#92;"17:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("17:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("17:00:00")</code></details> |
| functx-fn-adjust-time-to-timezone-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"17:00:00&#92;")", Saxon-JS 2 "xs:time (&#92;"17:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("17:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("17:00:00")</code></details> |
| functx-fn-adjust-time-to-timezone-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"17:00:00-07:00&#92;")&#92;nxs:time(&#92;"13:00:00-07:00&#92;")&#92;nxs:time(&#92;"17:00:00&#92;")&#92;nxs:time(&#92;"17:00:00&#92;")", Saxon-JS 2 "xs:time (&#92;"17:00:00-07:00&#92;") xs:time (&#92;"13:00:00-07:00&#92;") xs:time (&#92;"17:00:00&#92;") xs:time (&#92;"17:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("17:00:00-07:00") xs:time("13:00:00-07:00") xs:time("17:00:00") xs:time("17:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("17:00:00-07:00") xs:time ("13:00:00-07:00") xs:time ("17:00:00") xs:time ("17:00:00")</code></details> |
| functx-fn-avg-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-avg-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-avg-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P5M&#92;")", Saxon-HE "xs:duration(&#92;"P5M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P5M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P5M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P5M")</code></details> |
| functx-fn-avg-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.1666666666666667e0", Saxon-JS 2 "1.1666666666666667"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.1666666666666667e0</code><br><b>Saxon-JS 2</b>: result <code>1.1666666666666667</code></details> |
| functx-fn-avg-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-avg-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "3&#92;n3&#92;nxs:yearMonthDuration(&#92;"P5M&#92;")&#92;n1.1666666666666667e0", Saxon-HE "3&#92;n3&#92;nxs:duration(&#92;"P5M&#92;")&#92;n1.1666666666666667e0"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>3 3 xs:yearMonthDuration("P5M") 1.1666666666666667e0</code><br><b>Saxon-HE</b>: result <code>3 3 xs:duration("P5M") 1.1666666666666667e0</code><br><b>Saxon-JS 2</b>: result <code>3 3 xs:yearMonthDuration ("P5M") 1.1666666666666667</code></details> |
| functx-fn-base-uri-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-base-uri-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-base-uri-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-base-uri-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"http://example.org/ACC/&#92;"&#92;n&#92;"http://example.org/WMN/&#92;"&#92;n&#92;"http://example.org/WMN/&#92;"", Saxon-JS 2 "&#92;"http://example.org/ACC/&#92;" &#92;"http://example.org/WMN/&#92;" &#92;"http://example.org/WMN/&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"http://example.org/ACC/" "http://example.org/WMN/" "http://example.org/WMN/"</code><br><b>Saxon-JS 2</b>: result <code>"http://example.org/ACC/" "http://example.org/WMN/" "http://example.org/WMN/"</code></details> |
| functx-fn-boolean-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-8 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-boolean-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-boolean-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-ceiling-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ceiling-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ceiling-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ceiling-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ceiling-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ceiling-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ceiling-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n6&#92;n6&#92;n-5&#92;n-5", Saxon-JS 2 "5 6 6 -5 -5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 6 6 -5 -5</code><br><b>Saxon-JS 2</b>: result <code>5 6 6 -5 -5</code></details> |
| functx-fn-codepoint-equal-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-codepoint-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-codepoint-equal-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-codepoint-equal-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;nfalse()", Saxon-JS 2 "true() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() false()</code><br><b>Saxon-JS 2</b>: result <code>true() false()</code></details> |
| functx-fn-codepoints-to-string-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-codepoints-to-string-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-codepoints-to-string-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-codepoints-to-string-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a b c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"a b c&#92;" &#92;"a&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a b c" "a" ""</code><br><b>Saxon-JS 2</b>: result <code>"a b c" "a" ""</code></details> |
| functx-fn-compare-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-compare-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-compare-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-compare-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-compare-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-compare-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-compare-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-compare-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "-1&#92;n0&#92;n1&#92;n-1&#92;n1&#92;n-1", Saxon-JS 2 "-1 0 1 -1 1 -1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1 0 1 -1 1 -1</code><br><b>Saxon-JS 2</b>: result <code>-1 0 1 -1 1 -1</code></details> |
| functx-fn-concat-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-concat-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-concat-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-concat-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-concat-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-contains-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-contains-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-contains-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-contains-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-contains-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-contains-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-contains-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-contains-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()&#92;ntrue()&#92;nfalse()&#92;ntrue()&#92;ntrue()&#92;nfalse()", Saxon-JS 2 "true() true() true() false() true() true() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true() true() false() true() true() false()</code><br><b>Saxon-JS 2</b>: result <code>true() true() true() false() true() true() false()</code></details> |
| functx-fn-count-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-count-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-count-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-count-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-count-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-count-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n6&#92;n4&#92;n3&#92;n0", Saxon-JS 2 "3 6 4 3 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 6 4 3 0</code><br><b>Saxon-JS 2</b>: result <code>3 6 4 3 0</code></details> |
| functx-fn-data-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-data-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"557&#92;"&#92;n&#92;"563&#92;"&#92;n&#92;"443&#92;"&#92;n&#92;"784&#92;"", Saxon-JS 2 "&#92;"557&#92;" &#92;"563&#92;" &#92;"443&#92;" &#92;"784&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"557" "563" "443" "784"</code><br><b>Saxon-JS 2</b>: result <code>"557" "563" "443" "784"</code></details> |
| functx-fn-data-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-data-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-data-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-data-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-data-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"557&#92;"&#92;n&#92;"557&#92;"&#92;n&#92;"563&#92;"&#92;n&#92;"443&#92;"&#92;n&#92;"784&#92;"&#92;n&#92;"WMN&#92;"&#92;n&#92;"navy black&#92;"&#92;n&#92;"&#92;n 557&#92;n Fleece Pullover&#92;n navy black&#92;n &#92;"&#92;n&#92;"Our favorite shirt!&#92;"", Saxon-JS 2 "&#92;"557&#92;" &#92;"557&#92;" &#92;"563&#92;" &#92;"443&#92;" &#92;"784&#92;" &#92;"WMN&#92;" &#92;"navy black&#92;" &#92;"&#92;n 557&#92;n Fleece Pullover&#92;n navy black&#92;n &#92;" &#92;"Our favorite shirt!&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"557" "557" "563" "443" "784" "WMN" "navy black" " 557 Fleece Pullover navy black " "Our favorite shirt!"</code><br><b>Saxon-JS 2</b>: result <code>"557" "557" "563" "443" "784" "WMN" "navy black" " 557 Fleece Pullover navy black " "Our favorite shirt!"</code></details> |
| functx-fn-dateTime-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2006-08-15T12:30:45-05:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2006-08-15T12:30:45-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2006-08-15T12:30:45-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2006-08-15T12:30:45-05:00")</code></details> |
| functx-fn-day-from-date-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-day-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-days-from-duration-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-days-from-duration-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-days-from-duration-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-days-from-duration-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-days-from-duration-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-days-from-duration-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n-1&#92;n0&#92;n2&#92;n1", Saxon-JS 2 "5 -1 0 2 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 -1 0 2 1</code><br><b>Saxon-JS 2</b>: result <code>5 -1 0 2 1</code></details> |
| functx-fn-deep-equal-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-deep-equal-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-deep-equal-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-deep-equal-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-deep-equal-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-deep-equal-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-deep-equal-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-default-collation-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-distinct-values-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-distinct-values-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-distinct-values-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-distinct-values-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-distinct-values-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-distinct-values-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-distinct-values-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-doc-available-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-empty-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-empty-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-empty-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-empty-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-empty-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-empty-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-empty-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-empty-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-encode-for-uri-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-encode-for-uri-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-encode-for-uri-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Sales%20%25%20Numbers.pdf&#92;"&#92;n&#92;"http%3A%2F%2Fdatypic.com%2Fa%2520URI%23frag&#92;"", Saxon-JS 2 "&#92;"Sales%20%25%20Numbers.pdf&#92;" &#92;"http%3A%2F%2Fdatypic.com%2Fa%2520URI%23frag&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Sales%20%25%20Numbers.pdf" "http%3A%2F%2Fdatypic.com%2Fa%2520URI%23frag"</code><br><b>Saxon-JS 2</b>: result <code>"Sales%20%25%20Numbers.pdf" "http%3A%2F%2Fdatypic.com%2Fa%2520URI%23frag"</code></details> |
| functx-fn-ends-with-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ends-with-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ends-with-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ends-with-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ends-with-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-ends-with-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()&#92;ntrue()&#92;nfalse()&#92;nfalse()", Saxon-JS 2 "true() true() true() false() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true() true() false() false()</code><br><b>Saxon-JS 2</b>: result <code>true() true() true() false() false()</code></details> |
| functx-fn-escape-html-uri-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-escape-html-uri-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-escape-html-uri-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"http://datypic.com/a%20URI#frag&#92;"&#92;n&#92;"http://datypic.com&#92;"", Saxon-JS 2 "&#92;"http://datypic.com/a%20URI#frag&#92;" &#92;"http://datypic.com&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"http://datypic.com/a%20URI#frag" "http://datypic.com"</code><br><b>Saxon-JS 2</b>: result <code>"http://datypic.com/a%20URI#frag" "http://datypic.com"</code></details> |
| functx-fn-exactly-one-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-exists-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-exists-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-exists-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-exists-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-exists-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()&#92;nfalse()&#92;ntrue()", Saxon-JS 2 "true() true() false() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true() false() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true() false() true()</code></details> |
| functx-fn-false-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-floor-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-floor-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-floor-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-floor-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-floor-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-floor-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-floor-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n5&#92;n5&#92;n-6&#92;n-6", Saxon-JS 2 "5 5 5 -6 -6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 5 5 -6 -6</code><br><b>Saxon-JS 2</b>: result <code>5 5 5 -6 -6</code></details> |
| functx-fn-hours-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-dateTime-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-dateTime-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n10", Saxon-JS 2 "10 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 10</code><br><b>Saxon-JS 2</b>: result <code>10 10</code></details> |
| functx-fn-hours-from-duration-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-duration-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-duration-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-duration-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-duration-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-duration-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n-12&#92;n2&#92;n2&#92;n1", Saxon-JS 2 "5 -12 2 2 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 -12 2 2 1</code><br><b>Saxon-JS 2</b>: result <code>5 -12 2 2 1</code></details> |
| functx-fn-hours-from-time-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-time-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-hours-from-time-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n10", Saxon-JS 2 "10 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 10</code><br><b>Saxon-JS 2</b>: result <code>10 10</code></details> |
| functx-fn-index-of-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-index-of-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-index-of-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4", Saxon-JS 2 "1 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4</code><br><b>Saxon-JS 2</b>: result <code>1 4</code></details> |
| functx-fn-index-of-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4", Saxon-JS 2 "1 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4</code><br><b>Saxon-JS 2</b>: result <code>1 4</code></details> |
| functx-fn-index-of-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-index-of-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-index-of-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-index-of-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-insert-before-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"x&#92;"&#92;n&#92;"y&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"x&#92;" &#92;"y&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"x" "y" "a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"x" "y" "a" "b" "c"</code></details> |
| functx-fn-insert-before-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"x&#92;"&#92;n&#92;"y&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"x&#92;" &#92;"y&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "x" "y" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "x" "y" "b" "c"</code></details> |
| functx-fn-insert-before-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"x&#92;"&#92;n&#92;"y&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"x&#92;" &#92;"y&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c" "x" "y"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c" "x" "y"</code></details> |
| functx-fn-insert-before-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"x&#92;"&#92;n&#92;"y&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"x&#92;" &#92;"y&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"x" "y" "a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"x" "y" "a" "b" "c"</code></details> |
| functx-fn-insert-before-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-insert-before-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-insert-before-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"x&#92;"&#92;n&#92;"y&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"x&#92;"&#92;n&#92;"y&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"x&#92;"&#92;n&#92;"y&#92;"&#92;n&#92;"x&#92;"&#92;n&#92;"y&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"x&#92;" &#92;"y&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"x&#92;" &#92;"y&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"x&#92;" &#92;"y&#92;" &#92;"x&#92;" &#92;"y&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"x" "y" "a" "b" "c" "a" "x" "y" "b" "c" "a" "b" "c" "x" "y" "x" "y" "a" "b" "c" "a" "b" "c" "a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"x" "y" "a" "b" "c" "a" "x" "y" "b" "c" "a" "b" "c" "x" "y" "x" "y" "a" "b" "c" "a" "b" "c" "a" "b" "c"</code></details> |
| functx-fn-iri-to-uri-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-lang-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-lang-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-lang-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-lang-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-lang-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-lang-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-lang-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-last-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-local-name-from-QName-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-local-name-from-QName-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-local-name-from-QName-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-local-name-from-QName-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"number&#92;"&#92;n&#92;"number&#92;"", Saxon-JS 2 "&#92;"number&#92;" &#92;"number&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"number" "number"</code><br><b>Saxon-JS 2</b>: result <code>"number" "number"</code></details> |
| functx-fn-local-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-local-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-local-name-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-local-name-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-local-name-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-local-name-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-lower-case-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-lower-case-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-lower-case-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-lower-case-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"query&#92;"&#92;n&#92;"query&#92;"&#92;n&#92;"query123&#92;"", Saxon-JS 2 "&#92;"query&#92;" &#92;"query&#92;" &#92;"query123&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"query" "query" "query123"</code><br><b>Saxon-JS 2</b>: result <code>"query" "query" "query123"</code></details> |
| functx-fn-matches-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-8 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-9 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-10 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-11 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-12 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-13 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-14 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-15 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-16 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-17 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-18 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-matches-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()&#92;ntrue()&#92;nfalse()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;nfalse()&#92;nfalse()&#92;ntrue()&#92;nfalse()&#92;ntrue()&#92;nfalse()&#92;ntrue()&#92;ntrue()&#92;nfalse()&#92;ntrue()&#92;ntrue()", Saxon-JS 2 "true() true() true() false() true() true() true() false() false() true() false() true() false() true() true() false() true() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true() true() false() true() true() true() false() false() true() false() true() false() true() true() false() true() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true() true() false() true() true() true() false() false() true() false() true() false() true() true() false() true() true()</code></details> |
| functx-fn-max-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-max-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-max-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-max-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-max-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n&#92;"c&#92;"&#92;n2&#92;n&#92;"WMN&#92;"", Saxon-JS 2 "5 &#92;"c&#92;" 2 &#92;"WMN&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 "c" 2 "WMN"</code><br><b>Saxon-JS 2</b>: result <code>5 "c" 2 "WMN"</code></details> |
| functx-fn-min-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-min-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-min-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-min-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-min-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n&#92;"a&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"beige&#92;"", Saxon-JS 2 "1 &#92;"a&#92;" &#92;"&#92;" &#92;"beige&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 "a" "" "beige"</code><br><b>Saxon-JS 2</b>: result <code>1 "a" "" "beige"</code></details> |
| functx-fn-minutes-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-minutes-from-duration-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-minutes-from-duration-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-minutes-from-duration-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-minutes-from-duration-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-minutes-from-duration-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-minutes-from-duration-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "30&#92;n-30&#92;n2&#92;n0&#92;n0", Saxon-JS 2 "30 -30 2 0 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>30 -30 2 0 0</code><br><b>Saxon-JS 2</b>: result <code>30 -30 2 0 0</code></details> |
| functx-fn-minutes-from-time-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-month-from-date-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-month-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-months-from-duration-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-months-from-duration-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-months-from-duration-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-months-from-duration-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-months-from-duration-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n-6&#92;n0&#92;n0", Saxon-JS 2 "3 -6 0 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 -6 0 0</code><br><b>Saxon-JS 2</b>: result <code>3 -6 0 0</code></details> |
| functx-fn-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-name-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-name-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-name-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-name-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-for-prefix-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-for-prefix-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-for-prefix-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-for-prefix-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-for-prefix-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-from-QName-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-namespace-uri-from-QName-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-namespace-uri-from-QName-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-namespace-uri-from-QName-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"http://datypic.com/pre&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"http://datypic.com/pre&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"http://datypic.com/pre" ""</code><br><b>Saxon-JS 2</b>: result <code>"http://datypic.com/pre" ""</code></details> |
| functx-fn-namespace-uri-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-namespace-uri-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-nilled-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-nilled-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-nilled-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-nilled-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-nilled-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-node-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-node-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-node-name-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-node-name-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-node-name-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-node-name-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-normalize-space-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-8 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-space-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-normalize-space-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-normalize-unicode-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-unicode-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-normalize-unicode-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"query&#92;"&#92;n&#92;"query&#92;"", Saxon-JS 2 "&#92;"query&#92;" &#92;"query&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"query" "query"</code><br><b>Saxon-JS 2</b>: result <code>"query" "query"</code></details> |
| functx-fn-not-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-not-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-not-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-not-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-not-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-not-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-not-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-not-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-number-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.999e1", Saxon-JS 2 "29.99"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.999e1</code><br><b>Saxon-JS 2</b>: result <code>29.99</code></details> |
| functx-fn-number-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-number-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.999e1", Saxon-JS 2 "29.99"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.999e1</code><br><b>Saxon-JS 2</b>: result <code>29.99</code></details> |
| functx-fn-number-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-number-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-number-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;price currency=&#92;"USD&#92;"&#62;69.99&#60;/price&#62;&#92;n&#60;price currency=&#92;"USD&#92;"&#62;39.99&#60;/price&#62;", Saxon-JS 2 "&#60;price currency=&#92;"USD&#92;"&#62;69.99&#60;/price&#62; &#60;price currency=&#92;"USD&#92;"&#62;39.99&#60;/price&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;price currency="USD"&#62;69.99&#60;/price&#62; &#60;price currency="USD"&#62;39.99&#60;/price&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;price currency="USD"&#62;69.99&#60;/price&#62; &#60;price currency="USD"&#62;39.99&#60;/price&#62;</code></details> |
| functx-fn-number-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.999e1&#92;nNaN&#92;n2.999e1&#92;nNaN&#92;nNaN&#92;n&#60;price currency=&#92;"USD&#92;"&#62;69.99&#60;/price&#62;&#92;n&#60;price currency=&#92;"USD&#92;"&#62;39.99&#60;/price&#62;", Saxon-JS 2 "29.99 NaN 29.99 NaN NaN &#60;price currency=&#92;"USD&#92;"&#62;69.99&#60;/price&#62; &#60;price currency=&#92;"USD&#92;"&#62;39.99&#60;/price&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.999e1 NaN 2.999e1 NaN NaN &#60;price currency="USD"&#62;69.99&#60;/price&#62; &#60;price currency="USD"&#62;39.99&#60;/price&#62;</code><br><b>Saxon-JS 2</b>: result <code>29.99 NaN 29.99 NaN NaN &#60;price currency="USD"&#62;69.99&#60;/price&#62; &#60;price currency="USD"&#62;39.99&#60;/price&#62;</code></details> |
| functx-fn-one-or-more-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-one-or-more-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| functx-fn-one-or-more-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "a" "b"</code></details> |
| functx-fn-position-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-position-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-position-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-position-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-prefix-from-QName-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-prefix-from-QName-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-prefix-from-QName-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-prefix-from-QName-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-prefix-from-QName-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-prefix-from-QName-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-prefix-from-QName-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-QName-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{http://datypic.com/prod}product", Saxon-JS 2 "xs:QName (&#92;"product&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://datypic.com/prod}product</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("product")</code></details> |
| functx-fn-QName-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{http://datypic.com/prod}product", Saxon-JS 2 "xs:QName (&#92;"pre:product&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://datypic.com/prod}product</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("pre:product")</code></details> |
| functx-fn-QName-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{}product", Saxon-JS 2 "xs:QName (&#92;"product&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{}product</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("product")</code></details> |
| functx-fn-QName-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{http://datypic.com/prod}product&#92;nQ{http://datypic.com/prod}product&#92;nQ{}product", Saxon-JS 2 "xs:QName (&#92;"product&#92;") xs:QName (&#92;"pre:product&#92;") xs:QName (&#92;"product&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://datypic.com/prod}product Q{http://datypic.com/prod}product Q{}product</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("product") xs:QName ("pre:product") xs:QName ("product")</code></details> |
| functx-fn-remove-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "c"</code></details> |
| functx-fn-remove-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-remove-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-remove-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "c" "a" "b" "c" "a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "c" "a" "b" "c" "a" "b" "c"</code></details> |
| functx-fn-replace-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-8 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-9 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-10 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-11 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-12 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-13 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-14 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-15 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-16 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-17 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-18 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-19 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-replace-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"queasy&#92;"&#92;n&#92;"quackery&#92;"&#92;n&#92;"quell&#92;"&#92;n&#92;"quel&#92;"&#92;n&#92;"query&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"xter&#92;"&#92;n&#92;"X&#92;"&#92;n&#92;"Xant&#92;"&#92;n&#92;"Xh&#92;"&#92;n&#92;"Xah&#92;"&#92;n&#92;"Xah&#92;"&#92;n&#92;"XXh&#92;"&#92;n&#92;"Sec 2.0...Sec 3.0...Sec 4.0...&#92;"&#92;n&#92;"axbxcx123&#92;"&#92;n&#92;"(231) 555-1212&#92;"&#92;n&#92;"10/18/0", Saxon-JS 2 "&#92;"queasy&#92;" &#92;"quackery&#92;" &#92;"quell&#92;" &#92;"quel&#92;" &#92;"query&#92;" &#92;"&#92;" &#92;"&#92;" &#92;"xter&#92;" &#92;"X&#92;" &#92;"Xant&#92;" &#92;"Xh&#92;" &#92;"Xah&#92;" &#92;"Xah&#92;" &#92;"XXh&#92;" &#92;"Sec 2.0...Sec 3.0...Sec 4.0...&#92;" &#92;"axbxcx123&#92;" &#92;"(231) 555-1212&#92;" &#92;"10/18/0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"queasy" "quackery" "quell" "quel" "query" "" "" "xter" "X" "Xant" "Xh" "Xah" "Xah" "XXh" "Sec 2.0...Sec 3.0...Sec 4.0..." "axbxcx123" "(231) 555-1212" "10/18/06" "&#36;25.00"</code><br><b>Saxon-JS 2</b>: result <code>"queasy" "quackery" "quell" "quel" "query" "" "" "xter" "X" "Xant" "Xh" "Xah" "Xah" "XXh" "Sec 2.0...Sec 3.0...Sec 4.0..." "axbxcx123" "(231) 555-1212" "10/18/06" "&#36;25.00"</code></details> |
| functx-fn-resolve-QName-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-resolve-QName-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-resolve-QName-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-resolve-QName-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-resolve-uri-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-resolve-uri-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-resolve-uri-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-resolve-uri-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-resolve-uri-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"http://datypic.com&#92;"", Saxon-HE "&#92;"http://datypic.com/&#92;""<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"http://datypic.com"</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>"http://datypic.com/"</code></details> |
| functx-fn-resolve-uri-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"http://datypic.com&#92;"&#92;n&#92;"http://datypic.com&#92;"", Saxon-HE "&#92;"http://datypic.com&#92;"&#92;n&#92;"http://datypic.com/&#92;""<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"http://datypic.com/prod" "http://datypic.com/prod2" "http://example.org" "http://datypic.com" "http://datypic.com"</code><br><b>Saxon-HE</b>: result <code>"http://datypic.com/prod" "http://datypic.com/prod2" "http://example.org" "http://datypic.com" "http://datypic.com/"</code><br><b>Saxon-JS 2</b>: result <code>"http://datypic.com/prod" "http://datypic.com/prod2" "http://example.org" "http://datypic.com" "http://datypic.com/"</code></details> |
| functx-fn-reverse-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n4&#92;n3&#92;n2&#92;n1", Saxon-JS 2 "5 4 3 2 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 4 3 2 1</code><br><b>Saxon-JS 2</b>: result <code>5 4 3 2 1</code></details> |
| functx-fn-reverse-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "4&#92;n2&#92;n6", Saxon-JS 2 "4 2 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4 2 6</code><br><b>Saxon-JS 2</b>: result <code>4 2 6</code></details> |
| functx-fn-reverse-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-reverse-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n4&#92;n3&#92;n2&#92;n1&#92;n4&#92;n2&#92;n6", Saxon-JS 2 "5 4 3 2 1 4 2 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 4 3 2 1 4 2 6</code><br><b>Saxon-JS 2</b>: result <code>5 4 3 2 1 4 2 6</code></details> |
| functx-fn-root-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-root-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-root-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-round-half-to-even-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-half-to-even-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-half-to-even-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-half-to-even-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-half-to-even-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-half-to-even-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "6&#92;n6&#92;n9372.25&#92;n9372&#92;n9000", Saxon-JS 2 "6 6 9372.25 9372 9000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6 6 9372.25 9372 9000</code><br><b>Saxon-JS 2</b>: result <code>6 6 9372.25 9372 9000</code></details> |
| functx-fn-round-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-round-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n5&#92;n6&#92;n-5&#92;n-6", Saxon-JS 2 "5 5 6 -5 -6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 5 6 -5 -6</code><br><b>Saxon-JS 2</b>: result <code>5 5 6 -5 -6</code></details> |
| functx-fn-seconds-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-seconds-from-duration-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-seconds-from-duration-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-seconds-from-duration-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-seconds-from-duration-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-seconds-from-duration-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "30.5&#92;n-30.5&#92;n0&#92;n0", Saxon-JS 2 "30.5 -30.5 0 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>30.5 -30.5 0 0</code><br><b>Saxon-JS 2</b>: result <code>30.5 -30.5 0 0</code></details> |
| functx-fn-seconds-from-time-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-8 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-starts-with-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()&#92;nfalse()&#92;ntrue()&#92;nfalse()&#92;ntrue()&#92;ntrue()&#92;nfalse()", Saxon-JS 2 "true() true() false() true() false() true() true() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true() false() true() false() true() true() false()</code><br><b>Saxon-JS 2</b>: result <code>true() true() false() true() false() true() true() false()</code></details> |
| functx-fn-string-join-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-join-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-join-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-join-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-join-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-join-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"abc&#92;"&#92;n&#92;"a/&#42;b/&#42;c&#92;"&#92;n&#92;"a/&#42;/&#42;c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"abc&#92;" &#92;"a/&#42;b/&#42;c&#92;" &#92;"a/&#42;/&#42;c&#92;" &#92;"a&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"abc" "a/&#42;b/&#42;c" "a/&#42;/&#42;c" "a" ""</code><br><b>Saxon-JS 2</b>: result <code>"abc" "a/&#42;b/&#42;c" "a/&#42;/&#42;c" "a" ""</code></details> |
| functx-fn-string-length-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-length-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-length-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-length-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-length-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-length-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-length-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n10&#92;n5&#92;n9&#92;n0&#92;n0", Saxon-JS 2 "5 10 5 9 0 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 10 5 9 0 0</code><br><b>Saxon-JS 2</b>: result <code>5 10 5 9 0 0</code></details> |
| functx-fn-string-to-codepoints-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "97&#92;n98&#92;n99", Saxon-JS 2 "97 98 99"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>97 98 99</code><br><b>Saxon-JS 2</b>: result <code>97 98 99</code></details> |
| functx-fn-string-to-codepoints-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-to-codepoints-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-string-to-codepoints-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "97&#92;n98&#92;n99&#92;n97", Saxon-JS 2 "97 98 99 97"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>97 98 99 97</code><br><b>Saxon-JS 2</b>: result <code>97 98 99 97</code></details> |
| functx-fn-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-string-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-string-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-string-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-fn-subsequence-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"c&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"e&#92;"", Saxon-JS 2 "&#92;"c&#92;" &#92;"d&#92;" &#92;"e&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"c" "d" "e"</code><br><b>Saxon-JS 2</b>: result <code>"c" "d" "e"</code></details> |
| functx-fn-subsequence-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"c&#92;"&#92;n&#92;"d&#92;"", Saxon-JS 2 "&#92;"c&#92;" &#92;"d&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"c" "d"</code><br><b>Saxon-JS 2</b>: result <code>"c" "d"</code></details> |
| functx-fn-subsequence-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"c&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"e&#92;"", Saxon-JS 2 "&#92;"c&#92;" &#92;"d&#92;" &#92;"e&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"c" "d" "e"</code><br><b>Saxon-JS 2</b>: result <code>"c" "d" "e"</code></details> |
| functx-fn-subsequence-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-subsequence-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| functx-fn-subsequence-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-subsequence-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"c&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"e&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"e&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"c&#92;" &#92;"d&#92;" &#92;"e&#92;" &#92;"c&#92;" &#92;"d&#92;" &#92;"c&#92;" &#92;"d&#92;" &#92;"e&#92;" &#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"c" "d" "e" "c" "d" "c" "d" "e" "a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"c" "d" "e" "c" "d" "c" "d" "e" "a" "b"</code></details> |
| functx-fn-substring-after-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-after-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-after-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-after-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-after-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-after-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-after-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ery&#92;"&#92;n&#92;"ryquery&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"query&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"ery&#92;" &#92;"ryquery&#92;" &#92;"&#92;" &#92;"&#92;" &#92;"query&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ery" "ryquery" "" "" "query" ""</code><br><b>Saxon-JS 2</b>: result <code>"ery" "ryquery" "" "" "query" ""</code></details> |
| functx-fn-substring-before-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-before-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-before-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-before-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-before-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-before-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-before-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-before-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"que&#92;"&#92;n&#92;"qu&#92;"&#92;n&#92;"qu&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"que&#92;" &#92;"qu&#92;" &#92;"qu&#92;" &#92;"&#92;" &#92;"&#92;" &#92;"&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"que" "qu" "qu" "" "" "" ""</code><br><b>Saxon-JS 2</b>: result <code>"que" "qu" "qu" "" "" "" ""</code></details> |
| functx-fn-substring-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-8 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-9 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-10 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-11 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-substring-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"query&#92;"&#92;n&#92;"ery&#92;"&#92;n&#92;"q&#92;"&#92;n&#92;"uer&#92;"&#92;n&#92;"uery&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"query&#92;"&#92;n&#92;"qu&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"query&#92;" &#92;"ery&#92;" &#92;"q&#92;" &#92;"uer&#92;" &#92;"uery&#92;" &#92;"&#92;" &#92;"query&#92;" &#92;"qu&#92;" &#92;"&#92;" &#92;"&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"query" "ery" "q" "uer" "uery" "" "query" "qu" "" "" ""</code><br><b>Saxon-JS 2</b>: result <code>"query" "ery" "q" "uer" "uery" "" "query" "qu" "" "" ""</code></details> |
| functx-fn-sum-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-sum-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.0e0", Saxon-JS 2 "7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.0e0</code><br><b>Saxon-JS 2</b>: result <code>7</code></details> |
| functx-fn-sum-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P3Y5M&#92;")", Saxon-HE "xs:duration(&#92;"P3Y5M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P3Y5M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P3Y5M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P3Y5M")</code></details> |
| functx-fn-sum-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-sum-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-sum-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-sum-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "6&#92;n7.0e0&#92;nxs:yearMonthDuration(&#92;"P3Y5M&#92;")&#92;n6&#92;n0", Saxon-HE "6&#92;n7.0e0&#92;nxs:duration(&#92;"P3Y5M&#92;")&#92;n6&#92;n0"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>6 7.0e0 xs:yearMonthDuration("P3Y5M") 6 0</code><br><b>Saxon-HE</b>: result <code>6 7.0e0 xs:duration("P3Y5M") 6 0</code><br><b>Saxon-JS 2</b>: result <code>6 7 xs:yearMonthDuration ("P3Y5M") 6 0</code></details> |
| functx-fn-timezone-from-date-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| functx-fn-timezone-from-date-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-timezone-from-date-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| functx-fn-timezone-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| functx-fn-timezone-from-dateTime-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-timezone-from-dateTime-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| functx-fn-timezone-from-time-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| functx-fn-timezone-from-time-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT5H&#92;")", Saxon-HE "xs:duration(&#92;"PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT5H")</code></details> |
| functx-fn-timezone-from-time-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| functx-fn-timezone-from-time-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-timezone-from-time-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")&#92;nxs:dayTimeDuration(&#92;"PT5H&#92;")&#92;nxs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")&#92;nxs:duration(&#92;"PT5H&#92;")&#92;nxs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H") xs:dayTimeDuration("PT5H") xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H") xs:duration("PT5H") xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H") xs:dayTimeDuration ("PT5H") xs:dayTimeDuration ("PT0S")</code></details> |
| functx-fn-tokenize-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-tokenize-1a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-tokenize-1b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-tokenize-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-tokenize-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-tokenize-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"" "b" "c"</code></details> |
| functx-fn-tokenize-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-tokenize-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "" "c"</code></details> |
| functx-fn-tokenize-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| functx-fn-tokenize-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"2006&#92;"&#92;n&#92;"12&#92;"&#92;n&#92;"25&#92;"&#92;n&#92;"12&#92;"&#92;n&#92;"15&#92;"&#92;n&#92;"00&#92;"", Saxon-JS 2 "&#92;"2006&#92;" &#92;"12&#92;" &#92;"25&#92;" &#92;"12&#92;" &#92;"15&#92;" &#92;"00&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"2006" "12" "25" "12" "15" "00"</code><br><b>Saxon-JS 2</b>: result <code>"2006" "12" "25" "12" "15" "00"</code></details> |
| functx-fn-tokenize-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Hello&#92;"&#92;n&#92;"there&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"Hello&#92;" &#92;"there&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Hello" "there" ""</code><br><b>Saxon-JS 2</b>: result <code>"Hello" "there" ""</code></details> |
| functx-fn-tokenize-10 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-tokenize-11 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-tokenize-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"xb&#92;"&#92;n&#92;"xc&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"xb&#92;" &#92;"xc&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "xb" "xc"</code><br><b>Saxon-JS 2</b>: result <code>"a" "xb" "xc"</code></details> |
| functx-fn-tokenize-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"2006&#92;"&#92;n&#92;"12&#92;"&#92;n&#92;"25&#92;"&#92;n&#92;"12&#92;"&#92;n&#92;"15&#92;"&#92;n&#92;"00&#92;"&#92;n&#92;"Hello&#92;"&#92;n&#92;"there&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"abc&#92;"&#92;n&#92;"a&#92;"&#92;n&#92;"xb&#92;"&#92;n&#92;"xc&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"&#92;" &#92;"c&#92;" &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"2006&#92;" &#92;"12&#92;" &#92;"25&#92;" &#92;"12&#92;" &#92;"15&#92;" &#92;"00&#92;" &#92;"Hello&#92;" &#92;"there&#92;" &#92;"&#92;" &#92;"abc&#92;" &#92;"a&#92;" &#92;"xb&#92;" &#92;"xc&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c" "a" "b" "c" "a" "b" "c" "" "b" "c" "a" "b" "c" "a" "b" "" "c" "a" "b" "c" "2006" "12" "25" "12" "15" "00" "Hello" "there" "" "abc" "a" "xb" "xc"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c" "a" "b" "c" "a" "b" "c" "" "b" "c" "a" "b" "c" "a" "b" "" "c" "a" "b" "c" "2006" "12" "25" "12" "15" "00" "Hello" "there" "" "abc" "a" "xb" "xc"</code></details> |
| functx-fn-translate-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-translate-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-translate-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-translate-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-translate-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-translate-6 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-translate-7 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-translate-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"1999-01-02&#92;"&#92;n&#92;"XML Query&#92;"&#92;n&#92;"Query&#92;"&#92;n&#92;"uery&#92;"&#92;n&#92;"xml query&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"1999-01-02&#92;" &#92;"XML Query&#92;" &#92;"Query&#92;" &#92;"uery&#92;" &#92;"xml query&#92;" &#92;"&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"1999-01-02" "XML Query" "Query" "uery" "xml query" "" ""</code><br><b>Saxon-JS 2</b>: result <code>"1999-01-02" "XML Query" "Query" "uery" "xml query" "" ""</code></details> |
| functx-fn-true-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-upper-case-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-upper-case-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-upper-case-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-upper-case-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-upper-case-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"QUERY&#92;"&#92;n&#92;"QUERY&#92;"&#92;n&#92;"QUERY&#92;"&#92;n&#92;"QUERY-123&#92;"", Saxon-JS 2 "&#92;"QUERY&#92;" &#92;"QUERY&#92;" &#92;"QUERY&#92;" &#92;"QUERY-123&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"QUERY" "QUERY" "QUERY" "QUERY-123"</code><br><b>Saxon-JS 2</b>: result <code>"QUERY" "QUERY" "QUERY" "QUERY-123"</code></details> |
| functx-fn-year-from-date-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-year-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-years-from-duration-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-years-from-duration-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-years-from-duration-3 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-years-from-duration-4 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-years-from-duration-5 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-years-from-duration-all | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n3&#92;n-1&#92;n2&#92;n1", Saxon-JS 2 "3 3 -1 2 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 3 -1 2 1</code><br><b>Saxon-JS 2</b>: result <code>3 3 -1 2 1</code></details> |
| functx-fn-zero-or-one-1 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-zero-or-one-2 | ✅ | ✅ | ✅ | ✅ |  |
| functx-fn-zero-or-one-all | ✅ | ✅ | ✅ | ✅ |  |

## app-FunctxFunctx

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

627 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| functx-functx-add-attributes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-attributes-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-attributes-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-attributes-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-attributes-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-attributes-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-months-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-months-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-months-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-months-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-or-update-attributes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-or-update-attributes-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-or-update-attributes-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-or-update-attributes-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-or-update-attributes-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-add-or-update-attributes-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-all-whitespace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-all-whitespace-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-all-whitespace-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-all-whitespace-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-all-whitespace-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-all-whitespace-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-all-whitespace-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-are-distinct-values-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-are-distinct-values-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-are-distinct-values-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-are-distinct-values-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-atomic-type-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-atomic-type-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-atomic-type-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-atomic-type-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-atomic-type-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-avg-empty-is-zero-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-exclusive-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-exclusive-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-exclusive-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-exclusive-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-exclusive-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-exclusive-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-inclusive-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-inclusive-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-inclusive-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-inclusive-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-inclusive-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-between-inclusive-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-camel-case-to-words-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-camel-case-to-words-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-camel-case-to-words-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-capitalize-first-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-capitalize-first-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-capitalize-first-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-capitalize-first-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-names-deep-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-names-deep-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-names-deep-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-names-deep-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-ns-deep-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-ns-deep-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-ns-deep-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-ns-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-ns-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-change-element-ns-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-chars-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-chars-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-chars-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-any-of-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-any-of-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-any-of-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-case-insensitive-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-case-insensitive-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-case-insensitive-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-word-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-word-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-word-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-word-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-word-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-contains-word-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-copy-attributes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-copy-attributes-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-copy-attributes-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-copy-attributes-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-date-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-date-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-date-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dateTime-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dateTime-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dateTime-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-in-year-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-in-year-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-in-year-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-in-year-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-abbrev-en-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-abbrev-en-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-abbrev-en-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-name-en-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-name-en-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-name-en-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-day-of-week-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-days-in-month-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-days-in-month-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-days-in-month-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-days-in-month-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dayTimeDuration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dayTimeDuration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dayTimeDuration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dayTimeDuration-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dayTimeDuration-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dayTimeDuration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-ddmmyyyy-to-date-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-ddmmyyyy-to-date-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-ddmmyyyy-to-date-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-ddmmyyyy-to-date-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-depth-of-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-depth-of-node-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-depth-of-node-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-depth-of-node-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-attribute-names-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-deep-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-deep-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-deep-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-deep-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-element-names-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-element-names-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-element-names-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-element-paths-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-element-paths-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-element-paths-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-nodes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-nodes-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-distinct-nodes-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-duration-from-timezone-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-duration-from-timezone-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-duration-from-timezone-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-duration-from-timezone-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dynamic-path-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dynamic-path-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dynamic-path-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dynamic-path-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-dynamic-path-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-escape-for-regex-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-escape-for-regex-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-escape-for-regex-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-exclusive-or-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-exclusive-or-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-exclusive-or-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-exclusive-or-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-month-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-month-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-month-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-month-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-year-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-year-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-year-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-day-of-year-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-node-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-first-node-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-follows-not-descendant-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-follows-not-descendant-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-follows-not-descendant-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-follows-not-descendant-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-format-as-title-en-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-fragment-from-uri-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-fragment-from-uri-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-fragment-from-uri-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-and-non-matches-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-and-non-matches-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-and-non-matches-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-and-non-matches-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-get-matches-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-element-only-content-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-empty-content-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-mixed-content-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-simple-content-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-simple-content-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-simple-content-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-simple-content-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-simple-content-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-simple-content-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-has-simple-content-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-id-from-element-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-id-untyped-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-id-untyped-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-id-untyped-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-id-untyped-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-absent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-absent-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-absent-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-absent-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-empty-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-empty-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-empty-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-empty-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-empty-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-empty-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-if-empty-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-deep-equal-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-deep-equal-node-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-deep-equal-node-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-deep-equal-node-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-match-first-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-match-first-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-match-first-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-match-first-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-match-first-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-match-first-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-node-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-node-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-node-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-first-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-first-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-first-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-first-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-last-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-last-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-last-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-last-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-index-of-string-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-insert-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-insert-string-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-insert-string-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-insert-string-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-insert-string-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-a-number-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-absolute-uri-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-absolute-uri-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-absolute-uri-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-absolute-uri-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-absolute-uri-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-absolute-uri-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-ancestor-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-ancestor-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-ancestor-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-ancestor-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-ancestor-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-descendant-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-descendant-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-descendant-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-descendant-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-descendant-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-leap-year-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-leap-year-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-leap-year-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-leap-year-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-deep-equal-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-deep-equal-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-deep-equal-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-deep-equal-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-deep-equal-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-among-descendants-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-deep-equal-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-deep-equal-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-deep-equal-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-deep-equal-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-node-in-sequence-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-value-in-sequence-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-value-in-sequence-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-value-in-sequence-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-is-value-in-sequence-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-month-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-month-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-month-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-month-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-year-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-year-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-year-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-day-of-year-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-node-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-last-node-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-leaf-elements-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-leaf-elements-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-leaf-elements-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-left-trim-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-left-trim-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-left-trim-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-left-trim-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-line-count-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-line-count-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-line-count-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-lines-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-lines-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-lines-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-depth-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-depth-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-depth-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-determine-type-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-determine-type-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-determine-type-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-determine-type-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-line-length-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-line-length-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-line-length-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-string-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-max-string-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-determine-type-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-determine-type-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-determine-type-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-determine-type-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-non-empty-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-string-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-min-string-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-mmddyyyy-to-date-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-mmddyyyy-to-date-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-mmddyyyy-to-date-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-mmddyyyy-to-date-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-abbrev-en-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-abbrev-en-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-abbrev-en-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-abbrev-en-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-name-en-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-name-en-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-name-en-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-month-name-en-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-name-test-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-name-test-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-name-test-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-name-test-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-name-test-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-name-test-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-namespaces-in-use-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-next-day-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-next-day-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-next-day-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-node-kind-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-node-kind-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-node-kind-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-node-kind-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-node-kind-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-node-kind-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-node-kind-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-non-distinct-values-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-non-distinct-values-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-non-distinct-values-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-non-distinct-values-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-number-of-matches-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-number-of-matches-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-number-of-matches-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-number-of-matches-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-ordinal-number-en-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-ordinal-number-en-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-ordinal-number-en-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-integer-to-length-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-integer-to-length-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-integer-to-length-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-integer-to-length-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-string-to-length-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-string-to-length-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-string-to-length-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-pad-string-to-length-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-path-to-node-with-pos-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-path-to-node-with-pos-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-path-to-node-with-pos-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-path-to-node-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-path-to-node-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-path-to-node-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-precedes-not-ancestor-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-precedes-not-ancestor-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-precedes-not-ancestor-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-precedes-not-ancestor-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-previous-day-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-previous-day-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-previous-day-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-deep-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-deep-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-deep-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-deep-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-attributes-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-deep-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-deep-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-deep-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-deep-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-deep-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-not-contents-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-not-contents-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-not-contents-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-not-contents-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-not-contents-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-remove-elements-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-repeat-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-repeat-string-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-repeat-string-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-beginning-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-beginning-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-beginning-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-beginning-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-beginning-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-element-values-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-element-values-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-element-values-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-first-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-first-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-first-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-first-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-first-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-first-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-replace-multi-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-reverse-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-reverse-string-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-reverse-string-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-right-trim-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-right-trim-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-right-trim-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-right-trim-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-scheme-from-uri-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-scheme-from-uri-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-scheme-from-uri-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-scheme-from-uri-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-scheme-from-uri-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-scheme-from-uri-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-deep-equal-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-deep-equal-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-deep-equal-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-deep-equal-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-any-order-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-any-order-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-any-order-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-any-order-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-node-equal-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sequence-type-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-siblings-same-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-siblings-same-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-siblings-same-name-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-siblings-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-siblings-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-siblings-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-as-numeric-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-as-numeric-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-as-numeric-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-case-insensitive-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-case-insensitive-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-case-insensitive-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-document-order-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-sort-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-if-contains-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-if-contains-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-if-contains-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-match-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-match-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-match-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-match-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-last-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-match-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-match-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-match-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-after-match-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-if-contains-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-if-contains-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-if-contains-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-match-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-match-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-match-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-match-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-last-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-match-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-match-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-match-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-substring-before-match-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-time-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-time-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-time-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-timezone-from-duration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-timezone-from-duration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-timezone-from-duration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-timezone-from-duration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-days-from-duration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-days-from-duration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-days-from-duration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-days-from-duration-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-days-from-duration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-hours-from-duration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-hours-from-duration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-hours-from-duration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-hours-from-duration-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-hours-from-duration-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-hours-from-duration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-minutes-from-duration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-minutes-from-duration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-minutes-from-duration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-minutes-from-duration-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-minutes-from-duration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-months-from-duration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-months-from-duration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-months-from-duration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-months-from-duration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-seconds-from-duration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-seconds-from-duration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-seconds-from-duration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-seconds-from-duration-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-seconds-from-duration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-years-from-duration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-years-from-duration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-years-from-duration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-total-years-from-duration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-trim-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-trim-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-trim-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-trim-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-update-attributes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-update-attributes-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-update-attributes-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-update-attributes-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-update-attributes-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-except-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-except-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-except-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-except-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-except-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-intersect-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-intersect-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-intersect-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-intersect-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-intersect-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-union-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-union-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-union-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-union-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-value-union-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-word-count-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-word-count-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-word-count-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-word-count-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-words-to-camel-case-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-words-to-camel-case-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-words-to-camel-case-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-wrap-values-in-elements-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-wrap-values-in-elements-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-wrap-values-in-elements-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-wrap-values-in-elements-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-wrap-values-in-elements-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yearMonthDuration-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyyddmm-to-date-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyyddmm-to-date-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyyddmm-to-date-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyyddmm-to-date-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyymmdd-to-date-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyymmdd-to-date-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyymmdd-to-date-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| functx-functx-yyyymmdd-to-date-all | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseCompoundValues

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

1 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| UseCaseCompoundValues-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseJSON

exemplar: 4 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

13 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| UseCaseJSON-001 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| UseCaseJSON-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-007 | ✅ | ✅ | ✅ | ⏭️ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{&#92;"visible&#92;":&#91;&#92;"AJISAI (EGS)&#92;",&#92;"AKARI (ASTRO-F)&#92;"&#93;,&#92;"invisible&#92;":&#91;&#92;"AAU CUBESAT&#92;"&#93;}", Saxon-HE "map{&#92;"invisible&#92;":&#91;&#92;"AAU CUBESAT&#92;"&#93;,&#92;"visible&#92;":&#91;&#92;"AJISAI (EGS)&#92;",&#92;"AKARI (ASTRO-F)&#92;"&#93;}"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{"visible":&#91;"AJISAI (EGS)","AKARI (ASTRO-F)"&#93;,"invisible":&#91;"AAU CUBESAT"&#93;}</code><br><b>Saxon-HE</b>: result <code>map{"invisible":&#91;"AAU CUBESAT"&#93;,"visible":&#91;"AJISAI (EGS)","AKARI (ASTRO-F)"&#93;}</code><br><b>Saxon-JS 2</b> ⏭️ reads a text resource by URI</details> |
| UseCaseJSON-008 | ✅ | ✅ | ✅ | ⏭️ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#91;map{&#92;"title&#92;":&#92;"Kawasaki's theorem&#92;",&#92;"id&#92;":&#92;"14511776&#92;",&#92;"last updated&#92;":&#92;"2011-06-21T20:08:56Z&#92;",&#92;"authors&#92;":&#91;&#92;"Some jerk on the Internet&#92;"&#93;},map{&#92;"title&#92;":&#92;"Origami techniques", Saxon-HE "&#91;map{&#92;"authors&#92;":&#91;&#92;"Some jerk on the Internet&#92;"&#93;,&#92;"last updated&#92;":&#92;"2011-06-21T20:08:56Z&#92;",&#92;"title&#92;":&#92;"Kawasaki's theorem&#92;",&#92;"id&#92;":&#92;"14511776&#92;"},map{&#92;"authors&#92;":&#91;&#92;"Dmcq&#92;"&#93;,&#92;"last up"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#91;map{"title":"Kawasaki's theorem","id":"14511776","last updated":"2011-06-21T20:08:56Z","authors":&#91;"Some jerk on the Internet"&#93;},map{"title":"Origami techniques","id":"193590","last updated":"2011-08-31T17:21:49Z","authors":&#91;"Dmcq"&#93;},map{"title":"Mathematics of paper folding","id":"232840","last upd…</code><br><b>Saxon-HE</b>: result <code>&#91;map{"authors":&#91;"Some jerk on the Internet"&#93;,"last updated":"2011-06-21T20:08:56Z","title":"Kawasaki's theorem","id":"14511776"},map{"authors":&#91;"Dmcq"&#93;,"last updated":"2011-08-31T17:21:49Z","title":"Origami techniques","id":"193590"},map{"authors":&#91;"Tabletop"&#93;,"last updated":"2011-07-23T09:10:42Z","…</code><br><b>Saxon-JS 2</b> ⏭️ reads a document by URI</details> |
| UseCaseJSON-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseJSON-014 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |

## app-UseCaseNLP

exemplar: 1 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

7 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| UseCaseNLP-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseNLP-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseNLP-003 | ✅ | ✅ | ✅ | ⏭️ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#91;map{&#92;"pos&#92;":&#92;"DT&#92;",&#92;"lemma&#92;":&#92;"A&#92;"},map{&#92;"pos&#92;":&#92;"NN&#92;",&#92;"lemma&#92;":&#92;"bride&#92;"},map{&#92;"pos&#92;":&#92;",&#92;",&#92;"lemma&#92;":&#92;",&#92;"},map{&#92;"pos&#92;":&#92;"PRP&#92;",&#92;"lemma&#92;":&#92;"you&#92;"},map{&#92;"pos&#92;":&#92;"VBP&#92;",&#92;"lemma&#92;":&#92;"know&#92;"},map{&#92;"pos&#92;"", Saxon-HE "&#91;map{&#92;"lemma&#92;":&#92;"A&#92;",&#92;"pos&#92;":&#92;"DT&#92;"},map{&#92;"lemma&#92;":&#92;"bride&#92;",&#92;"pos&#92;":&#92;"NN&#92;"},map{&#92;"lemma&#92;":&#92;",&#92;",&#92;"pos&#92;":&#92;",&#92;"},map{&#92;"lemma&#92;":&#92;"you&#92;",&#92;"pos&#92;":&#92;"PRP&#92;"},map{&#92;"lemma&#92;":&#92;"know&#92;",&#92;"pos&#92;":&#92;"VBP&#92;"},map{&#92;"lemm"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#91;map{"pos":"DT","lemma":"A"},map{"pos":"NN","lemma":"bride"},map{"pos":",","lemma":","},map{"pos":"PRP","lemma":"you"},map{"pos":"VBP","lemma":"know"},map{"pos":",","lemma":","},map{"pos":"MD","lemma":"must"},map{"pos":"VB","lemma":"appear"},map{"pos":"IN","lemma":"like"},map{"pos":"DT","lemma":"a"}…</code><br><b>Saxon-HE</b>: result <code>&#91;map{"lemma":"A","pos":"DT"},map{"lemma":"bride","pos":"NN"},map{"lemma":",","pos":","},map{"lemma":"you","pos":"PRP"},map{"lemma":"know","pos":"VBP"},map{"lemma":",","pos":","},map{"lemma":"must","pos":"MD"},map{"lemma":"appear","pos":"VB"},map{"lemma":"like","pos":"IN"},map{"lemma":"a","pos":"DT"}…</code><br><b>Saxon-JS 2</b> ⏭️ reads a text resource by URI</details> |
| UseCaseNLP-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseNLP-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseNLP-006a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseNLP-006b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseNS

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

8 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ns-queries-results-q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ns-queries-results-q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ns-queries-results-q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ns-queries-results-q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ns-queries-results-q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ns-queries-results-q6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ns-queries-results-q7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ns-queries-results-q8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCasePARTS

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

1 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| parts-queries-results-q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseR

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

18 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| rdb-queries-results-q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| rdb-queries-results-q18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseR31

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

25 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| UseCaseR31-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UseCaseR31-034-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseSEQ

exemplar: 1 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 1 ✅ · 0 ❌ · 0 ⚪

5 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| seq-queries-results-q1 | ✅ | ✅ | ✅ | ✅ |  |
| seq-queries-results-q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| seq-queries-results-q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| seq-queries-results-q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| seq-queries-results-q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseSGML

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

11 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| sgml-queries-results-q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q8a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q8b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| sgml-queries-results-q10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseSTRING

exemplar: 1 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 1 ✅ · 0 ❌ · 0 ⚪

4 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| string-queries-results-q1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "ew line of Foo products&#92;n today&#60;/title&#62;&#92;n&#60;title&#62;Foobar Corporation is suing Gorilla Corporation for&#92;n patent infringement &#60;/title&#62;", Saxon-JS 2 "ew line of Foo products&#92;n today&#60;/title&#62; &#60;title&#62;Foobar Corporation is suing Gorilla Corporation for&#92;n patent infringement &#60;/title&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;title&#62;Foobar Corporation releases its new line of Foo products today&#60;/title&#62; &#60;title&#62;Foobar Corporation is suing Gorilla Corporation for patent infringement &#60;/title&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;title&#62;Foobar Corporation releases its new line of Foo products today&#60;/title&#62; &#60;title&#62;Foobar Corporation is suing Gorilla Corporation for patent infringement &#60;/title&#62;</code></details> |
| string-queries-results-q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-queries-results-q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-queries-results-q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseTREE

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

6 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| tree-queries-results-q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| tree-queries-results-q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| tree-queries-results-q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| tree-queries-results-q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| tree-queries-results-q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| tree-queries-results-q6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-UseCaseXMP

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

12 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xmp-queries-results-q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xmp-queries-results-q12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-Walmsley

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

222 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| d1e11215 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e13012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e13030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e13048 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e20420 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e40951 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e40984 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41054 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41054b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41094 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41148 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41173 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41180 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41190 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41194 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41194b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41213 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41225 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41255 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41271 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41301 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41301a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41301b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41301c | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41301d | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41301e | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41301f | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41517 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41255b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41255c | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41255d | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41255e | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41590 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41624 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41628 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41635 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41648 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41655 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41659 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41663 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41678 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41686 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709c | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709d | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41791 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41795 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41799 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41803 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41803b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41803c | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709e | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709f | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709g | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709h | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709i | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709j | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709k | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709l | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709m | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709n | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709o | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709p | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709q | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709r | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709s | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709t | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709u | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709v | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709w | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e41709x | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e42207 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e42340 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e42362 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48503 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48514 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48525 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48536 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48547 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48617 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48676 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48687 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48698 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e48709 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51544 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51555 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51565 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51576 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51592 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51729 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51740 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51751 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51762 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e51773 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e55090 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e55101 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e55112 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e55123 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56387 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56398 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56409 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56502 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56513 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56524 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56535 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e56999 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57060 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57070 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57081 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57092 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57103 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57114 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57411 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57472 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57482 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57493 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57504 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57515 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57526 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57796 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57807 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57818 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57961 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e57972 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e58316 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e58327 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e58338 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e58349 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e60780 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e60791 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e60802 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e60955 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e60966 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e60976 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e60986 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e61366 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e61377 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e61388 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63192 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63203 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63214 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63227 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63488 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63499 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63510 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63521 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63532 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63543 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63783 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63796 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e63807 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66048 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66059 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66070 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66081 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66092 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e66103 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e69523 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e69534 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e69545 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e69556 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e69567 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e69767 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e70867 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e70878 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e70889 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71246 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71254 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71262 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71270 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71288 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71531 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71542 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71553 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71660 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71671 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e71682 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e72747 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e72758 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e72769 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e72779 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74262 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74273 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74283 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74294 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74304 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74388 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74399 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74563 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74585 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74596 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74610 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74627 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74798 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74809 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e74820 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e76034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e76045 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e76056 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e76067 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e76078 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e76091 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e76104 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e77397 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e77408 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e77419 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807c | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807d | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807e | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807f | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807g | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807h | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807i | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807j | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| d1e78807k | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-XMark

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

21 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| XMark-Q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-Q20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XMark-All | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## app-spec-examples

exemplar: 548 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 548 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 528 ✅ · 0 ❌ · 20 ⚪<br>Saxon-JS 2: 525 ✅ · 5 ❌ · 18 ⚪

641 tests, 181 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| fo-test-fn-string-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-data-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-data-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "123&#92;n456", Saxon-JS 2 "123 456"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>123 456</code><br><b>Saxon-JS 2</b>: result <code>123 456</code></details> |
| fo-test-fn-data-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4", Saxon-JS 2 "1 2 3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4</code></details> |
| fo-test-fn-data-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-data-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-data-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-error-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-error-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-abs-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-abs-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-ceiling-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-ceiling-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-floor-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-floor-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.14e0", Saxon-JS 2 "3.14"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.14e0</code><br><b>Saxon-JS 2</b>: result <code>3.14</code></details> |
| fo-test-fn-round-half-to-even-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-half-to-even-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-half-to-even-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-round-half-to-even-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.56781e3", Saxon-JS 2 "3567.81"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.56781e3</code><br><b>Saxon-JS 2</b>: result <code>3567.81</code></details> |
| fo-test-fn-round-half-to-even-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-fn-round-half-to-even-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-integer-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-integer-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-integer-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-integer-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-integer-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-format-number-010 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pi-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.283185307179586e0", Saxon-JS 2 "6.283185307179586"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.283185307179586e0</code><br><b>Saxon-JS 2</b>: result <code>6.283185307179586</code></details> |
| fo-test-math-exp-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-exp-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-exp-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.718281828459045e0", Saxon-JS 2 "2.718281828459045"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.718281828459045e0</code><br><b>Saxon-JS 2</b>: result <code>2.718281828459045</code></details> |
| fo-test-math-exp-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.38905609893065e0", Saxon-JS 2 "7.38905609893065"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.38905609893065e0</code><br><b>Saxon-JS 2</b>: result <code>7.38905609893065</code></details> |
| fo-test-math-exp-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.6787944117144233e-1", Saxon-JS 2 "0.36787944117144233"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.6787944117144233e-1</code><br><b>Saxon-JS 2</b>: result <code>0.36787944117144233</code></details> |
| fo-test-math-exp-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.3140692632779267e1", Saxon-JS 2 "23.140692632779267"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.3140692632779267e1</code><br><b>Saxon-JS 2</b>: result <code>23.140692632779267</code></details> |
| fo-test-math-exp-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-exp-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-exp-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-exp10-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-exp10-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-exp10-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e1", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e1</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| fo-test-math-exp10-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.1622776601683795e0", Saxon-JS 2 "3.1622776601683795"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.1622776601683795e0</code><br><b>Saxon-JS 2</b>: result <code>3.1622776601683795</code></details> |
| fo-test-math-exp10-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e-1", Saxon-JS 2 "0.1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e-1</code><br><b>Saxon-JS 2</b>: result <code>0.1</code></details> |
| fo-test-math-exp10-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-exp10-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-exp10-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-log-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-log-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.907755278982137e0", Saxon-JS 2 "-6.907755278982137"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.907755278982137e0</code><br><b>Saxon-JS 2</b>: result <code>-6.907755278982137</code></details> |
| fo-test-math-log-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.931471805599453e-1", Saxon-JS 2 "0.6931471805599453"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.931471805599453e-1</code><br><b>Saxon-JS 2</b>: result <code>0.6931471805599453</code></details> |
| fo-test-math-log-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log10-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log10-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log10-003 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "2.9999999999999996"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>2.9999999999999996</code></details> |
| fo-test-math-log10-004 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-3.0e0", Saxon-JS 2 "-2.9999999999999996"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-3.0e0</code><br><b>Saxon-JS 2</b>: result <code>-2.9999999999999996</code></details> |
| fo-test-math-log10-005 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.010299956639812e-1", Saxon-JS 2 "0.30102999566398114"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.010299956639812e-1</code><br><b>Saxon-JS 2</b>: result <code>0.30102999566398114</code></details> |
| fo-test-math-log10-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log10-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log10-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-log10-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sqrt-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sqrt-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-sqrt-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-sqrt-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| fo-test-math-sqrt-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.4142135623730951e0", Saxon-JS 2 "1.4142135623730951"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.4142135623730951e0</code><br><b>Saxon-JS 2</b>: result <code>1.4142135623730951</code></details> |
| fo-test-math-sqrt-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sqrt-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sqrt-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sqrt-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "8.0e0", Saxon-JS 2 "8"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>8.0e0</code><br><b>Saxon-JS 2</b>: result <code>8</code></details> |
| fo-test-math-pow-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-8.0e0", Saxon-JS 2 "-8"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-8.0e0</code><br><b>Saxon-JS 2</b>: result <code>-8</code></details> |
| fo-test-math-pow-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.25e-1", Saxon-JS 2 "0.125"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.25e-1</code><br><b>Saxon-JS 2</b>: result <code>0.125</code></details> |
| fo-test-math-pow-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.25e-1", Saxon-JS 2 "-0.125"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.25e-1</code><br><b>Saxon-JS 2</b>: result <code>-0.125</code></details> |
| fo-test-math-pow-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-pow-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-pow-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-pow-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-pow-015 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-016 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-017 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-018 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-019 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "4.0e0", Saxon-JS 2 "4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4.0e0</code><br><b>Saxon-JS 2</b>: result <code>4</code></details> |
| fo-test-math-pow-020 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.0e0", Saxon-JS 2 "2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.0e0</code><br><b>Saxon-JS 2</b>: result <code>2</code></details> |
| fo-test-math-pow-021 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-022 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-023 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-024 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-pow-025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-pow-026 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-pow-027 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-pow-028 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-pow-029 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-030 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-031 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-032 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-033 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-pow-034 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.25e0", Saxon-JS 2 "6.25"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.25e0</code><br><b>Saxon-JS 2</b>: result <code>6.25</code></details> |
| fo-test-math-pow-035 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sin-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sin-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-sin-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-sin-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-sin-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e0", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e0</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| fo-test-math-sin-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.2246467991473532e-16", Saxon-JS 2 "1.2246467991473532E-16"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.2246467991473532e-16</code><br><b>Saxon-JS 2</b>: result <code>1.2246467991473532E-16</code></details> |
| fo-test-math-sin-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sin-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-sin-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-cos-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-cos-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-cos-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| fo-test-math-cos-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.123233995736766e-17", Saxon-JS 2 "6.123233995736766E-17"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.123233995736766e-17</code><br><b>Saxon-JS 2</b>: result <code>6.123233995736766E-17</code></details> |
| fo-test-math-cos-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.123233995736766e-17", Saxon-JS 2 "6.123233995736766E-17"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.123233995736766e-17</code><br><b>Saxon-JS 2</b>: result <code>6.123233995736766E-17</code></details> |
| fo-test-math-cos-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e0", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e0</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| fo-test-math-cos-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-cos-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-cos-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-tan-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-tan-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-tan-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-tan-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "9.999999999999999e-1", Saxon-JS 2 "0.9999999999999999"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>9.999999999999999e-1</code><br><b>Saxon-JS 2</b>: result <code>0.9999999999999999</code></details> |
| fo-test-math-tan-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-9.999999999999999e-1", Saxon-JS 2 "-0.9999999999999999"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-9.999999999999999e-1</code><br><b>Saxon-JS 2</b>: result <code>-0.9999999999999999</code></details> |
| fo-test-math-tan-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.123233995736766e-17", Saxon-JS 2 "6.123233995736766E-17"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.123233995736766e-17</code><br><b>Saxon-JS 2</b>: result <code>6.123233995736766E-17</code></details> |
| fo-test-math-tan-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.123233995736766e-17", Saxon-JS 2 "-6.123233995736766E-17"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.123233995736766e-17</code><br><b>Saxon-JS 2</b>: result <code>-6.123233995736766E-17</code></details> |
| fo-test-math-tan-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.2246467991473532e-16", Saxon-JS 2 "-1.2246467991473532E-16"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.2246467991473532e-16</code><br><b>Saxon-JS 2</b>: result <code>-1.2246467991473532E-16</code></details> |
| fo-test-math-tan-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-tan-010 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-tan-011 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-asin-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-asin-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-asin-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-asin-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| fo-test-math-asin-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.5707963267948966e0", Saxon-JS 2 "-1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>-1.5707963267948966</code></details> |
| fo-test-math-asin-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-asin-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-asin-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-asin-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-acos-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-acos-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| fo-test-math-acos-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| fo-test-math-acos-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-acos-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| fo-test-math-acos-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-acos-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-acos-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-acos-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-atan-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-atan-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-atan-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-atan-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.853981633974483e-1", Saxon-JS 2 "0.7853981633974483"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.853981633974483e-1</code><br><b>Saxon-JS 2</b>: result <code>0.7853981633974483</code></details> |
| fo-test-math-atan-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-7.853981633974483e-1", Saxon-JS 2 "-0.7853981633974483"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-7.853981633974483e-1</code><br><b>Saxon-JS 2</b>: result <code>-0.7853981633974483</code></details> |
| fo-test-math-atan-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-math-atan-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| fo-test-math-atan-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.5707963267948966e0", Saxon-JS 2 "-1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>-1.5707963267948966</code></details> |
| fo-test-math-atan2-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-math-atan2-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-atan2-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| fo-test-math-atan2-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-3.141592653589793e0", Saxon-JS 2 "-3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>-3.141592653589793</code></details> |
| fo-test-math-atan2-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.5707963267948966e0", Saxon-JS 2 "-1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>-1.5707963267948966</code></details> |
| fo-test-math-atan2-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| fo-test-math-atan2-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-3.141592653589793e0", Saxon-JS 2 "-3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>-3.141592653589793</code></details> |
| fo-test-math-atan2-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| fo-test-math-atan2-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| fo-test-math-atan2-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| fo-test-fn-codepoints-to-string-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-codepoints-to-string-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-codepoints-to-string-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-codepoints-to-string-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-to-codepoints-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "84&#92;n104&#92;n233&#92;n114&#92;n232&#92;n115&#92;n101", Saxon-JS 2 "84 104 233 114 232 115 101"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>84 104 233 114 232 115 101</code><br><b>Saxon-JS 2</b>: result <code>84 104 233 114 232 115 101</code></details> |
| fo-test-fn-compare-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-compare-002 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares collation |
| fo-test-fn-compare-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-compare-004 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares collation |
| fo-test-fn-codepoint-equal-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-codepoint-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-codepoint-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-codepoint-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-codepoint-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-concat-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-concat-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-concat-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-concat-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-concat-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-concat-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-join-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-join-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-join-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-join-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-join-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-join-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-string-join-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-substring-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-010 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-011 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-length-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-string-length-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-normalize-space-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-normalize-space-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-upper-case-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-lower-case-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-translate-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-translate-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-translate-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-encode-for-uri-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-encode-for-uri-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-encode-for-uri-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-iri-to-uri-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-iri-to-uri-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-escape-html-uri-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-escape-html-uri-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-contains-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-contains-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-contains-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-contains-004 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-contains-005 | ✅ | ✅ | ⚪ | ✅ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>true()</code><br><b>Saxon-HE</b>: result <code>false()</code></details> |
| fo-test-fn-contains-006 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-contains-007 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-starts-with-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-starts-with-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-starts-with-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-starts-with-004 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-starts-with-005 | ✅ | ✅ | ⚪ | ✅ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>true()</code><br><b>Saxon-HE</b>: result <code>false()</code></details> |
| fo-test-fn-starts-with-006 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-starts-with-007 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-starts-with-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-ends-with-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-ends-with-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-ends-with-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-ends-with-004 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-ends-with-005 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-ends-with-006 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-ends-with-007 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-ends-with-008 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>true()</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>false()</code></details> |
| fo-test-fn-substring-before-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-before-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-before-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-before-004 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"abc&#92;"", Saxon-HE "&#92;"&#92;""<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>"abc"</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>""</code></details> |
| fo-test-fn-substring-before-005 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"abc--&#92;"", Saxon-HE "&#92;"abc&#92;""<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>"abc--"</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>"abc"</code></details> |
| fo-test-fn-substring-before-006 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"a&#42;b&#42;&#92;"", Saxon-HE "&#92;"&#92;""<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>"a&#42;b&#42;"</code><br><b>Saxon-HE</b>: result <code>""</code><br><b>Saxon-JS 2</b>: result <code>"a&#42;b"</code></details> |
| fo-test-fn-substring-before-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-after-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-after-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-after-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-substring-after-004 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"fghi&#92;"", Saxon-HE "&#92;"&#92;""<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>"fghi"</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>""</code></details> |
| fo-test-fn-substring-after-005 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"-fghi&#92;"", Saxon-HE "&#92;"fghi&#92;""<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>"-fghi"</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>"fghi"</code></details> |
| fo-test-fn-substring-after-006 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"&#42;f&#42;g&#42;h&#42;i&#42;&#92;"", Saxon-HE "&#92;"&#92;""<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>"&#42;f&#42;g&#42;h&#42;i&#42;"</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>""</code></details> |
| fo-test-fn-substring-after-007 | ✅ | ✅ | ⚪ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"Eureka!&#92;"", Saxon-HE "&#92;"&#92;""<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar, exemplar (async)</b>: result <code>"Eureka!"</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>""</code></details> |
| fo-test-fn-matches-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-matches-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-matches-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-matches-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-matches-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-matches-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-matches-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-matches-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-replace-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-replace-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-replace-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-replace-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-replace-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-replace-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-replace-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-replace-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-tokenize-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"red&#92;"&#92;n&#92;"green&#92;"&#92;n&#92;"blue&#92;"", Saxon-JS 2 "&#92;"red&#92;" &#92;"green&#92;" &#92;"blue&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"red" "green" "blue"</code><br><b>Saxon-JS 2</b>: result <code>"red" "green" "blue"</code></details> |
| fo-test-fn-tokenize-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"The&#92;"&#92;n&#92;"cat&#92;"&#92;n&#92;"sat&#92;"&#92;n&#92;"on&#92;"&#92;n&#92;"the&#92;"&#92;n&#92;"mat&#92;"", Saxon-JS 2 "&#92;"The&#92;" &#92;"cat&#92;" &#92;"sat&#92;" &#92;"on&#92;" &#92;"the&#92;" &#92;"mat&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"The" "cat" "sat" "on" "the" "mat"</code><br><b>Saxon-JS 2</b>: result <code>"The" "cat" "sat" "on" "the" "mat"</code></details> |
| fo-test-fn-tokenize-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"&#92;"&#92;n&#92;"red&#92;"&#92;n&#92;"green&#92;"&#92;n&#92;"blue&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"&#92;" &#92;"red&#92;" &#92;"green&#92;" &#92;"blue&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"" "red" "green" "blue" ""</code><br><b>Saxon-JS 2</b>: result <code>"" "red" "green" "blue" ""</code></details> |
| fo-test-fn-tokenize-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"1&#92;"&#92;n&#92;"15&#92;"&#92;n&#92;"24&#92;"&#92;n&#92;"50&#92;"", Saxon-JS 2 "&#92;"1&#92;" &#92;"15&#92;" &#92;"24&#92;" &#92;"50&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"1" "15" "24" "50"</code><br><b>Saxon-JS 2</b>: result <code>"1" "15" "24" "50"</code></details> |
| fo-test-fn-tokenize-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"1&#92;"&#92;n&#92;"15&#92;"&#92;n&#92;"&#92;"&#92;n&#92;"24&#92;"&#92;n&#92;"50&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "&#92;"1&#92;" &#92;"15&#92;" &#92;"&#92;" &#92;"24&#92;" &#92;"50&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"1" "15" "" "24" "50" ""</code><br><b>Saxon-JS 2</b>: result <code>"1" "15" "" "24" "50" ""</code></details> |
| fo-test-fn-tokenize-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Some unparsed&#92;"&#92;n&#92;"HTML&#92;"&#92;n&#92;"text&#92;"", Saxon-JS 2 "&#92;"Some unparsed&#92;" &#92;"HTML&#92;" &#92;"text&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Some unparsed" "HTML" "text"</code><br><b>Saxon-JS 2</b>: result <code>"Some unparsed" "HTML" "text"</code></details> |
| fo-test-fn-analyze-string-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;analyze-string-result xmlns=&#92;"http://www.w3.org/2005/xpath-functions&#92;"&#62;&#60;match&#62;The&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;cat&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match", Saxon-JS 2 "&#60;analyze-string-result&#62;&#60;match&#62;The&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;cat&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;sat&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;on&#60;/"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;analyze-string-result xmlns="http://www.w3.org/2005/xpath-functions"&#62;&#60;match&#62;The&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;cat&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;sat&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;on&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;the&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;mat&#60;/match&#62;&#60;no…</code><br><b>Saxon-JS 2</b>: result <code>&#60;analyze-string-result&#62;&#60;match&#62;The&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;cat&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;sat&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;on&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;the&#60;/match&#62;&#60;non-match&#62; &#60;/non-match&#62;&#60;match&#62;mat&#60;/match&#62;&#60;non-match&#62;.&#60;/non-match&#62;&#60;/analyze-string-result&#62;</code></details> |
| fo-test-fn-analyze-string-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;analyze-string-result xmlns=&#92;"http://www.w3.org/2005/xpath-functions&#92;"&#62;&#60;match&#62;&#60;group nr=&#92;"1&#92;"&#62;2008&#60;/group&#62;-&#60;group nr=&#92;"2&#92;"&#62;12&#60;/group&#62;-&#60;group nr=&#92;"3&#92;"&#62;03&#60;/group&#62;&#60;/match", Saxon-JS 2 "&#60;analyze-string-result&#62;&#60;match&#62;&#60;group nr=&#92;"1&#92;"&#62;2008&#60;/group&#62;-&#60;group nr=&#92;"2&#92;"&#62;12&#60;/group&#62;-&#60;group nr=&#92;"3&#92;"&#62;03&#60;/group&#62;&#60;/match&#62;&#60;/analyze-string-result&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;analyze-string-result xmlns="http://www.w3.org/2005/xpath-functions"&#62;&#60;match&#62;&#60;group nr="1"&#62;2008&#60;/group&#62;-&#60;group nr="2"&#62;12&#60;/group&#62;-&#60;group nr="3"&#62;03&#60;/group&#62;&#60;/match&#62;&#60;/analyze-string-result&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;analyze-string-result&#62;&#60;match&#62;&#60;group nr="1"&#62;2008&#60;/group&#62;-&#60;group nr="2"&#62;12&#60;/group&#62;-&#60;group nr="3"&#62;03&#60;/group&#62;&#60;/match&#62;&#60;/analyze-string-result&#62;</code></details> |
| fo-test-fn-analyze-string-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;analyze-string-result xmlns=&#92;"http://www.w3.org/2005/xpath-functions&#92;"&#62;&#60;match&#62;&#60;group nr=&#92;"1&#92;"&#62;A&#60;/group&#62;&#60;group nr=&#92;"2&#92;"&#62;1&#60;/group&#62;&#60;/match&#62;&#60;non-match&#62;,&#60;/non-match&#62;&#60;matc", Saxon-JS 2 "&#60;analyze-string-result&#62;&#60;match&#62;&#60;group nr=&#92;"1&#92;"&#62;A&#60;/group&#62;&#60;group nr=&#92;"2&#92;"&#62;1&#60;/group&#62;&#60;/match&#62;&#60;non-match&#62;,&#60;/non-match&#62;&#60;match&#62;&#60;group nr=&#92;"1&#92;"&#62;C&#60;/group&#62;&#60;group nr=&#92;"2&#92;"&#62;15&#60;/grou"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;analyze-string-result xmlns="http://www.w3.org/2005/xpath-functions"&#62;&#60;match&#62;&#60;group nr="1"&#62;A&#60;/group&#62;&#60;group nr="2"&#62;1&#60;/group&#62;&#60;/match&#62;&#60;non-match&#62;,&#60;/non-match&#62;&#60;match&#62;&#60;group nr="1"&#62;C&#60;/group&#62;&#60;group nr="2"&#62;15&#60;/group&#62;&#60;/match&#62;&#60;non-match&#62;,,&#60;/non-match&#62;&#60;match&#62;&#60;group nr="1"&#62;D&#60;/group&#62;&#60;group nr="2"&#62;24&#60;/group&#62;&#60;/ma…</code><br><b>Saxon-JS 2</b>: result <code>&#60;analyze-string-result&#62;&#60;match&#62;&#60;group nr="1"&#62;A&#60;/group&#62;&#60;group nr="2"&#62;1&#60;/group&#62;&#60;/match&#62;&#60;non-match&#62;,&#60;/non-match&#62;&#60;match&#62;&#60;group nr="1"&#62;C&#60;/group&#62;&#60;group nr="2"&#62;15&#60;/group&#62;&#60;/match&#62;&#60;non-match&#62;,,&#60;/non-match&#62;&#60;match&#62;&#60;group nr="1"&#62;D&#60;/group&#62;&#60;group nr="2"&#62;24&#60;/group&#62;&#60;/match&#62;&#60;non-match&#62;, &#60;/non-match&#62;&#60;match&#62;&#60;group nr="…</code></details> |
| fo-test-fn-contains-token-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-contains-token-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-contains-token-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-contains-token-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-true-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-false-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-boolean-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-boolean-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-boolean-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-not-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-not-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-not-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-years-from-duration-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-years-from-duration-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-years-from-duration-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-months-from-duration-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-months-from-duration-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-months-from-duration-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-days-from-duration-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-days-from-duration-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-days-from-duration-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-duration-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-duration-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-duration-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-duration-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-minutes-from-duration-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-minutes-from-duration-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-seconds-from-duration-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-seconds-from-duration-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-dateTime-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-12-31T12:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-12-31T12:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-12-31T12:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-12-31T12:00:00")</code></details> |
| fo-test-fn-dateTime-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-12-31T00:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-12-31T00:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-12-31T00:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-12-31T00:00:00")</code></details> |
| fo-test-fn-year-from-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-year-from-dateTime-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-year-from-dateTime-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-year-from-dateTime-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-year-from-dateTime-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-month-from-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-month-from-dateTime-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-month-from-dateTime-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-day-from-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-day-from-dateTime-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-day-from-dateTime-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-dateTime-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-dateTime-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-dateTime-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-dateTime-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-minutes-from-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-minutes-from-dateTime-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-seconds-from-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-timezone-from-dateTime-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| fo-test-fn-timezone-from-dateTime-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| fo-test-fn-timezone-from-dateTime-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-year-from-date-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-year-from-date-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-year-from-date-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-month-from-date-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-month-from-date-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-day-from-date-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-day-from-date-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-timezone-from-date-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| fo-test-fn-timezone-from-date-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| fo-test-fn-hours-from-time-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-time-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-time-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-time-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-hours-from-time-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-minutes-from-time-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-seconds-from-time-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-timezone-from-time-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT5H&#92;")", Saxon-HE "xs:duration(&#92;"-PT5H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT5H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT5H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT5H")</code></details> |
| fo-test-fn-timezone-from-time-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-adjust-dateTime-to-timezone-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-adjust-dateTime-to-timezone-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-adjust-dateTime-to-timezone-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-adjust-dateTime-to-timezone-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2002-03-08T03:00:00+10:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2002-03-08T03:00:00+10:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2002-03-08T03:00:00+10:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2002-03-08T03:00:00+10:00")</code></details> |
| fo-test-fn-adjust-dateTime-to-timezone-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2002-03-06T15:00:00-08:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2002-03-06T15:00:00-08:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2002-03-06T15:00:00-08:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2002-03-06T15:00:00-08:00")</code></details> |
| fo-test-fn-adjust-dateTime-to-timezone-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2002-03-07T10:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2002-03-07T10:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2002-03-07T10:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2002-03-07T10:00:00")</code></details> |
| fo-test-fn-adjust-dateTime-to-timezone-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2002-03-07T10:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2002-03-07T10:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2002-03-07T10:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2002-03-07T10:00:00")</code></details> |
| fo-test-fn-adjust-date-to-timezone-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-adjust-date-to-timezone-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-adjust-date-to-timezone-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2002-03-07&#92;")", Saxon-JS 2 "xs:date (&#92;"2002-03-07&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2002-03-07")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2002-03-07")</code></details> |
| fo-test-fn-adjust-date-to-timezone-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2002-03-07&#92;")", Saxon-JS 2 "xs:date (&#92;"2002-03-07&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2002-03-07")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2002-03-07")</code></details> |
| fo-test-fn-adjust-time-to-timezone-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"17:00:00Z&#92;")", Saxon-JS 2 "xs:time (&#92;"17:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("17:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("17:00:00Z")</code></details> |
| fo-test-fn-adjust-time-to-timezone-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-adjust-time-to-timezone-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-adjust-time-to-timezone-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"10:00:00&#92;")", Saxon-JS 2 "xs:time (&#92;"10:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("10:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("10:00:00")</code></details> |
| fo-test-fn-adjust-time-to-timezone-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"10:00:00&#92;")", Saxon-JS 2 "xs:time (&#92;"10:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("10:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("10:00:00")</code></details> |
| fo-test-fn-adjust-time-to-timezone-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"03:00:00+10:00&#92;")", Saxon-JS 2 "xs:time (&#92;"03:00:00+10:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("03:00:00+10:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("03:00:00+10:00")</code></details> |
| fo-test-fn-parse-ietf-date-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1994-06-06T07:29:35Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1994-06-06T07:29:35Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1994-06-06T07:29:35Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1994-06-06T07:29:35Z")</code></details> |
| fo-test-fn-parse-ietf-date-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1994-06-06T07:29:35Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1994-06-06T07:29:35Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1994-06-06T07:29:35Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1994-06-06T07:29:35Z")</code></details> |
| fo-test-fn-parse-ietf-date-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2013-06-06T11:54:45-05:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2013-06-06T11:54:45-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2013-06-06T11:54:45-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2013-06-06T11:54:45-05:00")</code></details> |
| fo-test-fn-parse-ietf-date-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1994-11-06T08:49:37Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1994-11-06T08:49:37Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1994-11-06T08:49:37Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1994-11-06T08:49:37Z")</code></details> |
| fo-test-fn-parse-ietf-date-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1994-06-06T07:29:35+05:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1994-06-06T07:29:35+05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1994-06-06T07:29:35+05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1994-06-06T07:29:35+05:00")</code></details> |
| fo-test-fn-local-name-from-QName-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-namespace-uri-from-QName-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-namespace-uri-for-prefix-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-namespace-uri-for-prefix-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-namespace-uri-for-prefix-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-namespace-uri-for-prefix-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-namespace-uri-for-prefix-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-number-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-number-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-path-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-index-of-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-index-of-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n5", Saxon-JS 2 "2 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 5</code><br><b>Saxon-JS 2</b>: result <code>2 5</code></details> |
| fo-test-fn-index-of-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4", Saxon-JS 2 "1 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4</code><br><b>Saxon-JS 2</b>: result <code>1 4</code></details> |
| fo-test-fn-index-of-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-index-of-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n4", Saxon-JS 2 "3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 4</code><br><b>Saxon-JS 2</b>: result <code>3 4</code></details> |
| fo-test-fn-empty-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-empty-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-empty-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-empty-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-empty-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-exists-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-exists-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-exists-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-exists-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-exists-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-distinct-values-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| fo-test-fn-distinct-values-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"cherry&#92;"&#92;n&#92;"plum&#92;"", Saxon-JS 2 "&#92;"cherry&#92;" &#92;"plum&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"cherry" "plum"</code><br><b>Saxon-JS 2</b>: result <code>"cherry" "plum"</code></details> |
| fo-test-fn-insert-before-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-insert-before-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-insert-before-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-insert-before-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-insert-before-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-remove-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-remove-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-remove-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-remove-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-head-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-head-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-head-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-head-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-tail-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>2 3 4 5</code></details> |
| fo-test-fn-tail-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"b" "c"</code></details> |
| fo-test-fn-tail-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-tail-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-tail-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-reverse-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-reverse-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-reverse-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-reverse-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-reverse-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#91;4,5,6&#93;&#92;n&#91;1,2,3&#93;", Saxon-JS 2 "&#91;4,5,6&#93; &#91;1,2,3&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;4,5,6&#93; &#91;1,2,3&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;4,5,6&#93; &#91;1,2,3&#93;</code></details> |
| fo-test-fn-subsequence-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-subsequence-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-unordered-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| fo-test-fn-deep-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-deep-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-deep-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-deep-equal-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-deep-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-deep-equal-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-deep-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-count-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-count-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-count-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-count-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-count-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-count-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-avg-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-avg-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-avg-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-avg-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| fo-test-fn-avg-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-max-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-max-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-max-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "5.0e0", Saxon-JS 2 "5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5.0e0</code><br><b>Saxon-JS 2</b>: result <code>5</code></details> |
| fo-test-fn-max-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2100-01-01&#92;")", Saxon-JS 2 "xs:date (&#92;"2100-01-01&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2100-01-01")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2100-01-01")</code></details> |
| fo-test-fn-max-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-min-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-min-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-min-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "5.0e0", Saxon-JS 2 "5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5.0e0</code><br><b>Saxon-JS 2</b>: result <code>5</code></details> |
| fo-test-fn-min-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1900-01-01&#92;")", Saxon-JS 2 "xs:date (&#92;"1900-01-01&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1900-01-01")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1900-01-01")</code></details> |
| fo-test-fn-min-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-sum-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-sum-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-sum-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-sum-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-sum-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-sum-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-sum-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-sum-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-sum-009 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-id-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-id-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-element-with-id-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-element-with-id-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-idref-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-idref-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-serialize-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-serialize-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-last-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-function-lookup-001 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: fn).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"bcd"</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: fn</details> |
| fo-test-fn-function-name-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{http://www.w3.org/2005/xpath-functions}substring", Saxon-JS 2 "xs:QName (&#92;"substring&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://www.w3.org/2005/xpath-functions}substring</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("substring")</code></details> |
| fo-test-fn-function-name-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-function-arity-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-function-arity-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-function-arity-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-for-each-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4&#92;n9&#92;n16&#92;n25", Saxon-JS 2 "1 4 9 16 25"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4 9 16 25</code><br><b>Saxon-JS 2</b>: result <code>1 4 9 16 25</code></details> |
| fo-test-fn-for-each-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "106&#92;n111&#92;n104&#92;n110&#92;n106&#92;n97&#92;n110&#92;n101", Saxon-JS 2 "106 111 104 110 106 97 110 101"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>106 111 104 110 106 97 110 101</code><br><b>Saxon-JS 2</b>: result <code>106 111 104 110 106 97 110 101</code></details> |
| fo-test-fn-for-each-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "23&#92;n29", Saxon-JS 2 "23 29"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>23 29</code><br><b>Saxon-JS 2</b>: result <code>23 29</code></details> |
| fo-test-fn-filter-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4&#92;n6&#92;n8&#92;n10", Saxon-JS 2 "2 4 6 8 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4 6 8 10</code><br><b>Saxon-JS 2</b>: result <code>2 4 6 8 10</code></details> |
| fo-test-fn-filter-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-left-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-left-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-left-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-left-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-left-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n4&#92;n3&#92;n2&#92;n1", Saxon-JS 2 "5 4 3 2 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 4 3 2 1</code><br><b>Saxon-JS 2</b>: result <code>5 4 3 2 1</code></details> |
| fo-test-fn-fold-left-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-left-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-left-008 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-right-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-right-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-fold-right-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-for-each-pair-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ax&#92;"&#92;n&#92;"by&#92;"&#92;n&#92;"cz&#92;"", Saxon-JS 2 "&#92;"ax&#92;" &#92;"by&#92;" &#92;"cz&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ax" "by" "cz"</code><br><b>Saxon-JS 2</b>: result <code>"ax" "by" "cz"</code></details> |
| fo-test-fn-for-each-pair-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "11&#92;n22&#92;n33&#92;n44&#92;n55", Saxon-JS 2 "11 22 33 44 55"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>11 22 33 44 55</code><br><b>Saxon-JS 2</b>: result <code>11 22 33 44 55</code></details> |
| fo-test-fn-for-each-pair-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n6&#92;n12&#92;n20&#92;n30&#92;n42&#92;n56", Saxon-JS 2 "2 6 12 20 30 42 56"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 6 12 20 30 42 56</code><br><b>Saxon-JS 2</b>: result <code>2 6 12 20 30 42 56</code></details> |
| fo-test-fn-sort-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n3&#92;n4&#92;n5&#92;n6", Saxon-JS 2 "1 3 4 5 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 3 4 5 6</code><br><b>Saxon-JS 2</b>: result <code>1 3 4 5 6</code></details> |
| fo-test-fn-sort-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n-2&#92;n5&#92;n8&#92;n10&#92;n-10&#92;n10", Saxon-JS 2 "1 -2 5 8 10 -10 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 -2 5 8 10 -10 10</code><br><b>Saxon-JS 2</b>: result <code>1 -2 5 8 10 -10 10</code></details> |
| fo-test-fn-apply-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-merge-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-merge-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-merge-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-merge-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-merge-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-merge-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-keys-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2", Saxon-JS 2 "1 2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2</code><br><b>Saxon-JS 2</b>: result <code>1 2</code></details> |
| fo-test-map-contains-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-contains-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-contains-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-contains-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-contains-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-get-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-get-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-get-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-find-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-find-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-find-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-find-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-put-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-put-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-entry-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-remove-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-remove-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-remove-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-remove-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-map-for-each-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2", Saxon-JS 2 "1 2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2</code><br><b>Saxon-JS 2</b>: result <code>1 2</code></details> |
| fo-test-map-for-each-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"yes&#92;"&#92;n&#92;"no&#92;"", Saxon-JS 2 "&#92;"yes&#92;" &#92;"no&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"yes" "no"</code><br><b>Saxon-JS 2</b>: result <code>"yes" "no"</code></details> |
| fo-test-map-for-each-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-size-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-map-size-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-collation-key-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-collation-key-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| fo-test-fn-json-to-xml-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-json-to-xml-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-json-to-xml-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-json-to-xml-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "ww.w3.org/2005/xpath-functions&#92;"&#62;&#60;string key=&#92;"x&#92;" escaped=&#92;"true&#92;"&#62;&#92;&#92;&#92;&#92;&#60;/string&#62;&#60;string key=&#92;"y&#92;"&#62;%&#60;/string&#62;&#60;/map&#62;", Saxon-JS 2 "ww.w3.org/2005/xpath-functions&#92;"&#62;&#60;string escaped=&#92;"true&#92;" key=&#92;"x&#92;"&#62;&#92;&#92;&#92;&#92;&#60;/string&#62;&#60;string key=&#92;"y&#92;"&#62;%&#60;/string&#62;&#60;/map&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;map xmlns="http://www.w3.org/2005/xpath-functions"&#62;&#60;string key="x" escaped="true"&#62;&#92;&#92;&#60;/string&#62;&#60;string key="y"&#62;%&#60;/string&#62;&#60;/map&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;map xmlns="http://www.w3.org/2005/xpath-functions"&#62;&#60;string escaped="true" key="x"&#62;&#92;&#92;&#60;/string&#62;&#60;string key="y"&#62;%&#60;/string&#62;&#60;/map&#62;</code></details> |
| fo-test-fn-parse-json-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "map{&#92;"x&#92;":1.0e0,&#92;"y&#92;":&#91;3.0e0,4.0e0,5.0e0&#93;}", Saxon-JS 2 "map{&#92;"x&#92;":1,&#92;"y&#92;":&#91;3,4,5&#93;}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{"x":1.0e0,"y":&#91;3.0e0,4.0e0,5.0e0&#93;}</code><br><b>Saxon-JS 2</b>: result <code>map{"x":1,"y":&#91;3,4,5&#93;}</code></details> |
| fo-test-fn-parse-json-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-parse-json-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-parse-json-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-parse-json-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-parse-json-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-fn-parse-json-007 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPTY0004 (Option fallback must be a function(xs:string) as xs:string).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{"x":"&#92;","y":"&#91;&#92;u0000&#93;"}</code><br><b>Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-JS 2</b> ❌ XPTY0004: Option fallback must be a function(xs:string) as xs:string</details> |
| fo-test-array-size-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-size-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-size-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-size-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-get-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-get-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-put-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-put-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-put-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-append-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-append-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-append-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-join-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-join-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-join-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-join-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-join-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-subarray-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-subarray-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-subarray-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-subarray-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-subarray-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-subarray-006 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-subarray-007 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-remove-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-remove-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-remove-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-remove-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-remove-005 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-insert-before-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-insert-before-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-insert-before-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-head-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-head-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-head-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| fo-test-array-tail-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-tail-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-reverse-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-reverse-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-reverse-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-reverse-004 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-for-each-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-for-each-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-filter-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-filter-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-filter-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-fold-left-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-fold-left-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-fold-left-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-fold-right-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-fold-right-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-fold-right-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-for-each-pair-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-for-each-pair-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-sort-001 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-sort-002 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-sort-003 | ✅ | ✅ | ✅ | ✅ |  |
| fo-test-array-flatten-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4&#92;n6&#92;n5&#92;n3", Saxon-JS 2 "1 4 6 5 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4 6 5 3</code><br><b>Saxon-JS 2</b>: result <code>1 4 6 5 3</code></details> |
| fo-test-array-flatten-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n5&#92;n10&#92;n11&#92;n12&#92;n13", Saxon-JS 2 "1 2 5 10 11 12 13"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 5 10 11 12 13</code><br><b>Saxon-JS 2</b>: result <code>1 2 5 10 11 12 13</code></details> |
| fo-test-array-flatten-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n0&#92;n1&#92;n1&#92;n0&#92;n1&#92;n0&#92;n0", Saxon-JS 2 "1 0 1 1 0 1 0 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 0 1 1 0 1 0 0</code><br><b>Saxon-JS 2</b>: result <code>1 0 1 1 0 1 0 0</code></details> |
