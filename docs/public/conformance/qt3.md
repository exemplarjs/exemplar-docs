# XPath conformance

[Conformance](index.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Category | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Functions](qt3/fn.md) | 9770 | 98.9% ✅ · 1.1% ⚪ | 98.9% ✅ · 1.1% ⚪ | 98.7% ✅ · 0.1% ❌ · 1.3% ⚪ | 96.8% ✅ · 1.4% ❌ · 1.8% ⚪ |
| [Math functions](qt3/math.md) | 149 | 100% ✅ | 100% ✅ | 100% ✅ | 97.3% ✅ · 2.7% ❌ |
| [Map functions](qt3/map.md) | 219 | 100% ✅ | 100% ✅ | 100% ✅ | 98.2% ✅ · 1.8% ❌ |
| [Array functions](qt3/array.md) | 181 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [Schema type constructors](qt3/xs.md) | 140 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 100% ✅ | 77.1% ✅ · 21.4% ❌ · 1.4% ⚪ |
| [Operators](qt3/op.md) | 3545 | 100% ✅ | 100% ✅ | 100% ✅ | 99.5% ✅ · 0.5% ❌ |
| [Grammar productions](qt3/prod.md) | 7121 | 99.6% ✅ · 0.4% ⚪ | 99.6% ✅ · 0.4% ⚪ | 99.8% ✅ · 0.2% ⚪ | 99.2% ✅ · 0.4% ❌ · 0.4% ⚪ |
| [Miscellaneous](qt3/misc.md) | 170 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [Serialization](qt3/ser.md) | 0 | – | – | – | – |
| [Applications and use cases](qt3/app.md) | 962 | 100% ✅ | 100% ✅ | 97.9% ✅ · 2.1% ⚪ | 97.6% ✅ · 0.5% ❌ · 1.9% ⚪ |
| **All** | 22257 | 99.4% ✅ · 0.6% ⚪ | 99.4% ✅ · 0.6% ⚪ | 99.3% ✅ · 0.1% ❌ · 0.7% ⚪ | 98.0% ✅ · 1.0% ❌ · 1.0% ⚪ |

## Claimed features

A failure counts as unsupported (⚪) when the test declares a dependency its processor does not claim here. The last column but one lists the claims not yet checked against the vendor's documentation.

| Processor | Claims | Does not claim | Unconfirmed | Source |
| --- | --- | --- | --- | --- |
| exemplar | feature:serialization, feature:directory-as-collection-uri, feature:higherOrderFunctions, feature:namespace-axis, feature:xpath-1.0-compatibility, feature:arbitraryPrecisionDecimal, feature:fn-transform-XSLT, feature:fn-transform-XSLT30, xsd-version:1.1, xml-version:1.0, language:en, default-language:en, unicode-normalization-form:NFD, unicode-normalization-form:NFKD, unicode-normalization-form:NFKC, format-integer-sequence:١, format-integer-sequence:Α, format-integer-sequence:α, format-integer-sequence:①, format-integer-sequence:⑴, format-integer-sequence:⒈ | feature:schemaImport (exemplar is not schema-aware), feature:schemaValidation (exemplar is not schema-aware), feature:typedData (exemplar is not schema-aware), feature:staticTyping (Static typing is not implemented), feature:fn-load-xquery-module (exemplar has no XQuery processor), feature:moduleImport (exemplar has no XQuery processor), feature:infoset-dtd (The XDM tree does not keep what the test reads from the DTD), xml-version:1.1 (Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written) | – | exemplar's own documentation of what it supports |
| exemplar (async) | feature:serialization, feature:directory-as-collection-uri, feature:higherOrderFunctions, feature:namespace-axis, feature:xpath-1.0-compatibility, feature:arbitraryPrecisionDecimal, feature:fn-transform-XSLT, feature:fn-transform-XSLT30, xsd-version:1.1, xml-version:1.0, language:en, default-language:en, unicode-normalization-form:NFD, unicode-normalization-form:NFKD, unicode-normalization-form:NFKC, format-integer-sequence:١, format-integer-sequence:Α, format-integer-sequence:α, format-integer-sequence:①, format-integer-sequence:⑴, format-integer-sequence:⒈ | feature:schemaImport (exemplar is not schema-aware), feature:schemaValidation (exemplar is not schema-aware), feature:typedData (exemplar is not schema-aware), feature:staticTyping (Static typing is not implemented), feature:fn-load-xquery-module (exemplar has no XQuery processor), feature:moduleImport (exemplar has no XQuery processor), feature:infoset-dtd (The XDM tree does not keep what the test reads from the DTD), xml-version:1.1 (Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written) | – | exemplar's own documentation of what it supports |
| Saxon-HE | feature:serialization, feature:higherOrderFunctions, feature:namespace-axis, feature:arbitraryPrecisionDecimal, feature:fn-transform-XSLT, feature:fn-transform-XSLT30, feature:xpath-1.0-compatibility, feature:infoset-dtd, xsd-version:1.0, xsd-version:1.1, xml-version:1.0, xml-version:1.1, language:en, default-language:en, default-language:fr-CA, unicode-normalization-form:NFD, unicode-normalization-form:NFKD, unicode-normalization-form:NFKC | feature:schemaImport (Schema awareness needs Saxon-EE), feature:schemaValidation (Schema awareness needs Saxon-EE), feature:typedData (Schema awareness needs Saxon-EE), feature:staticTyping (Saxon does not implement static typing), feature:advanced-uca-fallback (Its collations are the JDK's, without the alternate parameter; ICU's need Saxon-PE), feature:fn-load-xquery-module (Loading a query module needs Saxon-EE), feature:moduleImport (Loading a query module needs Saxon-EE) | feature:fn-transform-XSLT, feature:fn-transform-XSLT30, feature:xpath-1.0-compatibility, feature:infoset-dtd, xsd-version:1.1, unicode-normalization-form:NFD, unicode-normalization-form:NFKD, unicode-normalization-form:NFKC | https://www.saxonica.com/products/feature-matrix-12.xml |
| Saxon-JS 2 | feature:higherOrderFunctions, feature:serialization, feature:namespace-axis, feature:arbitraryPrecisionDecimal, feature:fn-transform-XSLT, feature:fn-transform-XSLT30, xsd-version:1.1, xml-version:1.0, language:en, default-language:en, unicode-normalization-form:NFD, unicode-normalization-form:NFKD, unicode-normalization-form:NFKC | feature:xpath-1.0-compatibility (XPath.evaluate has no option for XPath 1.0 compatibility mode), feature:schemaImport (Saxon-JS leaves out schema awareness), feature:schemaValidation (Saxon-JS leaves out schema awareness), feature:typedData (Saxon-JS leaves out schema awareness), feature:staticTyping (Saxon does not implement static typing), feature:fn-load-xquery-module (Saxon-JS has no XQuery processor), feature:moduleImport (Saxon-JS has no XQuery processor), feature:infoset-dtd (Saxon-JS's parser reads no DTD), xml-version:1.1 (Saxon-JS's XPath.evaluate checks characters by XML 1.0) | feature:namespace-axis, feature:arbitraryPrecisionDecimal, feature:fn-transform-XSLT, feature:fn-transform-XSLT30, unicode-normalization-form:NFD, unicode-normalization-form:NFKD, unicode-normalization-form:NFKC | https://www.npmjs.com/package/saxon-js and https://www.saxonica.com/products/feature-matrix-12.xml |

## exemplar and Saxon-HE

Both gave an output for 22257 tests: 21580 identical, 677 that differ.

| Status | Tests | Meaning |
| --- | --- | --- |
| triage | 0 | exemplar does not pass, and the difference is not listed: to look into |
| known | 0 | listed in `known-differences.json` with its reason |
| listed | 0 | exemplar fails the test as `expected-failures.json` lists |
| unsupported | 88 | the test needs a feature exemplar does not claim |
| suite | 65 | the suite requires exemplar's result, and the reference does not pass |
| allowed | 524 | both pass: the suite allows either result |

## Disputed tests

We believe these tests are invalid, so none counts towards any processor or the number of tests.

| Test set | Test | Reason |
| --- | --- | --- |
| Functions: fn-avg | ⚠️ cbcl-avg-003 | Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §9.7.1: "If a processor limits the number of digits allowed in the representation of xs:integer and xs:decimal then overflow and underflow situations can arise" |
| Functions: fn-collation-key | ⚠️ collation-key-008 | Requires collation keys for a UCA collation, but a processor may not offer them (FOCH0004), or may fall back to another collation, as the URI does not say fallback=no. Functions and Operators 3.1 §5.3.8: "The ability to generate collation keys is an implementation-defined property of the collation."; Functions and Operators 3.1 §5.3.3: "It might even, as a last resort, fall back to using codepoint collation." |
| Functions: fn-collation-key | ⚠️ collation-key-009l | Requires collation keys for a UCA collation, but a processor may not offer them (FOCH0004), or may fall back to another collation, as the URI does not say fallback=no. Functions and Operators 3.1 §5.3.8: "The ability to generate collation keys is an implementation-defined property of the collation."; Functions and Operators 3.1 §5.3.3: "It might even, as a last resort, fall back to using codepoint collation." |
| Functions: fn-collection | ⚠️ collection-901 | Expects an error because there is no default collection, but a processor may supply one. XPath 3.1 §2.1.2: "The value of default collection may be initialized by the implementation."; Functions and Operators 3.1 §14.6.3: "A dynamic error is raised &#91;err:FODC0002&#93; if no URI is supplied and the value of the default collection is absent" |
| Functions: fn-compare | ⚠️ compare-042 | Requires the UCA rule that a space counts, but the URI does not say fallback=no, so a collation that ignores spaces may be used. Functions and Operators 3.1 §5.3.3: "it may choose to use a Swedish collation that is known to differ from the UCA definition, or one whose conformance has not been established" |
| Functions: fn-deep-equal | ⚠️ fn-deep-equal-maps-14 | Requires the exact UCA collation, but the URI does not say fallback=no, so another collation may be used. Functions and Operators 3.1 §5.3.3: "It might even, as a last resort, fall back to using codepoint collation." |
| Functions: fn-doc | ⚠️ K2-SeqDocFunc-14 | Accepts only FODC0005 for an invalid URI, but that error is optional. FODC0002, "cannot be retrieved", is also right. Functions and Operators 3.1 §14.6.1: "A dynamic error may be raised &#91;err:FODC0005&#93; if &#36;uri is not a valid URI reference."; Functions and Operators 3.1 §14.6.1: "A dynamic error is raised &#91;err:FODC0002&#93; if the resource cannot be retrieved" |
| Functions: fn-format-date | ⚠️ format-date-038 | Uses the year 654321, but only four digits have to be supported. A processor with that limit must raise FODT0001. Functions and Operators 3.1 §9.1.1: "All minimally conforming processors must support positive year values with a minimum of 4 digits (i.e., YYYY)"; Functions and Operators 3.1 §19.2: "if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0001&#93; is raised" |
| Functions: fn-format-date | ⚠️ format-date-039 | Uses the year 654321, but only four digits have to be supported. A processor with that limit must raise FODT0001. Functions and Operators 3.1 §9.1.1: "All minimally conforming processors must support positive year values with a minimum of 4 digits (i.e., YYYY)"; Functions and Operators 3.1 §19.2: "if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0001&#93; is raised" |
| Functions: fn-format-date | ⚠️ format-date-040 | Uses the year 654321, but only four digits have to be supported. A processor with that limit must raise FODT0001. Functions and Operators 3.1 §9.1.1: "All minimally conforming processors must support positive year values with a minimum of 4 digits (i.e., YYYY)"; Functions and Operators 3.1 §19.2: "if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0001&#93; is raised" |
| Functions: fn-function-lookup | ⚠️ fn-function-lookup-761 | Passes an integer where a string is required and expects FOQM0006. That is a type error, XPTY0004. XPath 3.1 §3.1.5.2: "If, after the above conversions, the resulting value does not match the expected type according to the rules for SequenceType Matching, a type error is raised &#91;err:XPTY0004&#93;." |
| Functions: fn-function-lookup | ⚠️ fn-function-lookup-764 | The call has two errors, an empty URI (FOQM0001) and no XQuery processor (FOQM0006), and the test accepts only the second. Functions and Operators 3.1 §16.3.1: "If &#36;module-uri is a zero length string, a dynamic error is raised &#91;err:FOQM0001&#93;."; XPath 3.1 §2.3.1: "If more than one error is present, or if an error condition comes within the scope of more than one error defined in this specification, then any non-empty subset of these errors may be reported." |
| Functions: fn-lower-case | ⚠️ fn-lower-case-19 | Asks for Unicode 7.0 but expects U+037F to have no lower case. Unicode 7.0 gives it U+03F3 (UnicodeData.txt: 037F;GREEK CAPITAL LETTER YOT;…;03F3). Functions and Operators 3.1 §5.4.8: "as defined in the appropriate case mappings section in the Unicode standard" |
| Functions: fn-upper-case | ⚠️ fn-upper-case-19 | Asks for Unicode 7.0 but expects U+03F3 to have no upper case. Unicode 7.0 gives it U+037F, GREEK CAPITAL LETTER YOT. Functions and Operators 3.1 §5.4.7: "as defined in the appropriate case mappings section in the Unicode standard" |
| Functions: fn-uri-collection | ⚠️ uri-collection-901 | Expects an error because there is no default URI collection, but a processor may supply one. XPath 3.1 §2.1.2: "The value of default URI collection may be initialized by the implementation."; Functions and Operators 3.1 §14.6.4: "and the value of the default resource collection is absent" |
| Functions: fn-uri-collection | ⚠️ uri-collection-903 | Expects an error because there is no default URI collection, but a processor may supply one. XPath 3.1 §2.1.2: "The value of default URI collection may be initialized by the implementation."; Functions and Operators 3.1 §14.6.4: "and the value of the default resource collection is absent" |
| Grammar productions: prod-CastableExpr | ⚠️ cbcl-castable-duration-001 | Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| Grammar productions: prod-CastableExpr | ⚠️ cbcl-castable-duration-002 | Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| Grammar productions: prod-CastableExpr | ⚠️ cbcl-castable-yearMonthDuration-001 | Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| Grammar productions: prod-CastableExpr | ⚠️ cbcl-castable-yearMonthDuration-002 | Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| Grammar productions: prod-CastExpr.derived | ⚠️ cbcl-cast-duration-001 | Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| Grammar productions: prod-CastExpr.derived | ⚠️ cbcl-cast-duration-002 | Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| Grammar productions: prod-CastExpr.derived | ⚠️ cbcl-cast-yearMonthDuration-001 | Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| Grammar productions: prod-CastExpr.derived | ⚠️ cbcl-cast-yearMonthDuration-002 | Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |

## [Functions](qt3/fn.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [fn-abs](qt3/fn.md#fn-abs) | 183 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-adjust-date-to-timezone](qt3/fn.md#fn-adjust-date-to-timezone) | 41 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-adjust-dateTime-to-timezone](qt3/fn.md#fn-adjust-datetime-to-timezone) | 48 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-adjust-time-to-timezone](qt3/fn.md#fn-adjust-time-to-timezone) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-analyze-string](qt3/fn.md#fn-analyze-string) | 28 | 92.9% ✅ · 7.1% ⚪ | 92.9% ✅ · 7.1% ⚪ | 92.9% ✅ · 7.1% ⚪ | 78.6% ✅ · 14.3% ❌ · 7.1% ⚪ |
| [fn-apply](qt3/fn.md#fn-apply) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 85.7% ✅ · 14.3% ❌ |
| [fn-available-environment-variables](qt3/fn.md#fn-available-environment-variables) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-avg](qt3/fn.md#fn-avg) | 237 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-base-uri](qt3/fn.md#fn-base-uri) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-boolean](qt3/fn.md#fn-boolean) | 138 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-ceiling](qt3/fn.md#fn-ceiling) | 87 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-codepoint-equal](qt3/fn.md#fn-codepoint-equal) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-codepoints-to-string](qt3/fn.md#fn-codepoints-to-string) | 73 | 95.9% ✅ · 4.1% ⚪ | 95.9% ✅ · 4.1% ⚪ | 100% ✅ | 94.5% ✅ · 1.4% ❌ · 4.1% ⚪ |
| [fn-collation-key](qt3/fn.md#fn-collation-key) | 26 | 100% ✅ | 100% ✅ | 92.3% ✅ · 7.7% ⚪ | 88.5% ✅ · 11.5% ❌ |
| [fn-collection](qt3/fn.md#fn-collection) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 90.0% ✅ · 10.0% ⚪ |
| [fn-compare](qt3/fn.md#fn-compare) | 94 | 97.9% ✅ · 2.1% ⚪ | 97.9% ✅ · 2.1% ⚪ | 93.6% ✅ · 6.4% ⚪ | 96.8% ✅ · 3.2% ⚪ |
| [fn-concat](qt3/fn.md#fn-concat) | 96 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-contains](qt3/fn.md#fn-contains) | 67 | 100% ✅ | 100% ✅ | 92.5% ✅ · 7.5% ⚪ | 92.5% ✅ · 7.5% ⚪ |
| [fn-contains-token](qt3/fn.md#fn-contains-token) | 38 | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 100% ✅ | 94.7% ✅ · 5.3% ⚪ |
| [fn-count](qt3/fn.md#fn-count) | 75 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-current-date](qt3/fn.md#fn-current-date) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-current-dateTime](qt3/fn.md#fn-current-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-current-time](qt3/fn.md#fn-current-time) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-data](qt3/fn.md#fn-data) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-dateTime](qt3/fn.md#fn-datetime) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-day-from-date](qt3/fn.md#fn-day-from-date) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-day-from-dateTime](qt3/fn.md#fn-day-from-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-days-from-duration](qt3/fn.md#fn-days-from-duration) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-deep-equal](qt3/fn.md#fn-deep-equal) | 193 | 100% ✅ | 100% ✅ | 99.5% ✅ · 0.5% ❌ | 99.5% ✅ · 0.5% ❌ |
| [fn-default-collation](qt3/fn.md#fn-default-collation) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-default-language](qt3/fn.md#fn-default-language) | 6 | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ | 100% ✅ | 83.3% ✅ · 16.7% ⚪ |
| [fn-distinct-values](qt3/fn.md#fn-distinct-values) | 91 | 100% ✅ | 100% ✅ | 100% ✅ | 98.9% ✅ · 1.1% ❌ |
| [fn-doc](qt3/fn.md#fn-doc) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-doc-available](qt3/fn.md#fn-doc-available) | 16 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-document-uri](qt3/fn.md#fn-document-uri) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-element-with-id](qt3/fn.md#fn-element-with-id) | 0 | – | – | – | – |
| [fn-empty](qt3/fn.md#fn-empty) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-encode-for-uri](qt3/fn.md#fn-encode-for-uri) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-ends-with](qt3/fn.md#fn-ends-with) | 55 | 100% ✅ | 100% ✅ | 96.4% ✅ · 3.6% ⚪ | 98.2% ✅ · 1.8% ⚪ |
| [fn-environment-variable](qt3/fn.md#fn-environment-variable) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-error](qt3/fn.md#fn-error) | 90 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-escape-html-uri](qt3/fn.md#fn-escape-html-uri) | 34 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-exactly-one](qt3/fn.md#fn-exactly-one) | 50 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-exists](qt3/fn.md#fn-exists) | 56 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-false](qt3/fn.md#fn-false) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-filter](qt3/fn.md#fn-filter) | 33 | 87.9% ✅ · 12.1% ⚪ | 87.9% ✅ · 12.1% ⚪ | 87.9% ✅ · 12.1% ⚪ | 87.9% ✅ · 12.1% ⚪ |
| [fn-floor](qt3/fn.md#fn-floor) | 88 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-fold-left](qt3/fn.md#fn-fold-left) | 17 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-fold-right](qt3/fn.md#fn-fold-right) | 20 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-for-each](qt3/fn.md#fn-for-each) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-for-each-pair](qt3/fn.md#fn-for-each-pair) | 49 | 98.0% ✅ · 2.0% ⚪ | 98.0% ✅ · 2.0% ⚪ | 98.0% ✅ · 2.0% ⚪ | 98.0% ✅ · 2.0% ⚪ |
| [fn-format-date](qt3/fn.md#fn-format-date) | 128 | 100% ✅ | 100% ✅ | 90.6% ✅ · 9.4% ⚪ | 83.6% ✅ · 7.0% ❌ · 9.4% ⚪ |
| [fn-format-dateTime](qt3/fn.md#fn-format-datetime) | 87 | 90.8% ✅ · 9.2% ⚪ | 90.8% ✅ · 9.2% ⚪ | 100% ✅ | 89.7% ✅ · 1.1% ❌ · 9.2% ⚪ |
| [fn-format-integer](qt3/fn.md#fn-format-integer) | 77 | 92.2% ✅ · 7.8% ⚪ | 92.2% ✅ · 7.8% ⚪ | 93.5% ✅ · 6.5% ⚪ | 89.6% ✅ · 2.6% ❌ · 7.8% ⚪ |
| [fn-format-number](qt3/fn.md#fn-format-number) | 252 | 100% ✅ | 100% ✅ | 100% ✅ | 86.5% ✅ · 11.9% ❌ · 1.6% ⚪ |
| [fn-format-time](qt3/fn.md#fn-format-time) | 88 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-function-lookup](qt3/fn.md#fn-function-lookup) | 662 | 99.7% ✅ · 0.3% ⚪ | 99.7% ✅ · 0.3% ⚪ | 99.7% ✅ · 0.3% ⚪ | 99.2% ✅ · 0.5% ❌ · 0.3% ⚪ |
| [fn-function-arity](qt3/fn.md#fn-function-arity) | 21 | 90.5% ✅ · 9.5% ⚪ | 90.5% ✅ · 9.5% ⚪ | 90.5% ✅ · 9.5% ⚪ | 90.5% ✅ · 9.5% ⚪ |
| [fn-function-name](qt3/fn.md#fn-function-name) | 23 | 95.7% ✅ · 4.3% ⚪ | 95.7% ✅ · 4.3% ⚪ | 95.7% ✅ · 4.3% ⚪ | 95.7% ✅ · 4.3% ⚪ |
| [fn-generate-id](qt3/fn.md#fn-generate-id) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 94.7% ✅ · 5.3% ⚪ |
| [fn-has-children](qt3/fn.md#fn-has-children) | 37 | 94.6% ✅ · 5.4% ⚪ | 94.6% ✅ · 5.4% ⚪ | 94.6% ✅ · 5.4% ⚪ | 94.6% ✅ · 5.4% ⚪ |
| [fn-head](qt3/fn.md#fn-head) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-hours-from-dateTime](qt3/fn.md#fn-hours-from-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-hours-from-duration](qt3/fn.md#fn-hours-from-duration) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-hours-from-time](qt3/fn.md#fn-hours-from-time) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-id](qt3/fn.md#fn-id) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 56.7% ✅ · 43.3% ⚪ |
| [fn-idref](qt3/fn.md#fn-idref) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 33.3% ✅ · 8.3% ❌ · 58.3% ⚪ |
| [fn-implicit-timezone](qt3/fn.md#fn-implicit-timezone) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-innermost](qt3/fn.md#fn-innermost) | 55 | 96.4% ✅ · 3.6% ⚪ | 96.4% ✅ · 3.6% ⚪ | 96.4% ✅ · 3.6% ⚪ | 96.4% ✅ · 3.6% ⚪ |
| [fn-index-of](qt3/fn.md#fn-index-of) | 53 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-insert-before](qt3/fn.md#fn-insert-before) | 43 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-in-scope-prefixes](qt3/fn.md#fn-in-scope-prefixes) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 75.0% ✅ · 25.0% ⚪ |
| [fn-iri-to-uri](qt3/fn.md#fn-iri-to-uri) | 46 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-json-doc](qt3/fn.md#fn-json-doc) | 68 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-json-to-xml](qt3/fn.md#fn-json-to-xml) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-lang](qt3/fn.md#fn-lang) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-last](qt3/fn.md#fn-last) | 54 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-load-xquery-module](qt3/fn.md#fn-load-xquery-module) | 68 | 22.1% ✅ · 77.9% ⚪ | 22.1% ✅ · 77.9% ⚪ | 14.7% ✅ · 85.3% ⚪ | 22.1% ✅ · 77.9% ⚪ |
| [fn-local-name](qt3/fn.md#fn-local-name) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-local-name-from-QName](qt3/fn.md#fn-local-name-from-qname) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 91.7% ✅ · 8.3% ❌ |
| [fn-lower-case](qt3/fn.md#fn-lower-case) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-max](qt3/fn.md#fn-max) | 189 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-matches](qt3/fn.md#fn-matches) | 162 | 99.4% ✅ · 0.6% ⚪ | 99.4% ✅ · 0.6% ⚪ | 100% ✅ | 95.1% ✅ · 4.3% ❌ · 0.6% ⚪ |
| [fn-matches.re](qt3/fn.md#fn-matchesre) | 1005 | 99.7% ✅ · 0.3% ⚪ | 99.7% ✅ · 0.3% ⚪ | 100% ✅ | 98.6% ✅ · 1.1% ❌ · 0.3% ⚪ |
| [fn-min](qt3/fn.md#fn-min) | 188 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-minutes-from-dateTime](qt3/fn.md#fn-minutes-from-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-minutes-from-duration](qt3/fn.md#fn-minutes-from-duration) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-minutes-from-time](qt3/fn.md#fn-minutes-from-time) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-month-from-date](qt3/fn.md#fn-month-from-date) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-months-from-duration](qt3/fn.md#fn-months-from-duration) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-month-from-dateTime](qt3/fn.md#fn-month-from-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-name](qt3/fn.md#fn-name) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-namespace-uri](qt3/fn.md#fn-namespace-uri) | 16 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-namespace-uri-for-prefix](qt3/fn.md#fn-namespace-uri-for-prefix) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-namespace-uri-from-QName](qt3/fn.md#fn-namespace-uri-from-qname) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 91.7% ✅ · 8.3% ❌ |
| [fn-nilled](qt3/fn.md#fn-nilled) | 13 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-node-name](qt3/fn.md#fn-node-name) | 13 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-normalize-space](qt3/fn.md#fn-normalize-space) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-normalize-unicode](qt3/fn.md#fn-normalize-unicode) | 45 | 95.6% ✅ · 4.4% ⚪ | 95.6% ✅ · 4.4% ⚪ | 95.6% ✅ · 4.4% ⚪ | 95.6% ✅ · 4.4% ⚪ |
| [fn-not](qt3/fn.md#fn-not) | 76 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-number](qt3/fn.md#fn-number) | 66 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-one-or-more](qt3/fn.md#fn-one-or-more) | 53 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-outermost](qt3/fn.md#fn-outermost) | 54 | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ |
| [fn-parse-ietf-date](qt3/fn.md#fn-parse-ietf-date) | 105 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-parse-json](qt3/fn.md#fn-parse-json) | 147 | 100% ✅ | 100% ✅ | 100% ✅ | 99.3% ✅ · 0.7% ❌ |
| [fn-parse-xml](qt3/fn.md#fn-parse-xml) | 17 | 100% ✅ | 100% ✅ | 100% ✅ | 94.1% ✅ · 5.9% ⚪ |
| [fn-parse-xml-fragment](qt3/fn.md#fn-parse-xml-fragment) | 26 | 96.2% ✅ · 3.8% ⚪ | 96.2% ✅ · 3.8% ⚪ | 96.2% ✅ · 3.8% ⚪ | 96.2% ✅ · 3.8% ⚪ |
| [fn-path](qt3/fn.md#fn-path) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-position](qt3/fn.md#fn-position) | 67 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-prefix-from-QName](qt3/fn.md#fn-prefix-from-qname) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 40.0% ✅ · 60.0% ❌ |
| [fn-QName](qt3/fn.md#fn-qname) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 96.0% ✅ · 4.0% ❌ |
| [fn-random-number-generator](qt3/fn.md#fn-random-number-generator) | 41 | 100% ✅ | 100% ✅ | 100% ✅ | 87.8% ✅ · 12.2% ❌ |
| [fn-remove](qt3/fn.md#fn-remove) | 51 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-replace](qt3/fn.md#fn-replace) | 90 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-resolve-QName](qt3/fn.md#fn-resolve-qname) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 87.5% ✅ · 12.5% ❌ |
| [fn-resolve-uri](qt3/fn.md#fn-resolve-uri) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 92.1% ✅ · 7.9% ❌ |
| [fn-reverse](qt3/fn.md#fn-reverse) | 66 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-root](qt3/fn.md#fn-root) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-round](qt3/fn.md#fn-round) | 262 | 100% ✅ | 100% ✅ | 100% ✅ | 98.1% ✅ · 1.9% ❌ |
| [fn-round-half-to-even](qt3/fn.md#fn-round-half-to-even) | 128 | 100% ✅ | 100% ✅ | 100% ✅ | 99.2% ✅ · 0.8% ❌ |
| [fn-seconds-from-dateTime](qt3/fn.md#fn-seconds-from-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-seconds-from-duration](qt3/fn.md#fn-seconds-from-duration) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-seconds-from-time](qt3/fn.md#fn-seconds-from-time) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-serialize](qt3/fn.md#fn-serialize) | 97 | 100% ✅ | 100% ✅ | 100% ✅ | 93.8% ✅ · 2.1% ❌ · 4.2% ⚪ |
| [fn-sort](qt3/fn.md#fn-sort) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-starts-with](qt3/fn.md#fn-starts-with) | 64 | 100% ✅ | 100% ✅ | 96.9% ✅ · 3.1% ⚪ | 96.9% ✅ · 3.1% ⚪ |
| [fn-static-base-uri](qt3/fn.md#fn-static-base-uri) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-string](qt3/fn.md#fn-string) | 70 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-string-join](qt3/fn.md#fn-string-join) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-string-length](qt3/fn.md#fn-string-length) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-string-to-codepoints](qt3/fn.md#fn-string-to-codepoints) | 44 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-subsequence](qt3/fn.md#fn-subsequence) | 105 | 100% ✅ | 100% ✅ | 100% ✅ | 96.2% ✅ · 3.8% ❌ |
| [fn-substring](qt3/fn.md#fn-substring) | 48 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-substring-after](qt3/fn.md#fn-substring-after) | 54 | 100% ✅ | 100% ✅ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ |
| [fn-substring-before](qt3/fn.md#fn-substring-before) | 53 | 100% ✅ | 100% ✅ | 96.2% ✅ · 3.8% ⚪ | 98.1% ✅ · 1.9% ⚪ |
| [fn-sum](qt3/fn.md#fn-sum) | 222 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-tail](qt3/fn.md#fn-tail) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-timezone-from-date](qt3/fn.md#fn-timezone-from-date) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-timezone-from-dateTime](qt3/fn.md#fn-timezone-from-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-timezone-from-time](qt3/fn.md#fn-timezone-from-time) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-tokenize](qt3/fn.md#fn-tokenize) | 65 | 98.5% ✅ · 1.5% ⚪ | 98.5% ✅ · 1.5% ⚪ | 100% ✅ | 98.5% ✅ · 1.5% ⚪ |
| [fn-trace](qt3/fn.md#fn-trace) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-transform](qt3/fn.md#fn-transform) | 119 | 100% ✅ | 100% ✅ | 100% ✅ | 89.9% ✅ · 9.0% ❌ · 1.1% ⚪ |
| [fn-translate](qt3/fn.md#fn-translate) | 44 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-true](qt3/fn.md#fn-true) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-unordered](qt3/fn.md#fn-unordered) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-unparsed-text](qt3/fn.md#fn-unparsed-text) | 57 | 93.0% ✅ · 7.0% ⚪ | 93.0% ✅ · 7.0% ⚪ | 91.2% ✅ · 1.8% ❌ · 7.0% ⚪ | 90.9% ✅ · 9.1% ⚪ |
| [fn-unparsed-text-available](qt3/fn.md#fn-unparsed-text-available) | 54 | 94.4% ✅ · 5.6% ⚪ | 94.4% ✅ · 5.6% ⚪ | 94.4% ✅ · 5.6% ⚪ | 93.8% ✅ · 6.3% ⚪ |
| [fn-unparsed-text-lines](qt3/fn.md#fn-unparsed-text-lines) | 55 | 94.5% ✅ · 5.5% ⚪ | 94.5% ✅ · 5.5% ⚪ | 94.5% ✅ · 5.5% ⚪ | 93.5% ✅ · 6.5% ⚪ |
| [fn-upper-case](qt3/fn.md#fn-upper-case) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-uri-collection](qt3/fn.md#fn-uri-collection) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 20.0% ✅ · 80.0% ❌ |
| [fn-xml-to-json](qt3/fn.md#fn-xml-to-json) | 82 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-year-from-date](qt3/fn.md#fn-year-from-date) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-years-from-duration](qt3/fn.md#fn-years-from-duration) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-year-from-dateTime](qt3/fn.md#fn-year-from-datetime) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [fn-zero-or-one](qt3/fn.md#fn-zero-or-one) | 49 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 9770 | 98.9% ✅ · 1.1% ⚪ | 98.9% ✅ · 1.1% ⚪ | 98.7% ✅ · 0.1% ❌ · 1.3% ⚪ | 96.8% ✅ · 1.4% ❌ · 1.8% ⚪ |

## [Math functions](qt3/math.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [math-acos](qt3/math.md#math-acos) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-asin](qt3/math.md#math-asin) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-atan](qt3/math.md#math-atan) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-atan2](qt3/math.md#math-atan2) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-cos](qt3/math.md#math-cos) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-exp](qt3/math.md#math-exp) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-exp10](qt3/math.md#math-exp10) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-log](qt3/math.md#math-log) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-log10](qt3/math.md#math-log10) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 66.7% ✅ · 33.3% ❌ |
| [math-pi](qt3/math.md#math-pi) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 80.0% ✅ · 20.0% ❌ |
| [math-pow](qt3/math.md#math-pow) | 34 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-sin](qt3/math.md#math-sin) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-sqrt](qt3/math.md#math-sqrt) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [math-tan](qt3/math.md#math-tan) | 11 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 149 | 100% ✅ | 100% ✅ | 100% ✅ | 97.3% ✅ · 2.7% ❌ |

## [Map functions](qt3/map.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [map-merge](qt3/map.md#map-merge) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-contains](qt3/map.md#map-contains) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 96.2% ✅ · 3.8% ❌ |
| [map-find](qt3/map.md#map-find) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-get](qt3/map.md#map-get) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 96.9% ✅ · 3.1% ❌ |
| [map-entry](qt3/map.md#map-entry) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-size](qt3/map.md#map-size) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-keys](qt3/map.md#map-keys) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-put](qt3/map.md#map-put) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-remove](qt3/map.md#map-remove) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [map-for-each](qt3/map.md#map-for-each) | 16 | 100% ✅ | 100% ✅ | 100% ✅ | 93.8% ✅ · 6.3% ❌ |
| [map-call](qt3/map.md#map-call) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 96.2% ✅ · 3.8% ❌ |
| **All** | 219 | 100% ✅ | 100% ✅ | 100% ✅ | 98.2% ✅ · 1.8% ❌ |

## [Array functions](qt3/array.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [array-append](qt3/array.md#array-append) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-filter](qt3/array.md#array-filter) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-flatten](qt3/array.md#array-flatten) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-fold-left](qt3/array.md#array-fold-left) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-fold-right](qt3/array.md#array-fold-right) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-for-each](qt3/array.md#array-for-each) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-for-each-pair](qt3/array.md#array-for-each-pair) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-get](qt3/array.md#array-get) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-head](qt3/array.md#array-head) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-insert-before](qt3/array.md#array-insert-before) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-join](qt3/array.md#array-join) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-put](qt3/array.md#array-put) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-remove](qt3/array.md#array-remove) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-reverse](qt3/array.md#array-reverse) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-size](qt3/array.md#array-size) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-sort](qt3/array.md#array-sort) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-subarray](qt3/array.md#array-subarray) | 16 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [array-tail](qt3/array.md#array-tail) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 181 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |

## [Schema type constructors](qt3/xs.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [xs-anyURI](qt3/xs.md#xs-anyuri) | 13 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-base64Binary](qt3/xs.md#xs-base64binary) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-dateTimeStamp](qt3/xs.md#xs-datetimestamp) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-double](qt3/xs.md#xs-double) | 5 | 80.0% ✅ · 20.0% ⚪ | 80.0% ✅ · 20.0% ⚪ | 100% ✅ | 80.0% ✅ · 20.0% ⚪ |
| [xs-error](qt3/xs.md#xs-error) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 23.1% ✅ · 76.9% ❌ |
| [xs-float](qt3/xs.md#xs-float) | 6 | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ | 100% ✅ | 83.3% ✅ · 16.7% ⚪ |
| [xs-hexBinary](qt3/xs.md#xs-hexbinary) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-normalizedString](qt3/xs.md#xs-normalizedstring) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-numeric](qt3/xs.md#xs-numeric) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xs-token](qt3/xs.md#xs-token) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 140 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 100% ✅ | 77.1% ✅ · 21.4% ❌ · 1.4% ⚪ |

## [Operators](qt3/op.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [op-add-dayTimeDurations](qt3/op.md#op-add-daytimedurations) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-dayTimeDuration-to-date](qt3/op.md#op-add-daytimeduration-to-date) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-dayTimeDuration-to-dateTime](qt3/op.md#op-add-daytimeduration-to-datetime) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-dayTimeDuration-to-time](qt3/op.md#op-add-daytimeduration-to-time) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-yearMonthDurations](qt3/op.md#op-add-yearmonthdurations) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-yearMonthDuration-to-date](qt3/op.md#op-add-yearmonthduration-to-date) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-add-yearMonthDuration-to-dateTime](qt3/op.md#op-add-yearmonthduration-to-datetime) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-anyURI-equal](qt3/op.md#op-anyuri-equal) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-anyURI-greater-than](qt3/op.md#op-anyuri-greater-than) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-anyURI-less-than](qt3/op.md#op-anyuri-less-than) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-bang](qt3/op.md#op-bang) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-base64Binary-equal](qt3/op.md#op-base64binary-equal) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-base64Binary-less-than](qt3/op.md#op-base64binary-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-base64Binary-greater-than](qt3/op.md#op-base64binary-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-boolean-equal](qt3/op.md#op-boolean-equal) | 49 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-boolean-greater-than](qt3/op.md#op-boolean-greater-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-boolean-less-than](qt3/op.md#op-boolean-less-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-concat](qt3/op.md#op-concat) | 92 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-concatenate](qt3/op.md#op-concatenate) | 54 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-date-equal](qt3/op.md#op-date-equal) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-date-greater-than](qt3/op.md#op-date-greater-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-date-less-than](qt3/op.md#op-date-less-than) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dateTime-equal](qt3/op.md#op-datetime-equal) | 63 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dateTime-greater-than](qt3/op.md#op-datetime-greater-than) | 36 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dateTime-less-than](qt3/op.md#op-datetime-less-than) | 36 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dayTimeDuration-greater-than](qt3/op.md#op-daytimeduration-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-dayTimeDuration-less-than](qt3/op.md#op-daytimeduration-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-divide-dayTimeDuration](qt3/op.md#op-divide-daytimeduration) | 37 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-divide-dayTimeDuration-by-dayTimeDuration](qt3/op.md#op-divide-daytimeduration-by-daytimeduration) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 96.0% ✅ · 4.0% ❌ |
| [op-divide-yearMonthDuration](qt3/op.md#op-divide-yearmonthduration) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-divide-yearMonthDuration-by-yearMonthDuration](qt3/op.md#op-divide-yearmonthduration-by-yearmonthduration) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-duration-equal](qt3/op.md#op-duration-equal) | 144 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-except](qt3/op.md#op-except) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gDay-equal](qt3/op.md#op-gday-equal) | 45 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gMonth-equal](qt3/op.md#op-gmonth-equal) | 39 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gMonthDay-equal](qt3/op.md#op-gmonthday-equal) | 45 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gYear-equal](qt3/op.md#op-gyear-equal) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-gYearMonth-equal](qt3/op.md#op-gyearmonth-equal) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-hexBinary-equal](qt3/op.md#op-hexbinary-equal) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-hexBinary-greater-than](qt3/op.md#op-hexbinary-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-hexBinary-less-than](qt3/op.md#op-hexbinary-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-intersect](qt3/op.md#op-intersect) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-is-same-node](qt3/op.md#op-is-same-node) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-multiply-dayTimeDuration](qt3/op.md#op-multiply-daytimeduration) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-multiply-yearMonthDuration](qt3/op.md#op-multiply-yearmonthduration) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-node-after](qt3/op.md#op-node-after) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-node-before](qt3/op.md#op-node-before) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-NOTATION-equal](qt3/op.md#op-notation-equal) | 0 | – | – | – | – |
| [op-numeric-add](qt3/op.md#op-numeric-add) | 131 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-equal](qt3/op.md#op-numeric-equal) | 178 | 100% ✅ | 100% ✅ | 100% ✅ | 98.9% ✅ · 1.1% ❌ |
| [op-numeric-divide](qt3/op.md#op-numeric-divide) | 119 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-greater-than](qt3/op.md#op-numeric-greater-than) | 92 | 100% ✅ | 100% ✅ | 100% ✅ | 98.9% ✅ · 1.1% ❌ |
| [op-numeric-integer-divide](qt3/op.md#op-numeric-integer-divide) | 125 | 100% ✅ | 100% ✅ | 100% ✅ | 99.2% ✅ · 0.8% ❌ |
| [op-numeric-less-than](qt3/op.md#op-numeric-less-than) | 154 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-mod](qt3/op.md#op-numeric-mod) | 113 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-multiply](qt3/op.md#op-numeric-multiply) | 73 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-subtract](qt3/op.md#op-numeric-subtract) | 106 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-unary-minus](qt3/op.md#op-numeric-unary-minus) | 62 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-numeric-unary-plus](qt3/op.md#op-numeric-unary-plus) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-QName-equal](qt3/op.md#op-qname-equal) | 36 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-string-equal](qt3/op.md#op-string-equal) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-string-greater-than](qt3/op.md#op-string-greater-than) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-string-less-than](qt3/op.md#op-string-less-than) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dates](qt3/op.md#op-subtract-dates) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dateTimes](qt3/op.md#op-subtract-datetimes) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDuration-from-date](qt3/op.md#op-subtract-daytimeduration-from-date) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDuration-from-dateTime](qt3/op.md#op-subtract-daytimeduration-from-datetime) | 20 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDuration-from-time](qt3/op.md#op-subtract-daytimeduration-from-time) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-dayTimeDurations](qt3/op.md#op-subtract-daytimedurations) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-times](qt3/op.md#op-subtract-times) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-yearMonthDuration-from-date](qt3/op.md#op-subtract-yearmonthduration-from-date) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-yearMonthDuration-from-dateTime](qt3/op.md#op-subtract-yearmonthduration-from-datetime) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-subtract-yearMonthDurations](qt3/op.md#op-subtract-yearmonthdurations) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-time-equal](qt3/op.md#op-time-equal) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-time-greater-than](qt3/op.md#op-time-greater-than) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-time-less-than](qt3/op.md#op-time-less-than) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-to](qt3/op.md#op-to) | 166 | 100% ✅ | 100% ✅ | 100% ✅ | 92.2% ✅ · 7.8% ❌ |
| [op-union](qt3/op.md#op-union) | 20 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-yearMonthDuration-greater-than](qt3/op.md#op-yearmonthduration-greater-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-yearMonthDuration-less-than](qt3/op.md#op-yearmonthduration-less-than) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [op-same-key](qt3/op.md#op-same-key) | 11 | 100% ✅ | 100% ✅ | 100% ✅ | 90.9% ✅ · 9.1% ❌ |
| **All** | 3545 | 100% ✅ | 100% ✅ | 100% ✅ | 99.5% ✅ · 0.5% ❌ |

## [Grammar productions](qt3/prod.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [prod-AllowingEmpty](qt3/prod.md#prod-allowingempty) | 0 | – | – | – | – |
| [prod-Annotation](qt3/prod.md#prod-annotation) | 0 | – | – | – | – |
| [prod-ArrayTest](qt3/prod.md#prod-arraytest) | 47 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ArrowPostfix](qt3/prod.md#prod-arrowpostfix) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep](qt3/prod.md#prod-axisstep) | 236 | 100% ✅ | 100% ✅ | 100% ✅ | 99.2% ✅ · 0.8% ❌ |
| [prod-AxisStep.abbr](qt3/prod.md#prod-axisstepabbr) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.ancestor](qt3/prod.md#prod-axisstepancestor) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.ancestor-or-self](qt3/prod.md#prod-axisstepancestor-or-self) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.following](qt3/prod.md#prod-axisstepfollowing) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.following-sibling](qt3/prod.md#prod-axisstepfollowing-sibling) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.preceding](qt3/prod.md#prod-axissteppreceding) | 17 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.preceding-sibling](qt3/prod.md#prod-axissteppreceding-sibling) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.static-typing](qt3/prod.md#prod-axisstepstatic-typing) | 15 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [prod-AxisStep.unabbr](qt3/prod.md#prod-axisstepunabbr) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-BaseURIDecl](qt3/prod.md#prod-baseuridecl) | 0 | – | – | – | – |
| [prod-BoundarySpaceDecl](qt3/prod.md#prod-boundaryspacedecl) | 0 | – | – | – | – |
| [prod-CastableExpr](qt3/prod.md#prod-castableexpr) | 840 | 99.8% ✅ · 0.2% ⚪ | 99.8% ✅ · 0.2% ⚪ | 100% ✅ | 99.6% ✅ · 0.1% ❌ · 0.2% ⚪ |
| [prod-CastExpr](qt3/prod.md#prod-castexpr) | 2739 | 99.7% ✅ · 0.3% ⚪ | 99.7% ✅ · 0.3% ⚪ | 100% ✅ | 99.6% ✅ · 0.2% ❌ · 0.3% ⚪ |
| [prod-CastExpr.derived](qt3/prod.md#prod-castexprderived) | 151 | 98.0% ✅ · 2.0% ⚪ | 98.0% ✅ · 2.0% ⚪ | 100% ✅ | 98.0% ✅ · 2.0% ⚪ |
| [prod-CastExpr.schema](qt3/prod.md#prod-castexprschema) | 0 | – | – | – | – |
| [prod-Comment](qt3/prod.md#prod-comment) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-CompAttrConstructor](qt3/prod.md#prod-compattrconstructor) | 0 | – | – | – | – |
| [prod-CompDocConstructor](qt3/prod.md#prod-compdocconstructor) | 0 | – | – | – | – |
| [prod-CompCommentConstructor](qt3/prod.md#prod-compcommentconstructor) | 0 | – | – | – | – |
| [prod-CompElemConstructor](qt3/prod.md#prod-compelemconstructor) | 0 | – | – | – | – |
| [prod-CompNamespaceConstructor](qt3/prod.md#prod-compnamespaceconstructor) | 0 | – | – | – | – |
| [prod-CompPIConstructor](qt3/prod.md#prod-comppiconstructor) | 0 | – | – | – | – |
| [prod-CompTextConstructor](qt3/prod.md#prod-comptextconstructor) | 0 | – | – | – | – |
| [prod-ConstructionDecl](qt3/prod.md#prod-constructiondecl) | 0 | – | – | – | – |
| [prod-ConstructionDecl.schema](qt3/prod.md#prod-constructiondeclschema) | 0 | – | – | – | – |
| [prod-ContextItemDecl](qt3/prod.md#prod-contextitemdecl) | 0 | – | – | – | – |
| [prod-ContextItemExpr](qt3/prod.md#prod-contextitemexpr) | 43 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-CopyNamespacesDecl](qt3/prod.md#prod-copynamespacesdecl) | 0 | – | – | – | – |
| [prod-CountClause](qt3/prod.md#prod-countclause) | 0 | – | – | – | – |
| [prod-CurlyArrayConstructor](qt3/prod.md#prod-curlyarrayconstructor) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-DecimalFormatDecl](qt3/prod.md#prod-decimalformatdecl) | 0 | – | – | – | – |
| [prod-DefaultCollationDecl](qt3/prod.md#prod-defaultcollationdecl) | 0 | – | – | – | – |
| [prod-DefaultNamespaceDecl](qt3/prod.md#prod-defaultnamespacedecl) | 0 | – | – | – | – |
| [prod-DirAttributeList](qt3/prod.md#prod-dirattributelist) | 0 | – | – | – | – |
| [prod-DirectConstructor](qt3/prod.md#prod-directconstructor) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-DirElemConstructor](qt3/prod.md#prod-direlemconstructor) | 0 | – | – | – | – |
| [prod-DirElemContent](qt3/prod.md#prod-direlemcontent) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-DirElemContent.namespace](qt3/prod.md#prod-direlemcontentnamespace) | 0 | – | – | – | – |
| [prod-DirElemContent.whitespace](qt3/prod.md#prod-direlemcontentwhitespace) | 0 | – | – | – | – |
| [prod-EmptyOrderDecl](qt3/prod.md#prod-emptyorderdecl) | 0 | – | – | – | – |
| [prod-EQName](qt3/prod.md#prod-eqname) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 96.4% ✅ · 3.6% ❌ |
| [prod-ExtensionExpr](qt3/prod.md#prod-extensionexpr) | 0 | – | – | – | – |
| [prod-FLWORExpr](qt3/prod.md#prod-flworexpr) | 0 | – | – | – | – |
| [prod-FLWORExpr.static-typing](qt3/prod.md#prod-flworexprstatic-typing) | 0 | – | – | – | – |
| [prod-ForClause](qt3/prod.md#prod-forclause) | 75 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-FunctionCall](qt3/prod.md#prod-functioncall) | 59 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-FunctionDecl](qt3/prod.md#prod-functiondecl) | 0 | – | – | – | – |
| [prod-GeneralComp.eq](qt3/prod.md#prod-generalcompeq) | 119 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.ge](qt3/prod.md#prod-generalcompge) | 58 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.gt](qt3/prod.md#prod-generalcompgt) | 67 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.le](qt3/prod.md#prod-generalcomple) | 57 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.lt](qt3/prod.md#prod-generalcomplt) | 74 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.ne](qt3/prod.md#prod-generalcompne) | 89 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GroupByClause](qt3/prod.md#prod-groupbyclause) | 0 | – | – | – | – |
| [prod-IfExpr](qt3/prod.md#prod-ifexpr) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-InlineFunctionExpr](qt3/prod.md#prod-inlinefunctionexpr) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-InstanceofExpr](qt3/prod.md#prod-instanceofexpr) | 272 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-LetClause](qt3/prod.md#prod-letclause) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-Literal](qt3/prod.md#prod-literal) | 118 | 100% ✅ | 100% ✅ | 100% ✅ | 98.3% ✅ · 1.7% ❌ |
| [prod-Lookup](qt3/prod.md#prod-lookup) | 102 | 100% ✅ | 100% ✅ | 100% ✅ | 99.0% ✅ · 1.0% ❌ |
| [prod-MapConstructor](qt3/prod.md#prod-mapconstructor) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-MapTest](qt3/prod.md#prod-maptest) | 44 | 100% ✅ | 100% ✅ | 100% ✅ | 93.2% ✅ · 6.8% ❌ |
| [prod-ModuleImport](qt3/prod.md#prod-moduleimport) | 0 | – | – | – | – |
| [prod-NamedFunctionRef](qt3/prod.md#prod-namedfunctionref) | 546 | 100% ✅ | 100% ✅ | 100% ✅ | 99.4% ✅ · 0.6% ❌ |
| [prod-NamespaceDecl](qt3/prod.md#prod-namespacedecl) | 0 | – | – | – | – |
| [prod-NameTest](qt3/prod.md#prod-nametest) | 51 | 100% ✅ | 100% ✅ | 100% ✅ | 90.2% ✅ · 9.8% ❌ |
| [prod-NodeTest](qt3/prod.md#prod-nodetest) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 86.2% ✅ · 13.8% ❌ |
| [prod-OptionDecl](qt3/prod.md#prod-optiondecl) | 0 | – | – | – | – |
| [prod-OptionDecl.serialization](qt3/prod.md#prod-optiondeclserialization) | 0 | – | – | – | – |
| [prod-OrExpr](qt3/prod.md#prod-orexpr) | 329 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-OrderByClause](qt3/prod.md#prod-orderbyclause) | 0 | – | – | – | – |
| [prod-OrderingModeDecl](qt3/prod.md#prod-orderingmodedecl) | 0 | – | – | – | – |
| [prod-PathExpr](qt3/prod.md#prod-pathexpr) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ParenthesizedExpr](qt3/prod.md#prod-parenthesizedexpr) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-PositionalVar](qt3/prod.md#prod-positionalvar) | 0 | – | – | – | – |
| [prod-Predicate](qt3/prod.md#prod-predicate) | 165 | 100% ✅ | 100% ✅ | 100% ✅ | 99.4% ✅ · 0.6% ❌ |
| [prod-QuantifiedExpr](qt3/prod.md#prod-quantifiedexpr) | 161 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ReturnClause](qt3/prod.md#prod-returnclause) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-SchemaImport](qt3/prod.md#prod-schemaimport) | 0 | – | – | – | – |
| [prod-SequenceType](qt3/prod.md#prod-sequencetype) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-SquareArrayConstructor](qt3/prod.md#prod-squarearrayconstructor) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-StepExpr](qt3/prod.md#prod-stepexpr) | 3 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-StringConstructor](qt3/prod.md#prod-stringconstructor) | 0 | – | – | – | – |
| [prod-SwitchExpr](qt3/prod.md#prod-switchexpr) | 0 | – | – | – | – |
| [prod-TreatExpr](qt3/prod.md#prod-treatexpr) | 61 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-TryCatchExpr](qt3/prod.md#prod-trycatchexpr) | 0 | – | – | – | – |
| [prod-TypeswitchExpr](qt3/prod.md#prod-typeswitchexpr) | 0 | – | – | – | – |
| [prod-UnorderedExpr](qt3/prod.md#prod-unorderedexpr) | 0 | – | – | – | – |
| [prod-UnaryLookup](qt3/prod.md#prod-unarylookup) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ValidateExpr](qt3/prod.md#prod-validateexpr) | 0 | – | – | – | – |
| [prod-ValueComp](qt3/prod.md#prod-valuecomp) | 95 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-VarDecl](qt3/prod.md#prod-vardecl) | 0 | – | – | – | – |
| [prod-VarDecl.external](qt3/prod.md#prod-vardeclexternal) | 0 | – | – | – | – |
| [prod-VarDefaultValue](qt3/prod.md#prod-vardefaultvalue) | 0 | – | – | – | – |
| [prod-VersionDecl](qt3/prod.md#prod-versiondecl) | 0 | – | – | – | – |
| [prod-WhereClause](qt3/prod.md#prod-whereclause) | 0 | – | – | – | – |
| [prod-WindowClause](qt3/prod.md#prod-windowclause) | 0 | – | – | – | – |
| **All** | 7121 | 99.6% ✅ · 0.4% ⚪ | 99.6% ✅ · 0.4% ⚪ | 99.8% ✅ · 0.2% ⚪ | 99.2% ✅ · 0.4% ❌ · 0.4% ⚪ |

## [Miscellaneous](qt3/misc.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [misc-CombinedErrorCodes](qt3/misc.md#misc-combinederrorcodes) | 0 | – | – | – | – |
| [misc-AnnexE](qt3/misc.md#misc-annexe) | 0 | – | – | – | – |
| [misc-AppendixA4](qt3/misc.md#misc-appendixa4) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [misc-ErrorsAndOptimization](qt3/misc.md#misc-errorsandoptimization) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [misc-HigherOrderFunctions](qt3/misc.md#misc-higherorderfunctions) | 48 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [misc-JsonTestSuite](qt3/misc.md#misc-jsontestsuite) | 0 | – | – | – | – |
| [misc-StaticContext](qt3/misc.md#misc-staticcontext) | 0 | – | – | – | – |
| [misc-Surrogates](qt3/misc.md#misc-surrogates) | 17 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [misc-UCACollation](qt3/misc.md#misc-ucacollation) | 89 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [misc-XMLEdition](qt3/misc.md#misc-xmledition) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 170 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |

## [Serialization](qt3/ser.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [method-adaptive](qt3/ser.md#method-adaptive) | 0 | – | – | – | – |
| [method-html](qt3/ser.md#method-html) | 0 | – | – | – | – |
| [method-json](qt3/ser.md#method-json) | 0 | – | – | – | – |
| [method-text](qt3/ser.md#method-text) | 0 | – | – | – | – |
| [method-xhtml](qt3/ser.md#method-xhtml) | 0 | – | – | – | – |
| [method-xml](qt3/ser.md#method-xml) | 0 | – | – | – | – |
| **All** | 0 | – | – | – | – |

## [Applications and use cases](qt3/app.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [app-CatalogCheck](qt3/app.md#app-catalogcheck) | 0 | – | – | – | – |
| [app-Demos](qt3/app.md#app-demos) | 0 | – | – | – | – |
| [app-Duplicates](qt3/app.md#app-duplicates) | 0 | – | – | – | – |
| [app-FunctxFn](qt3/app.md#app-functxfn) | 407 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [app-FunctxFunctx](qt3/app.md#app-functxfunctx) | 0 | – | – | – | – |
| [app-UseCaseCompoundValues](qt3/app.md#app-usecasecompoundvalues) | 0 | – | – | – | – |
| [app-UseCaseJSON](qt3/app.md#app-usecasejson) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | – |
| [app-UseCaseNLP](qt3/app.md#app-usecasenlp) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | – |
| [app-UseCaseNS](qt3/app.md#app-usecasens) | 0 | – | – | – | – |
| [app-UseCasePARTS](qt3/app.md#app-usecaseparts) | 0 | – | – | – | – |
| [app-UseCaseR](qt3/app.md#app-usecaser) | 0 | – | – | – | – |
| [app-UseCaseR31](qt3/app.md#app-usecaser31) | 0 | – | – | – | – |
| [app-UseCaseSEQ](qt3/app.md#app-usecaseseq) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [app-UseCaseSGML](qt3/app.md#app-usecasesgml) | 0 | – | – | – | – |
| [app-UseCaseSTRING](qt3/app.md#app-usecasestring) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [app-UseCaseTREE](qt3/app.md#app-usecasetree) | 0 | – | – | – | – |
| [app-UseCaseXMP](qt3/app.md#app-usecasexmp) | 0 | – | – | – | – |
| [app-Walmsley](qt3/app.md#app-walmsley) | 0 | – | – | – | – |
| [app-XMark](qt3/app.md#app-xmark) | 0 | – | – | – | – |
| [app-spec-examples](qt3/app.md#app-spec-examples) | 548 | 100% ✅ | 100% ✅ | 96.4% ✅ · 3.6% ⚪ | 95.8% ✅ · 0.9% ❌ · 3.3% ⚪ |
| **All** | 962 | 100% ✅ | 100% ✅ | 97.9% ✅ · 2.1% ⚪ | 97.6% ✅ · 0.5% ❌ · 1.9% ⚪ |
