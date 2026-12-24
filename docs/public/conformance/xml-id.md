# xml:id conformance

[Conformance](index.md)

W3C xml:id Test Suite. Processors: exemplar 0.5.0, JDK 21.0.13.1.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Category | Tests | exemplar 0.5.0 | JDK 21.0.13.1 |
| --- | ---: | ---: | ---: |
| [All tests](#all-tests) | 13 | 92.3% ✅ · 7.7% ⚪ | 15.4% ✅ · 84.6% ⚪ |

## Claimed features

A failure counts as unsupported (⚪) when the test declares a dependency its processor does not claim here. The last column but one lists the claims not yet checked against the vendor's documentation.

| Processor | Claims | Does not claim | Unconfirmed | Source |
| --- | --- | --- | --- | --- |
| exemplar | xml:id, xml11 | schema (exemplar is not schema-aware) | – | exemplar's own documentation of what it supports |
| JDK | schema, xml11 | xml:id (The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas) | – | https://docs.oracle.com/en/java/javase/21/docs/api/java.xml/module-summary.html |

## exemplar and JDK

Both gave an output for 13 tests: 2 identical, 11 that differ.

| Status | Tests | Meaning |
| --- | --- | --- |
| triage | 0 | exemplar does not pass, and the difference is not listed: to look into |
| known | 0 | listed in `known-differences.json` with its reason |
| listed | 0 | exemplar fails the test as `expected-failures.json` lists |
| unsupported | 1 | the test needs a feature exemplar does not claim |
| suite | 10 | the suite requires exemplar's result, and the reference does not pass |
| allowed | 0 | both pass: the suite allows either result |

## All tests

### All tests: normalize

exemplar: 3 ✅ · 0 ❌ · 0 ⚪<br>JDK: 0 ✅ · 0 ❌ · 3 ⚪

3 tests, 3 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| normal&#95;001 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;te st&#93;, xml:id error reported. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;te st&#93;, xml:id error reported<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;te st&#93;</details> |
| normal&#95;002 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;anid&#93;. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;anid&#93;<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;anid&#93;</details> |
| normal&#95;003 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91; p2&#93;, xml:id error reported. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91; p2&#93;, xml:id error reported<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91; p2&#93;</details> |

### All tests: undeclared

exemplar: 1 ✅ · 0 ❌ · 0 ⚪<br>JDK: 0 ✅ · 0 ❌ · 1 ⚪

1 tests, 1 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| undecl&#95;001 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;test&#93;. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;test&#93;<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;test&#93;</details> |

### All tests: declared

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>JDK: 2 ✅ · 0 ❌ · 0 ⚪

2 tests, all outputs identical.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| declar&#95;001 | ✅ | ✅ |  |
| declar&#95;002 | ✅ | ✅ |  |

### All tests: error

exemplar: 3 ✅ · 0 ❌ · 1 ⚪<br>JDK: 0 ✅ · 0 ❌ · 4 ⚪

4 tests, 4 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| baddcl&#95;001 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;id&#93;, xml:id error reported. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;id&#93;, xml:id error reported<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;id&#93;</details> |
| dupdup&#95;001 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;dup, dup&#93;, xml:id error reported. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;dup, dup&#93;, xml:id error reported<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;dup, dup&#93;</details> |
| baddcl&#95;002 | ⚪ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: IDs &#91;id&#93;. JDK: IDs &#91;&#93;.<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs schema: exemplar is not schema-aware<br><b>exemplar</b>: IDs &#91;id&#93;<br><b>JDK</b>: IDs &#91;&#93;<br><b>exemplar</b> ⚪ needs schema: exemplar is not schema-aware. reported no xml:id error<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;id&#93;</details> |
| dupdup&#95;002 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;id1, id1&#93;, xml:id error reported. JDK: IDs &#91;id1&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;id1, id1&#93;, xml:id error reported<br><b>JDK</b>: IDs &#91;id1&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;id1, id1&#93;</details> |

### All tests: chars

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>JDK: 0 ✅ · 0 ❌ · 2 ⚪

2 tests, 2 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| okchar&#95;001 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;anid&#93;. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;anid&#93;<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;anid&#93;</details> |
| okchar&#95;002 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;idⰀok&#93;. JDK: IDs &#91;&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;idⰀok&#93;<br><b>JDK</b>: IDs &#91;&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;idⰀok&#93;</details> |

### All tests: xref

exemplar: 1 ✅ · 0 ❌ · 0 ⚪<br>JDK: 0 ✅ · 0 ❌ · 1 ⚪

1 tests, 1 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| xref&#95;&#95;&#95;001 | ✅ | ⚪ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: IDs &#91;id1, id2&#93;. JDK: IDs &#91;id1&#93;.<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: IDs &#91;id1, id2&#93;<br><b>JDK</b>: IDs &#91;id1&#93;<br><b>JDK</b> ⚪ needs xml:id: The JDK's parser does not implement the xml:id recommendation; it finds IDs through DTDs and schemas. expected the IDs &#91;id1, id2&#93;</details> |
