# XPath conformance: Schema type constructors

[Conformance](../index.md) › [XPath](../qt3.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [xs-anyURI](#xs-anyuri) | 13 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-base64Binary](#xs-base64binary) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-dateTimeStamp](#xs-datetimestamp) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-double](#xs-double) | 5 | 80.0% ✅ · 20.0% ⚪ | 80.0% ✅ · 20.0% ⚪ | 100% ✅ | 80.0% ✅ · 20.0% ⚪ |
| [xs-error](#xs-error) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 23.1% ✅ · 76.9% ❌ |
| [xs-float](#xs-float) | 6 | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ | 100% ✅ | 83.3% ✅ · 16.7% ⚪ |
| [xs-hexBinary](#xs-hexbinary) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-normalizedString](#xs-normalizedstring) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-numeric](#xs-numeric) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-token](#xs-token) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 140 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 100% ✅ | 77.1% ✅ · 21.4% ❌ · 1.4% ⚪ |

## xs-anyURI

exemplar: 13 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 13 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 13 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 13 ✅ · 0 ❌ · 0 ⚪

17 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| cbcl-anyURI-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-anyURI-004b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-anyURI-006b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-anyURI-009b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-011 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-anyURI-012b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-anyURI-013 | ✅ | ✅ | ✅ | ✅ |  |

## xs-base64Binary

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 39 ✅ · 0 ❌ · 0 ⚪

39 tests, 29 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| base64-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("")</code></details> |
| base64-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AA==&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AA==&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AA==")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AA==")</code></details> |
| base64-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AQ==&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AQ==&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AQ==")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AQ==")</code></details> |
| base64-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"/w==&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"/w==&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("/w==")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("/w==")</code></details> |
| base64-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AAA=&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AAA=&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AAA=")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AAA=")</code></details> |
| base64-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AP8=&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AP8=&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AP8=")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AP8=")</code></details> |
| base64-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"gMA=&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"gMA=&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("gMA=")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("gMA=")</code></details> |
| base64-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"qrvM&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"qrvM&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("qrvM")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("qrvM")</code></details> |
| base64-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AQID&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AQID&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AQID")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AQID")</code></details> |
| base64-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AQIDBA==&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AQIDBA==&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AQIDBA==")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AQIDBA==")</code></details> |
| base64-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AQIDBAU=&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AQIDBAU=&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AQIDBAU=")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AQIDBAU=")</code></details> |
| base64-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AQIDBAUG&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AQIDBAUG&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AQIDBAUG")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AQIDBAUG")</code></details> |
| base64-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AQIDBAUGBw==&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AQIDBAUGBw==&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AQIDBAUGBw==")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AQIDBAUGBw==")</code></details> |
| base64-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"AQIDBAUGBwgJCgsMDQ4PEBESExMUFRYXGBkaGxwdHyAhIiMkJSYnKCkqKywtLi8=&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"AQIDBAUGBwgJCgsMDQ4PEBESExMUFRYXGBkaGxwdHyAhIiMkJSYnKCkqKywtLi8=&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("AQIDBAUGBwgJCgsMDQ4PEBESExMUFRYXGBkaGxwdHyAhIiMkJSYnKCkqKywtLi8=")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("AQIDBAUGBwgJCgsMDQ4PEBESExMUFRYXGBkaGxwdHyAhIiMkJSYnKCkqKywtLi8=")</code></details> |
| base64-101 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("")</code></details> |
| base64-102 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"00&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("00")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("00")</code></details> |
| base64-103 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"01&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"01&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("01")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("01")</code></details> |
| base64-104 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"FF&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"FF&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("FF")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("FF")</code></details> |
| base64-105 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"0000&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"0000&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("0000")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("0000")</code></details> |
| base64-106 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"00FF&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"00FF&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("00FF")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("00FF")</code></details> |
| base64-107 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"80C0&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"80C0&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("80C0")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("80C0")</code></details> |
| base64-108 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"AABBCC&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"AABBCC&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("AABBCC")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("AABBCC")</code></details> |
| base64-109 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"010203&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"010203&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("010203")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("010203")</code></details> |
| base64-110 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"01020304&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"01020304&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("01020304")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("01020304")</code></details> |
| base64-111 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"0102030405&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"0102030405&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("0102030405")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("0102030405")</code></details> |
| base64-112 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"010203040506&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"010203040506&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("010203040506")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("010203040506")</code></details> |
| base64-113 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"01020304050607&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"01020304050607&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("01020304050607")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("01020304050607")</code></details> |
| base64-114 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F")</code></details> |
| base64-115 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("0102030405060708090A0B0C0D0E0F10111213131415161718191A1B1C1D1F202122232425262728292A2B2C2D2E2F")</code></details> |
| base64-901 | ✅ | ✅ | ✅ | ✅ |  |
| base64-902 | ✅ | ✅ | ✅ | ✅ |  |
| base64-903 | ✅ | ✅ | ✅ | ✅ |  |
| base64-904 | ✅ | ✅ | ✅ | ✅ |  |
| base64-905 | ✅ | ✅ | ✅ | ✅ |  |
| base64-906 | ✅ | ✅ | ✅ | ✅ |  |
| base64-907 | ✅ | ✅ | ✅ | ✅ |  |
| base64-908 | ✅ | ✅ | ✅ | ✅ |  |
| base64-909 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-base64binary-001 | ✅ | ✅ | ✅ | ✅ |  |

## xs-dateTimeStamp

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 0 ⚪

6 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xs-dateTimeStamp-1 | ✅ | ✅ | ✅ | ✅ |  |
| xs-dateTimeStamp-2 | ✅ | ✅ | ✅ | ✅ |  |
| xs-dateTimeStamp-3 | ✅ | ✅ | ✅ | ✅ |  |
| xs-dateTimeStamp-4 | ✅ | ✅ | ✅ | ✅ |  |
| xs-dateTimeStamp-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTimeStamp(&#92;"2011-07-28T00:00:00+01:00&#92;")", Saxon-HE "xs:dateTime(&#92;"2011-07-28T00:00:00+01:00&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dateTimeStamp("2011-07-28T00:00:00+01:00")</code><br><b>Saxon-HE</b>: result <code>xs:dateTime("2011-07-28T00:00:00+01:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTimeStamp ("2011-07-28T00:00:00+01:00")</code></details> |
| xs-dateTimeStamp-6 | ✅ | ✅ | ✅ | ✅ |  |

## xs-double

exemplar: 4 ✅ · 0 ❌ · 1 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 1 ⚪<br>Saxon-HE: 5 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 0 ❌ · 1 ⚪

5 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xs-double-001 | ✅ | ✅ | ✅ | ✅ |  |
| xs-double-002 | ✅ | ✅ | ✅ | ✅ |  |
| xs-double-003 | ✅ | ✅ | ✅ | ✅ |  |
| xs-double-004 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Cannot convert string "+INF" to double).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>true()</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| xs-double-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.2250738585072014e-308", Saxon-JS 2 "2.2250738585072014E-308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.2250738585072014e-308</code><br><b>Saxon-JS 2</b>: result <code>2.2250738585072014E-308</code></details> |

## xs-error

exemplar: 39 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 39 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 30 ❌ · 0 ⚪

54 tests, 31 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xs-error-001 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-002 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-003 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-004 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-005 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0017 (Function Q{http://www.w3.org/2001/XMLSchema}error#1 not found).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ XPST0017: Function Q{http://www.w3.org/2001/XMLSchema}error#1 not found</details> |
| xs-error-006 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0017 (Function Q{http://www.w3.org/2001/XMLSchema}error#1 not found).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ XPST0017: Function Q{http://www.w3.org/2001/XMLSchema}error#1 not found</details> |
| xs-error-007 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0017 (Function Q{http://www.w3.org/2001/XMLSchema}error#1 not found).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ XPST0017: Function Q{http://www.w3.org/2001/XMLSchema}error#1 not found</details> |
| xs-error-008 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code></code><br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected XPST0005, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-009 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-010 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-011 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-012 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-013 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-014 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-015 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0051 (Unknown atomic type xs:error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XPST0051<br><b>Saxon-JS 2</b> ❌ XPST0051: Unknown atomic type xs:error</details> |
| xs-error-016 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0051 (Unknown atomic type xs:error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XPST0051<br><b>Saxon-JS 2</b> ❌ XPST0051: Unknown atomic type xs:error</details> |
| xs-error-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-024 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-026 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FOER0000 (FOER0000: An error was raised by fn:error() at line 1, column 11). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOER0000<br><b>Saxon-HE</b>: result <code>true()</code></details> |
| xs-error-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-030 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-032 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-033 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-034 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-035 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-036 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FOER0000 (FOER0000: An error was raised by fn:error() at line 1, column 1). Saxon-JS 2: error FORG0001 (Cannot find type Q{http://www.w3.org/2001/XMLSchema}error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FOER0000<br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ expected FOER0000, got FORG0001: Cannot find type Q{http://www.w3.org/2001/XMLSchema}error</details> |
| xs-error-037 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Cannot find type Q{http://www.w3.org/2001/XMLSchema}error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Cannot find type Q{http://www.w3.org/2001/XMLSchema}error</details> |
| xs-error-038 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-039 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-040 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: The empty sequence cannot be cast to a type without "?" at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPTY0004<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected XPTY0004, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-041 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code></code><br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-042 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Cannot find type Q{http://www.w3.org/2001/XMLSchema}error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code></code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Cannot find type Q{http://www.w3.org/2001/XMLSchema}error</details> |
| xs-error-043 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: No value can be cast to xs:error at line 1, column 1). Saxon-JS 2: error XPST0017 (Unknown function Q{http://www.w3.org/2001/XMLSchema}error()).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: error XPST0017<br><b>Saxon-JS 2</b> ❌ expected FORG0001, got XPST0017: Unknown function Q{http://www.w3.org/2001/XMLSchema}error()</details> |
| xs-error-044 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FOER0000 (FOER0000: An error was raised by fn:error() at line 1, column 1). Saxon-JS 2: error XPST0051 (Unknown atomic type xs:error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FOER0000<br><b>Saxon-JS 2</b>: error XPST0051<br><b>Saxon-JS 2</b> ❌ expected FOER0000, got XPST0051: Unknown atomic type xs:error</details> |
| xs-error-045 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-046 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-error-047 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FOER0000 (FOER0000: An error was raised by fn:error() at line 1, column 1). Saxon-JS 2: error XPST0051 (Unknown atomic type xs:error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FOER0000<br><b>Saxon-JS 2</b>: error XPST0051<br><b>Saxon-JS 2</b> ❌ expected FOER0000, got XPST0051: Unknown atomic type xs:error</details> |
| xs-error-048 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPDY0050 (XPDY0050: The value is not an instance of xs:error at line 1, column 1). Saxon-JS 2: error XPST0051 (Unknown atomic type xs:error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPDY0050<br><b>Saxon-JS 2</b>: error XPST0051<br><b>Saxon-JS 2</b> ❌ expected XPDY0050, got XPST0051: Unknown atomic type xs:error</details> |
| xs-error-049 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0051 (Unknown atomic type xs:error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code></code><br><b>Saxon-JS 2</b>: error XPST0051<br><b>Saxon-JS 2</b> ❌ XPST0051: Unknown atomic type xs:error</details> |
| xs-error-050 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-051 | ✅ | ✅ | ✅ | ✅ |  |
| xs-error-052 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Cannot find type Q{http://www.w3.org/2001/XMLSchema}error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Cannot find type Q{http://www.w3.org/2001/XMLSchema}error</details> |
| xs-error-053 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FORG0001 (Cannot find type Q{http://www.w3.org/2001/XMLSchema}error).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ FORG0001: Cannot find type Q{http://www.w3.org/2001/XMLSchema}error</details> |
| xs-error-054 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## xs-float

exemplar: 5 ✅ · 0 ❌ · 1 ⚪<br>exemplar (async): 5 ✅ · 0 ❌ · 1 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 5 ✅ · 0 ❌ · 1 ⚪

6 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xs-float-001 | ✅ | ✅ | ✅ | ✅ |  |
| xs-float-002 | ✅ | ✅ | ✅ | ✅ |  |
| xs-float-003 | ✅ | ✅ | ✅ | ✅ |  |
| xs-float-004 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Cannot convert string to float: +INF).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>true()</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| cbcl-float-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-float-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-INF&#92;")&#92;nxs:float(&#92;"INF&#92;")", Saxon-JS 2 "-INF INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-INF") xs:float("INF")</code><br><b>Saxon-JS 2</b>: result <code>-INF INF</code></details> |

## xs-hexBinary

exemplar: 1 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 1 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 1 ✅ · 0 ❌ · 0 ⚪

1 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| cbcl-hexbinary-001 | ✅ | ✅ | ✅ | ✅ |  |

## xs-normalizedString

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 0 ⚪

7 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| cbcl-normalizedstring-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-normalizedstring-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-normalizedstring-002b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-normalizedstring-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-normalizedstring-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-normalizedstring-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-normalizedstring-006 | ✅ | ✅ | ✅ | ✅ |  |

## xs-numeric

exemplar: 19 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 19 ✅ · 0 ❌ · 0 ⚪

22 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xs-numeric-001 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-002 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-003 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-004 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-005 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-006 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-007 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-008 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-009 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-010 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-011 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-012 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-013 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-014 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| xs-numeric-016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1000&#92;")", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1000")</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| xs-numeric-017 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| xs-numeric-019 | ✅ | ✅ | ✅ | ✅ |  |
| xs-numeric-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xs-numeric-021 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| xs-numeric-022 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |

## xs-token

exemplar: 6 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 6 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 0 ❌ · 0 ⚪

7 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| cbcl-token-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-token-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-token-002b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-token-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-token-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-token-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-token-006 | ✅ | ✅ | ✅ | ✅ |  |
