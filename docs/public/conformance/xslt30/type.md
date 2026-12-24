# XSLT conformance: Types

[Conformance](../index.md) › [XSLT](../xslt30.md)

W3C XSLT 3.0 test suite. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [arrays](#arrays) | 62 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [boolean](#boolean) | 112 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [date](#date) | 133 | 100% ✅ | 100% ✅ | 100% ✅ | 94.0% ✅ · 2.3% ❌ · 3.8% ⚪ |
| [maps](#maps) | 50 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [namespace](#namespace) | 224 | 100% ✅ | 100% ✅ | 100% ✅ | 99.1% ✅ · 0.9% ❌ |
| [node](#node) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [notation](#notation) | 23 | 4.3% ✅ · 95.7% ⚪ | 4.3% ✅ · 95.7% ⚪ | 4.3% ✅ · 95.7% ⚪ | 100% ⚪ |
| [string](#string) | 136 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [type](#type) | 77 | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 96.1% ✅ · 1.3% ❌ · 2.6% ⚪ |
| **All** | 849 | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 95.8% ✅ · 0.7% ❌ · 3.5% ⚪ |

## arrays

exemplar: 62 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 62 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 62 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 62 ✅ · 0 ❌ · 0 ⚪

62 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| square-array-001 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-002 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-003 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-010 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-011 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-012 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-013 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-014 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-015 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-016 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-017 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-018 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-019 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-020 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-021 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-022 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-023 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-030 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-031 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-032 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-033 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-034 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-035 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-036 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-040 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-041 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-042 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-043 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-101 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-102 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-103 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-110 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-111 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-112 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-113 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-114 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-115 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-116 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-117 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-118 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-120 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-121 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-122 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-123 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-130 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-131 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-132 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-133 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-134 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-135 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-136 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-140 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-141 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-142 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-143 | ✅ | ✅ | ✅ | ✅ |  |
| square-array-201 | ✅ | ✅ | ✅ | ✅ |  |
| arrays-301 | ✅ | ✅ | ✅ | ✅ |  |
| arrays-302 | ✅ | ✅ | ✅ | ✅ |  |
| arrays-303 | ✅ | ✅ | ✅ | ✅ |  |
| arrays-304 | ✅ | ✅ | ✅ | ✅ |  |
| arrays-305 | ✅ | ✅ | ✅ | ✅ |  |
| arrays-306 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;output xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns:tan=&#92;"tag:textalign.net,2015:ns&#92;" xmlns:array=&#92;"http://www.w3.org/2005/xpath-functions/array&#92;"&#62;12288&#60;/outp", Saxon-HE "&#60;output xmlns:array=&#92;"http://www.w3.org/2005/xpath-functions/array&#92;"&#92;n xmlns:tan=&#92;"tag:textalign.net,2015:ns&#92;"&#92;n xmlns:xs=&#92;"http://www.w3.org/2001/XMLSch"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;output xmlns:xs="http://www.w3.org/2001/XMLSchema" xmlns:tan="tag:textalign.net,2015:ns" xmlns:array="http://www.w3.org/2005/xpath-functions/array"&#62;12288&#60;/output&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;output xmlns:array="http://www.w3.org/2005/xpath-functions/array" xmlns:tan="tag:textalign.net,2015:ns" xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;12288&#60;/output&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;output xmlns:array="http://www.w3.org/2005/xpath-functions/array" xmlns:tan="tag:textalign.net,2015:ns" xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;12288&#60;/output&#62;</code></details> |

## boolean

exemplar: 112 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 112 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 112 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 112 ✅ · 0 ❌ · 0 ⚪

112 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| boolean-001 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-002 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-003 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-004 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-005 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-006 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-007 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-008 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-009 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-010 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-011 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-012 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-013 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-014 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-015 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-016 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-017 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-018 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-019 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-020 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-021 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-022 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-023 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-024 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-025 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-026 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-027 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-028 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-029 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-030 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-031 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-032 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-033 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-034 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-035 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-036 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-037 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-038 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-039 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-040 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-041 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-042 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-043 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-044 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-045 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-046 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-047 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-048 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-049 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-050 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-051 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-052 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-053 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-054 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-055 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-056 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-057 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-058 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-059 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-060 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-061 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-062 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-063 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-064 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-065 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-066 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-067 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-068 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-069 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-070 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-071 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-072 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-073 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-074 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-075 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-076 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-077 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-078 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-079 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-080 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-081 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-082 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-083 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-084 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-085 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-086 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-087 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-088 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-089 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-090 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-091 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-092 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-093 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-094 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-095 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-096 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-097 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-098 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-099 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-100 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-101 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-102 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-103 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-104 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-105 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-106 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-107 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-108 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-109 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-110 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-111 | ✅ | ✅ | ✅ | ✅ |  |
| boolean-112 | ✅ | ✅ | ✅ | ✅ |  |

## date

exemplar: 129 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 129 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 129 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 125 ✅ · 3 ❌ · 5 ⚪

137 tests, 8 with outputs that differ, and 1 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| date-001 | ✅ | ✅ | ✅ | ✅ |  |
| date-002 | ✅ | ✅ | ✅ | ✅ |  |
| date-003 | ✅ | ✅ | ✅ | ✅ |  |
| date-004 | ✅ | ✅ | ✅ | ✅ |  |
| date-005 | ✅ | ✅ | ✅ | ✅ |  |
| date-006 | ✅ | ✅ | ✅ | ✅ |  |
| date-007 | ✅ | ✅ | ✅ | ✅ |  |
| date-008 | ✅ | ✅ | ✅ | ✅ |  |
| date-009 | ✅ | ✅ | ✅ | ✅ |  |
| date-010 | ✅ | ✅ | ✅ | ✅ |  |
| date-011 | ✅ | ✅ | ✅ | ✅ |  |
| date-012 | ✅ | ✅ | ✅ | ✅ |  |
| date-013 | ✅ | ✅ | ✅ | ✅ |  |
| date-014 | ✅ | ✅ | ✅ | ✅ |  |
| date-015 | ✅ | ✅ | ✅ | ✅ |  |
| date-016 | ✅ | ✅ | ✅ | ✅ |  |
| date-017 | ✅ | ✅ | ✅ | ✅ |  |
| date-018 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects 2026-12-23T13:13:00 to be in the future, and that time has passed |
| date-019 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODT0001 (Year 10000 is out of range).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;A&#62;1995-12-23T13:29:00.2+03:00; 1996-12-23T13:13:00.2+03:00; 1996-12-23T13:13:00.201+03:00; 1996-12-23T13:29:00.2+03:00; 1996-12-23T13:13:00.2+02:00; 1997-12-23T13:13:00.2+03:00; 10000-12-23T13:13:00.2+03:00; &#60;/A&#62;</code><br><b>Saxon-JS 2</b>: error FODT0001<br><b>Saxon-JS 2</b> ⚪ needs year&#95;component&#95;values support year above 9999. FODT0001: Year 10000 is out of range</details> |
| date-019a | ✅ | ✅ | ✅ | ✅ |  |
| date-020 | ✅ | ✅ | ✅ | ✅ |  |
| date-021 | ✅ | ✅ | ✅ | ✅ |  |
| date-022 | ✅ | ✅ | ✅ | ✅ |  |
| date-023 | ✅ | ✅ | ✅ | ✅ |  |
| date-024 | ✅ | ✅ | ✅ | ✅ |  |
| date-025 | ✅ | ✅ | ✅ | ✅ |  |
| date-026 | ✅ | ✅ | ✅ | ✅ |  |
| date-027 | ✅ | ✅ | ✅ | ✅ |  |
| date-028 | ✅ | ✅ | ✅ | ✅ |  |
| date-029 | ✅ | ✅ | ✅ | ✅ |  |
| date-030 | ✅ | ✅ | ✅ | ✅ |  |
| date-031 | ✅ | ✅ | ✅ | ✅ |  |
| date-032 | ✅ | ✅ | ✅ | ✅ |  |
| date-033 | ✅ | ✅ | ✅ | ✅ |  |
| date-034 | ✅ | ✅ | ✅ | ✅ |  |
| date-035 | ✅ | ✅ | ✅ | ✅ |  |
| date-036 | ✅ | ✅ | ✅ | ✅ |  |
| date-037 | ✅ | ✅ | ✅ | ✅ |  |
| date-038 | ✅ | ✅ | ✅ | ✅ |  |
| date-039 | ✅ | ✅ | ✅ | ✅ |  |
| date-040 | ✅ | ✅ | ✅ | ✅ |  |
| date-041 | ✅ | ✅ | ✅ | ✅ |  |
| date-042 | ✅ | ✅ | ✅ | ✅ |  |
| date-043 | ✅ | ✅ | ✅ | ✅ |  |
| date-044 | ✅ | ✅ | ✅ | ✅ |  |
| date-045 | ✅ | ✅ | ✅ | ✅ |  |
| date-046 | ✅ | ✅ | ✅ | ✅ |  |
| date-047 | ✅ | ✅ | ✅ | ✅ |  |
| date-048 | ✅ | ✅ | ✅ | ✅ |  |
| date-049 | ✅ | ✅ | ✅ | ✅ |  |
| date-050 | ✅ | ✅ | ✅ | ✅ |  |
| date-051 | ✅ | ✅ | ✅ | ✅ |  |
| date-052 | ✅ | ✅ | ✅ | ✅ |  |
| date-053 | ✅ | ✅ | ✅ | ✅ |  |
| date-054 | ✅ | ✅ | ✅ | ✅ |  |
| date-055 | ✅ | ✅ | ✅ | ✅ |  |
| date-056 | ✅ | ✅ | ✅ | ✅ |  |
| date-057 | ✅ | ✅ | ✅ | ✅ |  |
| date-058 | ✅ | ✅ | ✅ | ✅ |  |
| date-059 | ✅ | ✅ | ✅ | ✅ |  |
| date-060 | ✅ | ✅ | ✅ | ✅ |  |
| date-061 | ✅ | ✅ | ✅ | ✅ |  |
| date-062 | ✅ | ✅ | ✅ | ✅ |  |
| date-063 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODT0001 (Year 10000 is out of range).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;A&#62;1995-12-23T13:29:00.2+03:00; 10000-12-23T13:13:00.2+03:00; &#60;/A&#62;</code><br><b>Saxon-JS 2</b>: error FODT0001<br><b>Saxon-JS 2</b> ⚪ needs year&#95;component&#95;values support year above 9999. FODT0001: Year 10000 is out of range</details> |
| date-063a | ✅ | ✅ | ✅ | ✅ |  |
| date-064 | ✅ | ✅ | ✅ | ✅ |  |
| date-065 | ✅ | ✅ | ✅ | ✅ |  |
| date-066 | ✅ | ✅ | ✅ | ✅ |  |
| date-067 | ✅ | ✅ | ✅ | ✅ |  |
| date-068 | ✅ | ✅ | ✅ | ✅ |  |
| date-069 | ✅ | ✅ | ✅ | ✅ |  |
| date-070 | ✅ | ✅ | ✅ | ✅ |  |
| date-071 | ✅ | ✅ | ✅ | ✅ |  |
| date-072 | ✅ | ✅ | ✅ | ✅ |  |
| date-073 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;a&#62;P1286879846DT13H1M30.125S&#60;/a&#62;", Saxon-JS 2 "&#60;a&#62;P1286879846DT13H1M30.128S&#60;/a&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a&#62;P1286879846DT13H1M30.125S&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;a&#62;P1286879846DT13H1M30.128S&#60;/a&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;a&#62;P1286879846DT13H1M30.128S&#60;/a&#62; &#124; want &#60;a&#62;P1286879846DT13H1M30.125S&#60;/a&#62;</details> |
| date-074 | ✅ | ✅ | ✅ | ✅ |  |
| date-074a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODT0001 (Year 195778 is out of range).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;195778-01-12&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: error FODT0001<br><b>Saxon-JS 2</b> ⚪ needs year&#95;component&#95;values support year above 9999. FODT0001: Year 195778 is out of range</details> |
| date-075 | ✅ | ✅ | ✅ | ✅ |  |
| date-075a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODT0001 (Year 195778 is out of range).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;195778-01-12T12:15:15&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: error FODT0001<br><b>Saxon-JS 2</b> ⚪ needs year&#95;component&#95;values support year above 9999. FODT0001: Year 195778 is out of range</details> |
| date-076 | ✅ | ✅ | ✅ | ✅ |  |
| date-076a | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error FODT0001 (Year 195778 is out of range).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;x xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;&#60;a&#62;195778&#60;/a&#62;&#60;b&#62;195778-06&#60;/b&#62;&#60;/x&#62;</code><br><b>Saxon-JS 2</b>: error FODT0001<br><b>Saxon-JS 2</b> ⚪ needs year&#95;component&#95;values support year above 9999. FODT0001: Year 195778 is out of range</details> |
| date-077 | ✅ | ✅ | ✅ | ✅ |  |
| date-078 | ✅ | ✅ | ✅ | ✅ |  |
| date-079 | ✅ | ✅ | ✅ | ✅ |  |
| date-080 | ✅ | ✅ | ✅ | ✅ |  |
| date-081 | ✅ | ✅ | ✅ | ✅ |  |
| date-082 | ✅ | ✅ | ✅ | ✅ |  |
| date-083 | ✅ | ✅ | ✅ | ✅ |  |
| date-084 | ✅ | ✅ | ✅ | ✅ |  |
| date-085 | ✅ | ✅ | ✅ | ✅ |  |
| date-086 | ✅ | ✅ | ✅ | ✅ |  |
| date-087 | ✅ | ✅ | ✅ | ✅ |  |
| date-088 | ✅ | ✅ | ✅ | ✅ |  |
| date-089 | ✅ | ✅ | ✅ | ✅ |  |
| date-090 | ✅ | ✅ | ✅ | ✅ |  |
| date-091 | ✅ | ✅ | ✅ | ✅ |  |
| date-092 | ✅ | ✅ | ✅ | ✅ |  |
| date-093 | ✅ | ✅ | ✅ | ✅ |  |
| date-094a | ➖ | ➖ | ➖ | ➖ | for a processor without year&#95;component&#95;values support year zero |
| date-094b | ➖ | ➖ | ➖ | ➖ | for a processor without year&#95;component&#95;values support negative year |
| date-094c | ➖ | ➖ | ➖ | ✅ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>exemplar (async)</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>Saxon-HE</b> ➖ for a processor without year&#95;component&#95;values support year above 9999</details> |
| date-094d | ➖ | ➖ | ➖ | ✅ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>exemplar (async)</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>Saxon-HE</b> ➖ for a processor without year&#95;component&#95;values support year above 9999</details> |
| date-094e | ✅ | ✅ | ✅ | ✅ |  |
| date-094f | ✅ | ✅ | ✅ | ✅ |  |
| date-094g | ✅ | ✅ | ✅ | ✅ |  |
| date-094h | ✅ | ✅ | ✅ | ✅ |  |
| date-094i | ✅ | ✅ | ✅ | ✅ |  |
| date-094j | ✅ | ✅ | ✅ | ✅ |  |
| date-094k | ✅ | ✅ | ✅ | ✅ |  |
| date-094l | ✅ | ✅ | ✅ | ✅ |  |
| date-094m | ✅ | ✅ | ✅ | ✅ |  |
| date-094n | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;0000-02-29&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;0000-03-01&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;0000-02-29&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;0000-03-01&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;0000-03-01&#60;/out&#62; &#124; want &#60;out&#62;0000-02-29&#60;/out&#62;</details> |
| date-094o | ✅ | ✅ | ✅ | ✅ |  |
| date-094p | ✅ | ✅ | ✅ | ✅ |  |
| date-094q | ✅ | ✅ | ✅ | ✅ |  |
| date-095a | ➖ | ➖ | ➖ | ➖ | for a processor without year&#95;component&#95;values support year zero |
| date-095b | ➖ | ➖ | ➖ | ➖ | for a processor without year&#95;component&#95;values support negative year |
| date-095c | ➖ | ➖ | ➖ | ✅ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>exemplar (async)</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>Saxon-HE</b> ➖ for a processor without year&#95;component&#95;values support year above 9999</details> |
| date-095d | ➖ | ➖ | ➖ | ✅ | <details><summary>why</summary><b>exemplar</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>exemplar (async)</b> ➖ for a processor without year&#95;component&#95;values support year above 9999<br><b>Saxon-HE</b> ➖ for a processor without year&#95;component&#95;values support year above 9999</details> |
| date-095e | ✅ | ✅ | ✅ | ✅ |  |
| date-095f | ✅ | ✅ | ✅ | ✅ |  |
| date-095g | ✅ | ✅ | ✅ | ✅ |  |
| date-095h | ✅ | ✅ | ✅ | ✅ |  |
| date-095i | ✅ | ✅ | ✅ | ✅ |  |
| date-095j | ✅ | ✅ | ✅ | ✅ |  |
| date-095k | ✅ | ✅ | ✅ | ✅ |  |
| date-095l | ✅ | ✅ | ✅ | ✅ |  |
| date-095m | ✅ | ✅ | ✅ | ✅ |  |
| date-095n | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;0000-02-29T02:23:12.987&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;0000-03-01T02:23:12.987&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;0000-02-29T02:23:12.987&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;0000-03-01T02:23:12.987&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;0000-03-01T02:23:12.987&#60;/out&#62; &#124; want &#60;out&#62;0000-02-29T02:23:12.987&#60;/out&#62;</details> |
| date-095o | ✅ | ✅ | ✅ | ✅ |  |
| date-095p | ✅ | ✅ | ✅ | ✅ |  |
| date-095q | ✅ | ✅ | ✅ | ✅ |  |
| date-095r | ✅ | ✅ | ✅ | ✅ |  |
| date-095s | ✅ | ✅ | ✅ | ✅ |  |
| date-095t | ✅ | ✅ | ✅ | ✅ |  |
| date-095u | ✅ | ✅ | ✅ | ✅ |  |
| date-095v | ✅ | ✅ | ✅ | ✅ |  |
| date-095w | ✅ | ✅ | ✅ | ✅ |  |

## maps

exemplar: 50 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 50 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 50 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 50 ✅ · 0 ❌ · 0 ⚪

50 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| maps-001 | ✅ | ✅ | ✅ | ✅ |  |
| maps-002 | ✅ | ✅ | ✅ | ✅ |  |
| maps-003 | ✅ | ✅ | ✅ | ✅ |  |
| maps-004 | ✅ | ✅ | ✅ | ✅ |  |
| maps-005 | ✅ | ✅ | ✅ | ✅ |  |
| maps-006 | ✅ | ✅ | ✅ | ✅ |  |
| maps-007 | ✅ | ✅ | ✅ | ✅ |  |
| maps-008 | ✅ | ✅ | ✅ | ✅ |  |
| maps-009 | ✅ | ✅ | ✅ | ✅ |  |
| maps-010 | ✅ | ✅ | ✅ | ✅ |  |
| maps-011 | ✅ | ✅ | ✅ | ✅ |  |
| maps-012 | ✅ | ✅ | ✅ | ✅ |  |
| maps-013 | ✅ | ✅ | ✅ | ✅ |  |
| maps-014 | ✅ | ✅ | ✅ | ✅ |  |
| maps-015 | ✅ | ✅ | ✅ | ✅ |  |
| maps-016 | ✅ | ✅ | ✅ | ✅ |  |
| maps-017 | ✅ | ✅ | ✅ | ✅ |  |
| maps-018 | ✅ | ✅ | ✅ | ✅ |  |
| maps-019 | ✅ | ✅ | ✅ | ✅ |  |
| maps-020 | ✅ | ✅ | ✅ | ✅ |  |
| maps-901a | ✅ | ✅ | ✅ | ✅ |  |
| maps-901b | ✅ | ✅ | ✅ | ✅ |  |
| maps-901c | ✅ | ✅ | ✅ | ✅ |  |
| maps-901d | ✅ | ✅ | ✅ | ✅ |  |
| maps-901e | ✅ | ✅ | ✅ | ✅ |  |
| maps-902a | ✅ | ✅ | ✅ | ✅ |  |
| maps-902b | ✅ | ✅ | ✅ | ✅ |  |
| maps-903a | ✅ | ✅ | ✅ | ✅ |  |
| maps-903b | ✅ | ✅ | ✅ | ✅ |  |
| maps-903c | ✅ | ✅ | ✅ | ✅ |  |
| maps-904a | ✅ | ✅ | ✅ | ✅ |  |
| maps-904b | ✅ | ✅ | ✅ | ✅ |  |
| maps-904c | ✅ | ✅ | ✅ | ✅ |  |
| maps-904d | ✅ | ✅ | ✅ | ✅ |  |
| maps-905a | ✅ | ✅ | ✅ | ✅ |  |
| maps-906a | ✅ | ✅ | ✅ | ✅ |  |
| maps-906b | ✅ | ✅ | ✅ | ✅ |  |
| maps-906c | ✅ | ✅ | ✅ | ✅ |  |
| maps-906d | ✅ | ✅ | ✅ | ✅ |  |
| maps-906e | ✅ | ✅ | ✅ | ✅ |  |
| maps-906f | ✅ | ✅ | ✅ | ✅ |  |
| maps-906g | ✅ | ✅ | ✅ | ✅ |  |
| maps-906h | ✅ | ✅ | ✅ | ✅ |  |
| maps-906i | ✅ | ✅ | ✅ | ✅ |  |
| maps-906j | ✅ | ✅ | ✅ | ✅ |  |
| maps-906k | ✅ | ✅ | ✅ | ✅ |  |
| maps-906l | ✅ | ✅ | ✅ | ✅ |  |
| maps-907 | ✅ | ✅ | ✅ | ✅ |  |
| maps-908 | ✅ | ✅ | ✅ | ✅ |  |
| maps-909 | ✅ | ✅ | ✅ | ✅ |  |

## namespace

exemplar: 224 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 224 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 224 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 222 ✅ · 2 ❌ · 0 ⚪

224 tests, 58 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| namespace-0101 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0201 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same tree but for namespace prefixes or declarations. exemplar "t xmlns:anamespace=&#92;"http://foo.com/&#92;"&#62;&#60;p anamespace:test=&#92;"true&#92;"/&#62;&#60;p xmlns:ns0=&#92;"http://baz.com/&#92;" ns0:test=&#92;"true&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "t xmlns:anamespace=&#92;"http://foo.com/&#92;"&#62;&#60;p xmlns:ns0=&#92;"http://foo.com/&#92;" ns0:test=&#92;"true&#92;"/&#62;&#60;p xmlns:ns0=&#92;"http://baz.com/&#92;" ns0:test=&#92;"true&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:anamespace="http://foo.com/"&#62;&#60;p anamespace:test="true"/&#62;&#60;p xmlns:ns0="http://baz.com/" ns0:test="true"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:anamespace="http://foo.com/"&#62;&#60;p xmlns:ns0="http://foo.com/" ns0:test="true"/&#62;&#60;p xmlns:ns0="http://baz.com/" ns0:test="true"/&#62;&#60;/out&#62;</code></details> |
| namespace-0202 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0301 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0401 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0402 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0501 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0601 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0602 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0603 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0701 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0801 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0802 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0901 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "!-- test masked namespaces --&#62;&#60;doc xmlns=&#92;"http://default.uri/&#92;" xmlns:z=&#92;"http://z.uri/&#92;"&#62;&#92;n &#60;chap xmlns=&#92;"http://chap-default.uri/&#92;" xmlns:z=&#92;"http://new-z.uri/&#92;"&#62;&#92;n ", Saxon-JS 2 "!-- test masked namespaces --&#62;&#60;doc xmlns:z=&#92;"http://z.uri/&#92;" xmlns=&#92;"http://default.uri/&#92;"&#62;&#92;n &#60;chap xmlns:z=&#92;"http://new-z.uri/&#92;" xmlns=&#92;"http://chap-default.uri/&#92;"&#62;&#92;n "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;copy-of-test&#62;&#60;!-- test masked namespaces --&#62;&#60;doc xmlns="http://default.uri/" xmlns:z="http://z.uri/"&#62; &#60;chap xmlns="http://chap-default.uri/" xmlns:z="http://new-z.uri/"&#62; &#60;para xmlns=""/&#62; &#60;/chap&#62; &#60;/doc&#62;&#60;/copy-of-test&#62;&#60;copy-test&#62;&#60;chap xmlns="http://chap-default.uri/" xmlns:z="http://new-z.uri/"&#62;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;copy-of-test&#62;&#60;!-- test masked namespaces --&#62;&#60;doc xmlns:z="http://z.uri/" xmlns="http://default.uri/"&#62; &#60;chap xmlns:z="http://new-z.uri/" xmlns="http://chap-default.uri/"&#62; &#60;para xmlns=""/&#62; &#60;/chap&#62; &#60;/doc&#62;&#60;/copy-of-test&#62;&#60;copy-test&#62;&#60;chap xmlns:z="http://new-z.uri/" xmlns="http://chap-default.uri/"&#62;…</code></details> |
| namespace-0902 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0903 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "!-- test masked namespaces --&#62;&#60;doc xmlns=&#92;"http://default.uri/&#92;" xmlns:z=&#92;"http://z.uri/&#92;"&#62;&#92;n &#60;chap xmlns=&#92;"http://chap-default.uri/&#92;" xmlns:z=&#92;"http://new-z.uri/&#92;"&#62;&#92;n ", Saxon-JS 2 "!-- test masked namespaces --&#62;&#60;doc xmlns:z=&#92;"http://z.uri/&#92;" xmlns=&#92;"http://default.uri/&#92;"&#62;&#92;n &#60;chap xmlns:z=&#92;"http://new-z.uri/&#92;" xmlns=&#92;"http://chap-default.uri/&#92;"&#62;&#92;n "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;!-- test masked namespaces --&#62;&#60;doc xmlns="http://default.uri/" xmlns:z="http://z.uri/"&#62; &#60;chap xmlns="http://chap-default.uri/" xmlns:z="http://new-z.uri/"&#62; &#60;para xmlns=""/&#62; &#60;/chap&#62; &#60;/doc&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;!-- test masked namespaces --&#62;&#60;doc xmlns:z="http://z.uri/" xmlns="http://default.uri/"&#62; &#60;chap xmlns:z="http://new-z.uri/" xmlns="http://chap-default.uri/"&#62; &#60;para xmlns=""/&#62; &#60;/chap&#62; &#60;/doc&#62;&#60;/out&#62;</code></details> |
| namespace-0904 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out&#62;&#60;chap xmlns=&#92;"http://chap-default.uri/&#92;" xmlns:z=&#92;"http://new-z.uri/&#92;"&#62;CC&#60;/chap&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;chap xmlns:z=&#92;"http://new-z.uri/&#92;" xmlns=&#92;"http://chap-default.uri/&#92;"&#62;CC&#60;/chap&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;chap xmlns="http://chap-default.uri/" xmlns:z="http://new-z.uri/"&#62;CC&#60;/chap&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;chap xmlns:z="http://new-z.uri/" xmlns="http://chap-default.uri/"&#62;CC&#60;/chap&#62;&#60;/out&#62;</code></details> |
| namespace-0905 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0906 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;doc xmlns=&#92;"http://default.uri/&#92;" xmlns:z=&#92;"http://z.uri/&#92;"&#62;&#60;chap xmlns=&#92;"http://chap-default.uri/&#92;" xmlns:z=&#92;"http://new-z.uri/&#92;"&#62;&#60;para xmlns=&#92;"&#92;"/&#62;&#60;/chap&#62;&#60;/doc&#62;", Saxon-JS 2 "&#60;doc xmlns:z=&#92;"http://z.uri/&#92;" xmlns=&#92;"http://default.uri/&#92;"&#62;&#60;chap xmlns:z=&#92;"http://new-z.uri/&#92;" xmlns=&#92;"http://chap-default.uri/&#92;"&#62;&#60;para xmlns=&#92;"&#92;"/&#62;&#60;/chap&#62;&#60;/doc&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;doc xmlns="http://default.uri/" xmlns:z="http://z.uri/"&#62;&#60;chap xmlns="http://chap-default.uri/" xmlns:z="http://new-z.uri/"&#62;&#60;para xmlns=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;doc xmlns:z="http://z.uri/" xmlns="http://default.uri/"&#62;&#60;chap xmlns:z="http://new-z.uri/" xmlns="http://chap-default.uri/"&#62;&#60;para xmlns=""/&#62;&#60;/chap&#62;&#60;/doc&#62;</code></details> |
| namespace-0907 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0908 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0909 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0910 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0911 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-0912 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same tree, serialized differently. exemplar "&#60;report xmlns=&#92;"x-uri&#92;"&#62;&#60;p xmlns=&#92;"&#92;"&#62;&#60;w:s xmlns:w=&#92;"w-uri&#92;"/&#62;&#60;/p&#62;&#60;/report&#62;", Saxon-JS 2 "&#60;report xmlns=&#92;"x-uri&#92;"&#62;&#60;p&#62;&#60;w:s xmlns:w=&#92;"w-uri&#92;"/&#62;&#60;/p&#62;&#60;/report&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;report xmlns="x-uri"&#62;&#60;p xmlns=""&#62;&#60;w:s xmlns:w="w-uri"/&#62;&#60;/p&#62;&#60;/report&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;report xmlns="x-uri"&#62;&#60;p&#62;&#60;w:s xmlns:w="w-uri"/&#62;&#60;/p&#62;&#60;/report&#62;</code></details> |
| namespace-0913 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#92;"http://example.com/x&#92;"&#62;&#60;x:scenario xmlns:x=&#92;"http://example.com/x&#92;" xmlns=&#92;"&#92;"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;", Saxon-HE "&#92;"http://example.com/x&#92;"&#62;&#60;x:scenario xmlns=&#92;"&#92;" xmlns:x=&#92;"http://example.com/x&#92;"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns:x="http://example.com/x" xmlns=""&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns="" xmlns:x="http://example.com/x"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns:x="http://example.com/x"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</code><br><b>Saxon-JS 2</b> ❌ assert not(in-scope-prefixes(//&#42;:scenario) = "") &#124; got &#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns:x="http://example.com/x"&#62;&#60;e xmlns=""/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</details> |
| namespace-0914 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#92;"http://example.com/x&#92;"&#62;&#60;x:scenario xmlns:x=&#92;"http://example.com/x&#92;" xmlns=&#92;"&#92;"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;", Saxon-HE "&#92;"http://example.com/x&#92;"&#62;&#60;x:scenario xmlns=&#92;"&#92;" xmlns:x=&#92;"http://example.com/x&#92;"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns:x="http://example.com/x" xmlns=""&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns="" xmlns:x="http://example.com/x"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns:x="http://example.com/x"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</code><br><b>Saxon-JS 2</b> ❌ serialization: &#60;?xml version="1.0" encoding="UTF-8"?&#62;&#60;description xmlns="http://example.com/x"&#62;&#60;x:scenario xmlns:x="http://example.com/x"&#62;&#60;e/&#62;&#60;/x:scenario&#62;&#60;/description&#62;</details> |
| namespace-1101 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1102 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;newdoc6 xmlns=&#92;"http://NotDefault/&#92;" xmlns:ns0=&#92;"http://NotDefault/&#92;" ns0:third=&#92;"3rd&#92;"/&#62;", Saxon-JS 2 "&#60;newdoc6 xmlns:ns0=&#92;"http://NotDefault/&#92;" xmlns=&#92;"http://NotDefault/&#92;" ns0:third=&#92;"3rd&#92;"/&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;newdoc6 xmlns="http://NotDefault/" xmlns:ns0="http://NotDefault/" ns0:third="3rd"/&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;newdoc6 xmlns:ns0="http://NotDefault/" xmlns="http://NotDefault/" ns0:third="3rd"/&#62;</code></details> |
| namespace-1103 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1104 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;x:out xmlns:x=&#92;"http://some-uri/&#92;" xmlns=&#92;"http://a-namespace-uri/&#92;" new=&#92;"at XSLT 2.0&#92;"/&#62;", Saxon-HE "&#60;x:out xmlns=&#92;"http://a-namespace-uri/&#92;" xmlns:x=&#92;"http://some-uri/&#92;" new=&#92;"at XSLT 2.0&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;x:out xmlns:x="http://some-uri/" xmlns="http://a-namespace-uri/" new="at XSLT 2.0"/&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;x:out xmlns="http://a-namespace-uri/" xmlns:x="http://some-uri/" new="at XSLT 2.0"/&#62;</code></details> |
| namespace-1201 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1301 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1401 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1402 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1403 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1404 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1501 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1502 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1601 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1602 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1701 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1801 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-1901 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same tree but for namespace prefixes or declarations. exemplar "&#60;ns&#95;0:e xmlns:ns=&#92;"http://nstwo.uri/&#92;" xmlns:ns&#95;0=&#92;"http://nsone.uri/&#92;"/&#62;", Saxon-JS 2 "&#60;ns&#95;9:e xmlns:ns=&#92;"http://nstwo.uri/&#92;" xmlns:ns&#95;9=&#92;"http://nsone.uri/&#92;"/&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;ns&#95;0:e xmlns:ns="http://nstwo.uri/" xmlns:ns&#95;0="http://nsone.uri/"/&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;ns&#95;9:e xmlns:ns="http://nstwo.uri/" xmlns:ns&#95;9="http://nsone.uri/"/&#62;</code></details> |
| namespace-2101 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;s:attribute xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns:d7p1=&#92;"http://schemas.xmlsoap.org/wsdl/&#92;" xmlns:soapenc=&#92;"http://schemas.xmlsoap.org/soap/encoding/&#92;" ", Saxon-HE "&#60;s:attribute xmlns:d7p1=&#92;"http://schemas.xmlsoap.org/wsdl/&#92;" xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns:soapenc=&#92;"http://schemas.xmlsoap.org/soap/encoding/&#92;" "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;s:attribute xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns:d7p1="http://schemas.xmlsoap.org/wsdl/" xmlns:soapenc="http://schemas.xmlsoap.org/soap/encoding/" d7p1:arrayType="xxx" ref="xxx"/&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;s:attribute xmlns:d7p1="http://schemas.xmlsoap.org/wsdl/" xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns:soapenc="http://schemas.xmlsoap.org/soap/encoding/" d7p1:arrayType="xxx" ref="xxx"/&#62;</code></details> |
| namespace-2201 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns:xsd=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns:a=&#92;"http://a/&#92;" xmlns:b=&#92;"http://b/&#92;" xmlns:c=&#92;"http://c/&#92;"&#62;&#60;without-default-namespace&#62;&#60;doc&#62;xxx&#60;/doc&#62;&#60;a:thing&#62;", Saxon-HE "&#60;out xmlns:a=&#92;"http://a/&#92;" xmlns:b=&#92;"http://b/&#92;" xmlns:c=&#92;"http://c/&#92;" xmlns:xsd=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;&#60;without-default-namespace&#62;&#60;doc&#62;xxx&#60;/doc&#62;&#60;a:thing&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:a="http://a/" xmlns:b="http://b/" xmlns:c="http://c/"&#62;&#60;without-default-namespace&#62;&#60;doc&#62;xxx&#60;/doc&#62;&#60;a:thing&#62;xxx&#60;/a:thing&#62;&#60;b:thing&#62;xxx&#60;/b:thing&#62;&#60;c:thing&#62;xxx&#60;/c:thing&#62;&#60;thing&#62;xxx&#60;/thing&#62;&#60;/without-default-namespace&#62;&#60;with-default-namespace xmlns="http:/…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out xmlns:a="http://a/" xmlns:b="http://b/" xmlns:c="http://c/" xmlns:xsd="http://www.w3.org/2001/XMLSchema"&#62;&#60;without-default-namespace&#62;&#60;doc&#62;xxx&#60;/doc&#62;&#60;a:thing&#62;xxx&#60;/a:thing&#62;&#60;b:thing&#62;xxx&#60;/b:thing&#62;&#60;c:thing&#62;xxx&#60;/c:thing&#62;&#60;thing&#62;xxx&#60;/thing&#62;&#60;/without-default-namespace&#62;&#60;with-default-namespace xmlns="http:/…</code></details> |
| namespace-2301 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" content=&#92;"&#38;#10; &#92;"/&#62;&#60;n p=&#92;"2&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" content=&#92;"&#38;#10; &#92;"/&#62;&#60;n p=&#92;"3&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" content=&#92;"&#38;#10; &#92;"/&#62;&#60;n", Saxon-HE "&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" content=&#92;"&#38;#xA; &#92;"/&#62;&#60;n p=&#92;"2&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" content=&#92;"&#38;#xA; &#92;"/&#62;&#60;n p=&#92;"3&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" content=&#92;"&#38;#xA; &#92;"/&#62;&#60;n"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;z&#62;&#60;n p="1" namespace="" local-name="" content="&#38;#10; "/&#62;&#60;n p="2" namespace="" local-name="" content="&#38;#10; "/&#62;&#60;n p="3" namespace="" local-name="" content="&#38;#10; "/&#62;&#60;n p="4" namespace="" local-name="" content="&#38;#10; "/&#62;&#60;n p="5" namespace="" local-name="" content=" a comment "/&#62;&#60;n p="6" namespace="" …</code><br><b>Saxon-HE</b>: result <code>&#60;z&#62;&#60;n p="1" namespace="" local-name="" content="&#38;#xA; "/&#62;&#60;n p="2" namespace="" local-name="" content="&#38;#xA; "/&#62;&#60;n p="3" namespace="" local-name="" content="&#38;#xA; "/&#62;&#60;n p="4" namespace="" local-name="" content="&#38;#xA; "/&#62;&#60;n p="5" namespace="" local-name="" content=" a comment "/&#62;&#60;n p="6" namespace="" …</code></details> |
| namespace-2302 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "e=&#92;"&#92;" local-name=&#92;"&#92;" prefix=&#92;"&#92;" content=&#92;"&#38;#10; &#92;"/&#62;&#60;n p=&#92;"2&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" prefix=&#92;"&#92;" content=&#92;"&#38;#10; &#92;"/&#62;&#60;n p=&#92;"3&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" prefix=&#92;"&#92;" c", Saxon-HE "e=&#92;"&#92;" local-name=&#92;"&#92;" prefix=&#92;"&#92;" content=&#92;"&#38;#xA; &#92;"/&#62;&#60;n p=&#92;"2&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" prefix=&#92;"&#92;" content=&#92;"&#38;#xA; &#92;"/&#62;&#60;n p=&#92;"3&#92;" namespace=&#92;"&#92;" local-name=&#92;"&#92;" prefix=&#92;"&#92;" c"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;z&#62;&#60;n p="1" namespace="" local-name="" prefix="" content="&#38;#10; "/&#62;&#60;n p="2" namespace="" local-name="" prefix="" content="&#38;#10; "/&#62;&#60;n p="3" namespace="" local-name="" prefix="" content="&#38;#10; "/&#62;&#60;n p="4" namespace="" local-name="" prefix="" content="&#38;#10; "/&#62;&#60;n p="5" namespace="" local-name="" prefi…</code><br><b>Saxon-HE</b>: result <code>&#60;z&#62;&#60;n p="1" namespace="" local-name="" prefix="" content="&#38;#xA; "/&#62;&#60;n p="2" namespace="" local-name="" prefix="" content="&#38;#xA; "/&#62;&#60;n p="3" namespace="" local-name="" prefix="" content="&#38;#xA; "/&#62;&#60;n p="4" namespace="" local-name="" prefix="" content="&#38;#xA; "/&#62;&#60;n p="5" namespace="" local-name="" prefi…</code></details> |
| namespace-2401 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2402 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2501 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2502 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2503 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns:c=&#92;"http://c.uri/&#92;" xmlns:a=&#92;"http://a.uri/&#92;" a:foo=&#92;"bar&#92;"/&#62;", Saxon-HE "&#60;out xmlns:a=&#92;"http://a.uri/&#92;" xmlns:c=&#92;"http://c.uri/&#92;" a:foo=&#92;"bar&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns:c="http://c.uri/" xmlns:a="http://a.uri/" a:foo="bar"/&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out xmlns:a="http://a.uri/" xmlns:c="http://c.uri/" a:foo="bar"/&#62;</code></details> |
| namespace-2601 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2602 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2603 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n1.com/"&#62;&#60;b xmlns:n=""/&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2604 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;a xmlns:n=&#92;"http://n1.com/&#92;"&#62;&#60;b xmlns:o=&#92;"http://o1.com/&#92;" xmlns:n=&#92;"&#92;"&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;", Saxon-HE "&#60;a xmlns:n=&#92;"http://n1.com/&#92;"&#62;&#60;b xmlns:n=&#92;"&#92;" xmlns:o=&#92;"http://o1.com/&#92;"&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;a xmlns:n="http://n1.com/"&#62;&#60;b xmlns:o="http://o1.com/" xmlns:n=""&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n1.com/"&#62;&#60;b xmlns:n="" xmlns:o="http://o1.com/"&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2605 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;a xmlns:n=&#92;"http://n1.com/&#92;" xmlns:m=&#92;"http://m1.com/&#92;" xmlns:k=&#92;"http://k1.com/&#92;"&#62;&#60;b xmlns:k=&#92;"http://k2.com/&#92;" xmlns:m=&#92;"&#92;"&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;", Saxon-HE "&#60;a xmlns:k=&#92;"http://k1.com/&#92;" xmlns:m=&#92;"http://m1.com/&#92;" xmlns:n=&#92;"http://n1.com/&#92;"&#62;&#60;b xmlns:k=&#92;"http://k2.com/&#92;" xmlns:m=&#92;"&#92;"&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;a xmlns:n="http://n1.com/" xmlns:m="http://m1.com/" xmlns:k="http://k1.com/"&#62;&#60;b xmlns:k="http://k2.com/" xmlns:m=""&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;a xmlns:k="http://k1.com/" xmlns:m="http://m1.com/" xmlns:n="http://n1.com/"&#62;&#60;b xmlns:k="http://k2.com/" xmlns:m=""&#62;&#60;c/&#62;&#60;/b&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2606 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;a xmlns:n=&#92;"http://n1.com/&#92;" xmlns:m=&#92;"http://m1.com/&#92;" xmlns:k=&#92;"http://k1.com/&#92;"&#62;&#60;b xmlns:k=&#92;"http://k2.com/&#92;" xmlns:m=&#92;"&#92;"&#62;&#60;c xmlns:n=&#92;"&#92;" xmlns:k=&#92;"&#92;"/&#62;&#60;/b&#62;&#60;/a&#62;", Saxon-HE "&#60;a xmlns:k=&#92;"http://k1.com/&#92;" xmlns:m=&#92;"http://m1.com/&#92;" xmlns:n=&#92;"http://n1.com/&#92;"&#62;&#60;b xmlns:k=&#92;"http://k2.com/&#92;" xmlns:m=&#92;"&#92;"&#62;&#60;c xmlns:k=&#92;"&#92;" xmlns:n=&#92;"&#92;"/&#62;&#60;/b&#62;&#60;/a&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;a xmlns:n="http://n1.com/" xmlns:m="http://m1.com/" xmlns:k="http://k1.com/"&#62;&#60;b xmlns:k="http://k2.com/" xmlns:m=""&#62;&#60;c xmlns:n="" xmlns:k=""/&#62;&#60;/b&#62;&#60;/a&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;a xmlns:k="http://k1.com/" xmlns:m="http://m1.com/" xmlns:n="http://n1.com/"&#62;&#60;b xmlns:k="http://k2.com/" xmlns:m=""&#62;&#60;c xmlns:k="" xmlns:n=""/&#62;&#60;/b&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2607 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n/"&#62;&#60;b xmlns:n=""/&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2608 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2609 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;n:a xmlns:n=&#92;"http://n/&#92;" xmlns=&#92;"http://d/&#92;"&#62;&#60;n:b xmlns:n=&#92;"http://n2/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;n:c xmlns:n=&#92;"http://n3/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;/n:a&#62;", Saxon-HE "&#60;n:a xmlns=&#92;"http://d/&#92;" xmlns:n=&#92;"http://n/&#92;"&#62;&#60;n:b xmlns=&#92;"&#92;" xmlns:n=&#92;"http://n2/&#92;"/&#62;&#60;n:c xmlns=&#92;"&#92;" xmlns:n=&#92;"http://n3/&#92;"/&#62;&#60;/n:a&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;n:a xmlns:n="http://n/" xmlns="http://d/"&#62;&#60;n:b xmlns:n="http://n2/" xmlns=""/&#62;&#60;n:c xmlns:n="http://n3/" xmlns=""/&#62;&#60;/n:a&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;n:a xmlns="http://d/" xmlns:n="http://n/"&#62;&#60;n:b xmlns="" xmlns:n="http://n2/"/&#62;&#60;n:c xmlns="" xmlns:n="http://n3/"/&#62;&#60;/n:a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2610 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;n:a xmlns:n=&#92;"http://n/&#92;" xmlns=&#92;"http://d/&#92;"&#62;&#60;n:b xmlns:n=&#92;"http://n2/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;c xmlns=&#92;"http://n3/&#92;" xmlns:n=&#92;"&#92;"/&#62;&#60;/n:a&#62;", Saxon-HE "&#60;n:a xmlns=&#92;"http://d/&#92;" xmlns:n=&#92;"http://n/&#92;"&#62;&#60;n:b xmlns=&#92;"&#92;" xmlns:n=&#92;"http://n2/&#92;"/&#62;&#60;c xmlns=&#92;"http://n3/&#92;" xmlns:n=&#92;"&#92;"/&#62;&#60;/n:a&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;n:a xmlns:n="http://n/" xmlns="http://d/"&#62;&#60;n:b xmlns:n="http://n2/" xmlns=""/&#62;&#60;c xmlns="http://n3/" xmlns:n=""/&#62;&#60;/n:a&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;n:a xmlns="http://d/" xmlns:n="http://n/"&#62;&#60;n:b xmlns="" xmlns:n="http://n2/"/&#62;&#60;c xmlns="http://n3/" xmlns:n=""/&#62;&#60;/n:a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2611 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2612 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2614 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same tree but for namespace prefixes or declarations. exemplar "&#60;p&#95;0:item xmlns:p=&#92;"http://q.uri/&#92;" xmlns:p&#95;0=&#92;"http://p.uri/&#92;"/&#62;", Saxon-JS 2 "&#60;p&#95;9:item xmlns:p=&#92;"http://q.uri/&#92;" xmlns:p&#95;9=&#92;"http://p.uri/&#92;"/&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;p&#95;0:item xmlns:p="http://q.uri/" xmlns:p&#95;0="http://p.uri/"/&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;p&#95;9:item xmlns:p="http://q.uri/" xmlns:p&#95;9="http://p.uri/"/&#62;</code></details> |
| namespace-2615 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2616 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;s:complexType xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns=&#92;"http://t.com/&#92;"&#62;&#60;s:element ref=&#92;"abcd&#92;"/&#62;&#60;/s:complexType&#62;", Saxon-HE "&#60;s:complexType xmlns=&#92;"http://t.com/&#92;" xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;&#60;s:element ref=&#92;"abcd&#92;"/&#62;&#60;/s:complexType&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;s:complexType xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns="http://t.com/"&#62;&#60;s:element ref="abcd"/&#62;&#60;/s:complexType&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;s:complexType xmlns="http://t.com/" xmlns:s="http://www.w3.org/2001/XMLSchema"&#62;&#60;s:element ref="abcd"/&#62;&#60;/s:complexType&#62;</code></details> |
| namespace-2617 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2618 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2619 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2621 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2622 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2623 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2624 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2625 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;n:a xmlns:n=&#92;"http://n/&#92;" xmlns=&#92;"http://d/&#92;"&#62;&#60;n:b xmlns:n=&#92;"http://n2/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;c xmlns=&#92;"http://n3/&#92;" xmlns:n=&#92;"&#92;"/&#62;&#60;/n:a&#62;", Saxon-HE "&#60;n:a xmlns=&#92;"http://d/&#92;" xmlns:n=&#92;"http://n/&#92;"&#62;&#60;n:b xmlns=&#92;"&#92;" xmlns:n=&#92;"http://n2/&#92;"/&#62;&#60;c xmlns=&#92;"http://n3/&#92;" xmlns:n=&#92;"&#92;"/&#62;&#60;/n:a&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;n:a xmlns:n="http://n/" xmlns="http://d/"&#62;&#60;n:b xmlns:n="http://n2/" xmlns=""/&#62;&#60;c xmlns="http://n3/" xmlns:n=""/&#62;&#60;/n:a&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;n:a xmlns="http://d/" xmlns:n="http://n/"&#62;&#60;n:b xmlns="" xmlns:n="http://n2/"/&#62;&#60;c xmlns="http://n3/" xmlns:n=""/&#62;&#60;/n:a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2626 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;n:a xmlns:n=&#92;"http://n/&#92;" xmlns=&#92;"http://d/&#92;"&#62;&#60;n:b xmlns:n=&#92;"http://n2/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;c xmlns=&#92;"http://n3/&#92;" xmlns:n=&#92;"&#92;"/&#62;&#60;/n:a&#62;", Saxon-HE "&#60;n:a xmlns=&#92;"http://d/&#92;" xmlns:n=&#92;"http://n/&#92;"&#62;&#60;n:b xmlns=&#92;"&#92;" xmlns:n=&#92;"http://n2/&#92;"/&#62;&#60;c xmlns=&#92;"http://n3/&#92;" xmlns:n=&#92;"&#92;"/&#62;&#60;/n:a&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;n:a xmlns:n="http://n/" xmlns="http://d/"&#62;&#60;n:b xmlns:n="http://n2/" xmlns=""/&#62;&#60;c xmlns="http://n3/" xmlns:n=""/&#62;&#60;/n:a&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;n:a xmlns="http://d/" xmlns:n="http://n/"&#62;&#60;n:b xmlns="" xmlns:n="http://n2/"/&#62;&#60;c xmlns="http://n3/" xmlns:n=""/&#62;&#60;/n:a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2627 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2628 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n/"&#62;&#60;b/&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2629 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n/"&#62;&#60;b/&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2630 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n/"&#62;&#60;b/&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2631 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n/"&#62;&#60;b xmlns:n=""/&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2632 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: result, then error SESU0013 serializing it (Serializer does not support the requested XML version: 1.1).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;a xmlns:n="http://n/"&#62;&#60;b xmlns:n=""/&#62;&#60;/a&#62;</code><br><b>Saxon-JS 2</b>: result, then error SESU0013 serializing it <code></code></details> |
| namespace-2633 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2701 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-2801 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns:one=&#92;"http://one.uri/&#92;" xmlns:def=&#92;"http://default.uri/&#92;"&#62;&#92;n {http://default.uri/}text#xa;&#92;n {}text#xa; &#92;n {http://one.uri/}value#xa;&#92;n {}value#xa;&#60;/out&#62;", Saxon-HE "&#60;out xmlns:def=&#92;"http://default.uri/&#92;" xmlns:one=&#92;"http://one.uri/&#92;"&#62;&#92;n {http://default.uri/}text#xa;&#92;n {}text#xa; &#92;n {http://one.uri/}value#xa;&#92;n {}value#xa;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns:one="http://one.uri/" xmlns:def="http://default.uri/"&#62; {http://default.uri/}text#xa; {}text#xa; {http://one.uri/}value#xa; {}value#xa;&#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out xmlns:def="http://default.uri/" xmlns:one="http://one.uri/"&#62; {http://default.uri/}text#xa; {}text#xa; {http://one.uri/}value#xa; {}value#xa;&#60;/out&#62;</code></details> |
| namespace-2901 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;foo xmlns=&#92;"http://www.example.com/&#92;" xmlns:xsi=&#92;"http://www.w3.org/2001/XMLSchema-instance&#92;" xsi:type=&#92;"fooType&#92;"&#62;&#92;n ...&#92;n &#60;/foo&#62;", Saxon-JS 2 "&#60;foo xmlns:xsi=&#92;"http://www.w3.org/2001/XMLSchema-instance&#92;" xmlns=&#92;"http://www.example.com/&#92;" xsi:type=&#92;"fooType&#92;"&#62;&#92;n ...&#92;n &#60;/foo&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;foo xmlns="http://www.example.com/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:type="fooType"&#62; ... &#60;/foo&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;foo xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns="http://www.example.com/" xsi:type="fooType"&#62; ... &#60;/foo&#62;</code></details> |
| namespace-3001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;s:complexType xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns=&#92;"http://t.com/&#92;"&#62;&#92;n &#60;s:element xmlns=&#92;"&#92;" ref=&#92;"abcd&#92;"/&#62;&#92;n &#60;/s:complexType&#62;", Saxon-HE "&#60;s:complexType xmlns=&#92;"http://t.com/&#92;" xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;&#92;n &#60;s:element xmlns=&#92;"&#92;" ref=&#92;"abcd&#92;"/&#62;&#92;n &#60;/s:complexType&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;s:complexType xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns="http://t.com/"&#62; &#60;s:element xmlns="" ref="abcd"/&#62; &#60;/s:complexType&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;s:complexType xmlns="http://t.com/" xmlns:s="http://www.w3.org/2001/XMLSchema"&#62; &#60;s:element xmlns="" ref="abcd"/&#62; &#60;/s:complexType&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;s:complexType xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns="http://t.com/"&#62; &#60;s:element ref="abcd"/&#62; &#60;/s:complexType&#62;</code></details> |
| namespace-3002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;s:complexType xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns=&#92;"http://t.com/&#92;"&#62;&#92;n &#60;s:element ref=&#92;"abcd&#92;"/&#62;&#92;n &#60;/s:complexType&#62;", Saxon-HE "&#60;s:complexType xmlns=&#92;"http://t.com/&#92;" xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;&#92;n &#60;s:element ref=&#92;"abcd&#92;"/&#62;&#92;n &#60;/s:complexType&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;s:complexType xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns="http://t.com/"&#62; &#60;s:element ref="abcd"/&#62; &#60;/s:complexType&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;s:complexType xmlns="http://t.com/" xmlns:s="http://www.w3.org/2001/XMLSchema"&#62; &#60;s:element ref="abcd"/&#62; &#60;/s:complexType&#62;</code></details> |
| namespace-3003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;s:complexType xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns=&#92;"http://t.com/&#92;"&#62;&#60;s:element ref=&#92;"abcd&#92;"/&#62;&#60;/s:complexType&#62;", Saxon-HE "&#60;s:complexType xmlns=&#92;"http://t.com/&#92;" xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;&#60;s:element ref=&#92;"abcd&#92;"/&#62;&#60;/s:complexType&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;s:complexType xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns="http://t.com/"&#62;&#60;s:element ref="abcd"/&#62;&#60;/s:complexType&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;s:complexType xmlns="http://t.com/" xmlns:s="http://www.w3.org/2001/XMLSchema"&#62;&#60;s:element ref="abcd"/&#62;&#60;/s:complexType&#62;</code></details> |
| namespace-3004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;s:complexType xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;" xmlns=&#92;"http://t.com/&#92;"&#62;&#60;s:element ref=&#92;"abcd&#92;"/&#62;&#60;/s:complexType&#62;", Saxon-HE "&#60;s:complexType xmlns=&#92;"http://t.com/&#92;" xmlns:s=&#92;"http://www.w3.org/2001/XMLSchema&#92;"&#62;&#60;s:element ref=&#92;"abcd&#92;"/&#62;&#60;/s:complexType&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;s:complexType xmlns:s="http://www.w3.org/2001/XMLSchema" xmlns="http://t.com/"&#62;&#60;s:element ref="abcd"/&#62;&#60;/s:complexType&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;s:complexType xmlns="http://t.com/" xmlns:s="http://www.w3.org/2001/XMLSchema"&#62;&#60;s:element ref="abcd"/&#62;&#60;/s:complexType&#62;</code></details> |
| namespace-3005 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3101 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3102 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3103 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3104 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3105 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3106 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3107 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3108 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3109 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3110 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3111 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3112 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3113 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3114 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3115 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://base.test/&#92;" xmlns:p1=&#92;"http://xyz/&#92;"&#62;&#60;p1:foo xmlns:p1=&#92;"http://new/&#92;"&#62;&#60;yyy xmlns:p1=&#92;"http://xyz/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:p1=&#92;"http://xyz/&#92;" xmlns=&#92;"http://base.test/&#92;"&#62;&#60;p1:foo xmlns:p1=&#92;"http://new/&#92;"&#62;&#60;yyy xmlns:p1=&#92;"http://xyz/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://base.test/" xmlns:p1="http://xyz/"&#62;&#60;p1:foo xmlns:p1="http://new/"&#62;&#60;yyy xmlns:p1="http://xyz/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://xyz/" xmlns="http://base.test/"&#62;&#60;p1:foo xmlns:p1="http://new/"&#62;&#60;yyy xmlns:p1="http://xyz/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3116 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://base.test/&#92;" xmlns:p1=&#92;"http://xyz/&#92;"&#62;&#60;p1:foo xmlns:p1=&#92;"http://base.test/&#92;"&#62;&#60;yyy xmlns:p1=&#92;"http://xyz/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:p1=&#92;"http://xyz/&#92;" xmlns=&#92;"http://base.test/&#92;"&#62;&#60;p1:foo xmlns:p1=&#92;"http://base.test/&#92;"&#62;&#60;yyy xmlns:p1=&#92;"http://xyz/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://base.test/" xmlns:p1="http://xyz/"&#62;&#60;p1:foo xmlns:p1="http://base.test/"&#62;&#60;yyy xmlns:p1="http://xyz/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://xyz/" xmlns="http://base.test/"&#62;&#60;p1:foo xmlns:p1="http://base.test/"&#62;&#60;yyy xmlns:p1="http://xyz/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3117 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://base.test/&#92;" xmlns:p1=&#92;"http://xyz/&#92;"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:p1=&#92;"http://xyz/&#92;" xmlns=&#92;"http://base.test/&#92;"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://base.test/" xmlns:p1="http://xyz/"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://xyz/" xmlns="http://base.test/"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3118 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://base.test/&#92;" xmlns:p1=&#92;"http://xyz/&#92;"&#62;&#60;baz:foo xmlns:baz=&#92;"http://base.test/&#92;"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:p1=&#92;"http://xyz/&#92;" xmlns=&#92;"http://base.test/&#92;"&#62;&#60;baz:foo xmlns:baz=&#92;"http://base.test/&#92;"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://base.test/" xmlns:p1="http://xyz/"&#62;&#60;baz:foo xmlns:baz="http://base.test/"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://xyz/" xmlns="http://base.test/"&#62;&#60;baz:foo xmlns:baz="http://base.test/"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3119 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://base.test/&#92;" xmlns:p1=&#92;"http://xyz/&#92;"&#62;&#60;baz:foo xmlns:baz=&#92;"http://xyz/&#92;"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:p1=&#92;"http://xyz/&#92;" xmlns=&#92;"http://base.test/&#92;"&#62;&#60;baz:foo xmlns:baz=&#92;"http://xyz/&#92;"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://base.test/" xmlns:p1="http://xyz/"&#62;&#60;baz:foo xmlns:baz="http://xyz/"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://xyz/" xmlns="http://base.test/"&#62;&#60;baz:foo xmlns:baz="http://xyz/"&#62;&#60;yyy/&#62;&#60;/baz:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3120 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3121 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3122 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3123 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3124 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3125 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3126 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3127 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar " xmlns:p2=&#92;"http://other.com/&#92;"&#62;&#60;yyy xmlns=&#92;"http://other.com/&#92;" xmlns:p2=&#92;"http://barz.com/&#92;"/&#62;&#60;/p2:foo&#62;&#60;/out&#62;", Saxon-JS 2 " xmlns:p2=&#92;"http://other.com/&#92;"&#62;&#60;yyy xmlns:p2=&#92;"http://barz.com/&#92;" xmlns=&#92;"http://other.com/&#92;"/&#62;&#60;/p2:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;p2:foo xmlns:p2="http://other.com/"&#62;&#60;yyy xmlns="http://other.com/" xmlns:p2="http://barz.com/"/&#62;&#60;/p2:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;p2:foo xmlns:p2="http://other.com/"&#62;&#60;yyy xmlns:p2="http://barz.com/" xmlns="http://other.com/"/&#62;&#60;/p2:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3128 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3129 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3130 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3131 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3132 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3133 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3134 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3135 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3136 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3137 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3138 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://zilch.com/&#92;" xmlns:p1=&#92;"http://testguys.com/&#92;"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:p1=&#92;"http://testguys.com/&#92;" xmlns=&#92;"http://zilch.com/&#92;"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://zilch.com/" xmlns:p1="http://testguys.com/"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://testguys.com/" xmlns="http://zilch.com/"&#62;&#60;p1:foo&#62;&#60;yyy/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3139 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3140 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3141 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3142 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3143 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3144 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3145 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3146 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3147 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3148 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3149 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3150 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3151 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3152 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3153 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3154 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3155 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "xmlns:p1=&#92;"http://barz.com/&#92;"&#62;&#60;yyy xmlns:p2=&#92;"http://barz.com/&#92;" xmlns:p1=&#92;"http://xyz.com/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;", Saxon-HE "xmlns:p1=&#92;"http://barz.com/&#92;"&#62;&#60;yyy xmlns:p1=&#92;"http://xyz.com/&#92;" xmlns:p2=&#92;"http://barz.com/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns:p1="http://xyz.com/"&#62;&#60;p1:foo xmlns:p1="http://barz.com/"&#62;&#60;yyy xmlns:p2="http://barz.com/" xmlns:p1="http://xyz.com/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://xyz.com/"&#62;&#60;p1:foo xmlns:p1="http://barz.com/"&#62;&#60;yyy xmlns:p1="http://xyz.com/" xmlns:p2="http://barz.com/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3156 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3157 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3158 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar " xmlns=&#92;"http://testguys.com/&#92;"&#62;&#60;yyy xmlns:p2=&#92;"http://barz.com/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;/foo&#62;&#60;/out&#62;", Saxon-HE " xmlns=&#92;"http://testguys.com/&#92;"&#62;&#60;yyy xmlns=&#92;"&#92;" xmlns:p2=&#92;"http://barz.com/&#92;"/&#62;&#60;/foo&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;foo xmlns="http://testguys.com/"&#62;&#60;yyy xmlns:p2="http://barz.com/" xmlns=""/&#62;&#60;/foo&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;foo xmlns="http://testguys.com/"&#62;&#60;yyy xmlns="" xmlns:p2="http://barz.com/"/&#62;&#60;/foo&#62;&#60;/out&#62;</code></details> |
| namespace-3159 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;foo xmlns=&#92;"http://barz.com/&#92;"&#62;&#60;yyy xmlns:p2=&#92;"http://barz.com/&#92;" xmlns=&#92;"&#92;"/&#62;&#60;/foo&#62;&#60;/out&#62;", Saxon-HE "&#60;foo xmlns=&#92;"http://barz.com/&#92;"&#62;&#60;yyy xmlns=&#92;"&#92;" xmlns:p2=&#92;"http://barz.com/&#92;"/&#62;&#60;/foo&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;foo xmlns="http://barz.com/"&#62;&#60;yyy xmlns:p2="http://barz.com/" xmlns=""/&#62;&#60;/foo&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;foo xmlns="http://barz.com/"&#62;&#60;yyy xmlns="" xmlns:p2="http://barz.com/"/&#62;&#60;/foo&#62;&#60;/out&#62;</code></details> |
| namespace-3160 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3161 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar " xmlns:p1=&#92;"http://other.com/&#92;"&#62;&#60;yyy xmlns=&#92;"http://other.com/&#92;" xmlns:p1=&#92;"http://testguys.com/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;", Saxon-JS 2 " xmlns:p1=&#92;"http://other.com/&#92;"&#62;&#60;yyy xmlns:p1=&#92;"http://testguys.com/&#92;" xmlns=&#92;"http://other.com/&#92;"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:p1="http://testguys.com/"&#62;&#60;p1:foo xmlns:p1="http://other.com/"&#62;&#60;yyy xmlns="http://other.com/" xmlns:p1="http://testguys.com/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:p1="http://testguys.com/"&#62;&#60;p1:foo xmlns:p1="http://other.com/"&#62;&#60;yyy xmlns:p1="http://testguys.com/" xmlns="http://other.com/"/&#62;&#60;/p1:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3162 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3163 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3164 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3201 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3202 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "&#60;out&#62;&#60;ouch:foo xmlns:ouch=&#92;"&#38;quot;&#92;"&#62;&#60;yyy/&#62;&#60;/ouch:foo&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;ouch:foo xmlns:ouch=&#92;"&#38;#34;&#92;"&#62;&#60;yyy/&#62;&#60;/ouch:foo&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62;&#60;ouch:foo xmlns:ouch="&#38;quot;"&#62;&#60;yyy/&#62;&#60;/ouch:foo&#62;&#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ouch:foo xmlns:ouch="&#38;#34;"&#62;&#60;yyy/&#62;&#60;/ouch:foo&#62;&#60;/out&#62;</code></details> |
| namespace-3203 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3301 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same tree but for namespace prefixes or declarations. exemplar "t xmlns:anamespace=&#92;"http://foo.com/&#92;"&#62;&#60;p anamespace:Attr1=&#92;"true&#92;"/&#62;&#60;p xmlns:two=&#92;"http://baz.com/&#92;" two:Attr2=&#92;"true&#92;"/&#62;&#60;p Attr3=&#92;"true&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "t xmlns:anamespace=&#92;"http://foo.com/&#92;"&#62;&#60;p xmlns:ns0=&#92;"http://foo.com/&#92;" ns0:Attr1=&#92;"true&#92;"/&#62;&#60;p xmlns:two=&#92;"http://baz.com/&#92;" two:Attr2=&#92;"true&#92;"/&#62;&#60;p Attr3=&#92;"true&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:anamespace="http://foo.com/"&#62;&#60;p anamespace:Attr1="true"/&#62;&#60;p xmlns:two="http://baz.com/" two:Attr2="true"/&#62;&#60;p Attr3="true"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:anamespace="http://foo.com/"&#62;&#60;p xmlns:ns0="http://foo.com/" ns0:Attr1="true"/&#62;&#60;p xmlns:two="http://baz.com/" two:Attr2="true"/&#62;&#60;p Attr3="true"/&#62;&#60;/out&#62;</code></details> |
| namespace-3302 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3303 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3304 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3305 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3306 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3307 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3308 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3309 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3310 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3311 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3312 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3313 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3314 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same tree but for namespace prefixes or declarations. exemplar "&#60;out&#62;&#60;p xmlns:ns0=&#92;"http://foo.com/&#92;" ns0:test=&#92;"true&#92;"/&#62;&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#60;p xmlns:anamespace=&#92;"http://foo.com/&#92;" anamespace:test=&#92;"true&#92;"/&#62;&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;p xmlns:ns0="http://foo.com/" ns0:test="true"/&#62;&#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out&#62;&#60;p xmlns:anamespace="http://foo.com/" anamespace:test="true"/&#62;&#60;/out&#62;</code></details> |
| namespace-3315 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3401 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3501 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3502 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3503 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3504 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3505 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3601 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3701 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3702 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3703 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3801 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3901 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3902 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-3903 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://testguys.com/&#92;" xmlns:ped=&#92;"http://www.test.com&#92;"&#62;&#60;inner/&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:ped=&#92;"http://www.test.com&#92;" xmlns=&#92;"http://testguys.com/&#92;"&#62;&#60;inner/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://testguys.com/" xmlns:ped="http://www.test.com"&#62;&#60;inner/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:ped="http://www.test.com" xmlns="http://testguys.com/"&#62;&#60;inner/&#62;&#60;/out&#62;</code></details> |
| namespace-4002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://testguys.com/&#92;" xmlns:ped=&#92;"http://www.test.com/&#92;"&#62;&#60;inner xmlns=&#92;"http://www.test.com/&#92;"&#62;&#60;yyy xmlns=&#92;"http://testguys.com/&#92;"/&#62;&#60;/inner&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:ped=&#92;"http://www.test.com/&#92;" xmlns=&#92;"http://testguys.com/&#92;"&#62;&#60;inner xmlns=&#92;"http://www.test.com/&#92;"&#62;&#60;yyy xmlns=&#92;"http://testguys.com/&#92;"/&#62;&#60;/inner&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://testguys.com/" xmlns:ped="http://www.test.com/"&#62;&#60;inner xmlns="http://www.test.com/"&#62;&#60;yyy xmlns="http://testguys.com/"/&#62;&#60;/inner&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:ped="http://www.test.com/" xmlns="http://testguys.com/"&#62;&#60;inner xmlns="http://www.test.com/"&#62;&#60;yyy xmlns="http://testguys.com/"/&#62;&#60;/inner&#62;&#60;/out&#62;</code></details> |
| namespace-4003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://testguys.com/&#92;" xmlns:ped=&#92;"http://www.test.com/&#92;"&#62;&#60;inner&#62;&#60;yyy/&#62;&#60;/inner&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:ped=&#92;"http://www.test.com/&#92;" xmlns=&#92;"http://testguys.com/&#92;"&#62;&#60;inner&#62;&#60;yyy/&#62;&#60;/inner&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://testguys.com/" xmlns:ped="http://www.test.com/"&#62;&#60;inner&#62;&#60;yyy/&#62;&#60;/inner&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:ped="http://www.test.com/" xmlns="http://testguys.com/"&#62;&#60;inner&#62;&#60;yyy/&#62;&#60;/inner&#62;&#60;/out&#62;</code></details> |
| namespace-4004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://testguys.com/&#92;" xmlns:ped=&#92;"http://www.test.com/&#92;"&#62;&#60;inner xmlns=&#92;"http://other.com/&#92;"&#62;&#60;yyy xmlns=&#92;"http://testguys.com/&#92;"/&#62;&#60;/inner&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:ped=&#92;"http://www.test.com/&#92;" xmlns=&#92;"http://testguys.com/&#92;"&#62;&#60;inner xmlns=&#92;"http://other.com/&#92;"&#62;&#60;yyy xmlns=&#92;"http://testguys.com/&#92;"/&#62;&#60;/inner&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://testguys.com/" xmlns:ped="http://www.test.com/"&#62;&#60;inner xmlns="http://other.com/"&#62;&#60;yyy xmlns="http://testguys.com/"/&#62;&#60;/inner&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:ped="http://www.test.com/" xmlns="http://testguys.com/"&#62;&#60;inner xmlns="http://other.com/"&#62;&#60;yyy xmlns="http://testguys.com/"/&#62;&#60;/inner&#62;&#60;/out&#62;</code></details> |
| namespace-4005 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4006 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4007 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4008 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4009 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4101 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4301 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4302 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4401 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4501 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4601 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-4801 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#92;"/&#62;&#92;n&#60;test xmlns=&#92;"http://ped.com/&#92;" xmlns:xsl=&#92;"http://www.w3.org/1999/XSL/Transform&#92;" xmlns:ped=&#92;"http://ped.com/&#92;"/&#62;&#92;n&#60;bdd:test xmlns:xsl=&#92;"http://www.w3.org/1999/XSL", Saxon-HE "&#92;"/&#62;&#92;n&#60;test xmlns=&#92;"http://ped.com/&#92;" xmlns:ped=&#92;"http://ped.com/&#92;" xmlns:xsl=&#92;"http://www.w3.org/1999/XSL/Transform&#92;"/&#62;&#92;n&#60;bdd:test xmlns:ped=&#92;"http://ped.com/&#92;" xmlns:xsl"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out xmlns="http://bubba.com/" xmlns:bdd="http://bdd.com/"&#62; &#60;ped:test xmlns:ped="http://ped.com/" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"/&#62; &#60;test xmlns="http://ped.com/" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns:ped="http://ped.com/"/&#62; &#60;bdd:test xmlns:xsl="http://www.w3.org/199…</code><br><b>Saxon-HE</b>: result <code>&#60;out xmlns="http://bubba.com/" xmlns:bdd="http://bdd.com/"&#62; &#60;ped:test xmlns:ped="http://ped.com/" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"/&#62; &#60;test xmlns="http://ped.com/" xmlns:ped="http://ped.com/" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"/&#62; &#60;bdd:test xmlns:ped="http://ped.com/" xmln…</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:bdd="http://bdd.com/" xmlns="http://bubba.com/"&#62; &#60;ped:test xmlns:ped="http://ped.com/" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"/&#62; &#60;test xmlns:ped="http://ped.com/" xmlns:xsl="http://www.w3.org/1999/XSL/Transform" xmlns="http://ped.com/"/&#62; &#60;bdd:test xmlns:ped="http://ped.com/" xmln…</code></details> |
| namespace-4901 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;out xmlns=&#92;"http://www.w3.org/TR/REC-html40&#92;" xmlns:em=&#92;"http://www.psol.com/xtension/1.0&#92;"&#62;www.psol.com&#60;/out&#62;", Saxon-JS 2 "&#60;out xmlns:em=&#92;"http://www.psol.com/xtension/1.0&#92;" xmlns=&#92;"http://www.w3.org/TR/REC-html40&#92;"&#62;www.psol.com&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns="http://www.w3.org/TR/REC-html40" xmlns:em="http://www.psol.com/xtension/1.0"&#62;www.psol.com&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:em="http://www.psol.com/xtension/1.0" xmlns="http://www.w3.org/TR/REC-html40"&#62;www.psol.com&#60;/out&#62;</code></details> |
| namespace-5001 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5101 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5201 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5301 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5401 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5501 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5601 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5602 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5701 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5901 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5902 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-5903 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-6001 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-6002 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-6003 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-6101 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-6201 | ✅ | ✅ | ✅ | ✅ |  |
| namespace-6202 | ✅ | ✅ | ✅ | ✅ |  |

## node

exemplar: 32 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 32 ✅ · 0 ❌ · 0 ⚪

32 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| node-0101 | ✅ | ✅ | ✅ | ✅ |  |
| node-0201 | ✅ | ✅ | ✅ | ✅ |  |
| node-0301 | ✅ | ✅ | ✅ | ✅ |  |
| node-0401 | ✅ | ✅ | ✅ | ✅ |  |
| node-0501 | ✅ | ✅ | ✅ | ✅ |  |
| node-0601 | ✅ | ✅ | ✅ | ✅ |  |
| node-0701 | ✅ | ✅ | ✅ | ✅ |  |
| node-0801 | ✅ | ✅ | ✅ | ✅ |  |
| node-0901 | ✅ | ✅ | ✅ | ✅ |  |
| node-1001 | ✅ | ✅ | ✅ | ✅ |  |
| node-1101 | ✅ | ✅ | ✅ | ✅ |  |
| node-1102 | ✅ | ✅ | ✅ | ✅ |  |
| node-1201 | ✅ | ✅ | ✅ | ✅ |  |
| node-1301 | ✅ | ✅ | ✅ | ✅ |  |
| node-1401 | ✅ | ✅ | ✅ | ✅ |  |
| node-1501 | ✅ | ✅ | ✅ | ✅ |  |
| node-1502 | ✅ | ✅ | ✅ | ✅ |  |
| node-1601 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;NSlist xml=&#92;"http://www.w3.org/XML/1998/namespace&#92;" ext=&#92;"http://somebody.elses.extension&#92;" java=&#92;"http://xml.apache.org/xslt/java&#92;" ped=&#92;"http://tester.com&#92;" bdd=&#92;"htt", Saxon-HE "&#60;NSlist bdd=&#92;"http://buster.com&#92;" ext=&#92;"http://somebody.elses.extension&#92;" jad=&#92;"http://administrator.com&#92;" java=&#92;"http://xml.apache.org/xslt/java&#92;" ped=&#92;"http://tester.c"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;NSlist xml="http://www.w3.org/XML/1998/namespace" ext="http://somebody.elses.extension" java="http://xml.apache.org/xslt/java" ped="http://tester.com" bdd="http://buster.com" jad="http://administrator.com"/&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;NSlist bdd="http://buster.com" ext="http://somebody.elses.extension" jad="http://administrator.com" java="http://xml.apache.org/xslt/java" ped="http://tester.com" xml="http://www.w3.org/XML/1998/namespace"/&#62;</code></details> |
| node-1701 | ✅ | ✅ | ✅ | ✅ |  |
| node-1801 | ✅ | ✅ | ✅ | ✅ |  |
| node-1802 | ✅ | ✅ | ✅ | ✅ |  |
| node-1901 | ✅ | ✅ | ✅ | ✅ |  |
| node-1902 | ✅ | ✅ | ✅ | ✅ |  |
| node-1903 | ✅ | ✅ | ✅ | ✅ |  |
| node-1904 | ✅ | ✅ | ✅ | ✅ |  |
| node-1905 | ✅ | ✅ | ✅ | ✅ |  |
| node-1906 | ✅ | ✅ | ✅ | ✅ |  |
| node-2001 | ✅ | ✅ | ✅ | ✅ |  |
| node-2002 | ✅ | ✅ | ✅ | ✅ |  |
| node-2003 | ✅ | ✅ | ✅ | ✅ |  |
| node-2004 | ✅ | ✅ | ✅ | ✅ |  |
| node-2005 | ✅ | ✅ | ✅ | ✅ |  |

## notation

exemplar: 1 ✅ · 0 ❌ · 22 ⚪<br>exemplar (async): 1 ✅ · 0 ❌ · 22 ⚪<br>Saxon-HE: 1 ✅ · 0 ❌ · 22 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 23 ⚪

23 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| notation-0001 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0001.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0001.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0002 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0002.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0002.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0003 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0003.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0003.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0004 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0004.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 3 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0004.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0101 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0101.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0101.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0102 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0102.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0102.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0103 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0103.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0103.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0201 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 17, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0201.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 17, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0201.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0202 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 16, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0202.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 16, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0202.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0301 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0301.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0301.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0302 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0302.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 13, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0302.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0303 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary>xml: got &#60;out&#62;one:mp3 first:mp3 two:mp3 one:wav mp3&#60;/out&#62; &#124; want &#60;out&#62;one:mp3 two:mp3 one:wav&#60;/out&#62;</details> |
| notation-0304 | ⚪ | ⚪ | ⚪ | ⚪ | xml: got &#60;out&#62;acdef&#60;/out&#62; &#124; want &#60;out&#62;ade&#60;/out&#62; |
| notation-0305 | ⚪ | ⚪ | ⚪ | ⚪ | xml: got &#60;out&#62;a b&#60;/out&#62; &#124; want &#60;out&#62;a b c f&#60;/out&#62; |
| notation-0401 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 16, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0401.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 16, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0401.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0402 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0402.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0402.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0403 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0403.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0403.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0404 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0404.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 14, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0404.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0501 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0501.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0501.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0502 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0502.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/notation/notation-0502.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| notation-0601 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0003 (Static error in XPath on line 11 in notation/notation-0601.xsl {@bar instance of attribute(&#42;, xs:NOTATION)}: Unsupported type annotation xs:NOTATION (SaxonJS is not schema-aware, so all nodes are untyped)).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;false&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XPST0003: Static error in XPath on line 11 in notation/notation-0601.xsl {@bar instance of attribute(&#42;, xs:NOTATION)}: Unsupported type annotation xs:NOTATION (SaxonJS is not schema-aware, so all nodes are untyped)</details> |
| notation-0701 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary>xml: got &#60;out&#62;ns1:mp3 &#42; ns1:mp3 &#42; true&#60;/out&#62; &#124; want &#60;out&#62;ns1:mp3 &#42; ns1:mp3 &#42; false&#60;/out&#62;</details> |
| notation-0702 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary>xml: got &#60;out&#62;ns1:mp3 &#42; ns1:mp3 &#42; false&#60;/out&#62; &#124; want &#60;out&#62;ns1:mp3 &#42; ns1:mp3 &#42; true&#60;/out&#62;</details> |

## string

exemplar: 136 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 136 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 136 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 136 ✅ · 0 ❌ · 0 ⚪

136 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| string-001 | ✅ | ✅ | ✅ | ✅ |  |
| string-002 | ✅ | ✅ | ✅ | ✅ |  |
| string-003 | ✅ | ✅ | ✅ | ✅ |  |
| string-004 | ✅ | ✅ | ✅ | ✅ |  |
| string-005 | ✅ | ✅ | ✅ | ✅ |  |
| string-006 | ✅ | ✅ | ✅ | ✅ |  |
| string-007 | ✅ | ✅ | ✅ | ✅ |  |
| string-008 | ✅ | ✅ | ✅ | ✅ |  |
| string-009 | ✅ | ✅ | ✅ | ✅ |  |
| string-010 | ✅ | ✅ | ✅ | ✅ |  |
| string-011 | ✅ | ✅ | ✅ | ✅ |  |
| string-012 | ✅ | ✅ | ✅ | ✅ |  |
| string-013 | ✅ | ✅ | ✅ | ✅ |  |
| string-014 | ✅ | ✅ | ✅ | ✅ |  |
| string-015 | ✅ | ✅ | ✅ | ✅ |  |
| string-016 | ✅ | ✅ | ✅ | ✅ |  |
| string-017 | ✅ | ✅ | ✅ | ✅ |  |
| string-018 | ✅ | ✅ | ✅ | ✅ |  |
| string-019 | ✅ | ✅ | ✅ | ✅ |  |
| string-020 | ✅ | ✅ | ✅ | ✅ |  |
| string-021 | ✅ | ✅ | ✅ | ✅ |  |
| string-022 | ✅ | ✅ | ✅ | ✅ |  |
| string-023 | ✅ | ✅ | ✅ | ✅ |  |
| string-024 | ✅ | ✅ | ✅ | ✅ |  |
| string-025 | ✅ | ✅ | ✅ | ✅ |  |
| string-026 | ✅ | ✅ | ✅ | ✅ |  |
| string-027 | ✅ | ✅ | ✅ | ✅ |  |
| string-028 | ✅ | ✅ | ✅ | ✅ |  |
| string-029 | ✅ | ✅ | ✅ | ✅ |  |
| string-030 | ✅ | ✅ | ✅ | ✅ |  |
| string-031 | ✅ | ✅ | ✅ | ✅ |  |
| string-032 | ✅ | ✅ | ✅ | ✅ |  |
| string-033 | ✅ | ✅ | ✅ | ✅ |  |
| string-034 | ✅ | ✅ | ✅ | ✅ |  |
| string-035 | ✅ | ✅ | ✅ | ✅ |  |
| string-036 | ✅ | ✅ | ✅ | ✅ |  |
| string-037 | ✅ | ✅ | ✅ | ✅ |  |
| string-038 | ✅ | ✅ | ✅ | ✅ |  |
| string-039 | ✅ | ✅ | ✅ | ✅ |  |
| string-040 | ✅ | ✅ | ✅ | ✅ |  |
| string-041 | ✅ | ✅ | ✅ | ✅ |  |
| string-042 | ✅ | ✅ | ✅ | ✅ |  |
| string-043 | ✅ | ✅ | ✅ | ✅ |  |
| string-044 | ✅ | ✅ | ✅ | ✅ |  |
| string-045 | ✅ | ✅ | ✅ | ✅ |  |
| string-046 | ✅ | ✅ | ✅ | ✅ |  |
| string-047 | ✅ | ✅ | ✅ | ✅ |  |
| string-048 | ✅ | ✅ | ✅ | ✅ |  |
| string-049 | ✅ | ✅ | ✅ | ✅ |  |
| string-050 | ✅ | ✅ | ✅ | ✅ |  |
| string-051 | ✅ | ✅ | ✅ | ✅ |  |
| string-052 | ✅ | ✅ | ✅ | ✅ |  |
| string-053 | ✅ | ✅ | ✅ | ✅ |  |
| string-054 | ✅ | ✅ | ✅ | ✅ |  |
| string-055 | ✅ | ✅ | ✅ | ✅ |  |
| string-056 | ✅ | ✅ | ✅ | ✅ |  |
| string-057 | ✅ | ✅ | ✅ | ✅ |  |
| string-058 | ✅ | ✅ | ✅ | ✅ |  |
| string-059 | ✅ | ✅ | ✅ | ✅ |  |
| string-060 | ✅ | ✅ | ✅ | ✅ |  |
| string-061 | ✅ | ✅ | ✅ | ✅ |  |
| string-062 | ✅ | ✅ | ✅ | ✅ |  |
| string-063 | ✅ | ✅ | ✅ | ✅ |  |
| string-064 | ✅ | ✅ | ✅ | ✅ |  |
| string-065 | ✅ | ✅ | ✅ | ✅ |  |
| string-066 | ✅ | ✅ | ✅ | ✅ |  |
| string-067 | ✅ | ✅ | ✅ | ✅ |  |
| string-068 | ✅ | ✅ | ✅ | ✅ |  |
| string-069 | ✅ | ✅ | ✅ | ✅ |  |
| string-070 | ✅ | ✅ | ✅ | ✅ |  |
| string-071 | ✅ | ✅ | ✅ | ✅ |  |
| string-072 | ✅ | ✅ | ✅ | ✅ |  |
| string-073 | ✅ | ✅ | ✅ | ✅ |  |
| string-074 | ✅ | ✅ | ✅ | ✅ |  |
| string-075 | ✅ | ✅ | ✅ | ✅ |  |
| string-076 | ✅ | ✅ | ✅ | ✅ |  |
| string-077 | ✅ | ✅ | ✅ | ✅ |  |
| string-078 | ✅ | ✅ | ✅ | ✅ |  |
| string-079 | ✅ | ✅ | ✅ | ✅ |  |
| string-080 | ✅ | ✅ | ✅ | ✅ |  |
| string-081 | ✅ | ✅ | ✅ | ✅ |  |
| string-082 | ✅ | ✅ | ✅ | ✅ |  |
| string-083 | ✅ | ✅ | ✅ | ✅ |  |
| string-084 | ✅ | ✅ | ✅ | ✅ |  |
| string-085 | ✅ | ✅ | ✅ | ✅ |  |
| string-086 | ✅ | ✅ | ✅ | ✅ |  |
| string-087 | ✅ | ✅ | ✅ | ✅ |  |
| string-088 | ✅ | ✅ | ✅ | ✅ |  |
| string-089 | ✅ | ✅ | ✅ | ✅ |  |
| string-090 | ✅ | ✅ | ✅ | ✅ |  |
| string-091 | ✅ | ✅ | ✅ | ✅ |  |
| string-092 | ✅ | ✅ | ✅ | ✅ |  |
| string-093 | ✅ | ✅ | ✅ | ✅ |  |
| string-094 | ✅ | ✅ | ✅ | ✅ |  |
| string-095 | ✅ | ✅ | ✅ | ✅ |  |
| string-096 | ✅ | ✅ | ✅ | ✅ |  |
| string-097 | ✅ | ✅ | ✅ | ✅ |  |
| string-098 | ✅ | ✅ | ✅ | ✅ |  |
| string-099 | ✅ | ✅ | ✅ | ✅ |  |
| string-100 | ✅ | ✅ | ✅ | ✅ |  |
| string-101 | ✅ | ✅ | ✅ | ✅ |  |
| string-102 | ✅ | ✅ | ✅ | ✅ |  |
| string-103 | ✅ | ✅ | ✅ | ✅ |  |
| string-104 | ✅ | ✅ | ✅ | ✅ |  |
| string-105 | ✅ | ✅ | ✅ | ✅ |  |
| string-106 | ✅ | ✅ | ✅ | ✅ |  |
| string-107 | ✅ | ✅ | ✅ | ✅ |  |
| string-108 | ✅ | ✅ | ✅ | ✅ |  |
| string-109 | ✅ | ✅ | ✅ | ✅ |  |
| string-110 | ✅ | ✅ | ✅ | ✅ |  |
| string-111 | ✅ | ✅ | ✅ | ✅ |  |
| string-112 | ✅ | ✅ | ✅ | ✅ |  |
| string-113 | ✅ | ✅ | ✅ | ✅ |  |
| string-114 | ✅ | ✅ | ✅ | ✅ |  |
| string-115 | ✅ | ✅ | ✅ | ✅ |  |
| string-116 | ✅ | ✅ | ✅ | ✅ |  |
| string-117 | ✅ | ✅ | ✅ | ✅ |  |
| string-118 | ✅ | ✅ | ✅ | ✅ |  |
| string-119 | ✅ | ✅ | ✅ | ✅ |  |
| string-120 | ✅ | ✅ | ✅ | ✅ |  |
| string-121 | ✅ | ✅ | ✅ | ✅ |  |
| string-122 | ✅ | ✅ | ✅ | ✅ |  |
| string-123 | ✅ | ✅ | ✅ | ✅ |  |
| string-124 | ✅ | ✅ | ✅ | ✅ |  |
| string-125 | ✅ | ✅ | ✅ | ✅ |  |
| string-126 | ✅ | ✅ | ✅ | ✅ |  |
| string-127 | ✅ | ✅ | ✅ | ✅ |  |
| string-128 | ✅ | ✅ | ✅ | ✅ |  |
| string-129 | ✅ | ✅ | ✅ | ✅ |  |
| string-130 | ✅ | ✅ | ✅ | ✅ |  |
| string-131 | ✅ | ✅ | ✅ | ✅ |  |
| string-132 | ✅ | ✅ | ✅ | ✅ |  |
| string-133 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;doc xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema-datatypes&#92;" xmlns:dp=&#92;"http://dpawson.co.uk/ns&#92;"&#62;&#92;n a &#92;n b&#92;n c&#92;n 4&#92;n 5&#92;n 6&#92;n&#92;n&#60;a&#62;a&#60;/a&#62;&#92;n&#60;a&#62;i&#60;/a&#62;&#92;n&#60;a&#62;a&#60;/a&#62;&#92;n&#92;n&#60;/doc&#62;", Saxon-HE "&#60;doc xmlns:dp=&#92;"http://dpawson.co.uk/ns&#92;" xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema-datatypes&#92;"&#62;&#92;n a &#92;n b&#92;n c&#92;n 4&#92;n 5&#92;n 6&#92;n&#92;n&#60;a&#62;a&#60;/a&#62;&#92;n&#60;a&#62;i&#60;/a&#62;&#92;n&#60;a&#62;a&#60;/a&#62;&#92;n&#92;n&#60;/doc&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;doc xmlns:xs="http://www.w3.org/2001/XMLSchema-datatypes" xmlns:dp="http://dpawson.co.uk/ns"&#62; a b c 4 5 6 &#60;a&#62;a&#60;/a&#62; &#60;a&#62;i&#60;/a&#62; &#60;a&#62;a&#60;/a&#62; &#60;/doc&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;doc xmlns:dp="http://dpawson.co.uk/ns" xmlns:xs="http://www.w3.org/2001/XMLSchema-datatypes"&#62; a b c 4 5 6 &#60;a&#62;a&#60;/a&#62; &#60;a&#62;i&#60;/a&#62; &#60;a&#62;a&#60;/a&#62; &#60;/doc&#62;</code></details> |
| string-134 | ✅ | ✅ | ✅ | ✅ |  |
| string-135 | ✅ | ✅ | ✅ | ✅ |  |
| string-136 | ✅ | ✅ | ✅ | ✅ |  |

## type

exemplar: 76 ✅ · 0 ❌ · 1 ⚪<br>exemplar (async): 76 ✅ · 0 ❌ · 1 ⚪<br>Saxon-HE: 76 ✅ · 0 ❌ · 1 ⚪<br>Saxon-JS 2: 74 ✅ · 1 ❌ · 2 ⚪

79 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| type-0101 | ✅ | ✅ | ✅ | ✅ |  |
| type-0102 | ✅ | ✅ | ✅ | ✅ |  |
| type-0103 | ✅ | ✅ | ✅ | ✅ |  |
| type-0104 | ✅ | ✅ | ✅ | ✅ |  |
| type-0105 | ✅ | ✅ | ✅ | ✅ |  |
| type-0106 | ✅ | ✅ | ✅ | ✅ |  |
| type-0107 | ✅ | ✅ | ✅ | ✅ |  |
| type-0108 | ✅ | ✅ | ✅ | ✅ |  |
| type-0109 | ✅ | ✅ | ✅ | ✅ |  |
| type-0110 | ✅ | ✅ | ✅ | ✅ |  |
| type-0111 | ✅ | ✅ | ✅ | ✅ |  |
| type-0112 | ✅ | ✅ | ✅ | ✅ |  |
| type-0113 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the form of character references. exemplar "p://example.com/&#60;/f&#62;;&#92;n &#60;f val=&#92;"c &#38;#9; d&#92;"&#62; a b c &#38;#13; d e f &#60;/f&#62;;&#92;n &#60;t&#62; a b c d e f &#60;/t&#62;;&#92;n &#60;t&#62;1234a&#60;/t&#62;;&#92;n &#60;t&#62;c1234&#60;/t&#62;;&#92;n &#60;/out&#62;", Saxon-HE "p://example.com/&#60;/f&#62;;&#92;n &#60;f val=&#92;"c &#38;#x9; d&#92;"&#62; a b c &#38;#xD; d e f &#60;/f&#62;;&#92;n &#60;t&#62; a b c d e f &#60;/t&#62;;&#92;n &#60;t&#62;1234a&#60;/t&#62;;&#92;n &#60;t&#62;c1234&#60;/t&#62;;&#92;n &#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;; &#60;f&#62;false&#60;/f&#62;; &#60;t&#62;true&#60;/t&#62;; &#60;t&#62;12.45&#60;/t&#62;; &#60;f&#62;http://example.com/&#60;/f&#62;; &#60;f val="c &#38;#9; d"&#62; a b c &#38;#13; d e f &#60;/f&#62;; &#60;t&#62; a b c d e f &#60;/t&#62;; &#60;t&#62;1234a&#60;/t&#62;; &#60;t&#62;c1234&#60;/t&#62;; &#60;/out&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;out xmlns:xs="http://www.w3.org/2001/XMLSchema"&#62;; &#60;f&#62;false&#60;/f&#62;; &#60;t&#62;true&#60;/t&#62;; &#60;t&#62;12.45&#60;/t&#62;; &#60;f&#62;http://example.com/&#60;/f&#62;; &#60;f val="c &#38;#x9; d"&#62; a b c &#38;#xD; d e f &#60;/f&#62;; &#60;t&#62; a b c d e f &#60;/t&#62;; &#60;t&#62;1234a&#60;/t&#62;; &#60;t&#62;c1234&#60;/t&#62;; &#60;/out&#62;</code></details> |
| type-0114 | ✅ | ✅ | ✅ | ✅ |  |
| type-0115 | ✅ | ✅ | ✅ | ✅ |  |
| type-0116 | ✅ | ✅ | ✅ | ✅ |  |
| type-0117 | ✅ | ✅ | ✅ | ✅ |  |
| type-0118 | ✅ | ✅ | ✅ | ✅ |  |
| type-0119 | ✅ | ✅ | ✅ | ✅ |  |
| type-0120 | ✅ | ✅ | ✅ | ✅ |  |
| type-0121 | ✅ | ✅ | ✅ | ✅ |  |
| type-0122 | ✅ | ✅ | ✅ | ✅ |  |
| type-0123 | ✅ | ✅ | ✅ | ✅ |  |
| type-0124 | ✅ | ✅ | ✅ | ✅ |  |
| type-0125 | ✅ | ✅ | ✅ | ✅ |  |
| type-0126 | ✅ | ✅ | ✅ | ✅ |  |
| type-0127 | ✅ | ✅ | ✅ | ✅ |  |
| type-0128 | ✅ | ✅ | ✅ | ✅ |  |
| type-0129 | ✅ | ✅ | ✅ | ✅ |  |
| type-0130 | ✅ | ✅ | ✅ | ✅ |  |
| type-0131 | ✅ | ✅ | ✅ | ✅ |  |
| type-0132 | ✅ | ✅ | ✅ | ✅ |  |
| type-0133 | ✅ | ✅ | ✅ | ✅ |  |
| type-0134 | ✅ | ✅ | ✅ | ✅ |  |
| type-0135 | ✅ | ✅ | ✅ | ✅ |  |
| type-0136 | ✅ | ✅ | ✅ | ✅ |  |
| type-0137 | ✅ | ✅ | ✅ | ✅ |  |
| type-0138 | ✅ | ✅ | ✅ | ✅ |  |
| type-0139 | ✅ | ✅ | ✅ | ✅ |  |
| type-0140 | ✅ | ✅ | ✅ | ✅ |  |
| type-0141 | ✅ | ✅ | ✅ | ✅ |  |
| type-0142 | ✅ | ✅ | ✅ | ✅ |  |
| type-0143 | ✅ | ✅ | ✅ | ✅ |  |
| type-0144 | ✅ | ✅ | ✅ | ✅ |  |
| type-0150 | ✅ | ✅ | ✅ | ✅ |  |
| type-0151 | ✅ | ✅ | ✅ | ✅ |  |
| type-0152 | ✅ | ✅ | ✅ | ✅ |  |
| type-0153 | ✅ | ✅ | ✅ | ✅ |  |
| type-0154 | ✅ | ✅ | ✅ | ✅ |  |
| type-0155 | ✅ | ✅ | ✅ | ✅ |  |
| type-0156 | ✅ | ✅ | ✅ | ✅ |  |
| type-0157 | ✅ | ✅ | ✅ | ✅ |  |
| type-0158 | ✅ | ✅ | ✅ | ✅ |  |
| type-0159 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| type-0160 | ✅ | ✅ | ✅ | ✅ |  |
| type-0161 | ✅ | ✅ | ✅ | ✅ |  |
| type-0162 | ✅ | ✅ | ✅ | ✅ |  |
| type-0163 | ✅ | ✅ | ✅ | ✅ |  |
| type-0164 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPST0051 (XPST0051: anyType is not a known atomic type near "3 cast as xs:anyType" at line 12, column 38 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/type/type-0164.xsl, at character 11 of the select attribute). Saxon-HE: error XQST0052 (Unknown simple type xs:anyType).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: error XPST0051<br><b>Saxon-HE</b>: error XQST0052<br><b>Saxon-JS 2</b>: error XPST0080<br><b>Saxon-JS 2</b> ❌ expected XPST0051, got XPST0080: Static error in XPath on line 3 in type/type-0164.xsl {3 cast as xs:anyType}: Casting to xs:anyType is not possible (it's an abstract type)</details> |
| type-0165 | ✅ | ✅ | ✅ | ✅ |  |
| type-0166 | ✅ | ✅ | ✅ | ✅ |  |
| type-0167 | ✅ | ✅ | ✅ | ✅ |  |
| type-0168a | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| type-0168b | ✅ | ✅ | ✅ | ✅ |  |
| type-0169 | ✅ | ✅ | ✅ | ✅ |  |
| type-0170 | ✅ | ✅ | ✅ | ✅ |  |
| type-0171 | ✅ | ✅ | ✅ | ✅ |  |
| type-0172 | ✅ | ✅ | ✅ | ✅ |  |
| type-0173 | ✅ | ✅ | ✅ | ✅ |  |
| type-0174 | ✅ | ✅ | ✅ | ✅ |  |
| type-0175 | ✅ | ✅ | ✅ | ✅ |  |
| type-0201 | ✅ | ✅ | ✅ | ✅ |  |
| type-0202 | ✅ | ✅ | ✅ | ✅ |  |
| type-0203 | ✅ | ✅ | ✅ | ✅ |  |
| type-0301 | ✅ | ✅ | ✅ | ✅ |  |
| type-0302 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/type/type-0302.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/type/type/type-0302.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-0303 | ✅ | ✅ | ✅ | ✅ |  |
| type-0401 | ✅ | ✅ | ✅ | ✅ |  |
| type-0501 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "th=&#92;"100&#92;" valign=&#92;"top&#92;"&#62;i&#60;/td&#62;&#60;td&#62; TITLE: Number, the Language of Science&#60;br/&#62; CATEGORY: (S) &#60;/td&#62;&#60;/tr&#62;&#60;tr&#62;&#60;td width=&#92;"100&#92;" valign=&#92;"top&#92;"&#62;ii&#60;/td&#62;&#60;td&#62; TITLE: Langua", Saxon-JS 2 "th=&#92;"100&#92;" valign=&#92;"top&#92;"&#62;i&#60;/td&#62;&#60;td&#62; TITLE: Language &#38;amp; the Science of Number&#60;br/&#62; CATEGORY: (S) &#60;/td&#62;&#60;/tr&#62;&#60;tr&#62;&#60;td width=&#92;"100&#92;" valign=&#92;"top&#92;"&#62;ii&#60;/td&#62;&#60;td&#62; TITLE: N"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;html&#62;&#60;head&#62;&#60;title&#62;Untitled&#60;/title&#62;&#60;/head&#62;&#60;body leftmargin="100"&#62;&#60;h2&#62;This week's top author is Bonner&#60;/h2&#62;&#60;p&#62;We stock the following 2 books by this author:&#60;/p&#62;&#60;ul&#62;&#60;li&#62;Evolution of Complexity in Animal Culture&#60;/li&#62;&#60;li&#62;Patterns of Crime in Animal Culture&#60;/li&#62;&#60;/ul&#62;&#60;p&#62;This author has written books in th…</code><br><b>Saxon-JS 2</b>: result <code>&#60;html&#62;&#60;head&#62;&#60;title&#62;Untitled&#60;/title&#62;&#60;/head&#62;&#60;body leftmargin="100"&#62;&#60;h2&#62;This week's top author is Bonner&#60;/h2&#62;&#60;p&#62;We stock the following 2 books by this author:&#60;/p&#62;&#60;ul&#62;&#60;li&#62;Evolution of Complexity in Animal Culture&#60;/li&#62;&#60;li&#62;Patterns of Crime in Animal Culture&#60;/li&#62;&#60;/ul&#62;&#60;p&#62;This author has written books in th…</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;html&#62;&#60;head&#62;&#60;title&#62;Untitled&#60;/title&#62;&#60;/head&#62;&#60;body leftmargin="100"&#62;&#60;h2&#62;This week's top author is Bonner&#60;/h2&#62;&#60;p&#62;We stock the following 2 books by this author:&#60;/p&#62;&#60;ul&#62;&#60;li&#62;Evolution of Complexity in Animal Culture&#60;/li&#62;&#60;li&#62;Patterns of Crime in Animal Culture&#60;/li&#62;&#60;/ul&#62;&#60;p&#62;This author has written &#124; …</details> |
