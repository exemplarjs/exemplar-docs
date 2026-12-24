# XSLT conformance

[Conformance](index.md)

W3C XSLT 3.0 test suite. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Category | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Attributes](xslt30/attr.md) | 1480 | 78.4% ✅ · 21.6% ⚪ | 78.4% ✅ · 21.6% ⚪ | 78.4% ✅ · 0.1% ❌ · 21.5% ⚪ | 76.4% ✅ · 0.6% ❌ · 23.0% ⚪ |
| [Declarations](xslt30/decl.md) | 1329 | 83.1% ✅ · 16.9% ⚪ | 83.1% ✅ · 16.9% ⚪ | 83.1% ✅ · 16.9% ⚪ | 61.8% ✅ · 1.0% ❌ · 37.2% ⚪ |
| [Expressions](xslt30/expr.md) | 724 | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 90.5% ✅ · 1.5% ❌ · 8.0% ⚪ |
| [Functions](xslt30/fn.md) | 1224 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 98.8% ✅ · 0.2% ❌ · 1.0% ⚪ | 94.9% ✅ · 0.8% ❌ · 4.3% ⚪ |
| [Instructions](xslt30/insn.md) | 1653 | 95.6% ✅ · 4.4% ⚪ | 95.6% ✅ · 4.4% ⚪ | 95.0% ✅ · 0.1% ❌ · 5.0% ⚪ | 88.3% ✅ · 2.2% ❌ · 9.4% ⚪ |
| [Miscellaneous](xslt30/misc.md) | 2159 | 96.9% ✅ · 3.1% ⚪ | 96.9% ✅ · 3.1% ⚪ | 97.3% ✅ · 0.1% ❌ · 2.7% ⚪ | 93.5% ✅ · 0.8% ❌ · 5.7% ⚪ |
| [Streaming](xslt30/strm.md) | 2521 | 89.1% ✅ · 10.9% ⚪ | 89.1% ✅ · 10.9% ⚪ | 89.0% ✅ · 11.0% ⚪ | 73.0% ✅ · 27.0% ⚪ |
| [Types](xslt30/type.md) | 849 | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 95.8% ✅ · 0.7% ❌ · 3.5% ⚪ |
| **All** | 11935 | 91.1% ✅ · 8.9% ⚪ | 91.1% ✅ · 8.9% ⚪ | 91.1% ✅ · 0.1% ❌ · 8.8% ⚪ | 82.9% ✅ · 0.9% ❌ · 16.2% ⚪ |

## Claimed features

A failure counts as unsupported (⚪) when the test declares a dependency its processor does not claim here. The last column but one lists the claims not yet checked against the vendor's documentation.

| Processor | Claims | Does not claim | Unconfirmed | Source |
| --- | --- | --- | --- | --- |
| exemplar | higher&#95;order&#95;functions, XPath&#95;3.1, dtd, namespace&#95;axis, serialization, HTML5, HTML4, dynamic&#95;evaluation, XSD&#95;1.1, xsl-stylesheet-processing-instruction, disabling&#95;output&#95;escaping, packages, backwards&#95;compatibility, xinclude, combinations&#95;for&#95;numbering: CIRCLED DIGIT ONE / PARENTHESIZED DIGIT ONE / DIGIT ONE FULL STOP / DIGIT ONE COMMA / DINGBAT NEGATIVE CIRCLED DIGIT ONE / DOUBLE CIRCLED DIGIT ONE / DINGBAT CIRCLED SANS-SERIF DIGIT ONE / DINGBAT NEGATIVE CIRCLED SANS-SERIF DIGIT ONE / PARENTHESIZED IDEOGRAPH ONE / CIRCLED IDEOGRAPH ONE / AEGEAN NUMBER ONE / COPTIC EPACT DIGIT ONE / RUMI DIGIT ONE / BRAHMI NUMBER ONE / SINHALA ARCHAIC DIGIT ONE / COUNTING ROD UNIT DIGIT ONE / MENDE KIKAKUI DIGIT ONE, languages&#95;for&#95;numbering: none, year&#95;component&#95;values: support negative year / support year above 9999 / support year zero, package&#95;version&#95;resolution: highest&#95;version, additional&#95;normalization&#95;form: support NFD / support NFKC / support NFKD / support NFD NFKC NFKD, default&#95;html&#95;version: 5, supported&#95;calendars&#95;in&#95;date&#95;formatting&#95;functions: ISO, available&#95;documents: none, ignore&#95;doc&#95;failure: none, unicode-version: none | streaming (Streaming is not implemented), schema&#95;aware (exemplar is not schema-aware), XML&#95;1.1 (Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written), available&#95;documents (Documents on the web are not fetched), unicode-version (Character classes follow the JavaScript engine's Unicode version) | – | exemplar's own documentation of what it supports |
| exemplar (async) | higher&#95;order&#95;functions, XPath&#95;3.1, dtd, namespace&#95;axis, serialization, HTML5, HTML4, dynamic&#95;evaluation, XSD&#95;1.1, xsl-stylesheet-processing-instruction, disabling&#95;output&#95;escaping, packages, backwards&#95;compatibility, xinclude, combinations&#95;for&#95;numbering: CIRCLED DIGIT ONE / PARENTHESIZED DIGIT ONE / DIGIT ONE FULL STOP / DIGIT ONE COMMA / DINGBAT NEGATIVE CIRCLED DIGIT ONE / DOUBLE CIRCLED DIGIT ONE / DINGBAT CIRCLED SANS-SERIF DIGIT ONE / DINGBAT NEGATIVE CIRCLED SANS-SERIF DIGIT ONE / PARENTHESIZED IDEOGRAPH ONE / CIRCLED IDEOGRAPH ONE / AEGEAN NUMBER ONE / COPTIC EPACT DIGIT ONE / RUMI DIGIT ONE / BRAHMI NUMBER ONE / SINHALA ARCHAIC DIGIT ONE / COUNTING ROD UNIT DIGIT ONE / MENDE KIKAKUI DIGIT ONE, languages&#95;for&#95;numbering: none, year&#95;component&#95;values: support negative year / support year above 9999 / support year zero, package&#95;version&#95;resolution: highest&#95;version, additional&#95;normalization&#95;form: support NFD / support NFKC / support NFKD / support NFD NFKC NFKD, default&#95;html&#95;version: 5, supported&#95;calendars&#95;in&#95;date&#95;formatting&#95;functions: ISO, available&#95;documents: none, ignore&#95;doc&#95;failure: none, unicode-version: none | streaming (Streaming is not implemented), schema&#95;aware (exemplar is not schema-aware), XML&#95;1.1 (Functions make strings of XML 1.0 characters only, though documents in XML 1.1 are read and written), available&#95;documents (Documents on the web are not fetched), unicode-version (Character classes follow the JavaScript engine's Unicode version) | – | exemplar's own documentation of what it supports |
| Saxon-HE | higher&#95;order&#95;functions, XPath&#95;3.1, dtd, namespace&#95;axis, serialization, HTML5, HTML4, dynamic&#95;evaluation, XSD&#95;1.1, backwards&#95;compatibility, disabling&#95;output&#95;escaping, packages, xsl-stylesheet-processing-instruction, XML&#95;1.1, xinclude, year&#95;component&#95;values: support negative year / support year above 9999 / support year zero, languages&#95;for&#95;numbering: none, combinations&#95;for&#95;numbering: CIRCLED DIGIT ONE / PARENTHESIZED DIGIT ONE / DIGIT ONE FULL STOP / GREEK SMALL LETTER ALPHA (TRADITIONAL) / GREEK SMALL LETTER ALPHA (ALPHABETIC) / DINGBAT NEGATIVE CIRCLED DIGIT ONE / DOUBLE CIRCLED DIGIT ONE / DINGBAT CIRCLED SANS-SERIF DIGIT ONE / DINGBAT NEGATIVE CIRCLED SANS-SERIF DIGIT ONE / PARENTHESIZED IDEOGRAPH ONE / CIRCLED IDEOGRAPH ONE / AEGEAN NUMBER ONE / RUMI DIGIT ONE / BRAHMI NUMBER ONE / COUNTING ROD UNIT DIGIT ONE / DIGIT ONE COMMA, unicode-version: 6.2, package&#95;version&#95;resolution: highest&#95;version, default&#95;html&#95;version: 5, ignore&#95;doc&#95;failure: none | streaming (Streaming needs Saxon-EE), schema&#95;aware (Schema awareness needs Saxon-EE) | dtd, namespace&#95;axis, HTML5, HTML4, XSD&#95;1.1, disabling&#95;output&#95;escaping, xsl-stylesheet-processing-instruction, year&#95;component&#95;values, languages&#95;for&#95;numbering, combinations&#95;for&#95;numbering, unicode-version, package&#95;version&#95;resolution, default&#95;html&#95;version, ignore&#95;doc&#95;failure | https://www.saxonica.com/products/feature-matrix-12.xml |
| Saxon-JS 2 | higher&#95;order&#95;functions, XPath&#95;3.1, namespace&#95;axis, serialization, HTML5, dynamic&#95;evaluation, XSD&#95;1.1, backwards&#95;compatibility, disabling&#95;output&#95;escaping, year&#95;component&#95;values: support negative year / support year zero, languages&#95;for&#95;numbering: none, combinations&#95;for&#95;numbering: CIRCLED DIGIT ONE / PARENTHESIZED DIGIT ONE / DIGIT ONE FULL STOP / GREEK SMALL LETTER ALPHA (TRADITIONAL) / GREEK SMALL LETTER ALPHA (ALPHABETIC) / DINGBAT NEGATIVE CIRCLED DIGIT ONE / DOUBLE CIRCLED DIGIT ONE / DINGBAT CIRCLED SANS-SERIF DIGIT ONE / DINGBAT NEGATIVE CIRCLED SANS-SERIF DIGIT ONE / PARENTHESIZED IDEOGRAPH ONE / CIRCLED IDEOGRAPH ONE, unicode-version: 6.2, default&#95;html&#95;version: 5, maximum&#95;number&#95;of&#95;decimal&#95;digits: 30 / 50, recognize&#95;id&#95;as&#95;uri&#95;fragment: none, unparsed&#95;text&#95;encoding: none, available&#95;documents: none, ignore&#95;doc&#95;failure: none | XML&#95;1.1 (Saxon-JS's serializer does not write XML 1.1), streaming (Saxon-JS leaves out streaming), schema&#95;aware (Saxon-JS leaves out schema awareness), packages (Saxon-JS runs packages but its own compiler does not compile them), dtd (Saxon-JS's parser reads no DTD), HTML4 (Saxon-JS writes HTML 5 only), xinclude (Saxon-JS reads its source without XInclude) | namespace&#95;axis, HTML5, disabling&#95;output&#95;escaping, languages&#95;for&#95;numbering, combinations&#95;for&#95;numbering, unicode-version, default&#95;html&#95;version, maximum&#95;number&#95;of&#95;decimal&#95;digits, recognize&#95;id&#95;as&#95;uri&#95;fragment, unparsed&#95;text&#95;encoding, ignore&#95;doc&#95;failure | https://www.npmjs.com/package/saxon-js and https://www.saxonica.com/products/feature-matrix-12.xml |

## exemplar and Saxon-HE

Both gave an output for 11930 tests: 11368 identical, 562 that differ.

| Status | Tests | Meaning |
| --- | --- | --- |
| triage | 0 | exemplar does not pass, and the difference is not listed: to look into |
| known | 0 | listed in `known-differences.json` with its reason |
| listed | 0 | exemplar fails the test as `expected-failures.json` lists |
| unsupported | 68 | the test needs a feature exemplar does not claim |
| suite | 20 | the suite requires exemplar's result, and the reference does not pass |
| allowed | 474 | both pass: the suite allows either result |

## Disputed tests

We believe these tests are invalid, so none counts towards any processor or the number of tests.

| Test set | Test | Reason |
| --- | --- | --- |
| Attributes: static | ⚠️ static-012 | Expects XTDE0700, the error for a template parameter with no value. The parameter is a static stylesheet parameter, which is implicitly mandatory because it has no default and its type refuses the empty sequence (XTDE0050). XSLT 3.0 §2.3.2: "It is a dynamic error if a stylesheet declares a visible stylesheet parameter that is explicitly or implicitly mandatory, and no value for this parameter is supplied when the stylesheet is primed."; XSLT 3.0 §9.2.2: "It is a dynamic error if a template that has an explicitly mandatory or implicitly mandatory parameter is invoked without supplying a value for that parameter." |
| Attributes: static | ⚠️ static-013 | Expects XTDE0050, the error for a mandatory parameter with no value. The parameter has a select attribute, so it is not mandatory; its default has the wrong type (XTTE0590). XSLT 3.0 §9.2.2: "An explicit default for a parameter is indicated by the presence of either a select attribute or a non-empty sequence constructor."; XSLT 3.0 §9.2.1: "It is a type error if the conversion of the supplied value of a parameter to its required type fails." |
| Attributes: static | ⚠️ static-032 | Uses / to collect text nodes that each stand alone, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Attributes: validation | ⚠️ validation-0104 | default-validation="strict" breaks two rules: it is not a permitted value (XTSE0020), and it needs a schema-aware processor (XTSE1660). The test accepts only the second. XSLT 3.0 §2.2: "It is a static error if an attribute (other than an attribute written using curly brackets in a position where an attribute value template is permitted) contains a value that is not one of the permitted values for that attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Declarations: accumulator | ⚠️ accumulator-038 | Starts at a private template, which is XTDE0040. The test accepts only the type error XPTY0004. XSLT 3.0 §2.3.4: "It is a dynamic error if the invocation of the stylesheet specifies a template name that does not match the expanded QName of a named template defined in the stylesheet, whose visibility is public or final."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Declarations: include | ⚠️ include-0102 | Includes a stylesheet through a fragment identifier, which a processor need not support. The suite itself marks the test "missing-dependency-embedded". XSLT 3.0 §3.11.1: "it is implementation-defined which URI schemes are supported, whether fragment identifiers are supported, and what media types are supported" |
| Declarations: include | ⚠️ include-0103 | Includes a stylesheet through a fragment identifier, which a processor need not support. The suite itself marks the test "missing-dependency-embedded". XSLT 3.0 §3.11.1: "it is implementation-defined which URI schemes are supported, whether fragment identifiers are supported, and what media types are supported" |
| Declarations: output | ⚠️ output-0187 | Asks for XML 1.1 output, which a serializer need not support (SESU0013). The test accepts only the other error in the stylesheet. Serialization 3.1 §5.1.1: "A serialization error &#91;err:SESU0013&#93; results if the value of the version parameter specifies a version of XML that is not supported by the serializer"; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Declarations: output | ⚠️ output-0284 | Asks for XML 1.1 output, which a serializer need not support (SESU0013). The test accepts only the other error in the stylesheet. Serialization 3.1 §5.1.1: "A serialization error &#91;err:SESU0013&#93; results if the value of the version parameter specifies a version of XML that is not supported by the serializer"; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Declarations: package | ⚠️ package-021err | The used package names its functions me:function1#0 and me:function2#0, which are no names (XTSE0020). The test accepts only XTSE3050. XSLT 3.0 §2.2: "It is a static error if an attribute (other than an attribute written using curly brackets in a position where an attribute value template is permitted) contains a value that is not one of the permitted values for that attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Declarations: package | ⚠️ package-022err | An xsl:accept has component="function#0", which is no kind of component (XTSE0020). The test accepts only XTSE3050. XSLT 3.0 §2.2: "It is a static error if an attribute (other than an attribute written using curly brackets in a position where an attribute value template is permitted) contains a value that is not one of the permitted values for that attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Declarations: package | ⚠️ package-200 | The version is '1.0.0' with the quotes included, so it is not a valid version range (XTSE0020). No package matches it either (XTSE3000), and the test accepts only that. XSLT 3.0 §3.5.2: "The value of the package-version attribute, if present, must conform to the rules for a PackageVersionRange given in 3.5.1 Versions of a Package"; XSLT 3.0 §2.2: "It is a static error if an attribute (other than an attribute written using curly brackets in a position where an attribute value template is permitted) contains a value that is not one of the permitted values for that attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Functions: base-uri | ⚠️ base-uri-052 | Expects XInclude not to update the xml:base of the included element. The catalog itself says "Xerces doesn't appear to do this". XInclude 1.0 §4.5.5: "If an xml:base attribute information item is already present, it is replaced by the new attribute." |
| Functions: document | ⚠️ document-1503 | Needs fragment identifiers to work in document(), but does not declare it, as id-001 does. A processor that does not recognise the media type raises XTDE1160. XSLT 3.0 §20.1: "The set of media types recognized by a processor is implementation-defined." |
| Functions: extension-functions | ⚠️ extension-functions-0105 | Expects XTSE0800, a code that XSLT 3.0 no longer has. The rule is now XTSE0085, which math-3702 in the same suite expects. XSLT 3.0 §24: "It is a static error to use a prefix bound to a reserved namespace in the &#91;xsl:&#93;extension-element-prefixes attribute." |
| Functions: json-to-xml | ⚠️ json-to-xml-typed-010 | Is for processors without schema support, but the stylesheet has xsl:import-schema, so it must fail with XTSE1650 before the expected XTDE3245 can arise. XSLT 3.0 §27.2: "A non-schema-aware processor must signal a static error if a package includes an xsl:import-schema declaration." |
| Functions: key | ⚠️ key-092 | xsl:key has a use attribute and also content (XTSE1205), and the content is not allowed there (XTSE0010). The test accepts only the second. XSLT 3.0 §20.2.1: "It is a static error if an xsl:key declaration has a use attribute and has non-empty content, or if it has empty content and no use attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Functions: stream-available | ⚠️ stream-available-004 | Expects true for a file that is not well-formed after its first tag, but false is allowed when streaming it would fail. XSLT 3.0 §18.1.3: "If the function returns false, the caller can conclude that either one of the above conditions is not satisfied, or the processor detected some other condition that would prevent a call on xsl:source-document with streamable="yes" executing successfully" |
| Functions: stream-available | ⚠️ stream-available-005 | Expects true for a file that is not well-formed after its first tag, but false is allowed when streaming it would fail. XSLT 3.0 §18.1.3: "If the function returns false, the caller can conclude that either one of the above conditions is not satisfied, or the processor detected some other condition that would prevent a call on xsl:source-document with streamable="yes" executing successfully" |
| Instructions: evaluate | ⚠️ evaluate-042 | Expects XPST0008 for an error inside an xsl:evaluate expression. That must be XTDE3160. XSLT 3.0 §10.4: "It is a dynamic error if the target expression is not a valid expression (that is, if a static error occurs when analyzing the string according to the rules of the XPath specification)" |
| Instructions: evaluate | ⚠️ evaluate-048 | Looks up document(), which xsl:evaluate need not offer (XPTY0004), and loads a web page that is not well-formed XML (FODC0002). The test accepts neither error. XSLT 3.0 §10.4.1: "this set deliberately excludes XSLT-defined functions in the standard function namespace" |
| Instructions: iterate | ⚠️ iterate-024 | Has a misplaced xsl:on-completion (XTSE0010) and an unknown attribute, export (XTSE0090). The test accepts only the first. XSLT 3.0 §3.2: "It is a static error for an element from the XSLT namespace to have an attribute whose namespace is either null (that is, an attribute with an unprefixed name) or the XSLT namespace, other than attributes defined for the element in this document."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Instructions: merge | ⚠️ merge-077 | Merges on city names, but the file is in order only without their spaces and hyphens, which the tests beside it remove: Tanumshede comes before Tanums Kommun (XTDE2220). The test accepts only XTDE3490, its other error. XSLT 3.0 §15.5: "It is a dynamic error if any input sequence to an xsl:merge instruction contains two items that are not correctly sorted according to the merge key values"; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Instructions: merge | ⚠️ merge-097 | Relies on Saxon's own collection URIs; the catalog itself says it is "not interoperable". Other processors must raise FODC0002. Functions and Operators 3.1 §14.6.4: "A dynamic error is raised &#91;err:FODC0002&#93; if available resource collections provides no mapping for the absolutized URI." |
| Instructions: number | ⚠️ number-2506 | Requires numbers in German words, but does not declare it, as number-0812 does. A processor without German uses its default language. XSLT 3.0 §12.4: "The set of languages for which numbering is supported is implementation-defined." |
| Instructions: sort | ⚠️ sort-079 | Requires exact UCA options, but the URI does not say fallback=no, so another collation may be used. XSLT 3.0 §13.4: "It might even, as a last resort, fall back to using codepoint collation." |
| Instructions: source-document | ⚠️ stream-006 | Accepts only FODC0005 for an invalid URI, but that error is optional. FODC0002 is also right. XSLT 3.0 §18.1: "The process of obtaining a document node given a URI is the same as for the docFO30 function."; Functions and Operators 3.1 §14.6.1: "A dynamic error may be raised &#91;err:FODC0005&#93; if &#36;uri is not a valid URI reference." |
| Instructions: source-document | ⚠️ non-stream-006 | Accepts only FODC0005 for an invalid URI, but that error is optional. FODC0002 is also right. XSLT 3.0 §18.1: "The process of obtaining a document node given a URI is the same as for the docFO30 function."; Functions and Operators 3.1 §14.6.1: "A dynamic error may be raised &#91;err:FODC0005&#93; if &#36;uri is not a valid URI reference." |
| Instructions: try | ⚠️ try-034 | Requires recovery to fail, but it may succeed. error-3530a, the same case, accepts both. XSLT 3.0 §8.3.1: "it is implementation-dependent whether an attempt to catch this error using xsl:catch will be successful" |
| Miscellaneous: collations | ⚠️ collations-1006 | A processor without the collation that default-collation names raises the static error XTSE0125, but the test accepts only FOCH0002 from it. XSLT 3.0 §3.7.1: "It is a static error if the value of an &#91;xsl:&#93;default-collation attribute, after resolving against the base URI, contains no URI that the implementation recognizes as a collation URI."; XSLT 3.0 §13.4: "the error code should be the same as if the collation URI were not recognized" |
| Miscellaneous: docbook | ⚠️ docbook-003 | Reads part of a document through a fragment identifier, whose effect is up to the processor. XSLT 3.0 §18.1: "The process of obtaining a document node given a URI is the same as for the docFO30 function."; Functions and Operators 3.1 §14.6.1: "The effect of a fragment identifier in the supplied URI is implementation-defined." |
| Miscellaneous: docbook | ⚠️ docbook-004 | Reads part of a document through a fragment identifier, whose effect is up to the processor. XSLT 3.0 §18.1: "The process of obtaining a document node given a URI is the same as for the docFO30 function."; Functions and Operators 3.1 §14.6.1: "The effect of a fragment identifier in the supplied URI is implementation-defined." |
| Miscellaneous: error | ⚠️ error-0600a | Expects XTTE0600, an XSLT 2.0 code that XSLT 3.0 does not have. The default of a template parameter has the wrong type (XTTE0590). XSLT 3.0 §9.2.1: "If no value was supplied by the caller, and if the parameter is not mandatory, then the default value is used as the supplied value"; XSLT 3.0 §9.2.1: "It is a type error if the conversion of the supplied value of a parameter to its required type fails." |
| Miscellaneous: error | ⚠️ error-0610d | Expects XTDE0700, the error for a template parameter with no value. The parameter is a stylesheet parameter, which is implicitly mandatory because it has no default and its type refuses the empty sequence (XTDE0050). XSLT 3.0 §2.3.2: "It is a dynamic error if a stylesheet declares a visible stylesheet parameter that is explicitly or implicitly mandatory, and no value for this parameter is supplied when the stylesheet is primed."; XSLT 3.0 §9.2.2: "It is a dynamic error if a template that has an explicitly mandatory or implicitly mandatory parameter is invoked without supplying a value for that parameter." |
| Miscellaneous: error | ⚠️ error-1660e | default-validation="strict" breaks two rules: it is not a permitted value (XTSE0020), and it needs a schema-aware processor (XTSE1660). The test accepts only the second. XSLT 3.0 §2.2: "It is a static error if an attribute (other than an attribute written using curly brackets in a position where an attribute value template is permitted) contains a value that is not one of the permitted values for that attribute."; XSLT 3.0 §2.14: "It is implementation-dependent which of the several errors is signaled." |
| Streaming: sf-copy-of | ⚠️ sf-copy-of-004 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sf-deep-equal | ⚠️ sf-deep-equal-009 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sf-reverse | ⚠️ sf-reverse-001 | Expects reverse(…)/@id to stay reversed, but / puts its nodes back in document order. XPath 3.1 §3.3.1.1: "The resulting node sequence is returned in document order." |
| Streaming: sf-snapshot | ⚠️ sf-snapshot-0201 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sf-xml-to-json | ⚠️ sf-xml-to-json-002 | Requires a space before some { and &#91; in indented JSON, but the layout is free. XSLT 3.0 §22.4: "The processor may insert whitespace between JSON tokens in order to improve readability. The specification imposes no constraints on how this is done." |
| Streaming: sf-xml-to-json | ⚠️ sf-xml-to-json-003 | Requires a space before some { and &#91; in indented JSON, but the layout is free. XSLT 3.0 §22.4: "The processor may insert whitespace between JSON tokens in order to improve readability. The specification imposes no constraints on how this is done." |
| Streaming: sf-xml-to-json | ⚠️ sf-xml-to-json-007 | Requires a space before some { and &#91; in indented JSON, but the layout is free. XSLT 3.0 §22.4: "The processor may insert whitespace between JSON tokens in order to improve readability. The specification imposes no constraints on how this is done." |
| Streaming: si-copy | ⚠️ si-copy-004 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: si-copy-of | ⚠️ si-copy-of-004 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: si-document | ⚠️ si-document-004 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: si-element | ⚠️ si-element-004 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: si-for-each-group | ⚠️ si-group-033 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: si-fork | ⚠️ si-fork-814 | Accepts only XTDE3365 for a duplicate key in an XPath map constructor. XSLT 3.0 §21.4 gives that code, but a processor with the XPath 3.1 feature must implement XPath 3.1, where the code is XQDY0137. XPath 3.1 §3.11.1.1: "If two or more entries have the same key value then a dynamic error is raised &#91;err:XQDY0137&#93;."; XSLT 3.0 §27.7: "A processor that claims conformance with the XPath 3.1 feature must implement XPath 3.1" |
| Streaming: si-iterate | ⚠️ si-iterate-036 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: si-result-document | ⚠️ si-result-document-004 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sx-ForExpr | ⚠️ sx-for-004 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sx-MapExpr | ⚠️ sx-MapExpr-007 | Accepts only XTDE3365 for a duplicate key in an XPath map constructor. XSLT 3.0 §21.4 gives that code, but a processor with the XPath 3.1 feature must implement XPath 3.1, where the code is XQDY0137. XPath 3.1 §3.11.1.1: "If two or more entries have the same key value then a dynamic error is raised &#91;err:XQDY0137&#93;."; XSLT 3.0 §27.7: "A processor that claims conformance with the XPath 3.1 feature must implement XPath 3.1" |
| Streaming: sx-SquareArrayConstructor | ⚠️ sx-square-array-018 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sx-SquareArrayConstructor | ⚠️ sx-square-array-019 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sx-SquareArrayConstructor | ⚠️ sx-square-array-117 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Streaming: sx-SquareArrayConstructor | ⚠️ sx-square-array-118 | Uses / over copies or separate elements, for example &#36;extra/@value, and expects a particular order. Nodes in separate trees may come in any order. XPath 3.1 §2.4.1: "The relative order of nodes in distinct trees is stable but implementation-dependent" |
| Types: date | ⚠️ date-018 | Expects 2026-12-23T13:13:00 to be in the future, and that time has passed |

## [Attributes](xslt30/attr.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [as](xslt30/attr.md#as) | 197 | 65.0% ✅ · 35.0% ⚪ | 65.0% ✅ · 35.0% ⚪ | 65.5% ✅ · 34.5% ⚪ | 60.4% ✅ · 39.6% ⚪ |
| [avt](xslt30/attr.md#avt) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [declared-modes](xslt30/attr.md#declared-modes) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [disable-output-escaping](xslt30/attr.md#disable-output-escaping) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 92.9% ✅ · 7.1% ❌ |
| [expand-text](xslt30/attr.md#expand-text) | 62 | 98.4% ✅ · 1.6% ⚪ | 98.4% ✅ · 1.6% ⚪ | 98.4% ✅ · 1.6% ⚪ | 98.4% ✅ · 1.6% ⚪ |
| [match](xslt30/attr.md#match) | 286 | 64.3% ✅ · 35.7% ⚪ | 64.3% ✅ · 35.7% ⚪ | 64.3% ✅ · 35.7% ⚪ | 64.0% ✅ · 0.3% ❌ · 35.7% ⚪ |
| [mode](xslt30/attr.md#mode) | 167 | 99.4% ✅ · 0.6% ⚪ | 99.4% ✅ · 0.6% ⚪ | 98.8% ✅ · 1.2% ⚪ | 98.8% ✅ · 1.2% ⚪ |
| [package-version](xslt30/attr.md#package-version) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 85.7% ✅ · 14.3% ⚪ |
| [select](xslt30/attr.md#select) | 157 | 100% ✅ | 100% ✅ | 100% ✅ | 99.4% ✅ · 0.6% ⚪ |
| [shadow](xslt30/attr.md#shadow) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [static](xslt30/attr.md#static) | 47 | 100% ✅ | 100% ✅ | 97.9% ✅ · 2.1% ❌ | 97.9% ✅ · 2.1% ❌ |
| [streamable](xslt30/attr.md#streamable) | 139 | 50.4% ✅ · 49.6% ⚪ | 50.4% ✅ · 49.6% ⚪ | 50.4% ✅ · 49.6% ⚪ | 49.6% ✅ · 50.4% ⚪ |
| [strip-type-annotations](xslt30/attr.md#strip-type-annotations) | 27 | 29.6% ✅ · 70.4% ⚪ | 29.6% ✅ · 70.4% ⚪ | 29.6% ✅ · 70.4% ⚪ | 7.4% ✅ · 11.1% ❌ · 81.5% ⚪ |
| [tunnel](xslt30/attr.md#tunnel) | 58 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [use-when](xslt30/attr.md#use-when) | 99 | 100% ✅ | 100% ✅ | 100% ✅ | 97.0% ✅ · 2.0% ❌ · 1.0% ⚪ |
| [validation](xslt30/attr.md#validation) | 62 | 11.3% ✅ · 88.7% ⚪ | 11.3% ✅ · 88.7% ⚪ | 14.5% ✅ · 85.5% ⚪ | 11.3% ✅ · 88.7% ⚪ |
| [version](xslt30/attr.md#version) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xpath-default-namespace](xslt30/attr.md#xpath-default-namespace) | 26 | 84.6% ✅ · 15.4% ⚪ | 84.6% ✅ · 15.4% ⚪ | 84.6% ✅ · 15.4% ⚪ | 84.6% ✅ · 15.4% ⚪ |
| **All** | 1480 | 78.4% ✅ · 21.6% ⚪ | 78.4% ✅ · 21.6% ⚪ | 78.4% ✅ · 0.1% ❌ · 21.5% ⚪ | 76.4% ✅ · 0.6% ❌ · 23.0% ⚪ |

## [Declarations](xslt30/decl.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [accept](xslt30/decl.md#accept) | 50 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ⚪ |
| [accumulator](xslt30/decl.md#accumulator) | 106 | 90.6% ✅ · 9.4% ⚪ | 90.6% ✅ · 9.4% ⚪ | 90.6% ✅ · 9.4% ⚪ | 88.7% ✅ · 0.9% ❌ · 10.4% ⚪ |
| [attribute-set](xslt30/decl.md#attribute-set) | 49 | 100% ✅ | 100% ✅ | 100% ✅ | 98.0% ✅ · 2.0% ❌ |
| [character-map](xslt30/decl.md#character-map) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [context-item](xslt30/decl.md#context-item) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 96.8% ✅ · 3.2% ❌ |
| [expose](xslt30/decl.md#expose) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ⚪ |
| [function](xslt30/decl.md#function) | 104 | 100% ✅ | 100% ✅ | 100% ✅ | 96.2% ✅ · 3.8% ❌ |
| [global-context-item](xslt30/decl.md#global-context-item) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 78.6% ✅ · 21.4% ⚪ |
| [import](xslt30/decl.md#import) | 38 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [import-schema](xslt30/decl.md#import-schema) | 205 | 1.0% ✅ · 99.0% ⚪ | 1.0% ✅ · 99.0% ⚪ | 1.0% ✅ · 99.0% ⚪ | 1.0% ✅ · 99.0% ⚪ |
| [include](xslt30/decl.md#include) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 91.7% ✅ · 8.3% ⚪ |
| [namespace-alias](xslt30/decl.md#namespace-alias) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [output](xslt30/decl.md#output) | 223 | 99.6% ✅ · 0.4% ⚪ | 99.6% ✅ · 0.4% ⚪ | 99.6% ✅ · 0.4% ⚪ | 97.3% ✅ · 2.2% ❌ · 0.4% ⚪ |
| [override](xslt30/decl.md#override) | 103 | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 100% ⚪ |
| [package](xslt30/decl.md#package) | 69 | 100% ✅ | 100% ✅ | 100% ✅ | 63.8% ✅ · 36.2% ⚪ |
| [param](xslt30/decl.md#param) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [strip-space](xslt30/decl.md#strip-space) | 29 | 89.7% ✅ · 10.3% ⚪ | 89.7% ✅ · 10.3% ⚪ | 89.7% ✅ · 10.3% ⚪ | 86.2% ✅ · 3.4% ❌ · 10.3% ⚪ |
| [template](xslt30/decl.md#template) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [use-package](xslt30/decl.md#use-package) | 54 | 92.6% ✅ · 7.4% ⚪ | 92.6% ✅ · 7.4% ⚪ | 92.6% ✅ · 7.4% ⚪ | 1.9% ✅ · 98.1% ⚪ |
| [variable](xslt30/decl.md#variable) | 108 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 1329 | 83.1% ✅ · 16.9% ⚪ | 83.1% ✅ · 16.9% ⚪ | 83.1% ✅ · 16.9% ⚪ | 61.8% ✅ · 1.0% ❌ · 37.2% ⚪ |

## [Expressions](xslt30/expr.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [axes](xslt30/expr.md#axes) | 202 | 100% ✅ | 100% ✅ | 100% ✅ | 99.5% ✅ · 0.5% ⚪ |
| [castable](xslt30/expr.md#castable) | 9 | 77.8% ✅ · 22.2% ⚪ | 77.8% ✅ · 22.2% ⚪ | 77.8% ✅ · 22.2% ⚪ | 77.8% ✅ · 22.2% ⚪ |
| [data-manipulation](xslt30/expr.md#data-manipulation) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [expression](xslt30/expr.md#expression) | 105 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [for](xslt30/expr.md#for) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [higher-order-functions](xslt30/expr.md#higher-order-functions) | 76 | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 96.1% ✅ · 2.6% ❌ · 1.3% ⚪ |
| [math](xslt30/expr.md#math) | 158 | 100% ✅ | 100% ✅ | 100% ✅ | 96.8% ✅ · 3.2% ❌ |
| [nodetest](xslt30/expr.md#nodetest) | 38 | 7.9% ✅ · 92.1% ⚪ | 7.9% ✅ · 92.1% ⚪ | 7.9% ✅ · 92.1% ⚪ | 7.9% ✅ · 92.1% ⚪ |
| [path](xslt30/expr.md#path) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [predicate](xslt30/expr.md#predicate) | 57 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [treat-as](xslt30/expr.md#treat-as) | 4 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [type-expr](xslt30/expr.md#type-expr) | 4 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [type-functions](xslt30/expr.md#type-functions) | 11 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [xpath-compat](xslt30/expr.md#xpath-compat) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 77.8% ✅ · 22.2% ❌ |
| **All** | 724 | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 92.1% ✅ · 7.9% ⚪ | 90.5% ✅ · 1.5% ❌ · 8.0% ⚪ |

## [Functions](xslt30/fn.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [accessor](xslt30/fn.md#accessor) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [available-system-properties](xslt30/fn.md#available-system-properties) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [base-uri](xslt30/fn.md#base-uri) | 54 | 100% ✅ | 100% ✅ | 100% ✅ | 92.6% ✅ · 1.9% ❌ · 5.6% ⚪ |
| [collection](xslt30/fn.md#collection) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 75.0% ✅ · 25.0% ⚪ |
| [core-function](xslt30/fn.md#core-function) | 90 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [copy-of](xslt30/fn.md#copy-of) | 13 | 76.9% ✅ · 23.1% ⚪ | 76.9% ✅ · 23.1% ⚪ | 76.9% ✅ · 23.1% ⚪ | 76.9% ✅ · 23.1% ⚪ |
| [current](xslt30/fn.md#current) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [current-output-uri](xslt30/fn.md#current-output-uri) | 17 | 100% ✅ | 100% ✅ | 100% ✅ | 88.2% ✅ · 11.8% ❌ |
| [deep-equal](xslt30/fn.md#deep-equal) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [document](xslt30/fn.md#document) | 63 | 100% ✅ | 100% ✅ | 100% ✅ | 96.8% ✅ · 3.2% ⚪ |
| [extension-functions](xslt30/fn.md#extension-functions) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [format-date](xslt30/fn.md#format-date) | 37 | 100% ✅ | 100% ✅ | 100% ✅ | 94.6% ✅ · 5.4% ❌ |
| [format-date-en](xslt30/fn.md#format-date-en) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [format-number](xslt30/fn.md#format-number) | 69 | 100% ✅ | 100% ✅ | 100% ✅ | 94.2% ✅ · 2.9% ❌ · 2.9% ⚪ |
| [function-available](xslt30/fn.md#function-available) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [function-lookup](xslt30/fn.md#function-lookup) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 62.5% ✅ · 37.5% ⚪ |
| [id](xslt30/fn.md#id) | 43 | 100% ✅ | 100% ✅ | 100% ✅ | 86.0% ✅ · 14.0% ⚪ |
| [innermost](xslt30/fn.md#innermost) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [json-to-xml](xslt30/fn.md#json-to-xml) | 59 | 88.1% ✅ · 11.9% ⚪ | 88.1% ✅ · 11.9% ⚪ | 88.1% ✅ · 11.9% ⚪ | 88.1% ✅ · 11.9% ⚪ |
| [key](xslt30/fn.md#key) | 98 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [load-xquery-module](xslt30/fn.md#load-xquery-module) | 4 | 100% ✅ | 100% ✅ | 25.0% ✅ · 75.0% ❌ | 100% ✅ |
| [normalize-unicode](xslt30/fn.md#normalize-unicode) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [outermost](xslt30/fn.md#outermost) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [position](xslt30/fn.md#position) | 211 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [resolve-uri](xslt30/fn.md#resolve-uri) | 24 | 100% ✅ | 100% ✅ | 100% ✅ | 87.5% ✅ · 4.2% ❌ · 8.3% ⚪ |
| [root](xslt30/fn.md#root) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [snapshot](xslt30/fn.md#snapshot) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [stream-available](xslt30/fn.md#stream-available) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 75.0% ✅ · 25.0% ❌ |
| [system-property](xslt30/fn.md#system-property) | 24 | 95.8% ✅ · 4.2% ⚪ | 95.8% ✅ · 4.2% ⚪ | 95.8% ✅ · 4.2% ⚪ | 91.7% ✅ · 4.2% ❌ · 4.2% ⚪ |
| [transform](xslt30/fn.md#transform) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 66.7% ✅ · 33.3% ⚪ |
| [type-available](xslt30/fn.md#type-available) | 6 | 80.0% ✅ · 20.0% ⚪ | 80.0% ✅ · 20.0% ⚪ | 83.3% ✅ · 16.7% ⚪ | 60.0% ✅ · 40.0% ⚪ |
| [unparsed-entity-uri](xslt30/fn.md#unparsed-entity-uri) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ⚪ |
| [unparsed-text](xslt30/fn.md#unparsed-text) | 6 | 66.7% ✅ · 33.3% ⚪ | 66.7% ✅ · 33.3% ⚪ | 100% ✅ | 66.7% ✅ · 33.3% ⚪ |
| [unparsed-text-lines](xslt30/fn.md#unparsed-text-lines) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xml-to-json](xslt30/fn.md#xml-to-json) | 153 | 98.0% ✅ · 2.0% ⚪ | 98.0% ✅ · 2.0% ⚪ | 100% ✅ | 98.0% ✅ · 2.0% ⚪ |
| **All** | 1224 | 98.6% ✅ · 1.4% ⚪ | 98.6% ✅ · 1.4% ⚪ | 98.8% ✅ · 0.2% ❌ · 1.0% ⚪ | 94.9% ✅ · 0.8% ❌ · 4.3% ⚪ |

## [Instructions](xslt30/insn.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [analyze-string](xslt30/insn.md#analyze-string) | 53 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [apply-imports](xslt30/insn.md#apply-imports) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [apply-templates](xslt30/insn.md#apply-templates) | 38 | 97.4% ✅ · 2.6% ⚪ | 97.4% ✅ · 2.6% ⚪ | 97.4% ✅ · 2.6% ⚪ | 97.4% ✅ · 2.6% ⚪ |
| [assert](xslt30/insn.md#assert) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [attribute](xslt30/insn.md#attribute) | 30 | 76.7% ✅ · 23.3% ⚪ | 76.7% ✅ · 23.3% ⚪ | 76.7% ✅ · 23.3% ⚪ | 70.0% ✅ · 3.3% ❌ · 26.7% ⚪ |
| [call-template](xslt30/insn.md#call-template) | 41 | 100% ✅ | 100% ✅ | 100% ✅ | 97.6% ✅ · 2.4% ❌ |
| [choose](xslt30/insn.md#choose) | 55 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [xsl-document](xslt30/insn.md#xsl-document) | 25 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [element](xslt30/insn.md#element) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 96.6% ✅ · 3.4% ❌ |
| [where-populated](xslt30/insn.md#where-populated) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [construct-node](xslt30/insn.md#construct-node) | 34 | 100% ✅ | 100% ✅ | 100% ✅ | 91.2% ✅ · 8.8% ❌ |
| [copy](xslt30/insn.md#copy) | 148 | 89.2% ✅ · 10.8% ⚪ | 89.2% ✅ · 10.8% ⚪ | 89.2% ✅ · 10.8% ⚪ | 79.1% ✅ · 7.4% ❌ · 13.5% ⚪ |
| [evaluate](xslt30/insn.md#evaluate) | 55 | 74.5% ✅ · 25.5% ⚪ | 74.5% ✅ · 25.5% ⚪ | 72.7% ✅ · 27.3% ⚪ | 67.3% ✅ · 5.5% ❌ · 27.3% ⚪ |
| [for-each-group](xslt30/insn.md#for-each-group) | 81 | 100% ✅ | 100% ✅ | 100% ✅ | 97.5% ✅ · 2.5% ❌ |
| [iterate](xslt30/insn.md#iterate) | 43 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [lre](xslt30/insn.md#lre) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [merge](xslt30/insn.md#merge) | 104 | 95.2% ✅ · 4.8% ⚪ | 95.2% ✅ · 4.8% ⚪ | 94.2% ✅ · 5.8% ⚪ | 68.3% ✅ · 7.7% ❌ · 24.0% ⚪ |
| [message](xslt30/insn.md#message) | 45 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [next-match](xslt30/insn.md#next-match) | 40 | 100% ✅ | 100% ✅ | 100% ✅ | 92.5% ✅ · 7.5% ⚪ |
| [number](xslt30/insn.md#number) | 270 | 97.4% ✅ · 2.6% ⚪ | 97.4% ✅ · 2.6% ⚪ | 94.4% ✅ · 5.6% ⚪ | 85.9% ✅ · 1.5% ❌ · 12.6% ⚪ |
| [on-empty](xslt30/insn.md#on-empty) | 72 | 100% ✅ | 100% ✅ | 100% ✅ | 98.6% ✅ · 1.4% ❌ |
| [on-non-empty](xslt30/insn.md#on-non-empty) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [result-document](xslt30/insn.md#result-document) | 143 | 99.3% ✅ · 0.7% ⚪ | 99.3% ✅ · 0.7% ⚪ | 99.3% ✅ · 0.7% ⚪ | 97.2% ✅ · 1.4% ❌ · 1.4% ⚪ |
| [sequence](xslt30/insn.md#sequence) | 88 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sort](xslt30/insn.md#sort) | 79 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [source-document](xslt30/insn.md#source-document) | 57 | 66.7% ✅ · 33.3% ⚪ | 66.7% ✅ · 33.3% ⚪ | 66.7% ✅ · 33.3% ⚪ | 19.3% ✅ · 80.7% ⚪ |
| [try](xslt30/insn.md#try) | 36 | 94.4% ✅ · 5.6% ⚪ | 94.4% ✅ · 5.6% ⚪ | 91.7% ✅ · 2.8% ❌ · 5.6% ⚪ | 94.4% ✅ · 5.6% ⚪ |
| **All** | 1653 | 95.6% ✅ · 4.4% ⚪ | 95.6% ✅ · 4.4% ⚪ | 95.0% ✅ · 0.1% ❌ · 5.0% ⚪ | 88.3% ✅ · 2.2% ❌ · 9.4% ⚪ |

## [Miscellaneous](xslt30/misc.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [backwards](xslt30/misc.md#backwards) | 47 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [bug](xslt30/misc.md#bug) | 83 | 100% ✅ | 100% ✅ | 100% ✅ | 98.8% ✅ · 1.2% ⚪ |
| [built-in-templates](xslt30/misc.md#built-in-templates) | 6 | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ | 83.3% ✅ · 16.7% ⚪ |
| [catalog](xslt30/misc.md#catalog) | 13 | 69.2% ✅ · 30.8% ⚪ | 69.2% ✅ · 30.8% ⚪ | 69.2% ✅ · 30.8% ⚪ | 46.2% ✅ · 53.8% ⚪ |
| [collations](xslt30/misc.md#collations) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 97.6% ✅ · 2.4% ❌ |
| [docbook](xslt30/misc.md#docbook) | 2 | 100% ✅ | 100% ✅ | 50.0% ✅ · 50.0% ❌ | 100% ⚪ |
| [embedded-stylesheet](xslt30/misc.md#embedded-stylesheet) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 16.7% ✅ · 83.3% ⚪ |
| [error](xslt30/misc.md#error) | 543 | 93.9% ✅ · 6.1% ⚪ | 93.9% ✅ · 6.1% ⚪ | 94.3% ✅ · 5.7% ⚪ | 87.5% ✅ · 2.4% ❌ · 10.1% ⚪ |
| [forwards](xslt30/misc.md#forwards) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [initial-function](xslt30/misc.md#initial-function) | 35 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [initial-mode](xslt30/misc.md#initial-mode) | 5 | 100% ✅ | 100% ✅ | 100% ✅ | 80.0% ✅ · 20.0% ❌ |
| [initial-template](xslt30/misc.md#initial-template) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [regex-classes](xslt30/misc.md#regex-classes) | 120 | 75.8% ✅ · 24.2% ⚪ | 75.8% ✅ · 24.2% ⚪ | 81.7% ✅ · 18.3% ⚪ | 81.7% ✅ · 18.3% ⚪ |
| [regex](xslt30/misc.md#regex) | 65 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [regex-syntax](xslt30/misc.md#regex-syntax) | 990 | 100% ✅ | 100% ✅ | 100% ✅ | 99.7% ✅ · 0.3% ❌ |
| [regex-syntax-xslt20](xslt30/misc.md#regex-syntax-xslt20) | 0 | – | – | – | – |
| [seqtor](xslt30/misc.md#seqtor) | 72 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [streaming-fallback](xslt30/misc.md#streaming-fallback) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 66.7% ✅ · 33.3% ⚪ |
| [whitespace](xslt30/misc.md#whitespace) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 96.4% ✅ · 3.6% ⚪ |
| [xml-version](xslt30/misc.md#xml-version) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 59.5% ✅ · 40.5% ⚪ |
| [xslt-compat](xslt30/misc.md#xslt-compat) | 13 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **All** | 2159 | 96.9% ✅ · 3.1% ⚪ | 96.9% ✅ · 3.1% ⚪ | 97.3% ✅ · 0.1% ❌ · 2.7% ⚪ | 93.5% ✅ · 0.8% ❌ · 5.7% ⚪ |

## [Streaming](xslt30/strm.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [sf-avg](xslt30/strm.md#sf-avg) | 34 | 91.2% ✅ · 8.8% ⚪ | 91.2% ✅ · 8.8% ⚪ | 91.2% ✅ · 8.8% ⚪ | 73.5% ✅ · 26.5% ⚪ |
| [sf-boolean](xslt30/strm.md#sf-boolean) | 34 | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 100% ⚪ |
| [sf-codepoints-to-string](xslt30/strm.md#sf-codepoints-to-string) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-copy-of](xslt30/strm.md#sf-copy-of) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-count](xslt30/strm.md#sf-count) | 29 | 96.6% ✅ · 3.4% ⚪ | 96.6% ✅ · 3.4% ⚪ | 96.6% ✅ · 3.4% ⚪ | 100% ⚪ |
| [sf-current](xslt30/strm.md#sf-current) | 12 | 58.3% ✅ · 41.7% ⚪ | 58.3% ✅ · 41.7% ⚪ | 58.3% ✅ · 41.7% ⚪ | 58.3% ✅ · 41.7% ⚪ |
| [sf-deep-equal](xslt30/strm.md#sf-deep-equal) | 34 | 100% ✅ | 100% ✅ | 100% ✅ | 97.1% ✅ · 2.9% ⚪ |
| [sf-distinct-values](xslt30/strm.md#sf-distinct-values) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-empty](xslt30/strm.md#sf-empty) | 29 | 96.6% ✅ · 3.4% ⚪ | 96.6% ✅ · 3.4% ⚪ | 96.6% ✅ · 3.4% ⚪ | 100% ⚪ |
| [sf-exists](xslt30/strm.md#sf-exists) | 29 | 96.6% ✅ · 3.4% ⚪ | 96.6% ✅ · 3.4% ⚪ | 96.6% ✅ · 3.4% ⚪ | 100% ⚪ |
| [sf-exactly-one](xslt30/strm.md#sf-exactly-one) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-filter](xslt30/strm.md#sf-filter) | 3 | 66.7% ✅ · 33.3% ⚪ | 66.7% ✅ · 33.3% ⚪ | 66.7% ✅ · 33.3% ⚪ | 66.7% ✅ · 33.3% ⚪ |
| [sf-fold-left](xslt30/strm.md#sf-fold-left) | 20 | 100% ✅ | 100% ✅ | 100% ✅ | 75.0% ✅ · 25.0% ⚪ |
| [sf-fold-right](xslt30/strm.md#sf-fold-right) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-has-children](xslt30/strm.md#sf-has-children) | 1 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-head](xslt30/strm.md#sf-head) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-innermost](xslt30/strm.md#sf-innermost) | 2 | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ |
| [sf-index-of](xslt30/strm.md#sf-index-of) | 9 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-insert-before](xslt30/strm.md#sf-insert-before) | 52 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-max](xslt30/strm.md#sf-max) | 38 | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 81.6% ✅ · 18.4% ⚪ |
| [sf-min](xslt30/strm.md#sf-min) | 38 | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 81.6% ✅ · 18.4% ⚪ |
| [sf-not](xslt30/strm.md#sf-not) | 34 | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 100% ⚪ |
| [sf-one-or-more](xslt30/strm.md#sf-one-or-more) | 30 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-outermost](xslt30/strm.md#sf-outermost) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-remove](xslt30/strm.md#sf-remove) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-reverse](xslt30/strm.md#sf-reverse) | 1 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [sf-snapshot](xslt30/strm.md#sf-snapshot) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 52.2% ✅ · 47.8% ⚪ |
| [sf-string-join](xslt30/strm.md#sf-string-join) | 3 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-subsequence](xslt30/strm.md#sf-subsequence) | 44 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-sum](xslt30/strm.md#sf-sum) | 38 | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 81.6% ✅ · 18.4% ⚪ |
| [sf-tail](xslt30/strm.md#sf-tail) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-trace](xslt30/strm.md#sf-trace) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-unordered](xslt30/strm.md#sf-unordered) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-unparsed-entity-uri](xslt30/strm.md#sf-unparsed-entity-uri) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ⚪ |
| [sf-xml-to-json](xslt30/strm.md#sf-xml-to-json) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sf-zero-or-one](xslt30/strm.md#sf-zero-or-one) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [si-apply-imports](xslt30/strm.md#si-apply-imports) | 3 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [si-apply-templates](xslt30/strm.md#si-apply-templates) | 13 | 84.6% ✅ · 15.4% ⚪ | 84.6% ✅ · 15.4% ⚪ | 84.6% ✅ · 15.4% ⚪ | 84.6% ✅ · 15.4% ⚪ |
| [si-assert](xslt30/strm.md#si-assert) | 13 | 92.3% ✅ · 7.7% ⚪ | 92.3% ✅ · 7.7% ⚪ | 92.3% ✅ · 7.7% ⚪ | 92.3% ✅ · 7.7% ⚪ |
| [si-attribute](xslt30/strm.md#si-attribute) | 45 | 100% ✅ | 100% ✅ | 100% ✅ | 86.7% ✅ · 13.3% ⚪ |
| [si-call-template](xslt30/strm.md#si-call-template) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [si-choose](xslt30/strm.md#si-choose) | 12 | 100% ✅ | 100% ✅ | 100% ✅ | 91.7% ✅ · 8.3% ⚪ |
| [si-copy](xslt30/strm.md#si-copy) | 64 | 53.1% ✅ · 46.9% ⚪ | 53.1% ✅ · 46.9% ⚪ | 53.1% ✅ · 46.9% ⚪ | 51.6% ✅ · 48.4% ⚪ |
| [si-copy-of](xslt30/strm.md#si-copy-of) | 44 | 43.2% ✅ · 56.8% ⚪ | 43.2% ✅ · 56.8% ⚪ | 43.2% ✅ · 56.8% ⚪ | 43.2% ✅ · 56.8% ⚪ |
| [si-document](xslt30/strm.md#si-document) | 38 | 34.2% ✅ · 65.8% ⚪ | 34.2% ✅ · 65.8% ⚪ | 34.2% ✅ · 65.8% ⚪ | 34.2% ✅ · 65.8% ⚪ |
| [si-element](xslt30/strm.md#si-element) | 92 | 73.9% ✅ · 26.1% ⚪ | 73.9% ✅ · 26.1% ⚪ | 73.9% ✅ · 26.1% ⚪ | 67.4% ✅ · 32.6% ⚪ |
| [si-for-each](xslt30/strm.md#si-for-each) | 20 | 80.0% ✅ · 20.0% ⚪ | 80.0% ✅ · 20.0% ⚪ | 80.0% ✅ · 20.0% ⚪ | 75.0% ✅ · 25.0% ⚪ |
| [si-for-each-group](xslt30/strm.md#si-for-each-group) | 113 | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ | 94.7% ✅ · 5.3% ⚪ |
| [si-fork](xslt30/strm.md#si-fork) | 54 | 64.8% ✅ · 35.2% ⚪ | 64.8% ✅ · 35.2% ⚪ | 64.8% ✅ · 35.2% ⚪ | 59.3% ✅ · 40.7% ⚪ |
| [si-iterate](xslt30/strm.md#si-iterate) | 34 | 88.2% ✅ · 11.8% ⚪ | 88.2% ✅ · 11.8% ⚪ | 88.2% ✅ · 11.8% ⚪ | 85.3% ✅ · 14.7% ⚪ |
| [si-map](xslt30/strm.md#si-map) | 12 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [si-merge](xslt30/strm.md#si-merge) | 7 | 100% ✅ | 100% ✅ | 100% ✅ | 14.3% ✅ · 85.7% ⚪ |
| [si-message](xslt30/strm.md#si-message) | 11 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [si-next-match](xslt30/strm.md#si-next-match) | 2 | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ |
| [si-on-empty](xslt30/strm.md#si-on-empty) | 33 | 100% ✅ | 100% ✅ | 100% ✅ | 97.0% ✅ · 3.0% ⚪ |
| [si-on-non-empty](xslt30/strm.md#si-on-non-empty) | 42 | 100% ✅ | 100% ✅ | 97.6% ✅ · 2.4% ⚪ | 95.2% ✅ · 4.8% ⚪ |
| [si-perform-sort](xslt30/strm.md#si-perform-sort) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [si-result-document](xslt30/strm.md#si-result-document) | 42 | 40.5% ✅ · 59.5% ⚪ | 40.5% ✅ · 59.5% ⚪ | 40.5% ✅ · 59.5% ⚪ | 40.5% ✅ · 59.5% ⚪ |
| [si-try](xslt30/strm.md#si-try) | 47 | 100% ✅ | 100% ✅ | 100% ✅ | 72.3% ✅ · 27.7% ⚪ |
| [si-value-of](xslt30/strm.md#si-value-of) | 39 | 97.4% ✅ · 2.6% ⚪ | 97.4% ✅ · 2.6% ⚪ | 97.4% ✅ · 2.6% ⚪ | 82.1% ✅ · 17.9% ⚪ |
| [si-where-populated](xslt30/strm.md#si-where-populated) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [si-LRE](xslt30/strm.md#si-lre) | 90 | 73.3% ✅ · 26.7% ⚪ | 73.3% ✅ · 26.7% ⚪ | 73.3% ✅ · 26.7% ⚪ | 36.7% ✅ · 63.3% ⚪ |
| [su-absorbing](xslt30/strm.md#su-absorbing) | 35 | 77.1% ✅ · 22.9% ⚪ | 77.1% ✅ · 22.9% ⚪ | 77.1% ✅ · 22.9% ⚪ | 77.1% ✅ · 22.9% ⚪ |
| [su-ascent](xslt30/strm.md#su-ascent) | 6 | 33.3% ✅ · 66.7% ⚪ | 33.3% ✅ · 66.7% ⚪ | 33.3% ✅ · 66.7% ⚪ | 33.3% ✅ · 66.7% ⚪ |
| [su-filter](xslt30/strm.md#su-filter) | 10 | 60.0% ✅ · 40.0% ⚪ | 60.0% ✅ · 40.0% ⚪ | 60.0% ✅ · 40.0% ⚪ | 40.0% ✅ · 60.0% ⚪ |
| [su-inspection](xslt30/strm.md#su-inspection) | 8 | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ | 50.0% ✅ · 50.0% ⚪ |
| [su-shallow-descent](xslt30/strm.md#su-shallow-descent) | 12 | 41.7% ✅ · 58.3% ⚪ | 41.7% ✅ · 58.3% ⚪ | 41.7% ✅ · 58.3% ⚪ | 50.0% ✅ · 50.0% ⚪ |
| [su-unclassified](xslt30/strm.md#su-unclassified) | 6 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-ArithmeticExpr](xslt30/strm.md#sx-arithmeticexpr) | 8 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-CommaExpr](xslt30/strm.md#sx-commaexpr) | 55 | 98.2% ✅ · 1.8% ⚪ | 98.2% ✅ · 1.8% ⚪ | 98.2% ✅ · 1.8% ⚪ | 98.2% ✅ · 1.8% ⚪ |
| [sx-ForExpr](xslt30/strm.md#sx-forexpr) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-ExceptExpr](xslt30/strm.md#sx-exceptexpr) | 66 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-FunctionCall](xslt30/strm.md#sx-functioncall) | 2 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [sx-GeneralComp-eq](xslt30/strm.md#sx-generalcomp-eq) | 55 | 96.4% ✅ · 3.6% ⚪ | 96.4% ✅ · 3.6% ⚪ | 96.4% ✅ · 3.6% ⚪ | 78.2% ✅ · 21.8% ⚪ |
| [sx-GeneralComp-ge](xslt30/strm.md#sx-generalcomp-ge) | 54 | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 77.8% ✅ · 22.2% ⚪ |
| [sx-GeneralComp-gt](xslt30/strm.md#sx-generalcomp-gt) | 54 | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 77.8% ✅ · 22.2% ⚪ |
| [sx-GeneralComp-le](xslt30/strm.md#sx-generalcomp-le) | 54 | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 77.8% ✅ · 22.2% ⚪ |
| [sx-GeneralComp-lt](xslt30/strm.md#sx-generalcomp-lt) | 54 | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 77.8% ✅ · 22.2% ⚪ |
| [sx-GeneralComp-ne](xslt30/strm.md#sx-generalcomp-ne) | 54 | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 96.3% ✅ · 3.7% ⚪ | 77.8% ✅ · 22.2% ⚪ |
| [sx-IfExpr](xslt30/strm.md#sx-ifexpr) | 67 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-IntersectExpr](xslt30/strm.md#sx-intersectexpr) | 64 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-InstanceofExpr](xslt30/strm.md#sx-instanceofexpr) | 35 | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 97.1% ✅ · 2.9% ⚪ | 100% ⚪ |
| [sx-MapExpr](xslt30/strm.md#sx-mapexpr) | 14 | 85.7% ✅ · 14.3% ⚪ | 85.7% ✅ · 14.3% ⚪ | 85.7% ✅ · 14.3% ⚪ | 85.7% ✅ · 14.3% ⚪ |
| [sx-QuantifiedExpr](xslt30/strm.md#sx-quantifiedexpr) | 10 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-SimpleMappingExpr](xslt30/strm.md#sx-simplemappingexpr) | 11 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [sx-SquareArrayConstructor](xslt30/strm.md#sx-squarearrayconstructor) | 52 | 98.1% ✅ · 1.9% ⚪ | 98.1% ✅ · 1.9% ⚪ | 98.1% ✅ · 1.9% ⚪ | 98.1% ✅ · 1.9% ⚪ |
| [sx-TreatExpr](xslt30/strm.md#sx-treatexpr) | 36 | 91.7% ✅ · 8.3% ⚪ | 91.7% ✅ · 8.3% ⚪ | 91.7% ✅ · 8.3% ⚪ | 100% ⚪ |
| [sx-UnionExpr](xslt30/strm.md#sx-unionexpr) | 74 | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ |
| **All** | 2521 | 89.1% ✅ · 10.9% ⚪ | 89.1% ✅ · 10.9% ⚪ | 89.0% ✅ · 11.0% ⚪ | 73.0% ✅ · 27.0% ⚪ |

## [Types](xslt30/type.md)

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [arrays](xslt30/type.md#arrays) | 62 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [boolean](xslt30/type.md#boolean) | 112 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [date](xslt30/type.md#date) | 133 | 100% ✅ | 100% ✅ | 100% ✅ | 94.0% ✅ · 2.3% ❌ · 3.8% ⚪ |
| [maps](xslt30/type.md#maps) | 50 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [namespace](xslt30/type.md#namespace) | 224 | 100% ✅ | 100% ✅ | 100% ✅ | 99.1% ✅ · 0.9% ❌ |
| [node](xslt30/type.md#node) | 32 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [notation](xslt30/type.md#notation) | 23 | 4.3% ✅ · 95.7% ⚪ | 4.3% ✅ · 95.7% ⚪ | 4.3% ✅ · 95.7% ⚪ | 100% ⚪ |
| [string](xslt30/type.md#string) | 136 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [type](xslt30/type.md#type) | 77 | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 98.7% ✅ · 1.3% ⚪ | 96.1% ✅ · 1.3% ❌ · 2.6% ⚪ |
| **All** | 849 | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 97.3% ✅ · 2.7% ⚪ | 95.8% ✅ · 0.7% ❌ · 3.5% ⚪ |
