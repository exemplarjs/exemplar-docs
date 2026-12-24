# XPath conformance: Operators

[Conformance](../index.md) › [XPath](../qt3.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [op-add-dayTimeDurations](#op-add-daytimedurations) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-dayTimeDuration-to-date](#op-add-daytimeduration-to-date) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-dayTimeDuration-to-dateTime](#op-add-daytimeduration-to-datetime) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-dayTimeDuration-to-time](#op-add-daytimeduration-to-time) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-yearMonthDurations](#op-add-yearmonthdurations) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-yearMonthDuration-to-date](#op-add-yearmonthduration-to-date) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-yearMonthDuration-to-dateTime](#op-add-yearmonthduration-to-datetime) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-anyURI-equal](#op-anyuri-equal) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-anyURI-greater-than](#op-anyuri-greater-than) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-anyURI-less-than](#op-anyuri-less-than) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-bang](#op-bang) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-base64Binary-equal](#op-base64binary-equal) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-base64Binary-less-than](#op-base64binary-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-base64Binary-greater-than](#op-base64binary-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-boolean-equal](#op-boolean-equal) | 49 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-boolean-greater-than](#op-boolean-greater-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-boolean-less-than](#op-boolean-less-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-concat](#op-concat) | 92 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-concatenate](#op-concatenate) | 54 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-date-equal](#op-date-equal) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-date-greater-than](#op-date-greater-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-date-less-than](#op-date-less-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dateTime-equal](#op-datetime-equal) | 63 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dateTime-greater-than](#op-datetime-greater-than) | 36 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dateTime-less-than](#op-datetime-less-than) | 36 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dayTimeDuration-greater-than](#op-daytimeduration-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dayTimeDuration-less-than](#op-daytimeduration-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-divide-dayTimeDuration](#op-divide-daytimeduration) | 37 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-divide-dayTimeDuration-by-dayTimeDuration](#op-divide-daytimeduration-by-daytimeduration) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 96.0% ✅ · 4.0% ❌ |
| [op-divide-yearMonthDuration](#op-divide-yearmonthduration) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-divide-yearMonthDuration-by-yearMonthDuration](#op-divide-yearmonthduration-by-yearmonthduration) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-duration-equal](#op-duration-equal) | 144 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-except](#op-except) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gDay-equal](#op-gday-equal) | 45 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gMonth-equal](#op-gmonth-equal) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gMonthDay-equal](#op-gmonthday-equal) | 45 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gYear-equal](#op-gyear-equal) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gYearMonth-equal](#op-gyearmonth-equal) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-hexBinary-equal](#op-hexbinary-equal) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-hexBinary-greater-than](#op-hexbinary-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-hexBinary-less-than](#op-hexbinary-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-intersect](#op-intersect) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-is-same-node](#op-is-same-node) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-multiply-dayTimeDuration](#op-multiply-daytimeduration) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-multiply-yearMonthDuration](#op-multiply-yearmonthduration) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-node-after](#op-node-after) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-node-before](#op-node-before) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-NOTATION-equal](#op-notation-equal) | 0 | – | – | – | – |
| [op-numeric-add](#op-numeric-add) | 131 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-equal](#op-numeric-equal) | 178 | 100% ✅ | 100% ✅ | 100% ✅ | 98.9% ✅ · 1.1% ❌ |
| [op-numeric-divide](#op-numeric-divide) | 119 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-greater-than](#op-numeric-greater-than) | 92 | 100% ✅ | 100% ✅ | 100% ✅ | 98.9% ✅ · 1.1% ❌ |
| [op-numeric-integer-divide](#op-numeric-integer-divide) | 125 | 100% ✅ | 100% ✅ | 100% ✅ | 99.2% ✅ · 0.8% ❌ |
| [op-numeric-less-than](#op-numeric-less-than) | 154 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-mod](#op-numeric-mod) | 113 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-multiply](#op-numeric-multiply) | 73 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-subtract](#op-numeric-subtract) | 106 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-unary-minus](#op-numeric-unary-minus) | 62 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-unary-plus](#op-numeric-unary-plus) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-QName-equal](#op-qname-equal) | 36 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-string-equal](#op-string-equal) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-string-greater-than](#op-string-greater-than) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-string-less-than](#op-string-less-than) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dates](#op-subtract-dates) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dateTimes](#op-subtract-datetimes) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDuration-from-date](#op-subtract-daytimeduration-from-date) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDuration-from-dateTime](#op-subtract-daytimeduration-from-datetime) | 20 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDuration-from-time](#op-subtract-daytimeduration-from-time) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDurations](#op-subtract-daytimedurations) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-times](#op-subtract-times) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-yearMonthDuration-from-date](#op-subtract-yearmonthduration-from-date) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-yearMonthDuration-from-dateTime](#op-subtract-yearmonthduration-from-datetime) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-yearMonthDurations](#op-subtract-yearmonthdurations) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-time-equal](#op-time-equal) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-time-greater-than](#op-time-greater-than) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-time-less-than](#op-time-less-than) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-to](#op-to) | 166 | 100% ✅ | 100% ✅ | 100% ✅ | 92.2% ✅ · 7.8% ❌ |
| [op-union](#op-union) | 20 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-yearMonthDuration-greater-than](#op-yearmonthduration-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-yearMonthDuration-less-than](#op-yearmonthduration-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-same-key](#op-same-key) | 11 | 100% ✅ | 100% ✅ | 100% ✅ | 90.9% ✅ · 9.1% ❌ |
| **All** | 3545 | 100% ✅ | 100% ✅ | 100% ✅ | 99.5% ✅ · 0.5% ❌ |

## op-add-dayTimeDurations

exemplar: 24 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 24 ✅ · 0 ❌ · 0 ⚪

61 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-add-dayTimeDurations2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-add-dayTimeDurations2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P15DT11H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"P15DT11H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P15DT11H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P15DT11H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P15DT11H59M59S")</code></details> |
| op-add-dayTimeDurations2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P31DT23H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"P31DT23H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P31DT23H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P31DT23H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P31DT23H59M59S")</code></details> |
| op-add-dayTimeDurations2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P15DT11H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"P15DT11H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P15DT11H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P15DT11H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P15DT11H59M59S")</code></details> |
| op-add-dayTimeDurations2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P31DT23H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"P31DT23H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P31DT23H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P31DT23H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P31DT23H59M59S")</code></details> |
| op-add-dayTimeDurations-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P8DT5M&#92;")", Saxon-HE "xs:duration(&#92;"P8DT5M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P8DT5M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P8DT5M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P8DT5M")</code></details> |
| op-add-dayTimeDurations-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P1DT1H1M&#92;")", Saxon-HE "xs:duration(&#92;"-P1DT1H1M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P1DT1H1M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1DT1H1M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P1DT1H1M")</code></details> |
| op-add-dayTimeDurations-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDurations-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationAdd-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationAdd-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationAdd-3 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-add-dayTimeDurations-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-dayTimeDurations-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-dayTimeDurations-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-plus-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-add-dayTimeDuration-to-date

exemplar: 22 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 22 ✅ · 0 ❌ · 0 ⚪

27 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-add-dayTimeDuration-to-date2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1970-01-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1970-01-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1970-01-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1970-01-01Z")</code></details> |
| op-add-dayTimeDuration-to-date2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1983-11-17Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1983-11-17Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1983-11-17Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1983-11-17Z")</code></details> |
| op-add-dayTimeDuration-to-date2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2030-12-31Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2030-12-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2030-12-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2030-12-31Z")</code></details> |
| op-add-dayTimeDuration-to-date2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1970-01-16Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1970-01-16Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1970-01-16Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1970-01-16Z")</code></details> |
| op-add-dayTimeDuration-to-date2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1970-02-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1970-02-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1970-02-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1970-02-01Z")</code></details> |
| op-add-dayTimeDuration-to-date-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2004-11-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2004-11-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2004-11-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2004-11-01Z")</code></details> |
| op-add-dayTimeDuration-to-datealt-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"0000-12-20Z&#92;")", Saxon-JS 2 "xs:date (&#92;"0000-12-20Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("0000-12-20Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("0000-12-20Z")</code></details> |
| op-add-dayTimeDuration-to-date-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-date-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateAddDTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateAddDTD-2 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-add-dayTimeDuration-to-date-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-dayTimeDuration-to-date-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-dayTimeDuration-to-date-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Add-UnionType-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Add-UnionType-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-add-dayTimeDuration-to-dateTime

exemplar: 24 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 24 ✅ · 0 ❌ · 0 ⚪

27 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-add-dayTimeDuration-to-dateTime2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1970-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1970-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1970-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1970-01-01T00:00:00Z")</code></details> |
| op-add-dayTimeDuration-to-dateTime2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1996-04-07T01:40:52Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1996-04-07T01:40:52Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1996-04-07T01:40:52Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1996-04-07T01:40:52Z")</code></details> |
| op-add-dayTimeDuration-to-dateTime2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2030-12-31T23:59:59Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2030-12-31T23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2030-12-31T23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2030-12-31T23:59:59Z")</code></details> |
| op-add-dayTimeDuration-to-dateTime2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1970-01-16T11:59:59Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1970-01-16T11:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1970-01-16T11:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1970-01-16T11:59:59Z")</code></details> |
| op-add-dayTimeDuration-to-dateTime2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1970-02-01T23:59:59Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1970-02-01T23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1970-02-01T23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1970-02-01T23:59:59Z")</code></details> |
| op-add-dayTimeDuration-to-dateTime-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2000-11-02T12:27:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2000-11-02T12:27:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2000-11-02T12:27:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2000-11-02T12:27:00")</code></details> |
| op-add-dayTimeDuration-to-dateTime-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"0000-12-21T09:09:11Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"0000-12-21T09:09:11Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("0000-12-21T09:09:11Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("0000-12-21T09:09:11Z")</code></details> |
| op-add-dayTimeDuration-to-dateTime-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-dateTime-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeAddDTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeAddDTD-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeAddDTD-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeAddDTD-4 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-add-dayTimeDuration-to-dateTime-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-dayTimeDuration-to-dateTime-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-dayTimeDuration-to-dateTime-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-add-dayTimeDuration-to-time

exemplar: 24 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 24 ✅ · 0 ❌ · 0 ⚪

26 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-add-dayTimeDuration-to-time2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"00:00:00Z&#92;")", Saxon-JS 2 "xs:time (&#92;"00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("00:00:00Z")</code></details> |
| op-add-dayTimeDuration-to-time2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"08:03:35Z&#92;")", Saxon-JS 2 "xs:time (&#92;"08:03:35Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("08:03:35Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("08:03:35Z")</code></details> |
| op-add-dayTimeDuration-to-time2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"23:59:59Z&#92;")", Saxon-JS 2 "xs:time (&#92;"23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("23:59:59Z")</code></details> |
| op-add-dayTimeDuration-to-time2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"11:59:59Z&#92;")", Saxon-JS 2 "xs:time (&#92;"11:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("11:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("11:59:59Z")</code></details> |
| op-add-dayTimeDuration-to-time2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"23:59:59Z&#92;")", Saxon-JS 2 "xs:time (&#92;"23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("23:59:59Z")</code></details> |
| op-add-dayTimeDuration-to-time-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"12:27:00&#92;")", Saxon-JS 2 "xs:time (&#92;"12:27:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("12:27:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("12:27:00")</code></details> |
| op-add-dayTimeDuration-to-time-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"02:27:00+03:00&#92;")", Saxon-JS 2 "xs:time (&#92;"02:27:00+03:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("02:27:00+03:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("02:27:00+03:00")</code></details> |
| op-add-dayTimeDuration-to-time-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"06:00:06&#92;")", Saxon-JS 2 "xs:time (&#92;"06:00:06&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("06:00:06")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("06:00:06")</code></details> |
| op-add-dayTimeDuration-to-time-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-timealt-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-dayTimeDuration-to-time-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeAddDTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeAddDTD-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-TimeAddDTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-add-dayTimeDuration-to-time-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-dayTimeDuration-to-time-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-add-yearMonthDurations

exemplar: 24 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 24 ✅ · 0 ❌ · 0 ⚪

27 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-add-yearMonthDurations2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-add-yearMonthDurations2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1000Y6M&#92;")", Saxon-HE "xs:duration(&#92;"P1000Y6M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1000Y6M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1000Y6M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1000Y6M")</code></details> |
| op-add-yearMonthDurations2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P2031Y&#92;")", Saxon-HE "xs:duration(&#92;"P2031Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P2031Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2031Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P2031Y")</code></details> |
| op-add-yearMonthDurations2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1000Y6M&#92;")", Saxon-HE "xs:duration(&#92;"P1000Y6M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1000Y6M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1000Y6M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1000Y6M")</code></details> |
| op-add-yearMonthDurations2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P2031Y&#92;")", Saxon-HE "xs:duration(&#92;"P2031Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P2031Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2031Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P2031Y")</code></details> |
| op-add-yearMonthDurations-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P6Y2M&#92;")", Saxon-HE "xs:duration(&#92;"P6Y2M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P6Y2M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P6Y2M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P6Y2M")</code></details> |
| op-add-yearMonthDurations-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P1Y1M&#92;")", Saxon-HE "xs:duration(&#92;"-P1Y1M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P1Y1M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1Y1M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P1Y1M")</code></details> |
| op-add-yearMonthDurations-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDurations-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAdd-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAdd-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAdd-3 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-add-yearMonthDurations-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-yearMonthDurations-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-yearMonthDurations-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-add-yearMonthDuration-to-date

exemplar: 24 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 24 ✅ · 0 ❌ · 0 ⚪

27 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-add-yearMonthDuration-to-date2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1970-01-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1970-01-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1970-01-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1970-01-01Z")</code></details> |
| op-add-yearMonthDuration-to-date2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1983-11-17Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1983-11-17Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1983-11-17Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1983-11-17Z")</code></details> |
| op-add-yearMonthDuration-to-date2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2030-12-31Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2030-12-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2030-12-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2030-12-31Z")</code></details> |
| op-add-yearMonthDuration-to-date2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2970-07-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2970-07-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2970-07-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2970-07-01Z")</code></details> |
| op-add-yearMonthDuration-to-date2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"4001-01-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"4001-01-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("4001-01-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("4001-01-01Z")</code></details> |
| op-add-yearMonthDuration-to-date-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2001-12-30&#92;")", Saxon-JS 2 "xs:date (&#92;"2001-12-30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2001-12-30")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2001-12-30")</code></details> |
| op-add-yearMonthDuration-to-date-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"-0020-06-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"-0020-06-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("-0020-06-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("-0020-06-01Z")</code></details> |
| op-add-yearMonthDuration-to-date-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-date-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateAddYMD-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateAddYMD-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateAddYMD-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateAddYMD-4 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-add-yearMonthDuration-to-date-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-yearMonthDuration-to-date-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-yearMonthDuration-to-date-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-add-yearMonthDuration-to-dateTime

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 26 ✅ · 0 ❌ · 0 ⚪

29 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-add-yearMonthDuration-to-dateTime2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1970-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1970-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1970-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1970-01-01T00:00:00Z")</code></details> |
| op-add-yearMonthDuration-to-dateTime2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1996-04-07T01:40:52Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1996-04-07T01:40:52Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1996-04-07T01:40:52Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1996-04-07T01:40:52Z")</code></details> |
| op-add-yearMonthDuration-to-dateTime2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2030-12-31T23:59:59Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2030-12-31T23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2030-12-31T23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2030-12-31T23:59:59Z")</code></details> |
| op-add-yearMonthDuration-to-dateTime2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2970-07-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2970-07-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2970-07-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2970-07-01T00:00:00Z")</code></details> |
| op-add-yearMonthDuration-to-dateTime2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"4001-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"4001-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("4001-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("4001-01-01T00:00:00Z")</code></details> |
| op-add-yearMonthDuration-to-dateTime-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2001-12-30T11:12:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2001-12-30T11:12:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2001-12-30T11:12:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2001-12-30T11:12:00")</code></details> |
| op-add-yearMonthDuration-to-dateTime-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTimealt-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"-0020-06-01T01:01:01Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"-0020-06-01T01:01:01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("-0020-06-01T01:01:01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("-0020-06-01T01:01:01Z")</code></details> |
| op-add-yearMonthDuration-to-dateTime-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-add-yearMonthDuration-to-dateTime-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAddDT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAddDT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAddDT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAddDT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAddDT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationAddDT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-add-yearMonthDuration-to-dateTime-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-yearMonthDuration-to-dateTime-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-add-yearMonthDuration-to-dateTime-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-anyURI-equal

exemplar: 22 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 22 ✅ · 0 ❌ · 0 ⚪

22 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K-AnyURIEqual-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-AnyURIEqual-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURIEqual-12 | ✅ | ✅ | ✅ | ✅ |  |

## op-anyURI-greater-than

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

10 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K2-AnyURILeGe-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILeGe-10 | ✅ | ✅ | ✅ | ✅ |  |

## op-anyURI-less-than

exemplar: 8 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 8 ✅ · 0 ❌ · 0 ⚪

8 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K2-AnyURILtGt-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILtGt-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILtGt-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILtGt-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILtGt-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILtGt-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILtGt-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-AnyURILtGt-8 | ✅ | ✅ | ✅ | ✅ |  |

## op-bang

exemplar: 14 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 14 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 14 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 14 ✅ · 0 ❌ · 0 ⚪

14 tests, 11 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| bang-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n4&#92;n9&#92;n16&#92;n25&#92;n36&#92;n49&#92;n64&#92;n81&#92;n100", Saxon-JS 2 "1 4 9 16 25 36 49 64 81 100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 4 9 16 25 36 49 64 81 100</code><br><b>Saxon-JS 2</b>: result <code>1 4 9 16 25 36 49 64 81 100</code></details> |
| bang-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n4&#92;n5", Saxon-JS 2 "3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 4 5</code><br><b>Saxon-JS 2</b>: result <code>3 4 5</code></details> |
| bang-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| bang-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "false()&#92;nfalse()&#92;ntrue()", Saxon-JS 2 "false() false() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false() false() true()</code><br><b>Saxon-JS 2</b>: result <code>false() false() true()</code></details> |
| bang-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "4&#92;n5&#92;n6", Saxon-JS 2 "4 5 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4 5 6</code><br><b>Saxon-JS 2</b>: result <code>4 5 6</code></details> |
| bang-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"John Doe 2&#92;"&#92;n&#92;"Jane Doe 1&#92;"&#92;n&#92;"John Doe 2&#92;"", Saxon-JS 2 "&#92;"John Doe 2&#92;" &#92;"Jane Doe 1&#92;" &#92;"John Doe 2&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"John Doe 2" "Jane Doe 1" "John Doe 2"</code><br><b>Saxon-JS 2</b>: result <code>"John Doe 2" "Jane Doe 1" "John Doe 2"</code></details> |
| bang-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.0e1", Saxon-JS 2 "20"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.0e1</code><br><b>Saxon-JS 2</b>: result <code>20</code></details> |
| bang-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.8e1", Saxon-JS 2 "-18"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.8e1</code><br><b>Saxon-JS 2</b>: result <code>-18</code></details> |
| bang-9 | ✅ | ✅ | ✅ | ✅ |  |
| bang-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n1&#92;n2&#92;n1&#92;n2&#92;n3&#92;n1&#92;n2&#92;n3&#92;n4&#92;n1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 1 2 1 2 3 1 2 3 4 1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 1 2 1 2 3 1 2 3 4 1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 1 2 1 2 3 1 2 3 4 1 2 3 4 5</code></details> |
| bang-11 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n1&#92;n2&#92;n1&#92;n2&#92;n3&#92;n1&#92;n2&#92;n3&#92;n4&#92;n1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 1 2 1 2 3 1 2 3 4 1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 1 2 1 2 3 1 2 3 4 1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 1 2 1 2 3 1 2 3 4 1 2 3 4 5</code></details> |
| bang-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11&#92;n12&#92;n13&#92;n14&#92;n15", Saxon-JS 2 "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9 10 11 12 13 14 15</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9 10 11 12 13 14 15</code></details> |
| bang-13 | ✅ | ✅ | ✅ | ✅ |  |
| bang-14 | ✅ | ✅ | ✅ | ✅ |  |

## op-base64Binary-equal

exemplar: 27 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 27 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 27 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 27 ✅ · 0 ❌ · 0 ⚪

30 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-base64Binary-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-base64Binary-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-1 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-2 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-3 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-4 | ✅ | ✅ | ✅ | ✅ |  |
| base64binaryequal-5 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-6 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-7 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-8 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-9 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-10 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-11 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-12 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-13 | ✅ | ✅ | ✅ | ✅ |  |
| base64BinaryEqual-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-Base64BinaryEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-Base64BinaryEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-Base64BinaryEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-base64Binary-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-base64Binary-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-base64Binary-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-base64Binary-less-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

32 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| base64Binary-lt-1 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-2 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-3 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-4 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-5 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-6 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-7 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-8 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-9 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-10 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-11 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-12 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-13 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"iA==&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"iA==&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("iA==")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("iA==")</code></details> |
| base64Binary-lt-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base64Binary-lt-16 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-17 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-18 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-19 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-20 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-21 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-22 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-23 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-24 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-25 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-26 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-le-27 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-le-28 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-le-29 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-lt-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base64Binary-lt-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base64Binary-lt-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-base64Binary-greater-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

32 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| base64Binary-gt-1 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-2 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-3 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-4 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-5 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-6 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-7 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-8 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-9 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-10 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-11 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-12 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-13 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"uw==&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"uw==&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("uw==")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("uw==")</code></details> |
| base64Binary-gt-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base64Binary-gt-16 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-17 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-18 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-19 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-20 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-21 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-22 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-23 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-24 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-25 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-26 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-ge-27 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-ge-28 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-ge-29 | ✅ | ✅ | ✅ | ✅ |  |
| base64Binary-gt-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base64Binary-gt-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base64Binary-gt-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-boolean-equal

exemplar: 49 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 49 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 49 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 49 ✅ · 0 ❌ · 0 ⚪

57 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-boolean-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-001 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-002 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-003 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-004 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-005 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-006 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-007 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-008 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-009 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-010 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-011 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-012 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-013 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-014 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-015 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-016 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-017 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-018 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-equal-more-args-019 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanEqual-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanEqual-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanEqual-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanEqual-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanEqual-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-BooleanEqual-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-BooleanEqual-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BooleanEqual-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-equal-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-equal-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-boolean-greater-than

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 39 ✅ · 0 ❌ · 0 ⚪

49 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-boolean-greater-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-001 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-002 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-003 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-004 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-005 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-006 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-007 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-008 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-009 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-010 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-011 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-012 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-013 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-greater-than-more-args-014 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-boolean-greater-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-greater-than-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-boolean-less-than

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 39 ✅ · 0 ❌ · 0 ⚪

49 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-boolean-less-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-001 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-002 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-003 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-004 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-005 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-006 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-007 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-008 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-009 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-010 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-011 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-012 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-013 | ✅ | ✅ | ✅ | ✅ |  |
| op-boolean-less-than-more-args-014 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-BooleanLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-boolean-less-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-boolean-less-than-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-concat

exemplar: 92 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 92 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 92 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 92 ✅ · 0 ❌ · 0 ⚪

92 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-concatint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatintg2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatintg2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdbl2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdbl2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdbl2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdbl2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatdbl2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatflt2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatflt2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatflt2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatflt2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatflt2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatlng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatlng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatlng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatlng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatlng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatusht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatusht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatusht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatpint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatpint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatpint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatpint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatpint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatulng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatulng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatulng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnpi2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnni2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnni2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatnni2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatsht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatsht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatsht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatsht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concatsht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-concat-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-ConcatOp-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-ConcatOp-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-ConcatOp-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-ConcatOp-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-ConcatOp-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-ConcatOp-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-ConcatOp-9 | ✅ | ✅ | ✅ | ✅ |  |

## op-concatenate

exemplar: 54 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 54 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 54 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 54 ✅ · 0 ❌ · 0 ⚪

54 tests, 50 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| sequenceexpressionhc1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| sequenceexpressionhc2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| sequenceexpressionhc3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4", Saxon-JS 2 "1 2 3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4</code></details> |
| sequenceexpressionhc4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| sequenceexpressionhc5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n2", Saxon-JS 2 "1 2 2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 2</code><br><b>Saxon-JS 2</b>: result <code>1 2 2</code></details> |
| sequenceexpressionhc6 | ✅ | ✅ | ✅ | ✅ |  |
| sequenceexpressionhc7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "15&#92;n14&#92;n13&#92;n12&#92;n11&#92;n10", Saxon-JS 2 "15 14 13 12 11 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>15 14 13 12 11 10</code><br><b>Saxon-JS 2</b>: result <code>15 14 13 12 11 10</code></details> |
| sequenceexpressionhc8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n", Saxon-JS 2 "&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code></details> |
| sequenceexpressionhc9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n", Saxon-JS 2 "&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empname&#62;Alice&#60;/empname&#62; &#60;empname&#62;Betty&#60;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empname&#62;Alice&#60;/empname&#62; &#60;empname&#62;Betty&#60;…</code></details> |
| constSeq-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| constSeq-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| constSeq-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| constSeq-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| constSeq-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| constSeq-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| constSeq-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| constSeq-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()", Saxon-JS 2 "true() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true()</code></details> |
| constSeq-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "false()&#92;nfalse()", Saxon-JS 2 "false() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false() false()</code><br><b>Saxon-JS 2</b>: result <code>false() false()</code></details> |
| constSeq-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "false()&#92;nfalse()", Saxon-JS 2 "false() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false() false()</code><br><b>Saxon-JS 2</b>: result <code>false() false()</code></details> |
| constSeq-11 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()", Saxon-JS 2 "true() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true()</code></details> |
| constSeq-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()", Saxon-JS 2 "true() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true()</code></details> |
| constSeq-13 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ABC&#92;"&#92;n&#92;"D&#92;"&#92;n&#92;"E&#92;"", Saxon-JS 2 "&#92;"ABC&#92;" &#92;"D&#92;" &#92;"E&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ABC" "D" "E"</code><br><b>Saxon-JS 2</b>: result <code>"ABC" "D" "E"</code></details> |
| constSeq-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| constSeq-15 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| constSeq-16 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"http://www.example.com&#92;"&#92;n&#92;"http://www.example1.com&#92;"", Saxon-JS 2 "&#92;"http://www.example.com&#92;" &#92;"http://www.example1.com&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"http://www.example.com" "http://www.example1.com"</code><br><b>Saxon-JS 2</b>: result <code>"http://www.example.com" "http://www.example1.com"</code></details> |
| constSeq-17 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1.1&#92;")&#92;n2.2&#92;n3.3", Saxon-JS 2 "1.1 2.2 3.3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1.1") 2.2 3.3</code><br><b>Saxon-JS 2</b>: result <code>1.1 2.2 3.3</code></details> |
| constSeq-18 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.2e2&#92;n2.2e2&#92;n3.3e2", Saxon-JS 2 "120 220 330"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.2e2 2.2e2 3.3e2</code><br><b>Saxon-JS 2</b>: result <code>120 220 330</code></details> |
| constSeq-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;nfalse()&#92;ntrue()", Saxon-JS 2 "true() false() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() false() true()</code><br><b>Saxon-JS 2</b>: result <code>true() false() true()</code></details> |
| constSeq-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2004-12-25Z&#92;")&#92;nxs:date(&#92;"2004-12-26Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2004-12-25Z&#92;") xs:date (&#92;"2004-12-26Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2004-12-25Z") xs:date("2004-12-26Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2004-12-25Z") xs:date ("2004-12-26Z")</code></details> |
| constSeq-21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-11-28T09:00:00Z&#92;")&#92;nxs:dateTime(&#92;"1998-11-28T09:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-11-28T09:00:00Z&#92;") xs:dateTime (&#92;"1998-11-28T09:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-11-28T09:00:00Z") xs:dateTime("1998-11-28T09:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-11-28T09:00:00Z") xs:dateTime ("1998-11-28T09:00:00Z")</code></details> |
| constSeq-22 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"08:00:00+09:00&#92;")&#92;nxs:time(&#92;"08:00:00+10:00&#92;")", Saxon-JS 2 "xs:time (&#92;"08:00:00+09:00&#92;") xs:time (&#92;"08:00:00+10:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("08:00:00+09:00") xs:time("08:00:00+10:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("08:00:00+09:00") xs:time ("08:00:00+10:00")</code></details> |
| op-concatenate-mix-args-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2", Saxon-JS 2 "1 2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2</code><br><b>Saxon-JS 2</b>: result <code>1 2</code></details> |
| op-concatenate-mix-args-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| op-concatenate-mix-args-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"xyz&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"xyz&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "xyz"</code><br><b>Saxon-JS 2</b>: result <code>"a" "xyz"</code></details> |
| op-concatenate-mix-args-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"xyz&#92;"&#92;n&#92;" &#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"xyz&#92;" &#92;" &#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"xyz" " " "b"</code><br><b>Saxon-JS 2</b>: result <code>"xyz" " " "b"</code></details> |
| op-concatenate-mix-args-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"www.example.com&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"www.example.com&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "www.example.com"</code><br><b>Saxon-JS 2</b>: result <code>"a" "www.example.com"</code></details> |
| op-concatenate-mix-args-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"hello&#92;"&#92;n100&#92;n&#92;"www.example.com&#92;"", Saxon-JS 2 "&#92;"hello&#92;" 100 &#92;"www.example.com&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"hello" 100 "www.example.com"</code><br><b>Saxon-JS 2</b>: result <code>"hello" 100 "www.example.com"</code></details> |
| op-concatenate-mix-args-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"www.example.com&#92;"&#92;n1.01", Saxon-JS 2 "&#92;"www.example.com&#92;" 1.01"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"www.example.com" 1.01</code><br><b>Saxon-JS 2</b>: result <code>"www.example.com" 1.01</code></details> |
| op-concatenate-mix-args-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1.01&#92;")&#92;nxs:float(&#92;"NaN&#92;")", Saxon-JS 2 "1.01 NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1.01") xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>1.01 NaN</code></details> |
| op-concatenate-mix-args-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"INF&#92;")&#92;nNaN", Saxon-JS 2 "INF NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("INF") NaN</code><br><b>Saxon-JS 2</b>: result <code>INF NaN</code></details> |
| op-concatenate-mix-args-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "INF&#92;n-INF&#92;nxs:float(&#92;"-INF&#92;")", Saxon-JS 2 "INF -INF -INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>INF -INF xs:float("-INF")</code><br><b>Saxon-JS 2</b>: result <code>INF -INF -INF</code></details> |
| op-concatenate-mix-args-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;nfalse()&#92;n0", Saxon-JS 2 "true() false() 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() false() 0</code><br><b>Saxon-JS 2</b>: result <code>true() false() 0</code></details> |
| op-concatenate-mix-args-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "false()&#92;ntrue()", Saxon-JS 2 "false() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false() true()</code><br><b>Saxon-JS 2</b>: result <code>false() true()</code></details> |
| op-concatenate-mix-args-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1993-03-31&#92;")&#92;ntrue()&#92;n&#92;"abc&#92;"", Saxon-JS 2 "xs:date (&#92;"1993-03-31&#92;") true() &#92;"abc&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1993-03-31") true() "abc"</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1993-03-31") true() "abc"</code></details> |
| op-concatenate-mix-args-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1972-12-31T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1972-12-31T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1972-12-31T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1972-12-31T00:00:00Z")</code></details> |
| op-concatenate-mix-args-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"12:30:00Z&#92;")&#92;n&#92;" &#92;"&#92;n2.000000000000002", Saxon-JS 2 "xs:time (&#92;"12:30:00Z&#92;") &#92;" &#92;" 2.000000000000002"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("12:30:00Z") " " 2.000000000000002</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("12:30:00Z") " " 2.000000000000002</code></details> |
| op-concatenate-mix-args-016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;" &#92;"&#92;n2.000000000000002", Saxon-JS 2 "&#92;" &#92;" 2.000000000000002"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>" " 2.000000000000002</code><br><b>Saxon-JS 2</b>: result <code>" " 2.000000000000002</code></details> |
| op-concatenate-mix-args-017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n0", Saxon-JS 2 "2 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 0</code><br><b>Saxon-JS 2</b>: result <code>2 0</code></details> |
| op-concatenate-mix-args-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n2&#92;n1&#92;n2&#92;n3&#92;n123&#92;n&#92;"&#92;"&#92;n&#92;"&#92;"", Saxon-JS 2 "1 2 2 1 2 3 123 &#92;"&#92;" &#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 2 1 2 3 123 "" ""</code><br><b>Saxon-JS 2</b>: result <code>1 2 2 1 2 3 123 "" ""</code></details> |
| op-concatenate-mix-args-019 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;price&#62;65.95&#60;/price&#62;&#92;n&#60;price&#62;65.95&#60;/price&#62;&#92;n&#60;price&#62;39.95&#60;/price&#62;&#92;n&#60;price&#62;129.95&#60;/price&#62;&#92;n1", Saxon-JS 2 "&#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;39.95&#60;/price&#62; &#60;price&#62;129.95&#60;/price&#62; 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;39.95&#60;/price&#62; &#60;price&#62;129.95&#60;/price&#62; 1</code><br><b>Saxon-JS 2</b>: result <code>&#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;39.95&#60;/price&#62; &#60;price&#62;129.95&#60;/price&#62; 1</code></details> |
| op-concatenate-mix-args-020 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;price&#62;65.95&#60;/price&#62;&#92;n&#60;price&#62;65.95&#60;/price&#62;&#92;n&#60;price&#62;39.95&#60;/price&#62;&#92;n&#60;price&#62;129.95&#60;/price&#62;&#92;n&#60;title&#62;TCP/IP Illustrated&#60;/title&#62;&#92;n&#60;title&#62;Advanced Programming in the Unix e", Saxon-JS 2 "&#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;39.95&#60;/price&#62; &#60;price&#62;129.95&#60;/price&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;title&#62;Advanced Programming in the Unix e"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;39.95&#60;/price&#62; &#60;price&#62;129.95&#60;/price&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62; &#60;title&#62;The Economics of Technology and Content for Digital TV&#60;/title&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;65.95&#60;/price&#62; &#60;price&#62;39.95&#60;/price&#62; &#60;price&#62;129.95&#60;/price&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62; &#60;title&#62;The Economics of Technology and Content for Digital TV&#60;/title&#62;</code></details> |
| K-commaOp-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-commaOp-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-commaOp-3 | ✅ | ✅ | ✅ | ✅ |  |

## op-date-equal

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 39 ✅ · 0 ❌ · 0 ⚪

47 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-date-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-equal2args-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DateEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-eq-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-ne-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-equal-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-equal-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-date-greater-than

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 39 ✅ · 0 ❌ · 0 ⚪

48 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-date-greater-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-greater-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateGT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-gt-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-le-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-greater-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-than-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-greater-than-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-date-less-than

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 39 ✅ · 0 ❌ · 0 ⚪

48 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-date-less-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-date-less-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateLT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-ge-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-lt-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-date-less-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-date-less-than-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-dateTime-equal

exemplar: 63 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 63 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 63 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 63 ✅ · 0 ❌ · 0 ⚪

73 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-dateTime-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-equal2args-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeEQ-32 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DateTimeEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-equal-017 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-equal-018 | ✅ | ✅ | ✅ | ✅ |  |
| UnionType-equal-01 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UnionType-equal-02 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-dateTime-greater-than

exemplar: 36 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 36 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 36 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 36 ✅ · 0 ❌ · 0 ⚪

44 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-dateTime-greater-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-greater-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeGT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-greater-than-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-greater-than-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-greater-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-greater-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-greater-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-greater-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-greater-than-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-greater-than-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-dateTime-less-than

exemplar: 36 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 36 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 36 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 36 ✅ · 0 ❌ · 0 ⚪

44 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-dateTime-less-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-dateTime-less-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeLT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-less-than-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-less-than-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dateTime-less-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-less-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-less-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-less-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-less-than-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dateTime-less-than-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-dayTimeDuration-greater-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

58 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-dayTimeDuration-greater-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-greater-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationGT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dayTimeDuration-greater-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-greater-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-greater-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-greater-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-greater-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-greater-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-greater-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-dayTimeDuration-less-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

46 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-dayTimeDuration-less-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-less-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationLT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dayTimeDuration-less-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-less-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-less-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-less-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-less-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-less-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-value-less-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-divide-dayTimeDuration

exemplar: 37 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 37 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 37 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 37 ✅ · 0 ❌ · 0 ⚪

55 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-divide-dayTimeDuration2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-divide-dayTimeDuration2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT0.00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000…</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-divide-dayTimeDuration2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT0.000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT0.00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000…</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-divide-dayTimeDuration2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-divide-dayTimeDuration2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-divide-dayTimeDuration-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P5DT30M30S&#92;")", Saxon-HE "xs:duration(&#92;"-P5DT30M30S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P5DT30M30S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P5DT30M30S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P5DT30M30S")</code></details> |
| op-divide-dayTimeDuration-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivide-16 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-divide-dayTimeDuration-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-divide-dayTimeDuration-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-divide-dayTimeDuration-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FODT0002 (FODT0002: A duration of 9223372036854775807 days is out of range at line 1, column 1). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FODT0002<br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P18446744073709552000D")</code></details> |
| cbcl-div-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-div-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-divide-dayTimeDuration-by-dayTimeDuration

exemplar: 25 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 25 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 25 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 24 ✅ · 1 ❌ · 0 ⚪

25 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-divide-dayTimeDuration-by-dayTimeDuration2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dayTimeDuration2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dayTimeDuration2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dayTimeDuration2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dayTimeDuration2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| op-divide-dayTimeDuration-by-dTD-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-dayTimeDuration-by-dTD-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationDivideDTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-divide-dayTimeDuration-by-dayTimeDuration-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FODT0002 (FODT0002: A duration of 9223372036854775807 days is out of range at line 1, column 1). Saxon-JS 2: error FOAR0001 (Division by zero).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FODT0002<br><b>Saxon-JS 2</b>: error FOAR0001</details> |
| cbcl-divide-dayTimeDuration-by-dayTimeDuration-002 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FODT0002 (FODT0002: A duration of 9223372036854775807 days is out of range at line 1, column 1). Saxon-JS 2: error FOAR0001 (Division by zero).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FODT0002<br><b>Saxon-JS 2</b>: error FOAR0001<br><b>Saxon-JS 2</b> ❌ expected FOAR0002, got FOAR0001: Division by zero</details> |
| cbcl-divide-dayTimeDuration-by-dayTimeDuration-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FODT0002 (FODT0002: A duration of 9223372036854775806 days is out of range at line 1, column 1). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FODT0002<br><b>Saxon-JS 2</b>: result <code>2</code></details> |

## op-divide-yearMonthDuration

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

31 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-divide-yearMonthDuration2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-divide-yearMonthDuration2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-divide-yearMonthDuration2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-divide-yearMonthDuration2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-divide-yearMonthDuration2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-divide-yearMonthDuration-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1Y11M&#92;")", Saxon-HE "xs:duration(&#92;"P1Y11M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1Y11M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1Y11M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1Y11M")</code></details> |
| op-divide-yearMonthDuration-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P5Y&#92;")", Saxon-HE "xs:duration(&#92;"-P5Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P5Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P5Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P5Y")</code></details> |
| op-divide-yearMonthDuration-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-17 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P2M&#92;")&#92;nxs:yearMonthDuration(&#92;"-P1M&#92;")&#92;nxs:yearMonthDuration(&#92;"P0M&#92;")&#92;nxs:yearMonthDuration(&#92;"P0M&#92;")&#92;nxs:yearMonthDuration(&#92;"P0M&#92;")&#92;nxs:yearMonthDurati", Saxon-HE "xs:duration(&#92;"-P2M&#92;")&#92;nxs:duration(&#92;"-P1M&#92;")&#92;nxs:duration(&#92;"P0M&#92;")&#92;nxs:duration(&#92;"P0M&#92;")&#92;nxs:duration(&#92;"P0M&#92;")&#92;nxs:duration(&#92;"P1M&#92;")&#92;nxs:duration(&#92;"P1M&#92;")&#92;nxs:duration(&#92;"P3M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P2M") xs:yearMonthDuration("-P1M") xs:yearMonthDuration("P0M") xs:yearMonthDuration("P0M") xs:yearMonthDuration("P0M") xs:yearMonthDuration("P1M") xs:yearMonthDuration("P1M") xs:yearMonthDuration("P3M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P2M") xs:duration("-P1M") xs:duration("P0M") xs:duration("P0M") xs:duration("P0M") xs:duration("P1M") xs:duration("P1M") xs:duration("P3M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P2M") xs:yearMonthDuration ("-P1M") xs:yearMonthDuration ("P0M") xs:yearMonthDuration ("P0M") xs:yearMonthDuration ("P0M") xs:yearMonthDuration ("P1M") xs:yearMonthDuration ("P1M") xs:yearMonthDuration ("P3M")</code></details> |
| K-YearMonthDurationDivide-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationDivide-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationDivide-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationDivide-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationDivide-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationDivide-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-divide-yearMonthDuration-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-divide-yearMonthDuration-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-divide-yearMonthDuration-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-divide-yearMonthDuration-by-yearMonthDuration

exemplar: 23 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 23 ✅ · 0 ❌ · 0 ⚪

23 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-divide-yearMonthDuration-by-yearMonthDuration2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yearMonthDuration2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yearMonthDuration2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yearMonthDuration2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yearMonthDuration2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| op-divide-yearMonthDuration-by-yMD-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-divide-yearMonthDuration-by-yMD-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationDivideYMD-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-divide-yearMonthDuration-by-yearMonthDuration-001 | ✅ | ✅ | ✅ | ✅ |  |

## op-duration-equal

exemplar: 144 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 144 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 144 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 144 ✅ · 0 ❌ · 0 ⚪

158 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-duration-equal-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-20 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-21 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-22 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-23 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-24 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-25 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-26 | ✅ | ✅ | ✅ | ✅ |  |
| op-duration-equal-27 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-equal2args-20 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-dayTimeDuration-equal2args-20 | ✅ | ✅ | ✅ | ✅ |  |
| distinct-duration-equal-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| distinct-duration-equal-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1Y&#92;")&#92;nxs:dayTimeDuration(&#92;"P365D&#92;")", Saxon-HE "xs:duration(&#92;"P1Y&#92;")&#92;nxs:duration(&#92;"P365D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1Y") xs:dayTimeDuration("P365D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1Y") xs:duration("P365D")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1Y") xs:dayTimeDuration ("P365D")</code></details> |
| K-DurationEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-53 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-54 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-55 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-56 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-57 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-58 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-59 | ✅ | ✅ | ✅ | ✅ |  |
| K-DurationEQ-60 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-dayTimeDuration-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-equal-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-equal-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-dayTimeDuration-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-duration-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-duration-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-duration-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-duration-equal-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-duration-equal-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-duration-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-except

exemplar: 18 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 18 ✅ · 0 ❌ · 0 ⚪

72 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| fn-except-node-args-001 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "gramming in the Unix environment&#60;/title&#62;&#92;n&#60;title&#62;Data on the Web&#60;/title&#62;&#92;n&#60;title&#62;The Economics of Technology and Content for Digital TV&#60;/title&#62;", Saxon-JS 2 "gramming in the Unix environment&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62; &#60;title&#62;The Economics of Technology and Content for Digital TV&#60;/title&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62; &#60;title&#62;The Economics of Technology and Content for Digital TV&#60;/title&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62; &#60;title&#62;The Economics of Technology and Content for Digital TV&#60;/title&#62;</code></details> |
| fn-except-node-args-003 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-004 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-005 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-006 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-007 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-008 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"PI1&#92;"&#92;n&#92;"PI2&#92;"", Saxon-JS 2 "&#92;"PI1&#92;" &#92;"PI2&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"PI1" "PI2"</code><br><b>Saxon-JS 2</b>: result <code>"PI1" "PI2"</code></details> |
| fn-except-node-args-010 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-011 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62;&#92;n&#60;aut", Saxon-JS 2 "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;aut"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code></details> |
| fn-except-node-args-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62;&#92;n&#60;aut", Saxon-JS 2 "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;aut"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code></details> |
| fn-except-node-args-014 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-015 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-except-node-args-016 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-except-node-args-017 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-except-node-args-018 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-except-node-args-019 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-except-node-args-020 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-except-node-args-021 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-except-node-args-022 | ✅ | ✅ | ✅ | ✅ |  |
| fn-except-node-args-023 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExcept-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExcept-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-39 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExcept-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExcept-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqexcepthc1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqexcepthc2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqexcepthc3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqexcepthc4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqexcepthc5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqexcepthc6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| except-100 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-gDay-equal

exemplar: 45 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 45 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 45 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 45 ✅ · 0 ❌ · 0 ⚪

51 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-gDay-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-gDay-equal-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-gDayEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gDay-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gDay-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gDay-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gDay-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gDay-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gDay-equal-015 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-016 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-017 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-018 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-019 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gDay-equal-020 | ✅ | ✅ | ✅ | ✅ |  |

## op-gMonth-equal

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 39 ✅ · 0 ❌ · 0 ⚪

45 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-gMonth-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonth-equal-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonth-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonth-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonth-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonth-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonth-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonth-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-gMonthDay-equal

exemplar: 45 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 45 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 45 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 45 ✅ · 0 ❌ · 0 ⚪

51 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-gMonthDay-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-gMonthDay-equal-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-gMonthDayEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonthDay-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonthDay-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonthDay-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonthDay-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonthDay-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gMonthDay-equal-015 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-016 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-017 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-018 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-019 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gMonthDay-equal-020 | ✅ | ✅ | ✅ | ✅ |  |

## op-gYear-equal

exemplar: 40 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 40 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 40 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 40 ✅ · 0 ❌ · 0 ⚪

46 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-gYear-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equalNew-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equalNew-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equalNew-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equalNew-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equalNew-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equalNew-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYear-equal-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYear-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYear-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYear-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYear-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYear-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYear-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-gYearMonth-equal

exemplar: 40 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 40 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 40 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 40 ✅ · 0 ❌ · 0 ⚪

46 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-gYearMonth-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-gYearMonth-equalNew-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-gYearMonthEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYearMonth-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYearMonth-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-gYearMonth-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYearMonth-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYearMonth-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-gYearMonth-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-hexBinary-equal

exemplar: 32 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 32 ✅ · 0 ❌ · 0 ⚪

35 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-hexBinary-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-hexBinary-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-1 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-2 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-3 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-4 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-5 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-6 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-7 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-8 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-9 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-10 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-11 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-12 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-13 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-HexBinaryEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-hexBinary-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hexBinary-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hexBinary-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-hexBinary-greater-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

32 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| hexBinary-gt-1 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-2 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-3 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-4 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-5 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-6 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-7 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-8 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-9 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-10 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-11 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-12 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-13 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"BB&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"BB&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("BB")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("BB")</code></details> |
| hexBinary-gt-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| hexBinary-gt-16 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-17 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-18 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-19 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-20 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-21 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-22 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-23 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-24 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-25 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-26 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-ge-27 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-ge-28 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-ge-29 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-gt-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| hexBinary-gt-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| hexBinary-gt-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-hexBinary-less-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

32 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| hexBinary-lt-1 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-2 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-3 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-4 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-5 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-6 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-7 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-8 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-9 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-10 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-11 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-12 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-13 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"88&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"88&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("88")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("88")</code></details> |
| hexBinary-lt-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| hexBinary-lt-16 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-17 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-18 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-19 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-20 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-21 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-22 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-23 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-24 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-25 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-26 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-le-27 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-le-28 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-le-29 | ✅ | ✅ | ✅ | ✅ |  |
| hexBinary-lt-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| hexBinary-lt-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| hexBinary-lt-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-intersect

exemplar: 24 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 24 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 24 ✅ · 0 ❌ · 0 ⚪

75 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| fn-intersect-node-args-001 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-002 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-003 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-004 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"PI1&#92;"&#92;n&#92;"PI2&#92;"", Saxon-JS 2 "&#92;"PI1&#92;" &#92;"PI2&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"PI1" "PI2"</code><br><b>Saxon-JS 2</b>: result <code>"PI1" "PI2"</code></details> |
| fn-intersect-node-args-006 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-007 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-008 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-009 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-010 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"1994&#92;"&#92;n&#92;"1992&#92;"&#92;n&#92;"2000&#92;"&#92;n&#92;"1999&#92;"", Saxon-JS 2 "&#92;"1994&#92;" &#92;"1992&#92;" &#92;"2000&#92;" &#92;"1999&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"1994" "1992" "2000" "1999"</code><br><b>Saxon-JS 2</b>: result <code>"1994" "1992" "2000" "1999"</code></details> |
| fn-intersect-node-args-012 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-013 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-014 | ✅ | ✅ | ✅ | ✅ |  |
| fn-intersect-node-args-015 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-016 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-017 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-018 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-019 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-020 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-021 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-022 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-intersect-node-args-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-39 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-40 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqIntersect-43 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-44 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-45 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-46 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-47 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqIntersect-48 | ✅ | ✅ | ✅ | ✅ |  |
| combiningnodeseqintersecthc1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqintersecthc2 | ✅ | ✅ | ✅ | ✅ |  |
| combiningnodeseqintersecthc3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqintersecthc4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-is-same-node

exemplar: 22 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 22 ✅ · 0 ❌ · 0 ⚪

38 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| nodeexpression1 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression3 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression4 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression9 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression11 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression12 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression13 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression15 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression16 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc1 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc2 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc3 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc4 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc5 | ✅ | ✅ | ✅ | ✅ |  |
| nodecomparisonerr-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 10). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>0</code></details> |
| K-NodeSame-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 7). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>true()</code></details> |
| K-NodeSame-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 7). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>true()</code></details> |
| K-NodeSame-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeSame-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeSame-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeSame-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeSame-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeSame-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeSame-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeSame-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeSame-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeSame-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-node-same-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-node-same-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-is-same-node-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-is-same-node-002 | ✅ | ✅ | ✅ | ✅ |  |

## op-multiply-dayTimeDuration

exemplar: 33 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 33 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 33 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 33 ✅ · 0 ❌ · 0 ⚪

47 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-multiply-dayTimeDuration2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-multiply-dayTimeDuration2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-multiply-dayTimeDuration2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-multiply-dayTimeDuration2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-multiply-dayTimeDuration2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-multiply-dayTimeDuration-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT4H33M&#92;")", Saxon-HE "xs:duration(&#92;"PT4H33M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT4H33M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT4H33M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT4H33M")</code></details> |
| op-multiply-dayTimeDuration-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P20DT2H2M&#92;")", Saxon-HE "xs:duration(&#92;"-P20DT2H2M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P20DT2H2M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P20DT2H2M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P20DT2H2M")</code></details> |
| op-multiply-dayTimeDuration-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-dayTimeDuration-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationMultiply-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT1H&#92;")", Saxon-HE "xs:duration(&#92;"PT1H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT1H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT1H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT1H")</code></details> |
| cbcl-multiply-dayTimeDuration-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-dayTimeDuration-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-dayTimeDuration-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-dayTimeDuration-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-dayTimeDuration-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-dayTimeDuration-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-times-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-multiply-yearMonthDuration

exemplar: 40 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 40 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 40 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 40 ✅ · 0 ❌ · 0 ⚪

44 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-multiply-yearMonthDuration2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-multiply-yearMonthDuration2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-multiply-yearMonthDuration2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-multiply-yearMonthDuration2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-multiply-yearMonthDuration2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-multiply-yearMonthDuration-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P6Y9M&#92;")", Saxon-HE "xs:duration(&#92;"P6Y9M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P6Y9M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P6Y9M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P6Y9M")</code></details> |
| op-multiply-yearMonthDuration-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P20Y2M&#92;")", Saxon-HE "xs:duration(&#92;"-P20Y2M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P20Y2M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P20Y2M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P20Y2M")</code></details> |
| op-multiply-yearMonthDuration-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-multiply-yearMonthDuration-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P4M&#92;")&#92;nxs:yearMonthDuration(&#92;"-P3M&#92;")&#92;nxs:yearMonthDuration(&#92;"-P3M&#92;")&#92;nxs:yearMonthDuration(&#92;"-P1M&#92;")&#92;nxs:yearMonthDuration(&#92;"P0M&#92;")&#92;nxs:yearMonthDura", Saxon-HE "xs:duration(&#92;"-P4M&#92;")&#92;nxs:duration(&#92;"-P3M&#92;")&#92;nxs:duration(&#92;"-P3M&#92;")&#92;nxs:duration(&#92;"-P1M&#92;")&#92;nxs:duration(&#92;"P0M&#92;")&#92;nxs:duration(&#92;"P0M&#92;")&#92;nxs:duration(&#92;"P0M&#92;")&#92;nxs:duration(&#92;"P1M&#92;")&#92;nxs:d"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P4M") xs:yearMonthDuration("-P3M") xs:yearMonthDuration("-P3M") xs:yearMonthDuration("-P1M") xs:yearMonthDuration("P0M") xs:yearMonthDuration("P0M") xs:yearMonthDuration("P0M") xs:yearMonthDuration("P1M") xs:yearMonthDuration("P1M") xs:yearMonthDuration("P3M") xs:yearMonthDura…</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P4M") xs:duration("-P3M") xs:duration("-P3M") xs:duration("-P1M") xs:duration("P0M") xs:duration("P0M") xs:duration("P0M") xs:duration("P1M") xs:duration("P1M") xs:duration("P3M") xs:duration("P4M") xs:duration("P4M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P4M") xs:yearMonthDuration ("-P3M") xs:yearMonthDuration ("-P3M") xs:yearMonthDuration ("-P1M") xs:yearMonthDuration ("P0M") xs:yearMonthDuration ("P0M") xs:yearMonthDuration ("P0M") xs:yearMonthDuration ("P1M") xs:yearMonthDuration ("P1M") xs:yearMonthDuration ("P3M") xs:yea…</code></details> |
| K-YearMonthDurationMultiply-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationMultiply-13 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-multiply-yearMonthDuration-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-yearMonthDuration-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-yearMonthDuration-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-multiply-yearMonthDuration-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-yearMonthDuration-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-multiply-yearMonthDuration-006 | ✅ | ✅ | ✅ | ✅ |  |

## op-node-after

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 26 ✅ · 0 ❌ · 0 ⚪

35 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| nodeexpression33 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression35 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression36 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression41 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression43 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression44 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression45 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression47 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression48 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc11 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc12 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc13 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc14 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc15 | ✅ | ✅ | ✅ | ✅ |  |
| nodecomparisonerr-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 10). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>0</code></details> |
| K-NodeAfter-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 7). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>true()</code></details> |
| K-NodeAfter-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 7). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>true()</code></details> |
| K-NodeAfter-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeAfter-11 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-node-after-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-node-after-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-node-before

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 26 ✅ · 0 ❌ · 0 ⚪

36 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| nodeexpression17 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression19 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression20 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression25 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression27 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression28 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression29 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nodeexpression31 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpression32 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc6 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc7 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc8 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc9 | ✅ | ✅ | ✅ | ✅ |  |
| nodeexpressionhc10 | ✅ | ✅ | ✅ | ✅ |  |
| nodecomparisonerr-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 10). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>0</code></details> |
| K-NodeBefore-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 7). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>true()</code></details> |
| K-NodeBefore-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Each operand of a node comparison must be one node or empty at line 1, column 7). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPTY0004<br><b>Saxon-HE</b>: result <code>true()</code></details> |
| K-NodeBefore-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NodeBefore-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-node-before-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-node-before-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-NOTATION-equal

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

22 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Comp-notation-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Comp-notation-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-add

exemplar: 131 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 131 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 131 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 131 ✅ · 0 ❌ · 0 ⚪

155 tests, 9 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-addint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addintg2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-adddec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-adddec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-adddec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-adddec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-adddbl2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-adddbl2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-adddbl2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-adddbl2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-addflt2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-addflt2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-addflt2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-addflt2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-addlng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addlng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addlng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addlng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addusht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addusht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addusht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addpint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addpint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addpint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addpint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addpint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addulng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addulng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addulng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnni2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnni2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addnni2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addsht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addsht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addsht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addsht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addmix2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addmix2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addmix2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-addmix2args-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-addmix2args-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-addmix2args-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-addmix2args-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-addmix2args-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-addmix2args-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-derived-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-add-derived-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-add-derived-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-add-derived-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-add-derived-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-40 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPTY0004 (Required cardinality of second operand of 'arith' is zero or one; supplied value contains 2 items (xs:integer('1'), xs:integer('2'))).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XPTY0004</details> |
| K-NumericAdd-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-53 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-54 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-55 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-56 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-57 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-58 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-59 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-60 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-61 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-62 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-63 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-64 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-65 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericAdd-66 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericAdd-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericAdd-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericAdd-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-add-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-equal

exemplar: 178 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 178 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 178 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 176 ✅ · 2 ❌ · 0 ⚪

202 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-equalint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalint2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-1 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-JS 2 "false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: result <code>false()</code></details> |
| op-numeric-equalintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-6 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |
| op-numeric-equalintg2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalintg2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldec2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equaldbl2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalflt2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equallng2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalusht2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnint2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalpint2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalulng2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnpi2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalnni2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equalsht2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-equal-emptyseq | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericEqual-47 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericEqual-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericEqual-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericEqual-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericEqual-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericEqual-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericEqual-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-equal-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-divide

exemplar: 119 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 119 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 119 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 119 ✅ · 0 ❌ · 0 ⚪

140 tests, 12 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-divideint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideintg2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideintg2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideintg2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividedec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividedec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividedec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividedec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividedec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividedbl2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| op-numeric-dividedbl2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-dividedbl2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e0", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e0</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| op-numeric-dividedbl2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e0", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e0</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| op-numeric-divideflt2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1&#92;")", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1")</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| op-numeric-divideflt2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-divideflt2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-1&#92;")", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-1")</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| op-numeric-divideflt2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-1&#92;")", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-1")</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| op-numeric-dividelng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividelng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividelng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividelng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividelng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividepint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividepint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividepint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividepint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividepint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divideulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividenni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividesht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividesht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividesht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividesht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividesht2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.000030518509475997", Saxon-JS 2 "-1.00003051850947599719"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.000030518509475997</code><br><b>Saxon-JS 2</b>: result <code>-1.00003051850947599719</code></details> |
| op-numeric-dividemix2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividemix2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividemix2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-dividemix2args-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-dividemix2args-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-dividemix2args-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-dividemix2args-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-dividemix2args-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-dividemix2args-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NumericDivide-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericDivide-43 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"INF&#92;")", Saxon-JS 2 "INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("INF")</code><br><b>Saxon-JS 2</b>: result <code>INF</code></details> |
| K2-NumericDivide-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-INF&#92;")", Saxon-JS 2 "-INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-INF")</code><br><b>Saxon-JS 2</b>: result <code>-INF</code></details> |
| K2-NumericDivide-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-12 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-13 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-14 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-16 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericDivide-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-divide-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"decimal&#92;"&#92;n&#92;"decimal&#92;"&#92;n&#92;"float&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"decimal&#92;"&#92;n&#92;"decimal&#92;"&#92;n&#92;"float&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"float&#92;"&#92;n&#92;"float&#92;"&#92;n&#92;"float&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"double&#92;"&#92;n&#92;"double&#92;"", Saxon-JS 2 "&#92;"decimal&#92;" &#92;"decimal&#92;" &#92;"float&#92;" &#92;"double&#92;" &#92;"double&#92;" &#92;"decimal&#92;" &#92;"decimal&#92;" &#92;"float&#92;" &#92;"double&#92;" &#92;"double&#92;" &#92;"float&#92;" &#92;"float&#92;" &#92;"float&#92;" &#92;"double&#92;" &#92;"double&#92;" &#92;"double&#92;" &#92;"double&#92;" &#92;"double&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"decimal" "decimal" "float" "double" "double" "decimal" "decimal" "float" "double" "double" "float" "float" "float" "double" "double" "double" "double" "double" "double" "double" "double" "double" "double" "double" "double"</code><br><b>Saxon-JS 2</b>: result <code>"decimal" "decimal" "float" "double" "double" "decimal" "decimal" "float" "double" "double" "float" "float" "float" "double" "double" "double" "double" "double" "double" "double" "double" "double" "double" "double" "double"</code></details> |
| cbcl-numeric-divide-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-divide-015 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-divide-big-01 | ✅ | ✅ | ✅ | ✅ |  |

## op-numeric-greater-than

exemplar: 92 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 92 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 92 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 91 ✅ · 1 ❌ · 0 ⚪

118 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-greater-thanint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanintg2args-1 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |
| op-numeric-greater-thanintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanintg2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandbl2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandbl2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandbl2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandbl2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thandbl2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanflt2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanflt2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanflt2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanflt2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanflt2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanlng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanlng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanlng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanlng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanlng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanusht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanusht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanusht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanpint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanpint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanpint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanpint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanpint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanulng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanulng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thanulng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannpi2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannni2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannni2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thannni2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thansht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thansht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thansht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thansht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-greater-thansht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericGT-23 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-greater-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-greater-than-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| numeric-greater-than-101 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| numeric-greater-than-102 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-integer-divide

exemplar: 125 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 125 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 125 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 124 ✅ · 1 ❌ · 0 ⚪

136 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-integer-divideint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideintg2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideintg2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividelng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividelng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividelng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividelng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividelng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividepint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividepint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividepint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividepint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividepint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divideulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividenni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividesht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividesht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividesht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividesht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividesht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividemix2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividemix2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividemix2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividemix2args-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-integer-dividemix2args-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-integer-dividemix2args-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-integer-dividemix2args-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-integer-dividemix2args-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-integer-dividemix2args-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-integer-dividemix2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-divide-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericIntegerDivide-53 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericIntegerDivide-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividefloat2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividefloat2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividefloat2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividefloat2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividefloat2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedouble2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedouble2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedouble2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedouble2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-integer-dividedouble2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-idivide-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-idivide-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-idivide-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-idivide-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-idivide-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-idivide-006 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-idivide-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-idivide-008 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "999999976930990075686379158893828419930518285429571090543203585326070980319", Saxon-HE "999999976930989994629960878983650958242512947328270355067087902626699753189"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>999999976930990075686379158893828419930518285429571090543203585326070980319</code><br><b>Saxon-HE</b>: result <code>999999976930989994629960878983650958242512947328270355067087902626699753189</code><br><b>Saxon-JS 2</b>: result <code>INF</code></details> |
| cbcl-numeric-idivide-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-less-than

exemplar: 154 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 154 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 154 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 154 ✅ · 0 ❌ · 0 ⚪

183 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-less-thanint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanint2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanintg2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandec2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thandbl2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanflt2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanlng2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanusht2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannint2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanpint2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thanulng2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannpi2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thannni2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-less-thansht2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericLT-22 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-less-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-less-than-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-mod

exemplar: 113 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 113 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 113 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 113 ✅ · 0 ❌ · 0 ⚪

124 tests, 46 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-modint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modintg2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-moddec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-moddec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-moddbl2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-modflt2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-modlng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modpint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modpint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modpint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modpint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modpint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modnni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modnni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modsht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modmix2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modmix2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modmix2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-modmix2args-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-modmix2args-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-modmix2args-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-modmix2args-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-modmix2args-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-modmix2args-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NumericMod-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMod-29 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e0", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e0</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| K2-NumericMod-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-1&#92;")", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-1")</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| K2-NumericMod-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-11 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-12 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-13 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-14 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-16 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-NumericMod-17 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-18 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-NumericMod-20 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-22 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-23 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-24 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-25 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-26 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-27 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-28 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-NumericMod-29 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-30 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-31 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-NumericMod-32 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-33 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-34 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-35 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-36 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-37 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-38 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-NumericMod-39 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-40 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-41 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-42 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-43 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-44 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-45 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-46 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-47 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-48 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-49 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-50 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-51 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-52 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-53 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-54 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-55 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-56 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-57 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericMod-58 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericMod-59 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-60 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-61 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericMod-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-mod-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-mod-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-mod-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-mod-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-multiply

exemplar: 73 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 73 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 73 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 73 ✅ · 0 ❌ · 0 ⚪

109 tests, 10 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-multiplydec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplydec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplydec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplydec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplydec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplydbl2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.7976931348623157e308", Saxon-JS 2 "1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>1.7976931348623157E308</code></details> |
| op-numeric-multiplydbl2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-multiplydbl2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-multiplydbl2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-multiplydbl2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-multiplyflt2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3.4028235E38&#92;")", Saxon-JS 2 "3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>3.4028235E38</code></details> |
| op-numeric-multiplyflt2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-multiplyflt2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-multiplyflt2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-multiplyflt2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-multiplyusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyusht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyusht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyusht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplypint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplypint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplypint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplypint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplypint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyulng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyulng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplyulng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplynpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplynpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplynni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplynni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplynni2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplynni2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplynni2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplymix2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplymix2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplymix2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiplymix2args-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-multiplymix2args-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-multiplymix2args-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-multiplymix2args-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-multiplymix2args-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-multiplymix2args-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-multiplymix2args-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-multiplymix2args-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NumericMultiply-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericMultiply-33 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-multiply-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-multiply-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-subtract

exemplar: 106 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 106 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 106 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 106 ✅ · 0 ❌ · 0 ⚪

119 tests, 12 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-subtractint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractint2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractint2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractintg2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractintg2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractintg2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractintg2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractintg2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractdec2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractdec2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractdec2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractdec2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractdec2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractdbl2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-subtractdbl2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.7976931348623157e308", Saxon-JS 2 "1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>1.7976931348623157E308</code></details> |
| op-numeric-subtractdbl2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.7976931348623157e308", Saxon-JS 2 "1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>1.7976931348623157E308</code></details> |
| op-numeric-subtractdbl2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-subtractdbl2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-subtractflt2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-subtractflt2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3.4028235E38&#92;")", Saxon-JS 2 "3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>3.4028235E38</code></details> |
| op-numeric-subtractflt2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3.4028235E38&#92;")", Saxon-JS 2 "3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>3.4028235E38</code></details> |
| op-numeric-subtractflt2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-subtractflt2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-subtractlng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractlng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractlng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractlng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractlng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractusht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractusht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractusht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractusht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractusht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractpint2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractpint2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractpint2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractulng2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractulng2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractulng2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractulng2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractulng2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnpi2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnpi2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnpi2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnpi2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnpi2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnni2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnni2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnni2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnni2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractnni2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractsht2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractsht2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractsht2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractsht2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractsht2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractmix2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractmix2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractmix2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-subtractmix2args-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-subtractmix2args-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-subtractmix2args-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-subtractmix2args-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-subtractmix2args-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-subtractmix2args-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NumericSubtract-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericSubtract-38 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericSubtract-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericSubtract-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-subtract-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-subtract-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-subtract-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-numeric-subtract-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-subtract-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-subtract-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-subtract-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-subtract-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-subtract-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-subtract-big-01 | ✅ | ✅ | ✅ | ✅ |  |

## op-numeric-unary-minus

exemplar: 62 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 62 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 62 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 62 ✅ · 0 ❌ · 0 ⚪

66 tests, 10 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-unary-minusint1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusint1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusint1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusintg1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusintg1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusintg1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusdec1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusdec1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusdec1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusdbl1args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.7976931348623157e308", Saxon-JS 2 "1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>1.7976931348623157E308</code></details> |
| op-numeric-unary-minusdbl1args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-unary-minusdbl1args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-unary-minusflt1args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3.4028235E38&#92;")", Saxon-JS 2 "3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>3.4028235E38</code></details> |
| op-numeric-unary-minusflt1args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| op-numeric-unary-minusflt1args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-unary-minuslng1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minuslng1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minuslng1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minususht1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minususht1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minususht1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnint1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnint1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnint1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minuspint1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minuspint1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minuspint1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusulng1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusulng1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusulng1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnpi1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnpi1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnpi1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnni1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnni1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minusnni1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minussht1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minussht1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-minussht1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryMinus-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericUnaryMinus-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericUnaryMinus-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-NumericUnaryMinus-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericUnaryMinus-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericUnaryMinus-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericUnaryMinus-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericUnaryMinus-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-NumericUnaryMinus-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericUnaryMinus-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericUnaryMinus-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-numeric-unary-minus-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-unary-minus-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-numeric-unary-plus

exemplar: 52 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 52 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 52 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 52 ✅ · 0 ❌ · 0 ⚪

55 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-numeric-unary-plusint1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusint1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusint1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusintg1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusintg1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusintg1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusdec1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusdec1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusdec1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusdbl1args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.7976931348623157e308", Saxon-JS 2 "-1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>-1.7976931348623157E308</code></details> |
| op-numeric-unary-plusdbl1args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-unary-plusdbl1args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.7976931348623157e308", Saxon-JS 2 "1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>1.7976931348623157E308</code></details> |
| op-numeric-unary-plusflt1args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3.4028235E38&#92;")", Saxon-JS 2 "-3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>-3.4028235E38</code></details> |
| op-numeric-unary-plusflt1args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| op-numeric-unary-plusflt1args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3.4028235E38&#92;")", Saxon-JS 2 "3.4028235E38"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3.4028235E38")</code><br><b>Saxon-JS 2</b>: result <code>3.4028235E38</code></details> |
| op-numeric-unary-pluslng1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-pluslng1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-pluslng1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plususht1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plususht1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plususht1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnint1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnint1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnint1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-pluspint1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-pluspint1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-pluspint1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusulng1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusulng1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusulng1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnpi1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnpi1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnpi1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnni1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnni1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plusnni1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plussht1args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plussht1args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plussht1args-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-NumericUnaryPlus-12 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NumericUnaryPlus-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NumericUnaryPlus-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-numeric-unary-plus-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-numeric-unary-plus-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-QName-equal

exemplar: 36 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 36 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 36 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 36 ✅ · 0 ❌ · 0 ⚪

38 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-qname-equal-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-20 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-21 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-22 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-23 | ✅ | ✅ | ✅ | ✅ |  |
| op-qname-equal-24 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-1 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-QNameEQ-10 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-QName-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-QName-equal-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-string-equal

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

15 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K-StringEqual-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringEqual-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringEqual-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringEqual-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringEqual-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-StringEqual-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-StringEqual-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-StringEqual-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-StringEqual-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-StringEqual-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-StringEqual-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-string-equal-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-equal-004 | ✅ | ✅ | ✅ | ✅ |  |

## op-string-greater-than

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K-StringGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-greater-than-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-greater-than-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-greater-than-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-greater-than-004 | ✅ | ✅ | ✅ | ✅ |  |

## op-string-less-than

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

10 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K-StringLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-StringLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-StringLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-less-than-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-less-than-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-less-than-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-string-less-than-004 | ✅ | ✅ | ✅ | ✅ |  |

## op-subtract-dates

exemplar: 30 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 30 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 30 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 30 ✅ · 0 ❌ · 0 ⚪

30 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-dates-yielding-DTD-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P337D&#92;")", Saxon-HE "xs:duration(&#92;"P337D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P337D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P337D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P337D")</code></details> |
| op-subtract-dates-yielding-DTD-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P336DT19H&#92;")", Saxon-HE "xs:duration(&#92;"P336DT19H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P336DT19H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P336DT19H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P336DT19H")</code></details> |
| op-subtract-dates-yielding-DTD-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P5DT7H&#92;")", Saxon-HE "xs:duration(&#92;"P5DT7H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P5DT7H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P5DT7H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P5DT7H")</code></details> |
| op-subtract-dates-yielding-DTD-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P732132D&#92;")", Saxon-HE "xs:duration(&#92;"-P732132D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P732132D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P732132D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P732132D")</code></details> |
| op-subtract-dates-yielding-DTD-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dates-yielding-DTD-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P818D&#92;")", Saxon-HE "xs:duration(&#92;"P818D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P818D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P818D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P818D")</code></details> |
| op-subtract-dates-yielding-DTD-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P426DT10H2M&#92;")", Saxon-HE "xs:duration(&#92;"P426DT10H2M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P426DT10H2M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P426DT10H2M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P426DT10H2M")</code></details> |
| K-DatesSubtract-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DatesSubtract-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DatesSubtract-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DatesSubtract-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DatesSubtract-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DatesSubtract-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dates-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dates-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dates-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P2192DT1H&#92;")", Saxon-HE "xs:duration(&#92;"P2192DT1H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P2192DT1H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2192DT1H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P2192DT1H")</code></details> |
| cbcl-subtract-dates-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P2192DT1H&#92;")", Saxon-HE "xs:duration(&#92;"-P2192DT1H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P2192DT1H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P2192DT1H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P2192DT1H")</code></details> |

## op-subtract-dateTimes

exemplar: 30 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 30 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 30 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 30 ✅ · 0 ❌ · 0 ⚪

30 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-dateTimes-yielding-DTD-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P337DT2H12M&#92;")", Saxon-HE "xs:duration(&#92;"P337DT2H12M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P337DT2H12M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P337DT2H12M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P337DT2H12M")</code></details> |
| op-subtract-dateTimes-yielding-DTD-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P366D&#92;")", Saxon-HE "xs:duration(&#92;"P366D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P366D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P366D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P366D")</code></details> |
| op-subtract-dateTimes-yielding-DTD-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P730D&#92;")", Saxon-HE "xs:duration(&#92;"P730D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P730D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P730D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P730D")</code></details> |
| op-subtract-dateTimes-yielding-DTD-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P732132DT11H11M11S&#92;")", Saxon-HE "xs:duration(&#92;"-P732132DT11H11M11S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P732132DT11H11M11S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P732132DT11H11M11S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P732132DT11H11M11S")</code></details> |
| op-subtract-dateTimes-yielding-DTD-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dateTimes-yielding-DTD-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P817DT21H57M58S&#92;")", Saxon-HE "xs:duration(&#92;"P817DT21H57M58S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P817DT21H57M58S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P817DT21H57M58S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P817DT21H57M58S")</code></details> |
| op-subtract-dateTimes-yielding-DTD-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P426DT15H7M5S&#92;")", Saxon-HE "xs:duration(&#92;"P426DT15H7M5S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P426DT15H7M5S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P426DT15H7M5S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P426DT15H7M5S")</code></details> |
| K-dateTimesSubtract-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-dateTimesSubtract-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-dateTimesSubtract-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-dateTimesSubtract-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-dateTimesSubtract-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-dateTimesSubtract-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dateTimes-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dateTimes-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dateTimes-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P2192DT1H&#92;")", Saxon-HE "xs:duration(&#92;"P2192DT1H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P2192DT1H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2192DT1H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P2192DT1H")</code></details> |
| cbcl-subtract-dateTimes-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P2192DT1H&#92;")", Saxon-HE "xs:duration(&#92;"-P2192DT1H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P2192DT1H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P2192DT1H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P2192DT1H")</code></details> |

## op-subtract-dayTimeDuration-from-date

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

23 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-dayTimeDuration-from-date2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1970-01-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1970-01-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1970-01-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1970-01-01Z")</code></details> |
| op-subtract-dayTimeDuration-from-date2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1983-11-17Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1983-11-17Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1983-11-17Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1983-11-17Z")</code></details> |
| op-subtract-dayTimeDuration-from-date2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2030-12-31Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2030-12-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2030-12-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2030-12-31Z")</code></details> |
| op-subtract-dayTimeDuration-from-date2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1969-12-16Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1969-12-16Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1969-12-16Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1969-12-16Z")</code></details> |
| op-subtract-dayTimeDuration-from-date2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1969-11-30Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1969-11-30Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1969-11-30Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1969-11-30Z")</code></details> |
| op-subtract-dayTimeDuration-from-date-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2000-10-26&#92;")", Saxon-JS 2 "xs:date (&#92;"2000-10-26&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2000-10-26")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2000-10-26")</code></details> |
| op-subtract-dayTimeDuration-from-date-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"0000-12-20Z&#92;")", Saxon-JS 2 "xs:date (&#92;"0000-12-20Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("0000-12-20Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("0000-12-20Z")</code></details> |
| op-subtract-dayTimeDuration-from-date-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-date-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateSubtractDTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dayTimeDuration-from-date-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-dayTimeDuration-from-date-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-subtract-dayTimeDuration-from-dateTime

exemplar: 20 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 20 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 20 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 20 ✅ · 0 ❌ · 0 ⚪

22 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-dayTimeDuration-from-dateTime2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1970-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1970-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1970-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1970-01-01T00:00:00Z")</code></details> |
| op-subtract-dayTimeDuration-from-dateTime2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1996-04-07T01:40:52Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1996-04-07T01:40:52Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1996-04-07T01:40:52Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1996-04-07T01:40:52Z")</code></details> |
| op-subtract-dayTimeDuration-from-dateTime2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2030-12-31T23:59:59Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2030-12-31T23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2030-12-31T23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2030-12-31T23:59:59Z")</code></details> |
| op-subtract-dayTimeDuration-from-dateTime2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1969-12-16T12:00:01Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1969-12-16T12:00:01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1969-12-16T12:00:01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1969-12-16T12:00:01Z")</code></details> |
| op-subtract-dayTimeDuration-from-dateTime2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1969-11-30T00:00:01Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1969-11-30T00:00:01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1969-11-30T00:00:01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1969-11-30T00:00:01Z")</code></details> |
| op-subtract-dayTimeDuration-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2000-10-27T09:57:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2000-10-27T09:57:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2000-10-27T09:57:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2000-10-27T09:57:00")</code></details> |
| op-subtract-dayTimeDuration-from-dateTime-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"0001-01-12T13:13:11Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"0001-01-12T13:13:11Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("0001-01-12T13:13:11Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("0001-01-12T13:13:11Z")</code></details> |
| op-subtract-dayTimeDuration-from-dateTime-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-dateTime-16 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dayTimeDuration-from-dateTime-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-dayTimeDuration-from-dateTime-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-subtract-dayTimeDuration-from-time

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 26 ✅ · 0 ❌ · 0 ⚪

27 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-dayTimeDuration-from-time2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"00:00:00Z&#92;")", Saxon-JS 2 "xs:time (&#92;"00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("00:00:00Z")</code></details> |
| op-subtract-dayTimeDuration-from-time2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"08:03:35Z&#92;")", Saxon-JS 2 "xs:time (&#92;"08:03:35Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("08:03:35Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("08:03:35Z")</code></details> |
| op-subtract-dayTimeDuration-from-time2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"23:59:59Z&#92;")", Saxon-JS 2 "xs:time (&#92;"23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("23:59:59Z")</code></details> |
| op-subtract-dayTimeDuration-from-time2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"12:00:01Z&#92;")", Saxon-JS 2 "xs:time (&#92;"12:00:01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("12:00:01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("12:00:01Z")</code></details> |
| op-subtract-dayTimeDuration-from-time2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"00:00:01Z&#92;")", Saxon-JS 2 "xs:time (&#92;"00:00:01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("00:00:01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("00:00:01Z")</code></details> |
| op-subtract-dayTimeDuration-from-time-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"09:57:00&#92;")", Saxon-JS 2 "xs:time (&#92;"09:57:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("09:57:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("09:57:00")</code></details> |
| op-subtract-dayTimeDuration-from-time-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"22:10:00-05:00&#92;")", Saxon-JS 2 "xs:time (&#92;"22:10:00-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("22:10:00-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("22:10:00-05:00")</code></details> |
| op-subtract-dayTimeDuration-from-time-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"03:03:01&#92;")", Saxon-JS 2 "xs:time (&#92;"03:03:01&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("03:03:01")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("03:03:01")</code></details> |
| op-subtract-dayTimeDuration-from-time-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDuration-from-time-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtractDTD-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtractDTD-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtractDTD-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtractDTD-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtractDTD-5 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dayTimeDuration-from-time-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-subtract-dayTimeDurations

exemplar: 32 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 32 ✅ · 0 ❌ · 0 ⚪

69 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-dayTimeDurations2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-subtract-dayTimeDurations2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P15DT11H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"P15DT11H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P15DT11H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P15DT11H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P15DT11H59M59S")</code></details> |
| op-subtract-dayTimeDurations2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P31DT23H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"P31DT23H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P31DT23H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P31DT23H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P31DT23H59M59S")</code></details> |
| op-subtract-dayTimeDurations2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P15DT11H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"-P15DT11H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P15DT11H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P15DT11H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P15DT11H59M59S")</code></details> |
| op-subtract-dayTimeDurations2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P31DT23H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"-P31DT23H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P31DT23H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P31DT23H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P31DT23H59M59S")</code></details> |
| op-subtract-dayTimeDurations-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P1DT1H30M&#92;")", Saxon-HE "xs:duration(&#92;"P1DT1H30M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P1DT1H30M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1DT1H30M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P1DT1H30M")</code></details> |
| op-subtract-dayTimeDurations-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-P1DT1H1M&#92;")", Saxon-HE "xs:duration(&#92;"-P1DT1H1M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-P1DT1H1M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1DT1H1M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P1DT1H1M")</code></details> |
| op-subtract-dayTimeDurations-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-dayTimeDurations-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-DayTimeDurationSubtract-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DayTimeDurationSubtract-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DayTimeDurationSubtract-2 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-dayTimeDurations-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-dayTimeDurations-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-dayTimeDurations-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-minus-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-subtract-times

exemplar: 33 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 33 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 33 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 33 ✅ · 0 ❌ · 0 ⚪

33 tests, 13 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-times2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-subtract-times2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT8H3M35S&#92;")", Saxon-HE "xs:duration(&#92;"PT8H3M35S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT8H3M35S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT8H3M35S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT8H3M35S")</code></details> |
| op-subtract-times2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT23H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"PT23H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT23H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT23H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT23H59M59S")</code></details> |
| op-subtract-times2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT8H3M35S&#92;")", Saxon-HE "xs:duration(&#92;"-PT8H3M35S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT8H3M35S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT8H3M35S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT8H3M35S")</code></details> |
| op-subtract-times2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT23H59M59S&#92;")", Saxon-HE "xs:duration(&#92;"-PT23H59M59S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT23H59M59S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT23H59M59S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT23H59M59S")</code></details> |
| op-subtract-times-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT7H12M&#92;")", Saxon-HE "xs:duration(&#92;"PT7H12M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT7H12M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT7H12M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT7H12M")</code></details> |
| op-subtract-times-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| op-subtract-times-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P1D&#92;")", Saxon-HE "xs:duration(&#92;"P1D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P1D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P1D")</code></details> |
| op-subtract-times-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT4H&#92;")", Saxon-HE "xs:duration(&#92;"-PT4H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT4H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT4H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT4H")</code></details> |
| op-subtract-times-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-times-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeSubtract-8 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-times-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT1H&#92;")", Saxon-HE "xs:duration(&#92;"-PT1H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT1H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT1H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT1H")</code></details> |
| cbcl-subtract-times-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT1H&#92;")", Saxon-HE "xs:duration(&#92;"PT1H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT1H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT1H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT1H")</code></details> |
| cbcl-subtract-times-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT9H&#92;")", Saxon-HE "xs:duration(&#92;"PT9H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT9H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT9H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT9H")</code></details> |
| cbcl-subtract-times-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT9H&#92;")", Saxon-HE "xs:duration(&#92;"-PT9H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT9H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT9H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT9H")</code></details> |

## op-subtract-yearMonthDuration-from-date

exemplar: 23 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 23 ✅ · 0 ❌ · 0 ⚪

25 tests, 9 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-yearMonthDuration-from-date2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1970-01-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1970-01-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1970-01-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1970-01-01Z")</code></details> |
| op-subtract-yearMonthDuration-from-date2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1983-11-17Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1983-11-17Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1983-11-17Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1983-11-17Z")</code></details> |
| op-subtract-yearMonthDuration-from-date2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2030-12-31Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2030-12-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2030-12-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2030-12-31Z")</code></details> |
| op-subtract-yearMonthDuration-from-date2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"0969-07-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"0969-07-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("0969-07-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("0969-07-01Z")</code></details> |
| op-subtract-yearMonthDuration-from-date2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"-0061-01-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"-0061-01-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("-0061-01-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("-0061-01-01Z")</code></details> |
| op-subtract-yearMonthDuration-from-date-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-08-30&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-08-30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-08-30")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-08-30")</code></details> |
| op-subtract-yearMonthDuration-from-date-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-02-28Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-02-28Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-02-28Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-02-28Z")</code></details> |
| op-subtract-yearMonthDuration-from-date-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-09-30-05:00&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-09-30-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-09-30-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-09-30-05:00")</code></details> |
| op-subtract-yearMonthDuration-from-date-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"0021-08-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"0021-08-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("0021-08-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("0021-08-01Z")</code></details> |
| op-subtract-yearMonthDuration-from-date-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-date-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateSubtractYMD-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-yearMonthDuration-from-date-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-yearMonthDuration-from-date-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-subtract-yearMonthDuration-from-dateTime

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

23 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-yearMonthDuration-from-dateTime2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1970-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1970-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1970-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1970-01-01T00:00:00Z")</code></details> |
| op-subtract-yearMonthDuration-from-dateTime2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1996-04-07T01:40:52Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1996-04-07T01:40:52Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1996-04-07T01:40:52Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1996-04-07T01:40:52Z")</code></details> |
| op-subtract-yearMonthDuration-from-dateTime2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2030-12-31T23:59:59Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2030-12-31T23:59:59Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2030-12-31T23:59:59Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2030-12-31T23:59:59Z")</code></details> |
| op-subtract-yearMonthDuration-from-dateTime2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"0969-07-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"0969-07-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("0969-07-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("0969-07-01T00:00:00Z")</code></details> |
| op-subtract-yearMonthDuration-from-dateTime2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"-0061-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"-0061-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("-0061-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("-0061-01-01T00:00:00Z")</code></details> |
| op-subtract-yearMonthDuration-from-dateTime-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-08-30T11:12:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-08-30T11:12:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-08-30T11:12:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-08-30T11:12:00")</code></details> |
| op-subtract-yearMonthDuration-from-dateTime-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"0021-08-01T01:01:01Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"0021-08-01T01:01:01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("0021-08-01T01:01:01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("0021-08-01T01:01:01Z")</code></details> |
| op-subtract-yearMonthDuration-from-dateTime-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDuration-from-dateTime-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-DateTimeSubtractYMD-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-yearMonthDuration-from-dateTime-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-yearMonthDuration-from-dateTime-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-subtract-yearMonthDurations

exemplar: 30 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 30 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 30 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 30 ✅ · 0 ❌ · 0 ⚪

33 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-subtract-yearMonthDurations2args-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| op-subtract-yearMonthDurations2args-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1000Y6M&#92;")", Saxon-HE "xs:duration(&#92;"P1000Y6M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1000Y6M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1000Y6M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1000Y6M")</code></details> |
| op-subtract-yearMonthDurations2args-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P2031Y&#92;")", Saxon-HE "xs:duration(&#92;"P2031Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P2031Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2031Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P2031Y")</code></details> |
| op-subtract-yearMonthDurations2args-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P1000Y6M&#92;")", Saxon-HE "xs:duration(&#92;"-P1000Y6M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P1000Y6M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1000Y6M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P1000Y6M")</code></details> |
| op-subtract-yearMonthDurations2args-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P2031Y&#92;")", Saxon-HE "xs:duration(&#92;"-P2031Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P2031Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P2031Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P2031Y")</code></details> |
| op-subtract-yearMonthDurations-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P4M&#92;")", Saxon-HE "xs:duration(&#92;"-P4M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P4M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P4M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P4M")</code></details> |
| op-subtract-yearMonthDurations-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P1Y1M&#92;")", Saxon-HE "xs:duration(&#92;"-P1Y1M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P1Y1M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1Y1M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P1Y1M")</code></details> |
| op-subtract-yearMonthDurations-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-subtract-yearMonthDurations-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationSubtract-9 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-subtract-yearMonthDurations-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-yearMonthDurations-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-subtract-yearMonthDurations-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-time-equal

exemplar: 52 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 52 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 52 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 52 ✅ · 0 ❌ · 0 ⚪

58 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-time-equal2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-14 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-15 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-16 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-17 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-18 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-19 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-equal2args-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeEQ-20 | ✅ | ✅ | ✅ | ✅ |  |
| K2-TimeEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-equal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-equal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-equal-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-equal-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-equal-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-equal-017 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-018 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-equal-019 | ✅ | ✅ | ✅ | ✅ |  |

## op-time-greater-than

exemplar: 38 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 38 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 38 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 38 ✅ · 0 ❌ · 0 ⚪

44 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-time-greater-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-greater-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeGT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-greater-than-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-greater-than-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-greater-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-greater-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-greater-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-greater-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-time-less-than

exemplar: 38 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 38 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 38 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 38 ✅ · 0 ❌ · 0 ⚪

44 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-time-less-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-time-less-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-TimeLT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-less-than-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-less-than-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-time-less-than-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-less-than-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-less-than-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-time-less-than-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-to

exemplar: 166 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 166 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 166 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 153 ✅ · 13 ❌ · 0 ⚪

168 tests, 50 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| rangeExpr-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n1&#92;n2&#92;n3&#92;n4", Saxon-JS 2 "10 1 2 3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 1 2 3 4</code><br><b>Saxon-JS 2</b>: result <code>10 1 2 3 4</code></details> |
| rangeExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "15&#92;n14&#92;n13&#92;n12&#92;n11&#92;n10", Saxon-JS 2 "15 14 13 12 11 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>15 14 13 12 11 10</code><br><b>Saxon-JS 2</b>: result <code>15 14 13 12 11 10</code></details> |
| rangeExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n4", Saxon-JS 2 "3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 4</code><br><b>Saxon-JS 2</b>: result <code>3 4</code></details> |
| rangeExpr-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "-4&#92;n-3&#92;n-2&#92;n-1&#92;n0&#92;n1&#92;n2", Saxon-JS 2 "-4 -3 -2 -1 0 1 2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-4 -3 -2 -1 0 1 2</code><br><b>Saxon-JS 2</b>: result <code>-4 -3 -2 -1 0 1 2</code></details> |
| rangeExpr-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "-4&#92;n-3&#92;n-2&#92;n-1", Saxon-JS 2 "-4 -3 -2 -1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-4 -3 -2 -1</code><br><b>Saxon-JS 2</b>: result <code>-4 -3 -2 -1</code></details> |
| rangeExpr-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| rangeExpr-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| rangeExpr-11 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| rangeExpr-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| rangeExpr-13 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>2 3 4 5</code></details> |
| rangeExpr-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7", Saxon-JS 2 "1 2 3 4 5 6 7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7</code></details> |
| rangeExpr-15 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-16 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-17 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-18 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "6&#92;n7&#92;n8&#92;n9&#92;n10", Saxon-JS 2 "6 7 8 9 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6 7 8 9 10</code><br><b>Saxon-JS 2</b>: result <code>6 7 8 9 10</code></details> |
| rangeExpr-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6", Saxon-JS 2 "1 2 3 4 5 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6</code></details> |
| rangeExpr-21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3&#92;n4&#92;n5&#92;n6", Saxon-JS 2 "2 3 4 5 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3 4 5 6</code><br><b>Saxon-JS 2</b>: result <code>2 3 4 5 6</code></details> |
| rangeExpr-22 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10", Saxon-JS 2 "1 2 3 4 5 6 7 8 9 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9 10</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9 10</code></details> |
| rangeExpr-23 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-24 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6", Saxon-JS 2 "1 2 3 4 5 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6</code></details> |
| rangeExpr-25 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10", Saxon-JS 2 "3 4 5 6 7 8 9 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 4 5 6 7 8 9 10</code><br><b>Saxon-JS 2</b>: result <code>3 4 5 6 7 8 9 10</code></details> |
| rangeExpr-26 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| rangeExpr-27 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4", Saxon-JS 2 "1 2 3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4</code></details> |
| rangeExpr-28 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "18446744073709551616&#92;n18446744073709551617&#92;n18446744073709551618&#92;n18446744073709551619&#92;n18446744073709551620", Saxon-JS 2 "18446744073709551616 18446744073709551617 18446744073709551618 18446744073709551619 18446744073709551620"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>18446744073709551616 18446744073709551617 18446744073709551618 18446744073709551619 18446744073709551620</code><br><b>Saxon-JS 2</b>: result <code>18446744073709551616 18446744073709551617 18446744073709551618 18446744073709551619 18446744073709551620</code></details> |
| rangeExpr-29 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-30 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| rangeExpr-31 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-32 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "28446744073709551620&#92;n28446744073709551619&#92;n28446744073709551618&#92;n28446744073709551617&#92;n28446744073709551616", Saxon-JS 2 "28446744073709551620 28446744073709551619 28446744073709551618 28446744073709551617 28446744073709551616"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>28446744073709551620 28446744073709551619 28446744073709551618 28446744073709551617 28446744073709551616</code><br><b>Saxon-JS 2</b>: result <code>28446744073709551620 28446744073709551619 28446744073709551618 28446744073709551617 28446744073709551616</code></details> |
| rangeExpr-33 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-34 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-35 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "4&#92;n5", Saxon-JS 2 "4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4 5</code><br><b>Saxon-JS 2</b>: result <code>4 5</code></details> |
| rangeExpr-36 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-37 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-38 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-39 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-40 | ✅ | ✅ | ✅ | ✅ |  |
| rangeExpr-41 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2001&#92;n2002&#92;n2003&#92;n2004&#92;n2005&#92;n2006&#92;n2007&#92;n2008&#92;n2009&#92;n2010&#92;n2011&#92;n2012&#92;n2013&#92;n2014&#92;n2015&#92;n2016&#92;n2017&#92;n2018&#92;n2019&#92;n2020", Saxon-JS 2 "2001 2002 2003 2004 2005 2006 2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2001 2002 2003 2004 2005 2006 2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020</code><br><b>Saxon-JS 2</b>: result <code>2001 2002 2003 2004 2005 2006 2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020</code></details> |
| rangeExpr-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-RangeExpr-36 | ✅ | ✅ | ✅ | ✅ |  |
| K2-RangeExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-RangeExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-RangeExpr-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| K2-RangeExpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| RangeExpr-401 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-401a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-401b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-401c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-401d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-402 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-402a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-402b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-402c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-402d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-403 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-403a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-403b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-403c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-403d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-404 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-404a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-404b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-404c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-404d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-405 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-405a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-405b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-406 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10", Saxon-JS 2 "1 2 3 4 5 6 7 8 9 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9 10</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9 10</code></details> |
| RangeExpr-406a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-406b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-406c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-406d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-406e | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-406f | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n9&#92;n8&#92;n7&#92;n6&#92;n5&#92;n4&#92;n3&#92;n2&#92;n1", Saxon-JS 2 "10 9 8 7 6 5 4 3 2 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 9 8 7 6 5 4 3 2 1</code><br><b>Saxon-JS 2</b>: result <code>10 9 8 7 6 5 4 3 2 1</code></details> |
| RangeExpr-407 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "-200000&#92;n-199999&#92;n-199998&#92;n-199997", Saxon-JS 2 "-200000 -199999 -199998 -199997"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-200000 -199999 -199998 -199997</code><br><b>Saxon-JS 2</b>: result <code>-200000 -199999 -199998 -199997</code></details> |
| RangeExpr-407a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-407b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-407c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-407d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-407e | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "-199997&#92;n-199998&#92;n-199999&#92;n-200000", Saxon-JS 2 "-199997 -199998 -199999 -200000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-199997 -199998 -199999 -200000</code><br><b>Saxon-JS 2</b>: result <code>-199997 -199998 -199999 -200000</code></details> |
| RangeExpr-408 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "100000000000&#92;n100000000001&#92;n100000000002&#92;n100000000003", Saxon-JS 2 "100000000000 100000000001 100000000002 100000000003"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>100000000000 100000000001 100000000002 100000000003</code><br><b>Saxon-JS 2</b>: result <code>100000000000 100000000001 100000000002 100000000003</code></details> |
| RangeExpr-408a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-408b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-408c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-408d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-408e | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "100000000003&#92;n100000000002&#92;n100000000001&#92;n100000000000", Saxon-JS 2 "100000000003 100000000002 100000000001 100000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>100000000003 100000000002 100000000001 100000000000</code><br><b>Saxon-JS 2</b>: result <code>100000000003 100000000002 100000000001 100000000000</code></details> |
| RangeExpr-409 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1000000000000000000000&#92;n1000000000000000000001&#92;n1000000000000000000002&#92;n1000000000000000000003", Saxon-JS 2 "1000000000000000000000 1000000000000000000001 1000000000000000000002 1000000000000000000003"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1000000000000000000000 1000000000000000000001 1000000000000000000002 1000000000000000000003</code><br><b>Saxon-JS 2</b>: result <code>1000000000000000000000 1000000000000000000001 1000000000000000000002 1000000000000000000003</code></details> |
| RangeExpr-409a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-409b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-409c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-409d | ✅ | ✅ | ✅ | ❌ | <details><summary>why</summary><b>Saxon-JS 2</b> ❌ stopped its worker: Worker terminated due to reaching memory limit: JS heap out of memory</details> |
| RangeExpr-409e | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1000000000000000000003&#92;n1000000000000000000002&#92;n1000000000000000000001&#92;n1000000000000000000000", Saxon-JS 2 "1000000000000000000003 1000000000000000000002 1000000000000000000001 1000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1000000000000000000003 1000000000000000000002 1000000000000000000001 1000000000000000000000</code><br><b>Saxon-JS 2</b>: result <code>1000000000000000000003 1000000000000000000002 1000000000000000000001 1000000000000000000000</code></details> |
| RangeExpr-410 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-100000000003&#92;n-100000000002&#92;n-100000000001&#92;n-100000000000", Saxon-JS 2 ""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-100000000003 -100000000002 -100000000001 -100000000000</code><br><b>Saxon-JS 2</b>: result <code></code></details> |
| RangeExpr-410a | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "4", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| RangeExpr-410b | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-100000000002", Saxon-JS 2 ""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-100000000002</code><br><b>Saxon-JS 2</b>: result <code></code></details> |
| RangeExpr-410c | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-JS 2 "false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: result <code>false()</code></details> |
| RangeExpr-410d | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-JS 2 "false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: result <code>false()</code></details> |
| RangeExpr-410e | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-100000000000&#92;n-100000000001&#92;n-100000000002&#92;n-100000000003", Saxon-JS 2 ""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-100000000000 -100000000001 -100000000002 -100000000003</code><br><b>Saxon-JS 2</b>: result <code></code></details> |
| RangeExpr-411 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1000000000000000000003 -1000000000000000000002 -1000000000000000000001 -1000000000000000000000</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer</details> |
| RangeExpr-411a | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer</details> |
| RangeExpr-411b | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1000000000000000000000</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer</details> |
| RangeExpr-411c | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer</details> |
| RangeExpr-411d | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Supplied value "-1.000000000000000500003e+21" is not a valid xs:integer).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Supplied value "-1.000000000000000500003e+21" is not a valid xs:integer</details> |
| RangeExpr-411e | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1000000000000000000000 -1000000000000000000001 -1000000000000000000002 -1000000000000000000003</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Supplied value "-1.000000000000000000003e+21" is not a valid xs:integer</details> |
| RangeExpr-412 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "-5&#92;n-4&#92;n-3&#92;n-2&#92;n-1&#92;n0&#92;n1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "-5 -4 -3 -2 -1 0 1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-5 -4 -3 -2 -1 0 1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>-5 -4 -3 -2 -1 0 1 2 3 4 5</code></details> |
| RangeExpr-412a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-412b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-412c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-412d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-412e | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n4&#92;n3&#92;n2&#92;n1&#92;n0&#92;n-1&#92;n-2&#92;n-3&#92;n-4&#92;n-5", Saxon-JS 2 "5 4 3 2 1 0 -1 -2 -3 -4 -5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 4 3 2 1 0 -1 -2 -3 -4 -5</code><br><b>Saxon-JS 2</b>: result <code>5 4 3 2 1 0 -1 -2 -3 -4 -5</code></details> |
| RangeExpr-413 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "0&#92;n1&#92;n2", Saxon-JS 2 "0 1 2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0 1 2</code><br><b>Saxon-JS 2</b>: result <code>0 1 2</code></details> |
| RangeExpr-413a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-413b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-413c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-413d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-413e | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n1&#92;n0", Saxon-JS 2 "2 1 0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 1 0</code><br><b>Saxon-JS 2</b>: result <code>2 1 0</code></details> |
| RangeExpr-414 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>2 3 4 5</code></details> |
| RangeExpr-414a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-414b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-414c | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-414d | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-415 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-415a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-415b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-416 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-416a | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-416b | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-600 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-601 | ✅ | ✅ | ✅ | ✅ |  |
| RangeExpr-604 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-union

exemplar: 20 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 20 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 20 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 20 ✅ · 0 ❌ · 0 ⚪

82 tests, 13 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| fn-union-node-args-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;title&#62;TCP/IP Illustrated&#60;/title&#62;&#92;n&#60;title&#62;Data on the Web&#60;/title&#62;", Saxon-JS 2 "&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;title&#62;Data on the Web&#60;/title&#62;</code></details> |
| fn-union-node-args-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"book&#92;"&#92;n&#92;"title&#92;"&#92;n&#92;"book&#92;"&#92;n&#92;"title&#92;"&#92;n&#92;"book&#92;"&#92;n&#92;"title&#92;"&#92;n&#92;"book&#92;"&#92;n&#92;"title&#92;"", Saxon-JS 2 "&#92;"book&#92;" &#92;"title&#92;" &#92;"book&#92;" &#92;"title&#92;" &#92;"book&#92;" &#92;"title&#92;" &#92;"book&#92;" &#92;"title&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"book" "title" "book" "title" "book" "title" "book" "title"</code><br><b>Saxon-JS 2</b>: result <code>"book" "title" "book" "title" "book" "title" "book" "title"</code></details> |
| fn-union-node-args-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "nt 2 --&#62;&#60;?PI2 Processing Instruction 2?&#62;&#92;n&#60;title&#62;Data on the Web&#60;/title&#62;", Saxon-JS 2 "nt 2 --&#62;&#60;?PI2 Processing Instruction 2?&#62; &#60;title&#62;Data on the Web&#60;/title&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62;&#60;!-- Comment 1 --&#62;&#60;?PI1 Processing Instruction 1?&#62;&#60;bib&#62; &#60;book year="1994"&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;publisher&#62;Addison-Wesley&#60;/publisher&#62; &#60;price&#62; …</code><br><b>Saxon-JS 2</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62;&#60;!-- Comment 1 --&#62;&#60;?PI1 Processing Instruction 1?&#62;&#60;bib&#62; &#60;book year="1994"&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;publisher&#62;Addison-Wesley&#60;/publisher&#62; &#60;price&#62; …</code></details> |
| fn-union-node-args-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;title&#62;TCP/IP Illustrated&#60;/title&#62;&#92;nData on the Web", Saxon-JS 2 "&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; Data on the Web"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; Data on the Web</code><br><b>Saxon-JS 2</b>: result <code>&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; Data on the Web</code></details> |
| fn-union-node-args-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;?PI1 Processing Instruction 1?&#62;&#92;n&#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62;&#92;n&#60;?PI2 Processing Instruction 2?&#62;", Saxon-JS 2 "&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;?PI2 Processing Instruction 2?&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;?PI2 Processing Instruction 2?&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;?PI2 Processing Instruction 2?&#62;</code></details> |
| fn-union-node-args-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;?PI1 Processing Instruction 1?&#62;&#92;n&#60;title&#62;Data on the Web&#60;/title&#62;", Saxon-JS 2 "&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Data on the Web&#60;/title&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Data on the Web&#60;/title&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Data on the Web&#60;/title&#62;</code></details> |
| fn-union-node-args-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "ew comments and PI nodes for testing --&#62;&#92;n&#60;!-- Comment 1 --&#62;&#92;n&#60;title&#62;TCP/IP Illustrated&#60;/title&#62;&#92;n&#60;!-- Comment 2 --&#62;", Saxon-JS 2 "ew comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;!-- Comment 2 --&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;!-- Comment 2 --&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;!-- Comment 2 --&#62;</code></details> |
| fn-union-node-args-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;title&#62;TCP/IP Illustrated&#60;/title&#62;&#92;nData on the Web", Saxon-JS 2 "&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; Data on the Web"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; Data on the Web</code><br><b>Saxon-JS 2</b>: result <code>&#60;title&#62;TCP/IP Illustrated&#60;/title&#62; Data on the Web</code></details> |
| fn-union-node-args-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;?PI1 Processing Instruction 1?&#62;&#92;n&#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62;&#92;n&#60;?PI2 Processing Instruction 2?&#62;", Saxon-JS 2 "&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;?PI2 Processing Instruction 2?&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;?PI2 Processing Instruction 2?&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Advanced Programming in the Unix environment&#60;/title&#62; &#60;?PI2 Processing Instruction 2?&#62;</code></details> |
| fn-union-node-args-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;?PI1 Processing Instruction 1?&#62;&#92;n&#60;title&#62;Data on the Web&#60;/title&#62;", Saxon-JS 2 "&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Data on the Web&#60;/title&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Data on the Web&#60;/title&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;title&#62;Data on the Web&#60;/title&#62;</code></details> |
| fn-union-node-args-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "ew comments and PI nodes for testing --&#62;&#92;n&#60;!-- Comment 1 --&#62;&#92;n&#60;title&#62;TCP/IP Illustrated&#60;/title&#62;&#92;n&#60;!-- Comment 2 --&#62;", Saxon-JS 2 "ew comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;!-- Comment 2 --&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;!-- Comment 2 --&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;title&#62;TCP/IP Illustrated&#60;/title&#62; &#60;!-- Comment 2 --&#62;</code></details> |
| fn-union-node-args-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62;&#92;n&#60;aut", Saxon-JS 2 "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;aut"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code></details> |
| fn-union-node-args-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62;&#92;n&#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62;&#92;n&#60;aut", Saxon-JS 2 "Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;aut"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Stevens&#60;/last&#62;&#60;first&#62;W.&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Abiteboul&#60;/last&#62;&#60;first&#62;Serge&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Buneman&#60;/last&#62;&#60;first&#62;Peter&#60;/first&#62;&#60;/author&#62; &#60;author&#62;&#60;last&#62;Suciu&#60;/last&#62;&#60;first&#62;Dan&#60;/first&#62;&#60;/author&#62;</code></details> |
| fn-union-node-args-014 | ✅ | ✅ | ✅ | ✅ |  |
| fn-union-node-args-015 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-016 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-017 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-018 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-019 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-020 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-021 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-022 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| fn-union-node-args-023 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqUnion-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqUnion-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-43 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqUnion-44 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqUnion-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqUnion-46 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqUnion-47 | ✅ | ✅ | ✅ | ✅ |  |
| combiningnodeseqhc1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| combiningnodeseqhc10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-fn-union-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-fn-union-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-yearMonthDuration-greater-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

34 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-yearMonthDuration-greater-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-greater-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationGT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-yearMonthDuration-greater-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-greater-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-greater-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-greater-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-greater-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-greater-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-yearMonthDuration-less-than

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

34 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-yearMonthDuration-less-than2args-1 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-2 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2argsNew-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than2args-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-3 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-4 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-5 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-6 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-thanNew-7 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-8 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-9 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-10 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-11 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-12 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-13 | ✅ | ✅ | ✅ | ✅ |  |
| op-yearMonthDuration-less-than-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-YearMonthDurationLT-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-yearMonthDuration-less-than-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-less-than-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-less-than-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-less-than-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-less-than-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-yearMonthDuration-less-than-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## op-same-key

exemplar: 11 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 11 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 11 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 1 ❌ · 0 ⚪

28 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| same-key-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{&#92;"abc&#92;":1,&#92;"xyz&#92;":1,Q{}abc:1}", Saxon-HE "map{&#92;"abc&#92;":1,Q{}abc:1,&#92;"xyz&#92;":1}"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{"abc":1,"xyz":1,Q{}abc:1}</code><br><b>Saxon-HE</b>: result <code>map{"abc":1,Q{}abc:1,"xyz":1}</code><br><b>Saxon-JS 2</b>: result <code>map{"abc":1,"xyz":1,xs:QName ("abc"):1}</code></details> |
| same-key-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-003 | ✅ | ✅ | ✅ | ✅ |  |
| same-key-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{xs:float(&#92;"NaN&#92;"):1,xs:float(&#92;"INF&#92;"):2,xs:float(&#92;"-INF&#92;"):3}", Saxon-HE "map{xs:float(&#92;"INF&#92;"):2,xs:float(&#92;"-INF&#92;"):3,xs:float(&#92;"NaN&#92;"):1}"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{xs:float("NaN"):1,xs:float("INF"):2,xs:float("-INF"):3}</code><br><b>Saxon-HE</b>: result <code>map{xs:float("INF"):2,xs:float("-INF"):3,xs:float("NaN"):1}</code><br><b>Saxon-JS 2</b>: result <code>map{NaN:1,INF:2,-INF:3}</code></details> |
| same-key-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{xs:float(&#92;"NaN&#92;"):1,xs:float(&#92;"INF&#92;"):2,xs:float(&#92;"-INF&#92;"):3}", Saxon-HE "map{xs:float(&#92;"INF&#92;"):2,xs:float(&#92;"-INF&#92;"):3,xs:float(&#92;"NaN&#92;"):1}"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{xs:float("NaN"):1,xs:float("INF"):2,xs:float("-INF"):3}</code><br><b>Saxon-HE</b>: result <code>map{xs:float("INF"):2,xs:float("-INF"):3,xs:float("NaN"):1}</code><br><b>Saxon-JS 2</b>: result <code>map{NaN:1,INF:2,-INF:3}</code></details> |
| same-key-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-007 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "map{1.1e0:1}", Saxon-JS 2 "map{1.1:1}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{1.1e0:1}</code><br><b>Saxon-JS 2</b>: result <code>map{1.1:1}</code></details> |
| same-key-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{xs:float(&#92;"0.33333334&#92;"):&#92;"float&#92;",3.333333333333333e-1:&#92;"double&#92;",0.333333333333333333:&#92;"integer&#92;"}", Saxon-HE "map{0.333333333333333333:&#92;"integer&#92;",3.333333333333333e-1:&#92;"double&#92;",xs:float(&#92;"0.33333334&#92;"):&#92;"float&#92;"}"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{xs:float("0.33333334"):"float",3.333333333333333e-1:"double",0.333333333333333333:"integer"}</code><br><b>Saxon-HE</b>: result <code>map{0.333333333333333333:"integer",3.333333333333333e-1:"double",xs:float("0.33333334"):"float"}</code><br><b>Saxon-JS 2</b>: result <code>map{0.33333:"float",0.3333333333333333:"double",0.33333333333333333333:"integer"}</code></details> |
| same-key-009 | ✅ | ✅ | ✅ | ✅ |  |
| same-key-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-021 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{true():1,false():2,xs:hexBinary(&#92;"FF&#92;"):3,xs:base64Binary(&#92;"/w==&#92;"):4,xs:duration(&#92;"P1Y&#92;"):5,Q{}abc:6,Q{http://example.org}abc:7}", Saxon-HE "map{xs:base64Binary(&#92;"/w==&#92;"):4,true():1,xs:hexBinary(&#92;"FF&#92;"):3,false():2,Q{http://example.org}abc:7,Q{}abc:6,xs:duration(&#92;"P1Y&#92;"):5}"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{true():1,false():2,xs:hexBinary("FF"):3,xs:base64Binary("/w=="):4,xs:duration("P1Y"):5,Q{}abc:6,Q{http://example.org}abc:7}</code><br><b>Saxon-HE</b>: result <code>map{xs:base64Binary("/w=="):4,true():1,xs:hexBinary("FF"):3,false():2,Q{http://example.org}abc:7,Q{}abc:6,xs:duration("P1Y"):5}</code><br><b>Saxon-JS 2</b>: result <code>map{xs:duration ("P1Y"):5,true():1,false():2,xs:hexBinary ("FF"):3,xs:base64Binary ("/w=="):4,xs:QName ("abc"):6,xs:QName ("abc"):7}</code></details> |
| same-key-022 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "map{Q{http://example.org}foo:3}", Saxon-JS 2 "map{xs:QName (&#92;"ns2:foo&#92;"):3}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{Q{http://example.org}foo:3}</code><br><b>Saxon-JS 2</b>: result <code>map{xs:QName ("ns2:foo"):3}</code></details> |
| same-key-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| same-key-027 | ✅ | ✅ | ✅ | ✅ |  |
| same-key-028 | ✅ | ✅ | ✅ | ✅ |  |
