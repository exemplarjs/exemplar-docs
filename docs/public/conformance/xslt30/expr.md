# XSLT conformance: Expressions

[Conformance](../index.md) › [XSLT](../xslt30.md)

W3C XSLT 3.0 test suite. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [axes](#axes) | 202 | 100% ✅ | 100% ✅ | 100% ✅ | 99.5% ✅ · 0.5% ⚪ |
| [castable](#castable) | 9 | 77.8% ✅ · 22.2% ⚪ | 77.8% ✅ · 22.2% ⚪ | 77.8% ✅ · 22.2% ⚪ | 77.8% ✅ · 22.2% ⚪ |
| [data-manipulation](#data-manipulation) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [expression](#expression) | 105 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [for](#for) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [higher-order-functions](#higher-order-functions) | 76 | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 96.1% ✅ · 2.6% ❌ · 1.3% ⚪ |
| [math](#math) | 158 | 100% ✅ | 100% ✅ | 100% ✅ | 96.8% ✅ · 3.2% ❌ |
| [nodetest](#nodetest) | 38 | 7.9% ✅ · 92.1% ⚪ | 7.9% ✅ · 92.1% ⚪ | 7.9% ✅ · 92.1% ⚪ | 7.9% ✅ · 92.1% ⚪ |
| [path](#path) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [predicate](#predicate) | 57 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [treat-as](#treat-as) | 4 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [type-expr](#type-expr) | 4 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [type-functions](#type-functions) | 11 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [xpath-compat](#xpath-compat) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 77.8% ✅ · 22.2% ❌ |
| **All** | 724 | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 90.5% ✅ · 1.5% ❌ · 8.0% ⚪ |

## axes

exemplar: 202 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 202 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 202 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 201 ✅ · 0 ❌ · 1 ⚪

202 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| axes-001 | ✅ | ✅ | ✅ | ✅ |  |
| axes-002 | ✅ | ✅ | ✅ | ✅ |  |
| axes-003 | ✅ | ✅ | ✅ | ✅ |  |
| axes-004 | ✅ | ✅ | ✅ | ✅ |  |
| axes-005 | ✅ | ✅ | ✅ | ✅ |  |
| axes-006 | ✅ | ✅ | ✅ | ✅ |  |
| axes-007 | ✅ | ✅ | ✅ | ✅ |  |
| axes-008 | ✅ | ✅ | ✅ | ✅ |  |
| axes-009 | ✅ | ✅ | ✅ | ✅ |  |
| axes-010 | ✅ | ✅ | ✅ | ✅ |  |
| axes-011 | ✅ | ✅ | ✅ | ✅ |  |
| axes-012 | ✅ | ✅ | ✅ | ✅ |  |
| axes-013 | ✅ | ✅ | ✅ | ✅ |  |
| axes-014 | ✅ | ✅ | ✅ | ✅ |  |
| axes-015 | ✅ | ✅ | ✅ | ✅ |  |
| axes-016 | ✅ | ✅ | ✅ | ✅ |  |
| axes-017 | ✅ | ✅ | ✅ | ✅ |  |
| axes-018 | ✅ | ✅ | ✅ | ✅ |  |
| axes-019 | ✅ | ✅ | ✅ | ✅ |  |
| axes-020 | ✅ | ✅ | ✅ | ✅ |  |
| axes-021 | ✅ | ✅ | ✅ | ✅ |  |
| axes-022 | ✅ | ✅ | ✅ | ✅ |  |
| axes-023 | ✅ | ✅ | ✅ | ✅ |  |
| axes-024 | ✅ | ✅ | ✅ | ✅ |  |
| axes-025 | ✅ | ✅ | ✅ | ✅ |  |
| axes-026 | ✅ | ✅ | ✅ | ✅ |  |
| axes-027 | ✅ | ✅ | ✅ | ✅ |  |
| axes-028 | ✅ | ✅ | ✅ | ✅ |  |
| axes-029 | ✅ | ✅ | ✅ | ✅ |  |
| axes-030 | ✅ | ✅ | ✅ | ✅ |  |
| axes-031 | ✅ | ✅ | ✅ | ✅ |  |
| axes-032 | ✅ | ✅ | ✅ | ✅ |  |
| axes-033 | ✅ | ✅ | ✅ | ✅ |  |
| axes-034 | ✅ | ✅ | ✅ | ✅ |  |
| axes-035 | ✅ | ✅ | ✅ | ✅ |  |
| axes-036 | ✅ | ✅ | ✅ | ✅ |  |
| axes-037 | ✅ | ✅ | ✅ | ✅ |  |
| axes-038 | ✅ | ✅ | ✅ | ✅ |  |
| axes-039 | ✅ | ✅ | ✅ | ✅ |  |
| axes-040 | ✅ | ✅ | ✅ | ✅ |  |
| axes-041 | ✅ | ✅ | ✅ | ✅ |  |
| axes-042 | ✅ | ✅ | ✅ | ✅ |  |
| axes-043 | ✅ | ✅ | ✅ | ✅ |  |
| axes-044 | ✅ | ✅ | ✅ | ✅ |  |
| axes-045 | ✅ | ✅ | ✅ | ✅ |  |
| axes-046 | ✅ | ✅ | ✅ | ✅ |  |
| axes-047 | ✅ | ✅ | ✅ | ✅ |  |
| axes-048 | ✅ | ✅ | ✅ | ✅ |  |
| axes-049 | ✅ | ✅ | ✅ | ✅ |  |
| axes-050 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;foo xmlns:d=&#92;"http://www.kitsite.com/v1/Container/DefaultAttribute&#92;" xmlns:c=&#92;"http://www.kitsite.com/v1/Container/Attribute&#92;" c:x=&#92;"1&#92;" c:y=&#92;"2&#92;"/&#62;", Saxon-HE "&#60;foo xmlns:c=&#92;"http://www.kitsite.com/v1/Container/Attribute&#92;" xmlns:d=&#92;"http://www.kitsite.com/v1/Container/DefaultAttribute&#92;" c:x=&#92;"1&#92;" c:y=&#92;"2&#92;"/&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;foo xmlns:d="http://www.kitsite.com/v1/Container/DefaultAttribute" xmlns:c="http://www.kitsite.com/v1/Container/Attribute" c:x="1" c:y="2"/&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;foo xmlns:c="http://www.kitsite.com/v1/Container/Attribute" xmlns:d="http://www.kitsite.com/v1/Container/DefaultAttribute" c:x="1" c:y="2"/&#62;</code></details> |
| axes-051 | ✅ | ✅ | ✅ | ✅ |  |
| axes-052 | ✅ | ✅ | ✅ | ✅ |  |
| axes-053 | ✅ | ✅ | ✅ | ✅ |  |
| axes-054 | ✅ | ✅ | ✅ | ✅ |  |
| axes-055 | ✅ | ✅ | ✅ | ✅ |  |
| axes-056 | ✅ | ✅ | ✅ | ✅ |  |
| axes-057 | ✅ | ✅ | ✅ | ✅ |  |
| axes-058 | ✅ | ✅ | ✅ | ✅ |  |
| axes-059 | ✅ | ✅ | ✅ | ✅ |  |
| axes-060 | ✅ | ✅ | ✅ | ✅ |  |
| axes-061 | ✅ | ✅ | ✅ | ✅ |  |
| axes-062 | ✅ | ✅ | ✅ | ✅ |  |
| axes-063 | ✅ | ✅ | ✅ | ✅ |  |
| axes-064 | ✅ | ✅ | ✅ | ✅ |  |
| axes-065 | ✅ | ✅ | ✅ | ✅ |  |
| axes-066 | ✅ | ✅ | ✅ | ✅ |  |
| axes-067 | ✅ | ✅ | ✅ | ✅ |  |
| axes-068 | ✅ | ✅ | ✅ | ✅ |  |
| axes-069 | ✅ | ✅ | ✅ | ✅ |  |
| axes-070 | ✅ | ✅ | ✅ | ✅ |  |
| axes-071 | ✅ | ✅ | ✅ | ✅ |  |
| axes-072 | ✅ | ✅ | ✅ | ✅ |  |
| axes-073 | ✅ | ✅ | ✅ | ✅ |  |
| axes-074 | ✅ | ✅ | ✅ | ✅ |  |
| axes-075 | ✅ | ✅ | ✅ | ✅ |  |
| axes-076 | ✅ | ✅ | ✅ | ✅ |  |
| axes-077 | ✅ | ✅ | ✅ | ✅ |  |
| axes-078 | ✅ | ✅ | ✅ | ✅ |  |
| axes-079 | ✅ | ✅ | ✅ | ✅ |  |
| axes-080 | ✅ | ✅ | ✅ | ✅ |  |
| axes-081 | ✅ | ✅ | ✅ | ✅ |  |
| axes-082 | ✅ | ✅ | ✅ | ✅ |  |
| axes-083 | ✅ | ✅ | ✅ | ✅ |  |
| axes-084 | ✅ | ✅ | ✅ | ✅ |  |
| axes-085 | ✅ | ✅ | ✅ | ✅ |  |
| axes-086 | ✅ | ✅ | ✅ | ✅ |  |
| axes-087 | ✅ | ✅ | ✅ | ✅ |  |
| axes-088 | ✅ | ✅ | ✅ | ✅ |  |
| axes-089 | ✅ | ✅ | ✅ | ✅ |  |
| axes-090 | ✅ | ✅ | ✅ | ✅ |  |
| axes-091 | ✅ | ✅ | ✅ | ✅ |  |
| axes-092 | ✅ | ✅ | ✅ | ✅ |  |
| axes-093 | ✅ | ✅ | ✅ | ✅ |  |
| axes-094 | ✅ | ✅ | ✅ | ✅ |  |
| axes-095 | ✅ | ✅ | ✅ | ✅ |  |
| axes-096 | ✅ | ✅ | ✅ | ✅ |  |
| axes-097 | ✅ | ✅ | ✅ | ✅ |  |
| axes-098 | ✅ | ✅ | ✅ | ✅ |  |
| axes-099 | ✅ | ✅ | ✅ | ✅ |  |
| axes-100 | ✅ | ✅ | ✅ | ✅ |  |
| axes-101 | ✅ | ✅ | ✅ | ✅ |  |
| axes-102 | ✅ | ✅ | ✅ | ✅ |  |
| axes-103 | ✅ | ✅ | ✅ | ✅ |  |
| axes-104 | ✅ | ✅ | ✅ | ✅ |  |
| axes-105 | ✅ | ✅ | ✅ | ✅ |  |
| axes-106 | ✅ | ✅ | ✅ | ✅ |  |
| axes-107 | ✅ | ✅ | ✅ | ✅ |  |
| axes-108 | ✅ | ✅ | ✅ | ✅ |  |
| axes-109 | ✅ | ✅ | ✅ | ✅ |  |
| axes-110 | ✅ | ✅ | ✅ | ✅ |  |
| axes-111 | ✅ | ✅ | ✅ | ✅ |  |
| axes-112 | ✅ | ✅ | ✅ | ✅ |  |
| axes-113 | ✅ | ✅ | ✅ | ✅ |  |
| axes-114 | ✅ | ✅ | ✅ | ✅ |  |
| axes-115 | ✅ | ✅ | ✅ | ✅ |  |
| axes-116 | ✅ | ✅ | ✅ | ✅ |  |
| axes-117 | ✅ | ✅ | ✅ | ✅ |  |
| axes-118 | ✅ | ✅ | ✅ | ✅ |  |
| axes-119 | ✅ | ✅ | ✅ | ✅ |  |
| axes-120 | ✅ | ✅ | ✅ | ✅ |  |
| axes-121 | ✅ | ✅ | ✅ | ✅ |  |
| axes-122 | ✅ | ✅ | ✅ | ✅ |  |
| axes-123 | ✅ | ✅ | ✅ | ✅ |  |
| axes-124 | ✅ | ✅ | ✅ | ✅ |  |
| axes-125 | ✅ | ✅ | ✅ | ✅ |  |
| axes-126 | ✅ | ✅ | ✅ | ✅ |  |
| axes-127 | ✅ | ✅ | ✅ | ✅ |  |
| axes-128 | ✅ | ✅ | ✅ | ✅ |  |
| axes-129 | ✅ | ✅ | ✅ | ✅ |  |
| axes-130 | ✅ | ✅ | ✅ | ✅ |  |
| axes-131 | ✅ | ✅ | ✅ | ✅ |  |
| axes-132 | ✅ | ✅ | ✅ | ✅ |  |
| axes-133 | ✅ | ✅ | ✅ | ✅ |  |
| axes-134 | ✅ | ✅ | ✅ | ✅ |  |
| axes-135 | ✅ | ✅ | ✅ | ✅ |  |
| axes-136 | ✅ | ✅ | ✅ | ✅ |  |
| axes-137 | ✅ | ✅ | ✅ | ✅ |  |
| axes-138 | ✅ | ✅ | ✅ | ✅ |  |
| axes-139 | ✅ | ✅ | ✅ | ✅ |  |
| axes-140 | ✅ | ✅ | ✅ | ✅ |  |
| axes-141 | ✅ | ✅ | ✅ | ✅ |  |
| axes-142 | ✅ | ✅ | ✅ | ✅ |  |
| axes-143 | ✅ | ✅ | ✅ | ✅ |  |
| axes-144 | ✅ | ✅ | ✅ | ✅ |  |
| axes-145 | ✅ | ✅ | ✅ | ✅ |  |
| axes-146 | ✅ | ✅ | ✅ | ✅ |  |
| axes-147 | ✅ | ✅ | ✅ | ✅ |  |
| axes-148 | ✅ | ✅ | ✅ | ✅ |  |
| axes-149 | ✅ | ✅ | ✅ | ✅ |  |
| axes-150 | ✅ | ✅ | ✅ | ✅ |  |
| axes-151 | ✅ | ✅ | ✅ | ✅ |  |
| axes-152 | ✅ | ✅ | ✅ | ✅ |  |
| axes-153 | ✅ | ✅ | ✅ | ✅ |  |
| axes-154 | ✅ | ✅ | ✅ | ✅ |  |
| axes-155 | ✅ | ✅ | ✅ | ✅ |  |
| axes-156 | ✅ | ✅ | ✅ | ✅ |  |
| axes-157 | ✅ | ✅ | ✅ | ✅ |  |
| axes-158 | ✅ | ✅ | ✅ | ✅ |  |
| axes-159 | ✅ | ✅ | ✅ | ✅ |  |
| axes-160 | ✅ | ✅ | ✅ | ✅ |  |
| axes-161 | ✅ | ✅ | ✅ | ✅ |  |
| axes-162 | ✅ | ✅ | ✅ | ✅ |  |
| axes-163 | ✅ | ✅ | ✅ | ✅ |  |
| axes-164 | ✅ | ✅ | ✅ | ✅ |  |
| axes-165 | ✅ | ✅ | ✅ | ✅ |  |
| axes-166 | ✅ | ✅ | ✅ | ✅ |  |
| axes-167 | ✅ | ✅ | ✅ | ✅ |  |
| axes-168 | ✅ | ✅ | ✅ | ✅ |  |
| axes-169 | ✅ | ✅ | ✅ | ✅ |  |
| axes-170 | ✅ | ✅ | ✅ | ✅ |  |
| axes-171 | ✅ | ✅ | ✅ | ✅ |  |
| axes-172 | ✅ | ✅ | ✅ | ✅ |  |
| axes-173 | ✅ | ✅ | ✅ | ✅ |  |
| axes-174 | ✅ | ✅ | ✅ | ✅ |  |
| axes-175 | ✅ | ✅ | ✅ | ✅ |  |
| axes-176 | ✅ | ✅ | ✅ | ✅ |  |
| axes-177 | ✅ | ✅ | ✅ | ✅ |  |
| axes-178 | ✅ | ✅ | ✅ | ✅ |  |
| axes-179 | ✅ | ✅ | ✅ | ✅ |  |
| axes-180 | ✅ | ✅ | ✅ | ✅ |  |
| axes-181 | ✅ | ✅ | ✅ | ✅ |  |
| axes-182 | ✅ | ✅ | ✅ | ✅ |  |
| axes-183 | ✅ | ✅ | ✅ | ✅ |  |
| axes-184 | ✅ | ✅ | ✅ | ✅ |  |
| axes-185 | ✅ | ✅ | ✅ | ✅ |  |
| axes-186 | ✅ | ✅ | ✅ | ✅ |  |
| axes-187 | ✅ | ✅ | ✅ | ✅ |  |
| axes-188 | ✅ | ✅ | ✅ | ✅ |  |
| axes-189 | ✅ | ✅ | ✅ | ✅ |  |
| axes-190 | ✅ | ✅ | ✅ | ✅ |  |
| axes-191 | ✅ | ✅ | ✅ | ✅ |  |
| axes-192 | ✅ | ✅ | ✅ | ✅ |  |
| axes-193 | ✅ | ✅ | ✅ | ✅ |  |
| axes-194 | ✅ | ✅ | ✅ | ✅ |  |
| axes-195 | ✅ | ✅ | ✅ | ✅ |  |
| axes-196 | ✅ | ✅ | ✅ | ✅ |  |
| axes-197 | ✅ | ✅ | ✅ | ✅ |  |
| axes-198 | ✅ | ✅ | ✅ | ✅ |  |
| axes-199 | ✅ | ✅ | ✅ | ✅ |  |
| axes-200 | ✅ | ✅ | ✅ | ✅ |  |
| axes-201 | ✅ | ✅ | ✅ | ⚪ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "imore&#92;n Using idref():&#92;n &#91;2&#93;&#92;n BravoCharlie&#92;n End&#92;n &#60;/out&#62;", Saxon-JS 2 "imore&#92;n Using idref():&#92;n &#91;0&#93;&#92;n &#92;n End&#92;n &#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62; Using id(): Baltimore Using idref(): &#91;2&#93; BravoCharlie End &#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62; Using id(): Baltimore Using idref(): &#91;0&#93; End &#60;/out&#62;</code><br><b>Saxon-JS 2</b> ⚪ needs dtd: Saxon-JS's parser reads no DTD. xml: got &#60;out&#62; Using id(): Baltimore Using idref(): &#91;0&#93; End &#60;/out&#62; &#124; want &#60;out&#62; Using id(): Baltimore Using idref(): &#91;2&#93; BravoCharlie End &#60;/out&#62;</details> |
| axes-202 | ✅ | ✅ | ✅ | ✅ |  |

## castable

exemplar: 7 ✅ · 0 ❌ · 2 ⚪<br>exemplar (async): 7 ✅ · 0 ❌ · 2 ⚪<br>Saxon-HE: 7 ✅ · 0 ❌ · 2 ⚪<br>Saxon-JS 2: 7 ✅ · 0 ❌ · 2 ⚪

9 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| castable-001 | ✅ | ✅ | ✅ | ✅ |  |
| castable-002 | ✅ | ✅ | ✅ | ✅ |  |
| castable-003 | ✅ | ✅ | ✅ | ✅ |  |
| castable-004 | ✅ | ✅ | ✅ | ✅ |  |
| castable-005 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/castable/castable-005.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/castable/castable-005.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| castable-006 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/castable/castable-006.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/castable/castable-006.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| castable-007 | ✅ | ✅ | ✅ | ✅ |  |
| castable-008 | ✅ | ✅ | ✅ | ✅ |  |
| castable-009 | ✅ | ✅ | ✅ | ✅ |  |

## data-manipulation

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 28 ✅ · 0 ❌ · 0 ⚪

28 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| data-manipulation-001 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-002 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-003 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-004 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-005 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-006 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-007 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-008 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-009 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-010 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-011 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-012 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-013 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-014 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-015 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-016 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-017 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-018 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-019 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-020 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-021 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-022 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-023 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-024 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-025 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-026 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-027 | ✅ | ✅ | ✅ | ✅ |  |
| data-manipulation-028 | ✅ | ✅ | ✅ | ✅ |  |

## expression

exemplar: 105 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 105 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 105 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 105 ✅ · 0 ❌ · 0 ⚪

105 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| expression-0101 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0301 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0302 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0303 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0401 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0402 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0403 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0404 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0501 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0601 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0701 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0702 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0801 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0802 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;Result&#62;fredbill&#60;/Result&#62;", Saxon-HE "&#60;Result&#62;billfred&#60;/Result&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>&#60;Result&#62;fredbill&#60;/Result&#62;</code><br><b>Saxon-HE</b>: result <code>&#60;Result&#62;billfred&#60;/Result&#62;</code></details> |
| expression-0803 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0804 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0901 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0902 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0903 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0904 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0905 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0906 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0907 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0908 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0909 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;a/&#62;&#60;b&#62;1&#60;/b&#62;&#60;c&#62;2.333333333333333333&#60;/c&#62;&#60;d&#62;3&#60;/d&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;a/&#62;&#60;b&#62;1&#60;/b&#62;&#60;c&#62;2.33333333333333333333&#60;/c&#62;&#60;d&#62;3&#60;/d&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a/&#62;&#60;b&#62;1&#60;/b&#62;&#60;c&#62;2.333333333333333333&#60;/c&#62;&#60;d&#62;3&#60;/d&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a/&#62;&#60;b&#62;1&#60;/b&#62;&#60;c&#62;2.33333333333333333333&#60;/c&#62;&#60;d&#62;3&#60;/d&#62;&#60;/out&#62;</code></details> |
| expression-0910 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0911 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0912 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0913 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0914 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0915 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0916 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0917 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0918 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0919 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0920 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0921 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0922 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;r4&#62;1, 2, 3, 5&#60;/r4&#62;&#92;n &#60;r1&#62;2, 3, 4, 5&#60;/r1&#62;&#92;n &#60;r0&#62;1, 2, 3, 4, 5&#60;/r0&#62;&#92;n &#60;r9&#62;1, 2, 3, 4, 5&#60;/r9&#62;&#92;n&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#92;n &#60;r4&#62;1, 2, 3, 5&#60;/r4&#62;&#92;n &#60;r1&#62;2, 3, 4, 5&#60;/r1&#62;&#92;n &#60;r0&#62;1, 2, 3, 4, 5&#60;/r0&#62;&#92;n &#60;r9&#62;1, 2, 3, 4, 5&#60;/r9&#62;&#92;n&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;r4&#62;1, 2, 3, 5&#60;/r4&#62; &#60;r1&#62;2, 3, 4, 5&#60;/r1&#62; &#60;r0&#62;1, 2, 3, 4, 5&#60;/r0&#62; &#60;r9&#62;1, 2, 3, 4, 5&#60;/r9&#62; &#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;r4&#62;1, 2, 3, 5&#60;/r4&#62; &#60;r1&#62;2, 3, 4, 5&#60;/r1&#62; &#60;r0&#62;1, 2, 3, 4, 5&#60;/r0&#62; &#60;r9&#62;1, 2, 3, 4, 5&#60;/r9&#62; &#60;/out&#62;</code></details> |
| expression-0923 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;r1&#62;1, 2, 3, 4, 4.5, 5&#60;/r1&#62;&#92;n &#60;r2&#62;1, 1.5, 2, 3, 4, 5&#60;/r2&#62;&#92;n &#60;r3&#62;0.5, 1, 2, 3, 4, 5&#60;/r3&#62;&#92;n &#60;r4&#62;1, 2, 3, 4, 5, 9.5, 10.5, 11.5&#60;/r4&#62;&#92;n &#60;r5&#62;9.5, 10.5, 11.5,", Saxon-HE "&#60;out&#62;&#92;n &#60;r1&#62;1, 2, 3, 4, 4.5, 5&#60;/r1&#62;&#92;n &#60;r2&#62;1, 1.5, 2, 3, 4, 5&#60;/r2&#62;&#92;n &#60;r3&#62;0.5, 1, 2, 3, 4, 5&#60;/r3&#62;&#92;n &#60;r4&#62;1, 2, 3, 4, 5, 9.5, 10.5, 11.5&#60;/r4&#62;&#92;n &#60;r5&#62;9.5, 10.5, "<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;r1&#62;1, 2, 3, 4, 4.5, 5&#60;/r1&#62; &#60;r2&#62;1, 1.5, 2, 3, 4, 5&#60;/r2&#62; &#60;r3&#62;0.5, 1, 2, 3, 4, 5&#60;/r3&#62; &#60;r4&#62;1, 2, 3, 4, 5, 9.5, 10.5, 11.5&#60;/r4&#62; &#60;r5&#62;9.5, 10.5, 11.5, 1, 2, 3, 4, 5&#60;/r5&#62; &#60;r6&#62;1, 2, 3, 4, 5&#60;/r6&#62; &#60;r7&#62;1, 2, 3, 4, 5&#60;/r7&#62; &#60;r8&#62;1, 2, 3, 4, 5&#60;/r8&#62; &#60;r9&#62;1, 2, 3, 4, 5&#60;/r9&#62; &#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;r1&#62;1, 2, 3, 4, 4.5, 5&#60;/r1&#62; &#60;r2&#62;1, 1.5, 2, 3, 4, 5&#60;/r2&#62; &#60;r3&#62;0.5, 1, 2, 3, 4, 5&#60;/r3&#62; &#60;r4&#62;1, 2, 3, 4, 5, 9.5, 10.5, 11.5&#60;/r4&#62; &#60;r5&#62;9.5, 10.5, 11.5, 1, 2, 3, 4, 5&#60;/r5&#62; &#60;r6&#62;1, 2, 3, 4, 5&#60;/r6&#62; &#60;r7&#62;1, 2, 3, 4, 5&#60;/r7&#62; &#60;r8&#62;1, 2, 3, 4, 5&#60;/r8&#62; &#60;r9&#62;1, 2, 3, 4, 5&#60;/r9&#62; &#60;/out&#62;</code></details> |
| expression-0924 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;r1&#62;2, 3&#60;/r1&#62;&#92;n &#60;r2&#62;1, 2&#60;/r2&#62;&#92;n &#60;r3&#62;1&#60;/r3&#62;&#92;n &#60;r4&#62;2, 3, 4, 5&#60;/r4&#62;&#92;n &#60;r5&#62;5&#60;/r5&#62;&#92;n &#60;r6&#62;1, 2, 3, 4, 5&#60;/r6&#62;&#92;n &#60;r7/&#62;&#92;n&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#92;n &#60;r1&#62;2, 3&#60;/r1&#62;&#92;n &#60;r2&#62;1, 2&#60;/r2&#62;&#92;n &#60;r3&#62;1&#60;/r3&#62;&#92;n &#60;r4&#62;2, 3, 4, 5&#60;/r4&#62;&#92;n &#60;r5&#62;5&#60;/r5&#62;&#92;n &#60;r6&#62;1, 2, 3, 4, 5&#60;/r6&#62;&#92;n &#60;r7/&#62;&#92;n&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;r1&#62;2, 3&#60;/r1&#62; &#60;r2&#62;1, 2&#60;/r2&#62; &#60;r3&#62;1&#60;/r3&#62; &#60;r4&#62;2, 3, 4, 5&#60;/r4&#62; &#60;r5&#62;5&#60;/r5&#62; &#60;r6&#62;1, 2, 3, 4, 5&#60;/r6&#62; &#60;r7/&#62; &#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;r1&#62;2, 3&#60;/r1&#62; &#60;r2&#62;1, 2&#60;/r2&#62; &#60;r3&#62;1&#60;/r3&#62; &#60;r4&#62;2, 3, 4, 5&#60;/r4&#62; &#60;r5&#62;5&#60;/r5&#62; &#60;r6&#62;1, 2, 3, 4, 5&#60;/r6&#62; &#60;r7/&#62; &#60;/out&#62;</code></details> |
| expression-0925 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;out&#62;&#92;n &#60;r1&#62;5, 6&#60;/r1&#62;&#92;n &#60;r2&#62;4, 7&#60;/r2&#62;&#92;n &#60;r3/&#62;&#92;n &#60;r4&#62;2&#60;/r4&#62;&#92;n &#60;r5&#62;5&#60;/r5&#62;&#92;n&#60;/out&#62;", Saxon-HE "&#60;out&#62;&#92;n &#60;r1&#62;5, 6&#60;/r1&#62;&#92;n &#60;r2&#62;4, 7&#60;/r2&#62;&#92;n &#60;r3/&#62;&#92;n &#60;r4&#62;2&#60;/r4&#62;&#92;n &#60;r5&#62;5&#60;/r5&#62;&#92;n&#60;/out&#62;"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;out&#62; &#60;r1&#62;5, 6&#60;/r1&#62; &#60;r2&#62;4, 7&#60;/r2&#62; &#60;r3/&#62; &#60;r4&#62;2&#60;/r4&#62; &#60;r5&#62;5&#60;/r5&#62; &#60;/out&#62;</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;out&#62; &#60;r1&#62;5, 6&#60;/r1&#62; &#60;r2&#62;4, 7&#60;/r2&#62; &#60;r3/&#62; &#60;r4&#62;2&#60;/r4&#62; &#60;r5&#62;5&#60;/r5&#62; &#60;/out&#62;</code></details> |
| expression-0926 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0927 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0928 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0929 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0930 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0931 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0932 | ✅ | ✅ | ✅ | ✅ |  |
| expression-0933 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1001 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1101 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1102 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1103 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1104 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1201 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1301 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1401 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1501 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1601 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1701 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1702 | ✅ | ✅ | ✅ | ✅ |  |
| expression-1801 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2001 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2101 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2201 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2202 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2203 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2301 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2302 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2401 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2402 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2501 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2601 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2701 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2702 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2801 | ✅ | ✅ | ✅ | ✅ |  |
| expression-2901 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3001 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3101 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3201 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3301 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3302 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3401 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3501 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3601 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3701 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3801 | ✅ | ✅ | ✅ | ✅ |  |
| expression-3901 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4001 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4101 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4201 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4202 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4203 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4204 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4205 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4206 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4207 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4208 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4209 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4210 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4301 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4302 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4303 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4401 | ✅ | ✅ | ✅ | ✅ |  |
| expression-4402 | ✅ | ✅ | ✅ | ✅ |  |

## for

exemplar: 4 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 0 ❌ · 0 ⚪

4 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| for-001 | ✅ | ✅ | ✅ | ✅ |  |
| for-002 | ✅ | ✅ | ✅ | ✅ |  |
| for-003 | ✅ | ✅ | ✅ | ✅ |  |
| for-004 | ✅ | ✅ | ✅ | ✅ |  |

## higher-order-functions

exemplar: 75 ✅ · 0 ❌ · 1 ⚪<br>exemplar (async): 75 ✅ · 0 ❌ · 1 ⚪<br>Saxon-HE: 75 ✅ · 0 ❌ · 1 ⚪<br>Saxon-JS 2: 73 ✅ · 2 ❌ · 1 ⚪

76 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| higher-order-functions-001 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-002 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-003 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-004 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-005 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-006 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-007 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/higher-order-functions/higher-order-functions-007.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 12, column 5 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/higher-order-functions/higher-order-functions-007.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| higher-order-functions-008 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-009 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-010 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-011 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-012 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-013 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-014 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-015 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-016 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-017 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-018 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-019 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-020 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-021 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-022 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-023 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-024 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-025 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-026 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-027 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-028 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-029 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-030 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-031 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-032 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-033 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-034 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "tp://local/&#92;"&#62;false false true true true false false false&#60;/out&#62;", Saxon-JS 2 "tp://local/&#92;"&#62;false false true true true true true true&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out xmlns:local="http://local/"&#62;false false true true true false false false&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:local="http://local/"&#62;false false true true true true true true&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out xmlns:local="http://local/"&#62;false false true true true true true true&#60;/out&#62; &#124; want &#60;out xmlns:local="http://local/"&#62;false false true true true false false false&#60;/out&#62;</details> |
| higher-order-functions-035 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-036 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-037 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-038 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-039 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-040 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-041 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-042 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-043 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-044 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-045 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-046 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-047 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-048 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-049 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-050 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-051 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-052 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-053 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-054 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-055 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-056 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-057 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-058 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-059 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-060 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-061 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-062 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-063 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-064 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-065 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-066 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPTY0004 (XPTY0004: Argument 1 of the anonymous function must be xs:float, but was given a value of type xs:double at line 24, column 13 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/higher-order-functions/higher-order-functions-066.xsl, at character 91 of the select attribute). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPTY0004<br><b>Saxon-JS 2</b>: result <code>&#60;out xmlns:local="http://local/"&#62;123.456&#126;123&#126;124.456&#126;123.46&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ expected error XPTY0004, got a result</details> |
| higher-order-functions-067 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> The same result, written differently: the order of attributes or declarations. exemplar "&#60;svrl:schematron-output xmlns:svrl=&#92;"http://purl.oclc.org/dsdl/svrl&#92;" xmlns:iso=&#92;"http://purl.oclc.org/dsdl/schematron&#92;" xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;"", Saxon-HE "&#60;svrl:schematron-output xmlns:iso=&#92;"http://purl.oclc.org/dsdl/schematron&#92;" xmlns:svrl=&#92;"http://purl.oclc.org/dsdl/svrl&#92;" xmlns:xs=&#92;"http://www.w3.org/2001/XMLSchema&#92;""<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;svrl:schematron-output xmlns:svrl="http://purl.oclc.org/dsdl/svrl" xmlns:iso="http://purl.oclc.org/dsdl/schematron" xmlns:xs="http://www.w3.org/2001/XMLSchema" title="" schemaVersion=""&#62;&#60;svrl:active-pattern document="hof-300.xml" id="er" name="er"/&#62;&#60;svrl:fired-rule context="/tournament"/&#62;&#60;svrl:acti…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;svrl:schematron-output xmlns:iso="http://purl.oclc.org/dsdl/schematron" xmlns:svrl="http://purl.oclc.org/dsdl/svrl" xmlns:xs="http://www.w3.org/2001/XMLSchema" title="" schemaVersion=""&#62;&#60;svrl:active-pattern document="hof-300.xml" id="er" name="er"/&#62;&#60;svrl:fired-rule context="/tournament"/&#62;&#60;svrl:acti…</code></details> |
| higher-order-functions-068 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-069 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-070 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-071 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-072 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-073 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-074 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-075 | ✅ | ✅ | ✅ | ✅ |  |
| higher-order-functions-076 | ✅ | ✅ | ✅ | ✅ |  |

## math

exemplar: 158 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 158 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 158 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 153 ✅ · 5 ❌ · 0 ⚪

159 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| math-0101 | ✅ | ✅ | ✅ | ✅ |  |
| math-0102 | ✅ | ✅ | ✅ | ✅ |  |
| math-0103 | ✅ | ✅ | ✅ | ✅ |  |
| math-0104 | ✅ | ✅ | ✅ | ✅ |  |
| math-0105 | ✅ | ✅ | ✅ | ✅ |  |
| math-0106 | ✅ | ✅ | ✅ | ✅ |  |
| math-0107 | ✅ | ✅ | ✅ | ✅ |  |
| math-0201 | ✅ | ✅ | ✅ | ✅ |  |
| math-0202 | ✅ | ✅ | ✅ | ✅ |  |
| math-0301 | ✅ | ✅ | ✅ | ✅ |  |
| math-0401 | ✅ | ✅ | ✅ | ✅ |  |
| math-0501 | ✅ | ✅ | ✅ | ✅ |  |
| math-0601 | ✅ | ✅ | ✅ | ✅ |  |
| math-0701 | ✅ | ✅ | ✅ | ✅ |  |
| math-0801 | ✅ | ✅ | ✅ | ✅ |  |
| math-0901 | ✅ | ✅ | ✅ | ✅ |  |
| math-1001 | ✅ | ✅ | ✅ | ✅ |  |
| math-1002 | ✅ | ✅ | ✅ | ✅ |  |
| math-1003 | ✅ | ✅ | ✅ | ✅ |  |
| math-1004 | ✅ | ✅ | ✅ | ✅ |  |
| math-1005 | ✅ | ✅ | ✅ | ✅ |  |
| math-1101 | ✅ | ✅ | ✅ | ✅ |  |
| math-1201 | ✅ | ✅ | ✅ | ✅ |  |
| math-1301 | ✅ | ✅ | ✅ | ✅ |  |
| math-1401 | ✅ | ✅ | ✅ | ✅ |  |
| math-1501 | ✅ | ✅ | ✅ | ✅ |  |
| math-1502 | ✅ | ✅ | ✅ | ✅ |  |
| math-1503 | ✅ | ✅ | ✅ | ✅ |  |
| math-1504 | ✅ | ✅ | ✅ | ✅ |  |
| math-1505 | ✅ | ✅ | ✅ | ✅ |  |
| math-1506 | ✅ | ✅ | ✅ | ✅ |  |
| math-1507 | ✅ | ✅ | ✅ | ✅ |  |
| math-1508 | ✅ | ✅ | ✅ | ✅ |  |
| math-1509 | ✅ | ✅ | ✅ | ✅ |  |
| math-1510 | ✅ | ✅ | ✅ | ✅ |  |
| math-1511 | ✅ | ✅ | ✅ | ✅ |  |
| math-1512 | ✅ | ✅ | ✅ | ✅ |  |
| math-1513 | ✅ | ✅ | ✅ | ✅ |  |
| math-1514 | ✅ | ✅ | ✅ | ✅ |  |
| math-1515 | ✅ | ✅ | ✅ | ✅ |  |
| math-1516 | ✅ | ✅ | ✅ | ✅ |  |
| math-1517 | ✅ | ✅ | ✅ | ✅ |  |
| math-1518 | ✅ | ✅ | ✅ | ✅ |  |
| math-1519 | ✅ | ✅ | ✅ | ✅ |  |
| math-1601 | ✅ | ✅ | ✅ | ✅ |  |
| math-1701 | ✅ | ✅ | ✅ | ✅ |  |
| math-1801 | ✅ | ✅ | ✅ | ✅ |  |
| math-1901 | ✅ | ✅ | ✅ | ✅ |  |
| math-1902 | ✅ | ✅ | ✅ | ✅ |  |
| math-1903 | ✅ | ✅ | ✅ | ✅ |  |
| math-1904 | ✅ | ✅ | ✅ | ✅ |  |
| math-1905 | ✅ | ✅ | ✅ | ✅ |  |
| math-1906 | ✅ | ✅ | ✅ | ✅ |  |
| math-1907 | ✅ | ✅ | ✅ | ✅ |  |
| math-1908 | ✅ | ✅ | ✅ | ✅ |  |
| math-1909 | ✅ | ✅ | ✅ | ✅ |  |
| math-1910 | ✅ | ✅ | ✅ | ✅ |  |
| math-1911 | ✅ | ✅ | ✅ | ✅ |  |
| math-1912 | ✅ | ✅ | ✅ | ✅ |  |
| math-1913 | ✅ | ✅ | ✅ | ✅ |  |
| math-1914 | ✅ | ✅ | ✅ | ✅ |  |
| math-1915 | ✅ | ✅ | ✅ | ✅ |  |
| math-1916 | ✅ | ✅ | ✅ | ✅ |  |
| math-1917 | ✅ | ✅ | ✅ | ✅ |  |
| math-2001 | ✅ | ✅ | ✅ | ✅ |  |
| math-2002 | ✅ | ✅ | ✅ | ✅ |  |
| math-2003 | ✅ | ✅ | ✅ | ✅ |  |
| math-2004 | ✅ | ✅ | ✅ | ✅ |  |
| math-2005 | ✅ | ✅ | ✅ | ✅ |  |
| math-2006 | ✅ | ✅ | ✅ | ✅ |  |
| math-2007 | ✅ | ✅ | ✅ | ✅ |  |
| math-2008 | ✅ | ✅ | ✅ | ✅ |  |
| math-2009 | ✅ | ✅ | ✅ | ✅ |  |
| math-2010 | ✅ | ✅ | ✅ | ✅ |  |
| math-2011 | ✅ | ✅ | ✅ | ✅ |  |
| math-2012 | ✅ | ✅ | ✅ | ✅ |  |
| math-2013 | ✅ | ✅ | ✅ | ✅ |  |
| math-2101 | ✅ | ✅ | ✅ | ✅ |  |
| math-2102 | ✅ | ✅ | ✅ | ✅ |  |
| math-2201 | ✅ | ✅ | ✅ | ✅ |  |
| math-2202 | ✅ | ✅ | ✅ | ✅ |  |
| math-2301 | ✅ | ✅ | ✅ | ✅ |  |
| math-2302 | ✅ | ✅ | ✅ | ✅ |  |
| math-2303 | ✅ | ✅ | ✅ | ✅ |  |
| math-2401 | ✅ | ✅ | ✅ | ✅ |  |
| math-2402 | ✅ | ✅ | ✅ | ✅ |  |
| math-2403 | ✅ | ✅ | ✅ | ✅ |  |
| math-2404 | ✅ | ✅ | ✅ | ✅ |  |
| math-2405 | ✅ | ✅ | ✅ | ✅ |  |
| math-2406 | ✅ | ✅ | ✅ | ✅ |  |
| math-2407 | ✅ | ✅ | ✅ | ✅ |  |
| math-2408 | ✅ | ✅ | ✅ | ✅ |  |
| math-2409 | ✅ | ✅ | ✅ | ✅ |  |
| math-2410 | ✅ | ✅ | ✅ | ✅ |  |
| math-2501 | ✅ | ✅ | ✅ | ✅ |  |
| math-2502 | ✅ | ✅ | ✅ | ✅ |  |
| math-2503 | ✅ | ✅ | ✅ | ✅ |  |
| math-2504 | ✅ | ✅ | ✅ | ✅ |  |
| math-2505 | ✅ | ✅ | ✅ | ✅ |  |
| math-2506 | ✅ | ✅ | ✅ | ✅ |  |
| math-2507 | ✅ | ✅ | ✅ | ✅ |  |
| math-2508 | ✅ | ✅ | ✅ | ✅ |  |
| math-2509 | ✅ | ✅ | ✅ | ✅ |  |
| math-2601 | ✅ | ✅ | ✅ | ✅ |  |
| math-2602 | ✅ | ✅ | ✅ | ✅ |  |
| math-2603 | ✅ | ✅ | ✅ | ✅ |  |
| math-2604 | ✅ | ✅ | ✅ | ✅ |  |
| math-2605 | ✅ | ✅ | ✅ | ✅ |  |
| math-2606 | ✅ | ✅ | ✅ | ✅ |  |
| math-2607 | ✅ | ✅ | ✅ | ✅ |  |
| math-2608 | ✅ | ✅ | ✅ | ✅ |  |
| math-2609 | ✅ | ✅ | ✅ | ✅ |  |
| math-2610 | ✅ | ✅ | ✅ | ✅ |  |
| math-2611 | ✅ | ✅ | ✅ | ✅ |  |
| math-2612 | ✅ | ✅ | ✅ | ✅ |  |
| math-2701 | ✅ | ✅ | ✅ | ✅ |  |
| math-2801 | ✅ | ✅ | ✅ | ✅ |  |
| math-2901 | ✅ | ✅ | ✅ | ✅ |  |
| math-3001 | ✅ | ✅ | ✅ | ✅ |  |
| math-3101 | ✅ | ✅ | ✅ | ✅ |  |
| math-3201 | ✅ | ✅ | ✅ | ✅ |  |
| math-3301 | ✅ | ✅ | ✅ | ✅ |  |
| math-3301a | ✅ | ✅ | ✅ | ✅ |  |
| math-3302 | ✅ | ✅ | ✅ | ✅ |  |
| math-3302a | ✅ | ✅ | ✅ | ✅ |  |
| math-3303 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.01&#92;" d=&#92;"250.03&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.01&#92;" d=&#92;"-250.03&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.02&#92;" d=&#92;"250.02&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.02&#92;" d=&#92;"-250.02&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.01" d="250.03"/&#62;&#60;a b="-120.01" c="-150.01" d="-250.03"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.02" d="250.02"/&#62;&#60;a b="-120.01" c="-150.02" d="-250.02"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ assert /out/a&#91;6&#93;&#91;@b="180.02" and @c="150.01" and @d="250.03"&#93; &#124; got &#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.02" d="250.02"/&#62;&#60;a b="-120.01" c="-150.02" d="-250.02"/&#62;&#60;/out&#62;</details> |
| math-3303a | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.01&#92;" d=&#92;"250.03&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.01&#92;" d=&#92;"-250.03&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.02&#92;" d=&#92;"250.02&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.02&#92;" d=&#92;"-250.02&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.01" d="250.03"/&#62;&#60;a b="-120.01" c="-150.01" d="-250.03"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.02" d="250.02"/&#62;&#60;a b="-120.01" c="-150.02" d="-250.02"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ assert /out/a&#91;6&#93;&#91;@b="180.02" and @c="150.01" and @d="250.03"&#93; &#124; got &#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.02" d="250.02"/&#62;&#60;a b="-120.01" c="-150.02" d="-250.02"/&#62;&#60;/out&#62;</details> |
| math-3304 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.01&#92;" d=&#92;"250.02&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.01&#92;" d=&#92;"-250.02&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.00999&#92;" d=&#92;"250.02&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.00999&#92;" d=&#92;"-250.02&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.01" d="250.02"/&#62;&#60;a b="-120.01" c="-150.01" d="-250.02"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.00999" d="250.02"/&#62;&#60;a b="-120.01" c="-150.00999" d="-250.02"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ assert /out/a&#91;6&#93;&#91;@b="180.02" and @c="150.01" and @d="250.02"&#93; &#124; got &#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.00999" d="250.02"/&#62;&#60;a b="-120.01" c="-150.00999" d="-250.02"/&#62;&#60;/out&#62;</details> |
| math-3304a | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.01&#92;" d=&#92;"250.02&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.01&#92;" d=&#92;"-250.02&#92;"/&#62;&#60;/out&#62;", Saxon-JS 2 "=&#92;"-200&#92;" d=&#92;"-200&#92;"/&#62;&#60;a b=&#92;"180.02&#92;" c=&#92;"150.00999&#92;" d=&#92;"250.02&#92;"/&#62;&#60;a b=&#92;"-120.01&#92;" c=&#92;"-150.00999&#92;" d=&#92;"-250.02&#92;"/&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.01" d="250.02"/&#62;&#60;a b="-120.01" c="-150.01" d="-250.02"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.00999" d="250.02"/&#62;&#60;a b="-120.01" c="-150.00999" d="-250.02"/&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ assert /out/a&#91;6&#93;&#91;@b="180.02" and @c="150.01" and @d="250.02"&#93; &#124; got &#60;out&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="120" c="0" d="-3"/&#62;&#60;a b="100" c="0" d="-0"/&#62;&#60;a b="200" c="200" d="200"/&#62;&#60;a b="-100" c="-200" d="-200"/&#62;&#60;a b="180.02" c="150.00999" d="250.02"/&#62;&#60;a b="-120.01" c="-150.00999" d="-250.02"/&#62;&#60;/out&#62;</details> |
| math-3305 | ✅ | ✅ | ✅ | ✅ |  |
| math-3305a | ✅ | ✅ | ✅ | ✅ |  |
| math-3306 | ✅ | ✅ | ✅ | ✅ |  |
| math-3306a | ✅ | ✅ | ✅ | ✅ |  |
| math-3307 | ✅ | ✅ | ✅ | ✅ |  |
| math-3307a | ✅ | ✅ | ✅ | ✅ |  |
| math-3308 | ✅ | ✅ | ✅ | ✅ |  |
| math-3308a | ✅ | ✅ | ✅ | ✅ |  |
| math-3309 | ✅ | ✅ | ✅ | ✅ |  |
| math-3309a | ✅ | ✅ | ✅ | ✅ |  |
| math-3310 | ✅ | ✅ | ✅ | ✅ |  |
| math-3310a | ✅ | ✅ | ✅ | ✅ |  |
| math-3311 | ✅ | ✅ | ✅ | ✅ |  |
| math-3312 | ✅ | ✅ | ✅ | ✅ |  |
| math-3313 | ✅ | ✅ | ✅ | ✅ |  |
| math-3314 | ✅ | ✅ | ✅ | ✅ |  |
| math-3315 | ✅ | ✅ | ✅ | ✅ |  |
| math-3316 | ✅ | ✅ | ✅ | ✅ |  |
| math-3317 | ✅ | ✅ | ✅ | ✅ |  |
| math-3318 | ✅ | ✅ | ✅ | ✅ |  |
| math-3319 | ✅ | ✅ | ✅ | ✅ |  |
| math-3320 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| math-3401 | ✅ | ✅ | ✅ | ✅ |  |
| math-3402 | ✅ | ✅ | ✅ | ✅ |  |
| math-3501 | ✅ | ✅ | ✅ | ✅ |  |
| math-3601 | ✅ | ✅ | ✅ | ✅ |  |
| math-3701 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;x&#62;&#60;out&#62;12&#60;/out&#62;&#60;out&#62;11.5&#60;/out&#62;&#60;out&#62;13.7&#60;/out&#62;&#60;out&#62;-13.7&#60;/out&#62;&#60;out&#62;-2&#60;/out&#62;&#60;out&#62;3&#60;/out&#62;&#60;out&#62;250&#60;/out&#62;&#60;out&#62;84920&#60;/out&#62;&#60;out&#62;849560&#60;/out&#62;&#60;out&#62;849700&#60;/out&#62;&#60;out&#62;5.0E", Saxon-JS 2 "&#60;x&#62;&#60;out&#62;12&#60;/out&#62;&#60;out&#62;11.5&#60;/out&#62;&#60;out&#62;13.700000000000001&#60;/out&#62;&#60;out&#62;-13.600000000000001&#60;/out&#62;&#60;out&#62;-2&#60;/out&#62;&#60;out&#62;3&#60;/out&#62;&#60;out&#62;250&#60;/out&#62;&#60;out&#62;84920&#60;/out&#62;&#60;out&#62;849560&#60;/ou"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;x&#62;&#60;out&#62;12&#60;/out&#62;&#60;out&#62;11.5&#60;/out&#62;&#60;out&#62;13.7&#60;/out&#62;&#60;out&#62;-13.7&#60;/out&#62;&#60;out&#62;-2&#60;/out&#62;&#60;out&#62;3&#60;/out&#62;&#60;out&#62;250&#60;/out&#62;&#60;out&#62;84920&#60;/out&#62;&#60;out&#62;849560&#60;/out&#62;&#60;out&#62;849700&#60;/out&#62;&#60;out&#62;5.0E101&#60;/out&#62;&#60;out&#62;1.0E-98&#60;/out&#62;&#60;out&#62;0&#60;/out&#62;&#60;out&#62;NaN&#60;/out&#62;&#60;out&#62;INF&#60;/out&#62;&#60;out&#62;1.76&#60;/out&#62;&#60;/x&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;x&#62;&#60;out&#62;12&#60;/out&#62;&#60;out&#62;11.5&#60;/out&#62;&#60;out&#62;13.700000000000001&#60;/out&#62;&#60;out&#62;-13.600000000000001&#60;/out&#62;&#60;out&#62;-2&#60;/out&#62;&#60;out&#62;3&#60;/out&#62;&#60;out&#62;250&#60;/out&#62;&#60;out&#62;84920&#60;/out&#62;&#60;out&#62;849560&#60;/out&#62;&#60;out&#62;849700&#60;/out&#62;&#60;out&#62;5.0E101&#60;/out&#62;&#60;out&#62;1.0000000000000001E-98&#60;/out&#62;&#60;out&#62;0&#60;/out&#62;&#60;out&#62;NaN&#60;/out&#62;&#60;out&#62;INF&#60;/out&#62;&#60;out&#62;1.76&#60;/out&#62;&#60;/x&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;x&#62;&#60;out&#62;12&#60;/out&#62;&#60;out&#62;11.5&#60;/out&#62;&#60;out&#62;13.700000000000001&#60;/out&#62;&#60;out&#62;-13.600000000000001&#60;/out&#62;&#60;out&#62;-2&#60;/out&#62;&#60;out&#62;3&#60;/out&#62;&#60;out&#62;250&#60;/out&#62;&#60;out&#62;84920&#60;/out&#62;&#60;out&#62;849560&#60;/out&#62;&#60;out&#62;849700&#60;/out&#62;&#60;out&#62;5.0E101&#60;/out&#62;&#60;out&#62;1.0000000000000001E-98&#60;/out&#62;&#60;out&#62;0&#60;/out&#62;&#60;out&#62;NaN&#60;/out&#62;&#60;out&#62;INF&#60;/out&#62;&#60;out&#62;1.76&#60;/out&#62;&#60;/x&#62; &#124;…</details> |
| math-3702 | ✅ | ✅ | ✅ | ✅ |  |
| math-3801 | ✅ | ✅ | ✅ | ✅ |  |
| math-3901 | ✅ | ✅ | ✅ | ✅ |  |

## nodetest

exemplar: 3 ✅ · 0 ❌ · 35 ⚪<br>exemplar (async): 3 ✅ · 0 ❌ · 35 ⚪<br>Saxon-HE: 3 ✅ · 0 ❌ · 35 ⚪<br>Saxon-JS 2: 3 ✅ · 0 ❌ · 35 ⚪

38 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| nodetest-001 | ✅ | ✅ | ✅ | ✅ |  |
| nodetest-002 | ✅ | ✅ | ✅ | ✅ |  |
| nodetest-003 | ✅ | ✅ | ✅ | ✅ |  |
| nodetest-004 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-004.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-004.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-005 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-005.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-005.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-006 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-006.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-006.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-007 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-007.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-007.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-008 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-008.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-008.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-009 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-009.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-009.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-010 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-010.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-010.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-011 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-011.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-011.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-012 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-012.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-012.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-013 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-013.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-013.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-014 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-014.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-014.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-015 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-015.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-015.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-016 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-016.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-016.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-017 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-017.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-017.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-018 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-018.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-018.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-019 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-019.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-019.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-020 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-020.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-020.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-021 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-021.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-021.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-022 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-022.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-022.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-023 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-023.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-023.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-024 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-024.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-024.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-025 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 7, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-025.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 7, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-025.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-026 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-026.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-026.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-027 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-027.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-027.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-028 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-028.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-028.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-029 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-029.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-029.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-030 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-030.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-030.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-031 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-031.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-031.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-032 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-032.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-032.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-033 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-033.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-033.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-034 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-034.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-034.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-035 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-035.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-035.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-036 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-036.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 6, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-036.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-037 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-037.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-037.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |
| nodetest-038 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-038.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/nodetest/nodetest-038.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The t:import-schema declaration cannot be handled by this XSLT compiler</details> |

## path

exemplar: 10 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 10 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

10 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| path-001 | ✅ | ✅ | ✅ | ✅ |  |
| path-002 | ✅ | ✅ | ✅ | ✅ |  |
| path-003 | ✅ | ✅ | ✅ | ✅ |  |
| path-004 | ✅ | ✅ | ✅ | ✅ |  |
| path-005 | ✅ | ✅ | ✅ | ✅ |  |
| path-006 | ✅ | ✅ | ✅ | ✅ |  |
| path-007 | ✅ | ✅ | ✅ | ✅ |  |
| path-008 | ✅ | ✅ | ✅ | ✅ |  |
| path-009 | ✅ | ✅ | ✅ | ✅ |  |
| path-010 | ✅ | ✅ | ✅ | ✅ |  |

## predicate

exemplar: 57 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 57 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 57 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 57 ✅ · 0 ❌ · 0 ⚪

57 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| predicate-001 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-002 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-003 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-004 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-005 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-006 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-007 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-008 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-009 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-010 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-011 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-012 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-013 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-014 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-015 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-016 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-017 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-018 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-019 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-020 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-021 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-022 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-023 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-024 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-025 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-026 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-027 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-028 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-029 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-030 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-031 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-032 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-033 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-034 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-035 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-036 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-037 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-038 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-039 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-040 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-041 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-042 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-043 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-044 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-045 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-046 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-047 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-048 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-049 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-050 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-051 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-052 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-053 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-054 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-055 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-056 | ✅ | ✅ | ✅ | ✅ |  |
| predicate-057 | ✅ | ✅ | ✅ | ✅ |  |

## treat-as

exemplar: 0 ✅ · 0 ❌ · 4 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 4 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 4 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 4 ⚪

4 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| treat-as-0101 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0101.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 15, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0101.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| treat-as-0201 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0201.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0201.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| treat-as-0301 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0301.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0301.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| treat-as-0302 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XPDY0050, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0302.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XPDY0050, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/treat-as/treat-as-0302.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XPDY0050, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XPDY0050, got XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |

## type-expr

exemplar: 0 ✅ · 0 ❌ · 4 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 4 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 4 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 4 ⚪

4 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| type-expr-0101 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0101.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0101.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-expr-0201 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0201.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0201.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-expr-0301 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0301.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0301.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-expr-0401 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0401.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-expr/type-expr-0401.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |

## type-functions

exemplar: 0 ✅ · 0 ❌ · 11 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 11 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 11 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 11 ⚪

12 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| type-functions-0101 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0101.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 8, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0101.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0201 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0201.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0201.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0202 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 1 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0202.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 1 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0202.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xsl:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0203 | ➖ | ➖ | ➖ | ➖ | for XSLT20 only |
| type-functions-0301 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0301.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0301.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0302 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0302.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0302.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0303 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0303.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0303.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0304 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0304.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 10, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0304.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0401 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0401.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0401.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0501 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0501.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 11, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0501.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0502 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0502.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0502.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |
| type-functions-0503 | ⚪ | ⚪ | ⚪ | ⚪ | <details><summary>why</summary><b>exemplar</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0770, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0503.xsl<br><b>exemplar (async)</b> ⚪ needs schema&#95;aware: exemplar is not schema-aware. expected XTSE0770, got XTSE1650: xsl:import-schema needs a schema-aware processor at line 9, column 4 of data/conformance/xslt30/xslt30-test-fddf1cf920087e791f13315d68dfbe874d97dc56/tests/expr/type-functions/type-functions-0503.xsl<br><b>Saxon-HE</b> ⚪ needs schema&#95;aware: Schema awareness needs Saxon-EE. expected XTSE0770, got XTSE1650: xsl:import-schema requires Saxon-EE<br><b>Saxon-JS 2</b> ⚪ needs schema&#95;aware: Saxon-JS leaves out schema awareness. expected XTSE0770, got XTSE1650: The xslt:import-schema declaration cannot be handled by this XSLT compiler</details> |

## xpath-compat

exemplar: 18 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 14 ✅ · 4 ❌ · 0 ⚪

18 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| xpath-compat-0101 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "INF&#60;/negInf&#62;&#60;negZero&#62;-0&#60;/negZero&#62;&#60;small&#62;1.0E-8&#60;/small&#62;&#60;large&#62;1.0E7&#60;/large&#62;&#60;/out&#62;", Saxon-JS 2 "INF&#60;/negInf&#62;&#60;negZero&#62;-0&#60;/negZero&#62;&#60;small&#62;9.9999999E-9&#60;/small&#62;&#60;large&#62;1.0E7&#60;/large&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;posInf&#62;INF&#60;/posInf&#62;&#60;negInf&#62;-INF&#60;/negInf&#62;&#60;negZero&#62;-0&#60;/negZero&#62;&#60;small&#62;1.0E-8&#60;/small&#62;&#60;large&#62;1.0E7&#60;/large&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;posInf&#62;INF&#60;/posInf&#62;&#60;negInf&#62;-INF&#60;/negInf&#62;&#60;negZero&#62;-0&#60;/negZero&#62;&#60;small&#62;9.9999999E-9&#60;/small&#62;&#60;large&#62;1.0E7&#60;/large&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;&#60;posInf&#62;INF&#60;/posInf&#62;&#60;negInf&#62;-INF&#60;/negInf&#62;&#60;negZero&#62;-0&#60;/negZero&#62;&#60;small&#62;9.9999999E-9&#60;/small&#62;&#60;large&#62;1.0E7&#60;/large&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;posInf&#62;INF&#60;/posInf&#62;&#60;negInf&#62;-INF&#60;/negInf&#62;&#60;negZero&#62;-0&#60;/negZero&#62;&#60;small&#62;1.0E-8&#60;/small&#62;&#60;large&#62;1.0E7&#60;/large&#62;&#60;/out&#62;</details> |
| xpath-compat-0102 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0103 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0104 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0105 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0106 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0107 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0108 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0109 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0201 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0202 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0301 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;15&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;NaN&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;15&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;NaN&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;NaN&#60;/out&#62; &#124; want &#60;out&#62;15&#60;/out&#62;</details> |
| xpath-compat-0302 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0303 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0401 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar " i&#60;/first&#62;&#60;second&#62;a, b, c&#60;/second&#62;&#60;third&#62;c, d, e, f&#60;/third&#62;&#60;fourth&#62;b, c, d, e&#60;/fourth&#62;&#60;/out&#62;", Saxon-JS 2 " i&#60;/first&#62;&#60;second&#62;a, b, c&#60;/second&#62;&#60;third/&#62;&#60;fourth&#62;b, c, d, e&#60;/fourth&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;first&#62;d, e, f, g, h, i&#60;/first&#62;&#60;second&#62;a, b, c&#60;/second&#62;&#60;third&#62;c, d, e, f&#60;/third&#62;&#60;fourth&#62;b, c, d, e&#60;/fourth&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;first&#62;d, e, f, g, h, i&#60;/first&#62;&#60;second&#62;a, b, c&#60;/second&#62;&#60;third/&#62;&#60;fourth&#62;b, c, d, e&#60;/fourth&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;&#60;first&#62;d, e, f, g, h, i&#60;/first&#62;&#60;second&#62;a, b, c&#60;/second&#62;&#60;third/&#62;&#60;fourth&#62;b, c, d, e&#60;/fourth&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;first&#62;d, e, f, g, h, i&#60;/first&#62;&#60;second&#62;a, b, c&#60;/second&#62;&#60;third&#62;c, d, e, f&#60;/third&#62;&#60;fourth&#62;b, c, d, e&#60;/fourth&#62;&#60;/out&#62;</details> |
| xpath-compat-0501 | ✅ | ✅ | ✅ | ✅ |  |
| xpath-compat-0601 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;out&#62;&#60;ok&#62;2&#60;/ok&#62;&#60;ok&#62;3&#60;/ok&#62;&#60;ok&#62;4&#60;/ok&#62;&#60;/out&#62;", Saxon-JS 2 "&#60;out&#62;&#60;ok&#62;3&#60;/ok&#62;&#60;/out&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;out&#62;&#60;ok&#62;2&#60;/ok&#62;&#60;ok&#62;3&#60;/ok&#62;&#60;ok&#62;4&#60;/ok&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;out&#62;&#60;ok&#62;3&#60;/ok&#62;&#60;/out&#62;</code><br><b>Saxon-JS 2</b> ❌ xml: got &#60;out&#62;&#60;ok&#62;3&#60;/ok&#62;&#60;/out&#62; &#124; want &#60;out&#62;&#60;ok&#62;2&#60;/ok&#62;&#60;ok&#62;3&#60;/ok&#62;&#60;ok&#62;4&#60;/ok&#62;&#60;/out&#62;</details> |
| xpath-compat-0701 | ✅ | ✅ | ✅ | ✅ |  |
