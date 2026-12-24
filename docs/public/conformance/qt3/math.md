# XPath conformance: Math functions

[Conformance](../index.md) › [XPath](../qt3.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [math-acos](#math-acos) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-asin](#math-asin) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-atan](#math-atan) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-atan2](#math-atan2) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-cos](#math-cos) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-exp](#math-exp) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-exp10](#math-exp10) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-log](#math-log) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-log10](#math-log10) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 66.7% ✅ · 33.3% ❌ |
| [math-pi](#math-pi) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 80.0% ✅ · 20.0% ❌ |
| [math-pow](#math-pow) | 34 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-sin](#math-sin) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-sqrt](#math-sqrt) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-tan](#math-tan) | 11 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 149 | 100% ✅ | 100% ✅ | 100% ✅ | 97.3% ✅ · 2.7% ❌ |

## math-acos

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-acos-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-acos-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| math-acos-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| math-acos-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-acos-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| math-acos-006 | ✅ | ✅ | ✅ | ✅ |  |
| math-acos-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-acos-008 | ✅ | ✅ | ✅ | ✅ |  |
| math-acos-009 | ✅ | ✅ | ✅ | ✅ |  |

## math-asin

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-asin-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-asin-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-asin-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-asin-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| math-asin-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.5707963267948966e0", Saxon-JS 2 "-1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>-1.5707963267948966</code></details> |
| math-asin-006 | ✅ | ✅ | ✅ | ✅ |  |
| math-asin-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-asin-08 | ✅ | ✅ | ✅ | ✅ |  |
| math-asin-09 | ✅ | ✅ | ✅ | ✅ |  |

## math-atan

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-atan-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-atan-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-atan-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-atan-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.853981633974483e-1", Saxon-JS 2 "0.7853981633974483"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.853981633974483e-1</code><br><b>Saxon-JS 2</b>: result <code>0.7853981633974483</code></details> |
| math-atan-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-7.853981633974483e-1", Saxon-JS 2 "-0.7853981633974483"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-7.853981633974483e-1</code><br><b>Saxon-JS 2</b>: result <code>-0.7853981633974483</code></details> |
| math-atan-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-7.853981633974483e-1", Saxon-JS 2 "-0.7853981633974483"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-7.853981633974483e-1</code><br><b>Saxon-JS 2</b>: result <code>-0.7853981633974483</code></details> |
| math-atan-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-atan-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| math-atan-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.5707963267948966e0", Saxon-JS 2 "-1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>-1.5707963267948966</code></details> |

## math-atan2

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

10 tests, 10 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-atan2-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-atan2-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-atan2-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| math-atan2-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-3.141592653589793e0", Saxon-JS 2 "-3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>-3.141592653589793</code></details> |
| math-atan2-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.5707963267948966e0", Saxon-JS 2 "-1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>-1.5707963267948966</code></details> |
| math-atan2-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| math-atan2-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-3.141592653589793e0", Saxon-JS 2 "-3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>-3.141592653589793</code></details> |
| math-atan2-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| math-atan2-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-atan2-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |

## math-cos

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-cos-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-cos-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-cos-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-cos-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.123233995736766e-17", Saxon-JS 2 "6.123233995736766E-17"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.123233995736766e-17</code><br><b>Saxon-JS 2</b>: result <code>6.123233995736766E-17</code></details> |
| math-cos-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.123233995736766e-17", Saxon-JS 2 "6.123233995736766E-17"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.123233995736766e-17</code><br><b>Saxon-JS 2</b>: result <code>6.123233995736766E-17</code></details> |
| math-cos-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e0", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e0</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| math-cos-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-cos-008 | ✅ | ✅ | ✅ | ✅ |  |
| math-cos-009 | ✅ | ✅ | ✅ | ✅ |  |

## math-exp

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-exp-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-exp-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-exp-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.718281828459045e0", Saxon-JS 2 "2.718281828459045"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.718281828459045e0</code><br><b>Saxon-JS 2</b>: result <code>2.718281828459045</code></details> |
| math-exp-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.38905609893065e0", Saxon-JS 2 "7.38905609893065"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.38905609893065e0</code><br><b>Saxon-JS 2</b>: result <code>7.38905609893065</code></details> |
| math-exp-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.6787944117144233e-1", Saxon-JS 2 "0.36787944117144233"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.6787944117144233e-1</code><br><b>Saxon-JS 2</b>: result <code>0.36787944117144233</code></details> |
| math-exp-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.3140692632779267e1", Saxon-JS 2 "23.140692632779267"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.3140692632779267e1</code><br><b>Saxon-JS 2</b>: result <code>23.140692632779267</code></details> |
| math-exp-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-exp-008 | ✅ | ✅ | ✅ | ✅ |  |
| math-exp-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |

## math-exp10

exemplar: 8 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 8 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 8 ✅ · 0 ❌ · 0 ⚪

8 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-exp10-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-exp10-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-exp10-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e1", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e1</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| math-exp10-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.1622776601683795e0", Saxon-JS 2 "3.1622776601683795"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.1622776601683795e0</code><br><b>Saxon-JS 2</b>: result <code>3.1622776601683795</code></details> |
| math-exp10-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e-1", Saxon-JS 2 "0.1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e-1</code><br><b>Saxon-JS 2</b>: result <code>0.1</code></details> |
| math-exp10-006 | ✅ | ✅ | ✅ | ✅ |  |
| math-exp10-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-exp10-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |

## math-log

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-log-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-log-002 | ✅ | ✅ | ✅ | ✅ |  |
| math-log-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-log-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.907755278982137e0", Saxon-JS 2 "-6.907755278982137"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.907755278982137e0</code><br><b>Saxon-JS 2</b>: result <code>-6.907755278982137</code></details> |
| math-log-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.931471805599453e-1", Saxon-JS 2 "0.6931471805599453"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.931471805599453e-1</code><br><b>Saxon-JS 2</b>: result <code>0.6931471805599453</code></details> |
| math-log-006 | ✅ | ✅ | ✅ | ✅ |  |
| math-log-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-log-008 | ✅ | ✅ | ✅ | ✅ |  |
| math-log-009 | ✅ | ✅ | ✅ | ✅ |  |

## math-log10

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 6 ✅ · 3 ❌ · 0 ⚪

9 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-log10-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-log10-002 | ✅ | ✅ | ✅ | ✅ |  |
| math-log10-003 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "2.9999999999999996"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>2.9999999999999996</code></details> |
| math-log10-004 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-3.0e0", Saxon-JS 2 "-2.9999999999999996"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-3.0e0</code><br><b>Saxon-JS 2</b>: result <code>-2.9999999999999996</code></details> |
| math-log10-005 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.010299956639812e-1", Saxon-JS 2 "0.30102999566398114"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.010299956639812e-1</code><br><b>Saxon-JS 2</b>: result <code>0.30102999566398114</code></details> |
| math-log10-006 | ✅ | ✅ | ✅ | ✅ |  |
| math-log10-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-log10-008 | ✅ | ✅ | ✅ | ✅ |  |
| math-log10-009 | ✅ | ✅ | ✅ | ✅ |  |

## math-pi

exemplar: 5 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 5 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 5 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 1 ❌ · 0 ⚪

5 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-pi-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.283185307179586e0", Saxon-JS 2 "6.283185307179586"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.283185307179586e0</code><br><b>Saxon-JS 2</b>: result <code>6.283185307179586</code></details> |
| math-pi-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0471975511965976e0", Saxon-JS 2 "1.0471975511965976"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0471975511965976e0</code><br><b>Saxon-JS 2</b>: result <code>1.0471975511965976</code></details> |
| math-pi-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| math-pi-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| math-pi-005 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: math).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: math</details> |

## math-pow

exemplar: 34 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 34 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 34 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 34 ✅ · 0 ❌ · 0 ⚪

34 tests, 24 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-pow-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "8.0e0", Saxon-JS 2 "8"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>8.0e0</code><br><b>Saxon-JS 2</b>: result <code>8</code></details> |
| math-pow-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-8.0e0", Saxon-JS 2 "-8"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-8.0e0</code><br><b>Saxon-JS 2</b>: result <code>-8</code></details> |
| math-pow-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.25e-1", Saxon-JS 2 "-0.125"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.25e-1</code><br><b>Saxon-JS 2</b>: result <code>-0.125</code></details> |
| math-pow-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-pow-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-pow-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-pow-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-pow-014 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-015 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-016 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-017 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "4.0e0", Saxon-JS 2 "4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4.0e0</code><br><b>Saxon-JS 2</b>: result <code>4</code></details> |
| math-pow-019 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.0e0", Saxon-JS 2 "2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.0e0</code><br><b>Saxon-JS 2</b>: result <code>2</code></details> |
| math-pow-020 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-021 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-022 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-023 | ✅ | ✅ | ✅ | ✅ |  |
| math-pow-024 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-pow-025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-pow-026 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-pow-027 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-pow-028 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-029 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-030 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-031 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-032 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-pow-033 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.25e0", Saxon-JS 2 "6.25"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.25e0</code><br><b>Saxon-JS 2</b>: result <code>6.25</code></details> |
| math-pow-034 | ✅ | ✅ | ✅ | ✅ |  |

## math-sin

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-sin-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-sin-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-sin-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-sin-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| math-sin-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e0", Saxon-JS 2 "-1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e0</code><br><b>Saxon-JS 2</b>: result <code>-1</code></details> |
| math-sin-006 | ✅ | ✅ | ✅ | ✅ |  |
| math-sin-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-sin-008 | ✅ | ✅ | ✅ | ✅ |  |
| math-sin-009 | ✅ | ✅ | ✅ | ✅ |  |

## math-sqrt

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-sqrt-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-sqrt-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-sqrt-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-sqrt-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-sqrt-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| math-sqrt-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.4142135623730951e0", Saxon-JS 2 "1.4142135623730951"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.4142135623730951e0</code><br><b>Saxon-JS 2</b>: result <code>1.4142135623730951</code></details> |
| math-sqrt-007 | ✅ | ✅ | ✅ | ✅ |  |
| math-sqrt-008 | ✅ | ✅ | ✅ | ✅ |  |
| math-sqrt-010 | ✅ | ✅ | ✅ | ✅ |  |

## math-tan

exemplar: 11 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 11 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 11 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 11 ✅ · 0 ❌ · 0 ⚪

11 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-tan-001 | ✅ | ✅ | ✅ | ✅ |  |
| math-tan-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| math-tan-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| math-tan-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "9.999999999999999e-1", Saxon-JS 2 "0.9999999999999999"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>9.999999999999999e-1</code><br><b>Saxon-JS 2</b>: result <code>0.9999999999999999</code></details> |
| math-tan-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-9.999999999999999e-1", Saxon-JS 2 "-0.9999999999999999"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-9.999999999999999e-1</code><br><b>Saxon-JS 2</b>: result <code>-0.9999999999999999</code></details> |
| math-tan-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.1102230246251565e-16", Saxon-JS 2 "-1.1102230246251565E-16"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.1102230246251565e-16</code><br><b>Saxon-JS 2</b>: result <code>-1.1102230246251565E-16</code></details> |
| math-tan-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.1102230246251565e-16", Saxon-JS 2 "1.1102230246251565E-16"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.1102230246251565e-16</code><br><b>Saxon-JS 2</b>: result <code>1.1102230246251565E-16</code></details> |
| math-tan-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.2246467991473532e-16", Saxon-JS 2 "-1.2246467991473532E-16"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.2246467991473532e-16</code><br><b>Saxon-JS 2</b>: result <code>-1.2246467991473532E-16</code></details> |
| math-tan-009 | ✅ | ✅ | ✅ | ✅ |  |
| math-tan-010 | ✅ | ✅ | ✅ | ✅ |  |
| math-tan-011 | ✅ | ✅ | ✅ | ✅ |  |
