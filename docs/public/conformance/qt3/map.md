# XPath conformance: Map functions

[Conformance](../index.md) › [XPath](../qt3.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [map-merge](#map-merge) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-contains](#map-contains) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 96.2% ✅ · 3.8% ❌ |
| [map-find](#map-find) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-get](#map-get) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 96.9% ✅ · 3.1% ❌ |
| [map-entry](#map-entry) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-size](#map-size) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-keys](#map-keys) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-put](#map-put) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-remove](#map-remove) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-for-each](#map-for-each) | 16 | 100% ✅ | 100% ✅ | 100% ✅ | 93.8% ✅ · 6.3% ❌ |
| [map-call](#map-call) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 96.2% ✅ · 3.8% ❌ |
| **All** | 219 | 100% ✅ | 100% ✅ | 100% ✅ | 98.2% ✅ · 1.8% ❌ |

## map-merge

exemplar: 32 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 32 ✅ · 0 ❌ · 0 ⚪

32 tests, 4 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-merge-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-003-hof | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-006b | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-006c | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-006d | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "map{&#92;"foo&#92;":3}", Saxon-JS 2 "map{&#92;"foo&#92;":4}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{"foo":3}</code><br><b>Saxon-JS 2</b>: result <code>map{"foo":4}</code></details> |
| map-merge-006e | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-006f | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "map{xs:float(&#92;"3&#92;"):&#92;"threeF&#92;"}", Saxon-JS 2 "map{3:&#92;"threeF&#92;"}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{xs:float("3"):"threeF"}</code><br><b>Saxon-JS 2</b>: result <code>map{3:"threeF"}</code></details> |
| map-merge-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{Q{http://www.example.com/AuctionWatch}AuctionWatchList:&#60;ma:AuctionWatchList xmlns:ma=&#92;"http://www.example.com/AuctionWatch&#92;" xmlns:xlink=&#92;"http://www.w3.org/19", Saxon-HE "map{Q{http://www.example.com/auctioneers#anyzone}Rating:&#60;anyzone:Rating xmlns:anyzone=&#92;"http://www.example.com/auctioneers#anyzone&#92;" xmlns:eachbay=&#92;"http://www.exa"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{Q{http://www.example.com/AuctionWatch}AuctionWatchList:&#60;ma:AuctionWatchList xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:yabado…</code><br><b>Saxon-HE</b>: result <code>map{Q{http://www.example.com/auctioneers#anyzone}Rating:&#60;anyzone:Rating xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:yabadoo="http:…</code><br><b>Saxon-JS 2</b>: result <code>map{xs:QName ("ma:Trading&#95;Partners"):(&#60;ma:Trading&#95;Partners xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:yabadoo="http://www.example…</code></details> |
| map-merge-013 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-016 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-017 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-018 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-019 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-020 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-021 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-022 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-023 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-024-hof | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-024 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11&#92;n12&#92;n13&#92;n14&#92;n15&#92;n16&#92;n17&#92;n18&#92;n19&#92;n20&#92;n21&#92;n22&#92;n23&#92;n24&#92;n25&#92;n26&#92;n27&#92;n28&#92;n29&#92;n30&#92;n31&#92;n32&#92;n33&#92;n34&#92;n35&#92;n36&#92;n37&#92;n38&#92;n39&#92;n40&#92;n41&#92;n42&#92;n43&#92;n44&#92;n45&#92;n46&#92;n47&#92;n48&#92;n49&#92;n50&#92;n51&#92;n52&#92;n53&#92;n54&#92;n55&#92;n56&#92;n5", Saxon-JS 2 "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 …</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 …</code></details> |
| map-merge-026 | ✅ | ✅ | ✅ | ✅ |  |
| map-merge-027 | ✅ | ✅ | ✅ | ✅ |  |

## map-contains

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 25 ✅ · 1 ❌ · 0 ⚪

26 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-contains-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-011 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-012 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-013 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-014 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-015 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-016 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-017 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-018 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: fn).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: fn</details> |
| map-contains-019 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-020 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-901 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-902 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-903 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-904 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-905 | ✅ | ✅ | ✅ | ✅ |  |
| map-contains-906 | ✅ | ✅ | ✅ | ✅ |  |

## map-find

exemplar: 12 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 12 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 12 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 10 ✅ · 0 ❌ · 0 ⚪

12 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-find-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-find-101 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| map-find-102 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |

## map-get

exemplar: 32 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 32 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 31 ✅ · 1 ❌ · 0 ⚪

32 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-get-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-011 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-012 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-013 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-014 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-015 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-016 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-017 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-018 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: fn).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Wednesday"</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: fn</details> |
| map-get-019 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-020 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-021 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-022 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-023 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-024 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-025 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-100 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Wednesday&#92;"&#92;n&#92;"Thursday&#92;"", Saxon-JS 2 "&#92;"Wednesday&#92;" &#92;"Thursday&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Wednesday" "Thursday"</code><br><b>Saxon-JS 2</b>: result <code>"Wednesday" "Thursday"</code></details> |
| map-get-901 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-902 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-903 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-904 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-905 | ✅ | ✅ | ✅ | ✅ |  |
| map-get-906 | ✅ | ✅ | ✅ | ✅ |  |

## map-entry

exemplar: 9 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 9 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 9 ✅ · 0 ❌ · 0 ⚪

9 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-entry-001-hof | ✅ | ✅ | ✅ | ✅ |  |
| map-entry-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-entry-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-entry-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-entry-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-entry-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-entry-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "map{xs:float(&#92;"NaN&#92;"):&#92;"NaN&#92;"}", Saxon-JS 2 "map{NaN:&#92;"NaN&#92;"}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{xs:float("NaN"):"NaN"}</code><br><b>Saxon-JS 2</b>: result <code>map{NaN:"NaN"}</code></details> |
| map-entry-007-hof | ✅ | ✅ | ✅ | ✅ |  |
| map-entry-007 | ✅ | ✅ | ✅ | ✅ |  |

## map-size

exemplar: 15 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 15 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 15 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 15 ✅ · 0 ❌ · 0 ⚪

15 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-size-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-011 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-012 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-013 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-014 | ✅ | ✅ | ✅ | ✅ |  |
| map-size-015 | ✅ | ✅ | ✅ | ✅ |  |

## map-keys

exemplar: 14 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 14 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 14 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 14 ✅ · 0 ❌ · 0 ⚪

14 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-keys-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| map-keys-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| map-keys-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-011 | ✅ | ✅ | ✅ | ✅ |  |
| map-keys-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "NaN&#92;n&#92;"b&#92;"", Saxon-HE "&#92;"b&#92;"&#92;nNaN"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>NaN "b"</code><br><b>Saxon-HE</b>: result <code>"b" NaN</code><br><b>Saxon-JS 2</b>: result <code>NaN "b"</code></details> |
| map-keys-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| map-keys-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11&#92;n12&#92;n13&#92;n14&#92;n15&#92;n16&#92;n17&#92;n18&#92;n19&#92;n20&#92;n21&#92;n22&#92;n23&#92;n24&#92;n25&#92;n26&#92;n27&#92;n28&#92;n29&#92;n30&#92;n31&#92;n32&#92;n33&#92;n34&#92;n35&#92;n36&#92;n37&#92;n38&#92;n39&#92;n40&#92;n41&#92;n42&#92;n43&#92;n44&#92;n45&#92;n46&#92;n47&#92;n48&#92;n49&#92;n50&#92;n51&#92;n52&#92;n53&#92;n54&#92;n55&#92;n56&#92;n5", Saxon-HE "32768&#92;n65536&#92;n98304&#92;n131072&#92;n163840&#92;n196608&#92;n229376&#92;n262144&#92;n294912&#92;n327680&#92;n360448&#92;n393216&#92;n425984&#92;n458752&#92;n491520&#92;n1024&#92;n33792&#92;n66560&#92;n99328&#92;n132096&#92;n164864&#92;n197632&#92;n230400&#92;n263168&#92;n"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 …</code><br><b>Saxon-HE</b>: result <code>32768 65536 98304 131072 163840 196608 229376 262144 294912 327680 360448 393216 425984 458752 491520 1024 33792 66560 99328 132096 164864 197632 230400 263168 295936 328704 361472 394240 427008 459776 492544 2048 34816 67584 100352 133120 165888 198656 231424 264192 296960 329728 362496 395264 4280…</code><br><b>Saxon-JS 2</b>: result <code>1 36 1296 46656 46657 46658 46659 46660 46661 46662 46663 46664 46665 46666 46667 46668 46669 46670 46671 46672 46673 46674 46675 46676 46677 46678 46679 46680 46681 46682 46683 46684 46685 46686 46687 46688 46689 46690 46691 1297 46692 46693 46694 46695 46696 46697 46698 46699 46700 46701 46702 467…</code></details> |

## map-put

exemplar: 19 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 19 ✅ · 0 ❌ · 0 ⚪

19 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-put-002-hof | ✅ | ✅ | ✅ | ✅ |  |
| map-put-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-003-hof | ✅ | ✅ | ✅ | ✅ |  |
| map-put-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "map{xs:float(&#92;"3&#92;"):&#92;"threeF&#92;"}", Saxon-JS 2 "map{3:&#92;"threeF&#92;"}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{xs:float("3"):"threeF"}</code><br><b>Saxon-JS 2</b>: result <code>map{3:"threeF"}</code></details> |
| map-put-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{Q{http://www.example.com/AuctionWatch}Auction:(&#60;ma:Auction xmlns:ma=&#92;"http://www.example.com/AuctionWatch&#92;" xmlns:xlink=&#92;"http://www.w3.org/1999/xlink&#92;" xmlns:a", Saxon-HE "map{Q{http://www.example.com/auctioneers#anyzone}Rating:&#60;anyzone:Rating xmlns:anyzone=&#92;"http://www.example.com/auctioneers#anyzone&#92;" xmlns:eachbay=&#92;"http://www.exa"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{Q{http://www.example.com/AuctionWatch}Auction:(&#60;ma:Auction xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:yabadoo="http://www.exa…</code><br><b>Saxon-HE</b>: result <code>map{Q{http://www.example.com/auctioneers#anyzone}Rating:&#60;anyzone:Rating xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:yabadoo="http:…</code><br><b>Saxon-JS 2</b>: result <code>map{xs:QName ("ma:Trading&#95;Partners"):(&#60;ma:Trading&#95;Partners xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:yabadoo="http://www.example…</code></details> |
| map-put-013 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-017 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-018 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-019 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-020 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-021 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-022 | ✅ | ✅ | ✅ | ✅ |  |
| map-put-023 | ✅ | ✅ | ✅ | ✅ |  |

## map-remove

exemplar: 18 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 18 ✅ · 0 ❌ · 0 ⚪

18 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-remove-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-011 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "map{1:2,2:3,3:4,4:5,5:6,6:7,7:8,8:9,9:10,10:11,11:12,12:13,13:14,14:15,15:16,16:17,17:18,18:19,19:20,20:21,21:22,22:23,23:24,24:25,25:26,26:27,27:28,28:29,29:30", Saxon-HE "map{32768:32769,65536:65537,98304:98305,131072:131073,163840:163841,196608:196609,229376:229377,262144:262145,294912:294913,327680:327681,360448:360449,393216:3"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>map{1:2,2:3,3:4,4:5,5:6,6:7,7:8,8:9,9:10,10:11,11:12,12:13,13:14,14:15,15:16,16:17,17:18,18:19,19:20,20:21,21:22,22:23,23:24,24:25,25:26,26:27,27:28,28:29,29:30,30:31,31:32,32:33,33:34,34:35,35:36,36:37,37:38,38:39,39:40,40:41,41:42,42:43,43:44,44:45,45:46,46:47,47:48,48:49,49:50,50:51,51:52,52:53,5…</code><br><b>Saxon-HE</b>: result <code>map{32768:32769,65536:65537,98304:98305,131072:131073,163840:163841,196608:196609,229376:229377,262144:262145,294912:294913,327680:327681,360448:360449,393216:393217,425984:425985,458752:458753,491520:491521,1024:1025,33792:33793,66560:66561,99328:99329,132096:132097,164864:164865,197632:197633,2304…</code><br><b>Saxon-JS 2</b>: result <code>map{1:2,36:37,1296:1297,46656:46657,46657:46658,46658:46659,46659:46660,46660:46661,46661:46662,46662:46663,46663:46664,46664:46665,46665:46666,46666:46667,46667:46668,46668:46669,46669:46670,46670:46671,46671:46672,46672:46673,46673:46674,46674:46675,46675:46676,46676:46677,46677:46678,46678:46679,…</code></details> |
| map-remove-013 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-014 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-015 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-016 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-017 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-018 | ✅ | ✅ | ✅ | ✅ |  |
| map-remove-019 | ✅ | ✅ | ✅ | ✅ |  |

## map-for-each

exemplar: 16 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 16 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 16 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 15 ✅ · 1 ❌ · 0 ⚪

17 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-for-each-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| map-for-each-006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| map-for-each-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-011 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "NaN&#92;n&#92;"b&#92;"", Saxon-HE "&#92;"b&#92;"&#92;nNaN"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>NaN "b"</code><br><b>Saxon-HE</b>: result <code>"b" NaN</code><br><b>Saxon-JS 2</b>: result <code>NaN "b"</code></details> |
| map-for-each-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b"</code></details> |
| map-for-each-014 | ✅ | ✅ | ✅ | ❌ Timed out | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11&#92;n12&#92;n13&#92;n14&#92;n15&#92;n16&#92;n17&#92;n18&#92;n19&#92;n20&#92;n21&#92;n22&#92;n23&#92;n24&#92;n25&#92;n26&#92;n27&#92;n28&#92;n29&#92;n30&#92;n31&#92;n32&#92;n33&#92;n34&#92;n35&#92;n36&#92;n37&#92;n38&#92;n39&#92;n40&#92;n41&#92;n42&#92;n43&#92;n44&#92;n45&#92;n46&#92;n47&#92;n48&#92;n49&#92;n50&#92;n51&#92;n52&#92;n53&#92;n54&#92;n55&#92;n56&#92;n5", Saxon-HE "32768&#92;n65536&#92;n98304&#92;n131072&#92;n163840&#92;n196608&#92;n229376&#92;n262144&#92;n294912&#92;n327680&#92;n360448&#92;n393216&#92;n425984&#92;n458752&#92;n491520&#92;n1024&#92;n33792&#92;n66560&#92;n99328&#92;n132096&#92;n164864&#92;n197632&#92;n230400&#92;n263168&#92;n"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 41 42 43 44 45 46 47 48 49 50 51 52 53 54 55 56 57 58 59 60 61 62 63 64 65 66 67 68 69 70 71 72 73 74 75 76 77 78 79 80 81 82 83 84 85 86 87 88 89 90 91 92 93 94 95 96 97 98 99 100 101 102 …</code><br><b>Saxon-HE</b>: result <code>32768 65536 98304 131072 163840 196608 229376 262144 294912 327680 360448 393216 425984 458752 491520 1024 33792 66560 99328 132096 164864 197632 230400 263168 295936 328704 361472 394240 427008 459776 492544 2048 34816 67584 100352 133120 165888 198656 231424 264192 296960 329728 362496 395264 4280…</code><br><b>Saxon-JS 2</b> ❌ took longer than 60 s</details> |
| map-for-each-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a1&#92;"&#92;n&#92;"b2&#92;"", Saxon-JS 2 "&#92;"a1&#92;" &#92;"b2&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a1" "b2"</code><br><b>Saxon-JS 2</b>: result <code>"a1" "b2"</code></details> |
| map-for-each-016 | ✅ | ✅ | ✅ | ✅ |  |
| map-for-each-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## map-call

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 25 ✅ · 1 ❌ · 0 ⚪

26 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| map-call-001 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-002 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-003 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-004 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-005 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-006 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-007 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-008 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-009 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-010 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-011 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-012 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-013 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-014 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-015 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-016 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-017 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-018 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: fn).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Wednesday"</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: fn</details> |
| map-call-019 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-020 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-021 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-022 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-023 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-025 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-901 | ✅ | ✅ | ✅ | ✅ |  |
| map-call-902 | ✅ | ✅ | ✅ | ✅ |  |
