# DOM conformance

[Conformance](index.md)

W3C DOM Conformance Test Suite, Core, Levels 1 to 3. Processors: exemplar 0.5.0, JDK 21.0.13.1.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Category | Tests | exemplar 0.5.0 | JDK 21.0.13.1 |
| --- | ---: | ---: | ---: |
| [DOM Level 1 Core](#dom-level-1-core) | 527 | 100% ✅ | 96.8% ✅ · 3.2% ❌ |
| [DOM Level 2 Core](#dom-level-2-core) | 283 | 100% ✅ | 95.8% ✅ · 4.2% ❌ |
| [DOM Level 3 Core](#dom-level-3-core) | 662 | 89.4% ✅ · 10.6% ⚪ | 96.2% ✅ · 3.8% ❌ |
| **All** | 1472 | 95.2% ✅ · 4.8% ⚪ | 96.3% ✅ · 3.7% ❌ |

## Claimed features

A failure counts as unsupported (⚪) when the test declares a dependency its processor does not claim here. The last column but one lists the claims not yet checked against the vendor's documentation.

| Processor | Claims | Does not claim | Unconfirmed | Source |
| --- | --- | --- | --- | --- |
| exemplar | – | schemaValidating (exemplar validates against DTDs, not XML Schema) | – | exemplar's own documentation of what it supports |
| JDK | schemaValidating | – | – | https://docs.oracle.com/en/java/javase/21/docs/api/java.xml/module-summary.html |

## exemplar and JDK

Both gave an output for 1402 tests: 1349 identical, 53 that differ.

| Status | Tests | Meaning |
| --- | --- | --- |
| triage | 0 | exemplar does not pass, and the difference is not listed: to look into |
| known | 0 | listed in `known-differences.json` with its reason |
| listed | 0 | exemplar fails the test as `expected-failures.json` lists |
| unsupported | 0 | the test needs a feature exemplar does not claim |
| suite | 53 | the suite requires exemplar's result, and the reference does not pass |
| allowed | 0 | both pass: the suite allows either result |

## Disputed tests

We believe these tests are invalid, so none counts towards any processor or the number of tests.

| Interface | Test | Reason |
| --- | --- | --- |
| DOM Level 3 Core: tests | ⚠️ canonicalform06 | Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| DOM Level 3 Core: tests | ⚠️ documentgetinputencoding04 | Accepts a null encoding, but calls toUpperCase() on it before checking for null. DOM Level 3 Core, Document.inputEncoding: "This is null when it is not known, such as when the Document was created in memory." |
| DOM Level 3 Core: tests | ⚠️ documentnormalizedocument06 | The script has a stray { and is not valid JavaScript, so it never runs. |
| DOM Level 3 Core: tests | ⚠️ documentnormalizedocument10 | Appends a second root element to a document, which must fail. DOM Level 3 Core, Node.appendChild: "if this node is of type Document and the DOM application attempts to append a second DocumentType or Element node" |
| DOM Level 3 Core: tests | ⚠️ documentnormalizedocument11 | Looks up an "acronym" element by name and expects it to be called "address". DOM Level 3 Core, Document.getElementsByTagNameNS: "Returns a NodeList of all the Elements with a given local name and namespace URI in document order." |
| DOM Level 3 Core: tests | ⚠️ domconfigerrorhandler1 | Reads .handleError of the original error handler, which can be null because a default handler is optional. DOM Level 3 Core, DOMConfiguration, "error-handler": "The implementation may provide a default DOMErrorHandler object." |
| DOM Level 3 Core: tests | ⚠️ domconfigerrorhandler2 | The script reads .handleError of a variable it has just set to null, so it throws whatever the DOM does. |
| DOM Level 3 Core: tests | ⚠️ domconfigurationcansetparameter03 | Looks up an entity by local name, but an entity has none. getNamedItemNS03 in the same suite requires the opposite. DOM Level 3 Core, Node.localName: "For nodes of any type other than ELEMENT&#95;NODE and ATTRIBUTE&#95;NODE and nodes created with a DOM Level 1 method, such as Document.createElement(), this is always null." |
| DOM Level 3 Core: tests | ⚠️ domconfigurationcansetparameter06 | Expects spaces in &#60;strong&#62; to count as element content whitespace, but the DTD declares &#60;strong&#62; as (#PCDATA), and the text was set after loading without validating. DOM Level 3 Core, Text.isElementContentWhitespace: "The text node is determined to contain whitespace in element content during the load of the document or if validation occurs while using Document.normalizeDocument()." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry08 | When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry09 | When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry10 | When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry11 | When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry12 | The script has a stray { and is not valid JavaScript, so it never runs. |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry19 | When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry20 | When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry21 | When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry22 | When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| DOM Level 3 Core: tests | ⚠️ domimplementationregistry23 | The script has a stray { and is not valid JavaScript, so it never runs. |
| DOM Level 3 Core: tests | ⚠️ elementgetschematypeinfo02 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ elementgetschematypeinfo07 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ infoset03 | Expects the first &#60;code&#62; element to hold 18 characters, where the file holds 15. |
| DOM Level 3 Core: tests | ⚠️ infoset06 | Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| DOM Level 3 Core: tests | ⚠️ infoset07 | Allows only one error, but the attribute was made with a Level 1 method, which namespace normalization reports as an error too. DOM Level 3 Core, Appendix B, Namespace normalization: "report an error: no namespace fixup will be performed on this node"; DOM Level 3 Core, DOMErrorHandler: "the sequence and numbers of the errors passed to the error handler are implementation dependent" |
| DOM Level 3 Core: tests | ⚠️ nodecomparedocumentposition03 | The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| DOM Level 3 Core: tests | ⚠️ nodecomparedocumentposition05 | The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| DOM Level 3 Core: tests | ⚠️ nodecomparedocumentposition16 | The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| DOM Level 3 Core: tests | ⚠️ nodecomparedocumentposition23 | The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| DOM Level 3 Core: tests | ⚠️ nodecomparedocumentposition33 | The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| DOM Level 3 Core: tests | ⚠️ nodecomparedocumentposition39 | The script lost its bit masks: it needs one value to equal both 32 and 0. |
| DOM Level 3 Core: tests | ⚠️ nodecomparedocumentposition40 | The script lost its bit masks: it needs one value to equal both 32 and 0. |
| DOM Level 3 Core: tests | ⚠️ nodeisequalnode03 | Expects two documents to be equal although their DTD subsets and an onload attribute differ. The test's own description says they are not equal. DOM Level 3 Core, Node.isEqualNode: "The following string attributes are equal: publicId, systemId, internalSubset." |
| DOM Level 3 Core: tests | ⚠️ nodesetuserdata01 | The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| DOM Level 3 Core: tests | ⚠️ nodesetuserdata02 | The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| DOM Level 3 Core: tests | ⚠️ nodesetuserdata03 | The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| DOM Level 3 Core: tests | ⚠️ nodesetuserdata06 | The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| DOM Level 3 Core: tests | ⚠️ nodesetuserdata07 | The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| DOM Level 3 Core: tests | ⚠️ typeinfogettypename04 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom15 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom16 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom17 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom18 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom19 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom21 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom40 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom41 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom58 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom59 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom66 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom67 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom68 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ typeinfoisderivedfrom73 | Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| DOM Level 3 Core: tests | ⚠️ userdatahandler01 | Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| DOM Level 3 Core: tests | ⚠️ userdatahandler02 | Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| DOM Level 3 Core: tests | ⚠️ userdatahandler03 | Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| DOM Level 3 Core: tests | ⚠️ userdatahandler04 | Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| DOM Level 3 Core: tests | ⚠️ wellformed01 | Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| DOM Level 3 Core: tests | ⚠️ wellformed02 | Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| DOM Level 3 Core: tests | ⚠️ wellformed03 | Allows only one error, but the attribute was made with a Level 1 method, which namespace normalization reports as an error too. DOM Level 3 Core, Appendix B, Namespace normalization: "report an error: no namespace fixup will be performed on this node"; DOM Level 3 Core, DOMErrorHandler: "the sequence and numbers of the errors passed to the error handler are implementation dependent" |
| DOM Level 3 Core: tests | ⚠️ wellformed04 | Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |

## DOM Level 1 Core

### DOM Level 1 Core: tests

exemplar: 527 ✅ · 0 ❌ · 0 ⚪<br>JDK: 510 ✅ · 17 ❌ · 0 ⚪

527 tests, 17 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| attrcreatedocumentfragment | ✅ | ✅ |  |
| attrcreatetextnode | ✅ | ✅ |  |
| attrcreatetextnode2 | ✅ | ✅ |  |
| attrdefaultvalue | ✅ | ✅ |  |
| attreffectivevalue | ✅ | ✅ |  |
| attrentityreplacement | ✅ | ✅ |  |
| attrname | ✅ | ✅ |  |
| attrnextsiblingnull | ✅ | ✅ |  |
| attrnotspecifiedvalue | ✅ | ✅ |  |
| attrparentnodenull | ✅ | ✅ |  |
| attrprevioussiblingnull | ✅ | ✅ |  |
| attrremovechild1 | ✅ | ✅ |  |
| attrreplacechild1 | ✅ | ✅ |  |
| attrsetvaluenomodificationallowederr | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (genderFirstGrandchildNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ genderFirstGrandchildNotNull Expected not to be null</details> |
| attrsetvaluenomodificationallowederrEE | ✅ | ✅ |  |
| attrspecifiedvalue | ✅ | ✅ |  |
| attrspecifiedvaluechanged | ✅ | ✅ |  |
| attrspecifiedvalueremove | ✅ | ✅ |  |
| cdatasectiongetdata | ✅ | ✅ |  |
| cdatasectionnormalize | ✅ | ✅ |  |
| characterdataappenddata | ✅ | ✅ |  |
| characterdataappenddatagetdata | ✅ | ✅ |  |
| characterdataappenddatanomodificationallowederr | ✅ | ✅ |  |
| characterdataappenddatanomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entTextNotNull Expected not to be null</details> |
| characterdatadeletedatabegining | ✅ | ✅ |  |
| characterdatadeletedataend | ✅ | ✅ |  |
| characterdatadeletedataexceedslength | ✅ | ✅ |  |
| characterdatadeletedatagetlengthanddata | ✅ | ✅ |  |
| characterdatadeletedatamiddle | ✅ | ✅ |  |
| characterdatadeletedatanomodificationallowederr | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entElementContentNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entElementContentNotNull Expected not to be null</details> |
| characterdatadeletedatanomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entTextNotNull Expected not to be null</details> |
| characterdatagetdata | ✅ | ✅ |  |
| characterdatagetlength | ✅ | ✅ |  |
| characterdataindexsizeerrdeletedatacountnegative | ✅ | ✅ |  |
| characterdataindexsizeerrdeletedataoffsetgreater | ✅ | ✅ |  |
| characterdataindexsizeerrdeletedataoffsetnegative | ✅ | ✅ |  |
| characterdataindexsizeerrinsertdataoffsetgreater | ✅ | ✅ |  |
| characterdataindexsizeerrinsertdataoffsetnegative | ✅ | ✅ |  |
| characterdataindexsizeerrreplacedatacountnegative | ✅ | ✅ |  |
| characterdataindexsizeerrreplacedataoffsetgreater | ✅ | ✅ |  |
| characterdataindexsizeerrreplacedataoffsetnegative | ✅ | ✅ |  |
| characterdataindexsizeerrsubstringcountnegative | ✅ | ✅ |  |
| characterdataindexsizeerrsubstringnegativeoffset | ✅ | ✅ |  |
| characterdataindexsizeerrsubstringoffsetgreater | ✅ | ✅ |  |
| characterdatainsertdatabeginning | ✅ | ✅ |  |
| characterdatainsertdataend | ✅ | ✅ |  |
| characterdatainsertdatamiddle | ✅ | ✅ |  |
| characterdatainsertdatanomodificationallowederr | ✅ | ✅ |  |
| characterdatainsertdatanomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entTextNotNull Expected not to be null</details> |
| characterdatareplacedatabegining | ✅ | ✅ |  |
| characterdatareplacedataend | ✅ | ✅ |  |
| characterdatareplacedataexceedslengthofarg | ✅ | ✅ |  |
| characterdatareplacedataexceedslengthofdata | ✅ | ✅ |  |
| characterdatareplacedatamiddle | ✅ | ✅ |  |
| characterdatareplacedatanomodificationallowederr | ✅ | ✅ |  |
| characterdatareplacedatanomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entTextNotNull Expected not to be null</details> |
| characterdatasetdatanomodificationallowederr | ✅ | ✅ |  |
| characterdatasetdatanomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entTextNotNull Expected not to be null</details> |
| characterdatasetnodevalue | ✅ | ✅ |  |
| characterdatasubstringexceedsvalue | ✅ | ✅ |  |
| characterdatasubstringvalue | ✅ | ✅ |  |
| commentgetcomment | ✅ | ✅ |  |
| documentcreateattribute | ✅ | ✅ |  |
| documentcreatecdatasection | ✅ | ✅ |  |
| documentcreatecomment | ✅ | ✅ |  |
| documentcreatedocumentfragment | ✅ | ✅ |  |
| documentcreateelement | ✅ | ✅ |  |
| documentcreateelementcasesensitive | ✅ | ✅ |  |
| documentcreateelementdefaultattr | ✅ | ✅ |  |
| documentcreateentityreference | ✅ | ✅ |  |
| documentcreateentityreferenceknown | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (size Expected 1 (number) but was 0 (number)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ size Expected 1 (number) but was 0 (number)</details> |
| documentcreateprocessinginstruction | ✅ | ✅ |  |
| documentcreatetextnode | ✅ | ✅ |  |
| documentgetdoctype | ✅ | ✅ |  |
| documentgetdoctypenodtd | ✅ | ✅ |  |
| documentgetelementsbytagnamelength | ✅ | ✅ |  |
| documentgetelementsbytagnametotallength | ✅ | ✅ |  |
| documentgetelementsbytagnamevalue | ✅ | ✅ |  |
| documentgetimplementation | ✅ | ✅ |  |
| documentgetrootnode | ✅ | ✅ |  |
| documentinvalidcharacterexceptioncreateattribute | ✅ | ✅ |  |
| documentinvalidcharacterexceptioncreateelement | ✅ | ✅ |  |
| documentinvalidcharacterexceptioncreateentref | ✅ | ✅ |  |
| documentinvalidcharacterexceptioncreateentref1 | ✅ | ✅ |  |
| documentinvalidcharacterexceptioncreatepi | ✅ | ✅ |  |
| documentinvalidcharacterexceptioncreatepi1 | ✅ | ✅ |  |
| documenttypegetdoctype | ✅ | ✅ |  |
| documenttypegetentities | ✅ | ✅ |  |
| documenttypegetentitieslength | ✅ | ✅ |  |
| documenttypegetentitiestype | ✅ | ✅ |  |
| documenttypegetnotations | ✅ | ✅ |  |
| documenttypegetnotationstype | ✅ | ✅ |  |
| domimplementationfeaturenoversion | ✅ | ✅ |  |
| domimplementationfeaturenull | ✅ | ✅ |  |
| domimplementationfeaturexml | ✅ | ✅ |  |
| elementaddnewattribute | ✅ | ✅ |  |
| elementassociatedattribute | ✅ | ✅ |  |
| elementchangeattributevalue | ✅ | ✅ |  |
| elementcreatenewattribute | ✅ | ✅ |  |
| elementgetattributenode | ✅ | ✅ |  |
| elementgetattributenodenull | ✅ | ✅ |  |
| elementgetelementempty | ✅ | ✅ |  |
| elementgetelementsbytagname | ✅ | ✅ |  |
| elementgetelementsbytagnameaccessnodelist | ✅ | ✅ |  |
| elementgetelementsbytagnamenomatch | ✅ | ✅ |  |
| elementgetelementsbytagnamespecialvalue | ✅ | ✅ |  |
| elementgettagname | ✅ | ✅ |  |
| elementinuseattributeerr | ✅ | ✅ |  |
| elementinvalidcharacterexception | ✅ | ✅ |  |
| elementnormalize | ✅ | ✅ |  |
| elementnotfounderr | ✅ | ✅ |  |
| elementremoveattribute | ✅ | ✅ |  |
| elementremoveattributeaftercreate | ✅ | ✅ |  |
| elementremoveattributenode | ✅ | ✅ |  |
| elementremoveattributenodenomodificationallowederr | ✅ | ✅ |  |
| elementremoveattributenodenomodificationallowederrEE | ✅ | ✅ |  |
| elementremoveattributenomodificationallowederr | ✅ | ✅ |  |
| elementremoveattributenomodificationallowederrEE | ✅ | ✅ |  |
| elementremoveattributerestoredefaultvalue | ✅ | ✅ |  |
| elementreplaceattributewithself | ✅ | ✅ |  |
| elementreplaceexistingattribute | ✅ | ✅ |  |
| elementreplaceexistingattributegevalue | ✅ | ✅ |  |
| elementretrieveallattributes | ✅ | ✅ |  |
| elementretrieveattrvalue | ✅ | ✅ |  |
| elementretrievetagname | ✅ | ✅ |  |
| elementsetattributenodenomodificationallowederr | ✅ | ✅ |  |
| elementsetattributenodenomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entElementNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entElementNotNull Expected not to be null</details> |
| elementsetattributenodenull | ✅ | ✅ |  |
| elementsetattributenomodificationallowederr | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entElementNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entElementNotNull Expected not to be null</details> |
| elementsetattributenomodificationallowederrEE | ✅ | ✅ |  |
| elementwrongdocumenterr | ✅ | ✅ |  |
| entitygetentityname | ✅ | ✅ |  |
| entitygetpublicid | ✅ | ✅ |  |
| entitygetpublicidnull | ✅ | ✅ |  |
| hc&#95;attrappendchild1 | ✅ | ✅ |  |
| hc&#95;attrappendchild2 | ✅ | ✅ |  |
| hc&#95;attrappendchild3 | ✅ | ✅ |  |
| hc&#95;attrappendchild4 | ✅ | ✅ |  |
| hc&#95;attrappendchild5 | ✅ | ✅ |  |
| hc&#95;attrappendchild6 | ✅ | ✅ |  |
| hc&#95;attrchildnodes1 | ✅ | ✅ |  |
| hc&#95;attrchildnodes2 | ✅ | ✅ |  |
| hc&#95;attrclonenode1 | ✅ | ✅ |  |
| hc&#95;attrcreatedocumentfragment | ✅ | ✅ |  |
| hc&#95;attrcreatetextnode | ✅ | ✅ |  |
| hc&#95;attrcreatetextnode2 | ✅ | ✅ |  |
| hc&#95;attreffectivevalue | ✅ | ✅ |  |
| hc&#95;attrfirstchild | ✅ | ✅ |  |
| hc&#95;attrgetvalue1 | ✅ | ✅ |  |
| hc&#95;attrgetvalue2 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (attrValue1 Expected αYα (string) but was Yα (string)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ attrValue1 Expected αYα (string) but was Yα (string)</details> |
| hc&#95;attrhaschildnodes | ✅ | ✅ |  |
| hc&#95;attrinsertbefore1 | ✅ | ✅ |  |
| hc&#95;attrinsertbefore2 | ✅ | ✅ |  |
| hc&#95;attrinsertbefore3 | ✅ | ✅ |  |
| hc&#95;attrinsertbefore4 | ✅ | ✅ |  |
| hc&#95;attrinsertbefore5 | ✅ | ✅ |  |
| hc&#95;attrinsertbefore6 | ✅ | ✅ |  |
| hc&#95;attrinsertbefore7 | ✅ | ✅ |  |
| hc&#95;attrlastchild | ✅ | ✅ |  |
| hc&#95;attrname | ✅ | ✅ |  |
| hc&#95;attrnextsiblingnull | ✅ | ✅ |  |
| hc&#95;attrnormalize | ✅ | ✅ |  |
| hc&#95;attrparentnodenull | ✅ | ✅ |  |
| hc&#95;attrprevioussiblingnull | ✅ | ✅ |  |
| hc&#95;attrremovechild1 | ✅ | ✅ |  |
| hc&#95;attrremovechild2 | ✅ | ✅ |  |
| hc&#95;attrreplacechild1 | ✅ | ✅ |  |
| hc&#95;attrreplacechild2 | ✅ | ✅ |  |
| hc&#95;attrsetvalue1 | ✅ | ✅ |  |
| hc&#95;attrsetvalue2 | ✅ | ✅ |  |
| hc&#95;attrspecifiedvalue | ✅ | ✅ |  |
| hc&#95;attrspecifiedvaluechanged | ✅ | ✅ |  |
| hc&#95;characterdataappenddata | ✅ | ✅ |  |
| hc&#95;characterdataappenddatagetdata | ✅ | ✅ |  |
| hc&#95;characterdatadeletedatabegining | ✅ | ✅ |  |
| hc&#95;characterdatadeletedataend | ✅ | ✅ |  |
| hc&#95;characterdatadeletedataexceedslength | ✅ | ✅ |  |
| hc&#95;characterdatadeletedatagetlengthanddata | ✅ | ✅ |  |
| hc&#95;characterdatadeletedatamiddle | ✅ | ✅ |  |
| hc&#95;characterdatagetdata | ✅ | ✅ |  |
| hc&#95;characterdatagetlength | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrdeletedatacountnegative | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrdeletedataoffsetgreater | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrdeletedataoffsetnegative | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrinsertdataoffsetgreater | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrinsertdataoffsetnegative | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrreplacedatacountnegative | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrreplacedataoffsetgreater | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrreplacedataoffsetnegative | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrsubstringcountnegative | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrsubstringnegativeoffset | ✅ | ✅ |  |
| hc&#95;characterdataindexsizeerrsubstringoffsetgreater | ✅ | ✅ |  |
| hc&#95;characterdatainsertdatabeginning | ✅ | ✅ |  |
| hc&#95;characterdatainsertdataend | ✅ | ✅ |  |
| hc&#95;characterdatainsertdatamiddle | ✅ | ✅ |  |
| hc&#95;characterdatareplacedatabegining | ✅ | ✅ |  |
| hc&#95;characterdatareplacedataend | ✅ | ✅ |  |
| hc&#95;characterdatareplacedataexceedslengthofarg | ✅ | ✅ |  |
| hc&#95;characterdatareplacedataexceedslengthofdata | ✅ | ✅ |  |
| hc&#95;characterdatareplacedatamiddle | ✅ | ✅ |  |
| hc&#95;characterdatasetnodevalue | ✅ | ✅ |  |
| hc&#95;characterdatasubstringexceedsvalue | ✅ | ✅ |  |
| hc&#95;characterdatasubstringvalue | ✅ | ✅ |  |
| hc&#95;commentgetcomment | ✅ | ✅ |  |
| hc&#95;documentcreateattribute | ✅ | ✅ |  |
| hc&#95;documentcreatecomment | ✅ | ✅ |  |
| hc&#95;documentcreatedocumentfragment | ✅ | ✅ |  |
| hc&#95;documentcreateelement | ✅ | ✅ |  |
| hc&#95;documentcreateelementcasesensitive | ✅ | ✅ |  |
| hc&#95;documentcreatetextnode | ✅ | ✅ |  |
| hc&#95;documentgetdoctype | ✅ | ✅ |  |
| hc&#95;documentgetelementsbytagnamelength | ✅ | ✅ |  |
| hc&#95;documentgetelementsbytagnametotallength | ✅ | ✅ |  |
| hc&#95;documentgetelementsbytagnamevalue | ✅ | ✅ |  |
| hc&#95;documentgetimplementation | ✅ | ✅ |  |
| hc&#95;documentgetrootnode | ✅ | ✅ |  |
| hc&#95;documentinvalidcharacterexceptioncreateattribute | ✅ | ✅ |  |
| hc&#95;documentinvalidcharacterexceptioncreateattribute1 | ✅ | ✅ |  |
| hc&#95;documentinvalidcharacterexceptioncreateelement | ✅ | ✅ |  |
| hc&#95;documentinvalidcharacterexceptioncreateelement1 | ✅ | ✅ |  |
| hc&#95;domimplementationfeaturenoversion | ✅ | ✅ |  |
| hc&#95;domimplementationfeaturenull | ✅ | ✅ |  |
| hc&#95;domimplementationfeaturexml | ✅ | ✅ |  |
| hc&#95;elementaddnewattribute | ✅ | ✅ |  |
| hc&#95;elementassociatedattribute | ✅ | ✅ |  |
| hc&#95;elementchangeattributevalue | ✅ | ✅ |  |
| hc&#95;elementcreatenewattribute | ✅ | ✅ |  |
| hc&#95;elementgetattributenode | ✅ | ✅ |  |
| hc&#95;elementgetattributenodenull | ✅ | ✅ |  |
| hc&#95;elementgetelementempty | ✅ | ✅ |  |
| hc&#95;elementgetelementsbytagname | ✅ | ✅ |  |
| hc&#95;elementgetelementsbytagnameaccessnodelist | ✅ | ✅ |  |
| hc&#95;elementgetelementsbytagnamenomatch | ✅ | ✅ |  |
| hc&#95;elementgetelementsbytagnamespecialvalue | ✅ | ✅ |  |
| hc&#95;elementgettagname | ✅ | ✅ |  |
| hc&#95;elementinuseattributeerr | ✅ | ✅ |  |
| hc&#95;elementinvalidcharacterexception | ✅ | ✅ |  |
| hc&#95;elementinvalidcharacterexception1 | ✅ | ✅ |  |
| hc&#95;elementnormalize | ✅ | ✅ |  |
| hc&#95;elementnormalize2 | ✅ | ✅ |  |
| hc&#95;elementnotfounderr | ✅ | ✅ |  |
| hc&#95;elementremoveattribute | ✅ | ✅ |  |
| hc&#95;elementremoveattributeaftercreate | ✅ | ✅ |  |
| hc&#95;elementremoveattributenode | ✅ | ✅ |  |
| hc&#95;elementreplaceattributewithself | ✅ | ✅ |  |
| hc&#95;elementreplaceexistingattribute | ✅ | ✅ |  |
| hc&#95;elementreplaceexistingattributegevalue | ✅ | ✅ |  |
| hc&#95;elementretrieveallattributes | ✅ | ✅ |  |
| hc&#95;elementretrieveattrvalue | ✅ | ✅ |  |
| hc&#95;elementretrievetagname | ✅ | ✅ |  |
| hc&#95;elementsetattributenodenull | ✅ | ✅ |  |
| hc&#95;elementwrongdocumenterr | ✅ | ✅ |  |
| hc&#95;entitiesremovenameditem1 | ✅ | ✅ |  |
| hc&#95;entitiessetnameditem1 | ✅ | ✅ |  |
| hc&#95;namednodemapchildnoderange | ✅ | ✅ |  |
| hc&#95;namednodemapgetnameditem | ✅ | ✅ |  |
| hc&#95;namednodemapinuseattributeerr | ✅ | ✅ |  |
| hc&#95;namednodemapnotfounderr | ✅ | ✅ |  |
| hc&#95;namednodemapnumberofnodes | ✅ | ✅ |  |
| hc&#95;namednodemapremovenameditem | ✅ | ✅ |  |
| hc&#95;namednodemapreturnattrnode | ✅ | ✅ |  |
| hc&#95;namednodemapreturnfirstitem | ✅ | ✅ |  |
| hc&#95;namednodemapreturnlastitem | ✅ | ✅ |  |
| hc&#95;namednodemapreturnnull | ✅ | ✅ |  |
| hc&#95;namednodemapsetnameditem | ✅ | ✅ |  |
| hc&#95;namednodemapsetnameditemreturnvalue | ✅ | ✅ |  |
| hc&#95;namednodemapsetnameditemthatexists | ✅ | ✅ |  |
| hc&#95;namednodemapsetnameditemwithnewvalue | ✅ | ✅ |  |
| hc&#95;namednodemapwrongdocumenterr | ✅ | ✅ |  |
| hc&#95;nodeappendchild | ✅ | ✅ |  |
| hc&#95;nodeappendchildchildexists | ✅ | ✅ |  |
| hc&#95;nodeappendchilddocfragment | ✅ | ✅ |  |
| hc&#95;nodeappendchildgetnodename | ✅ | ✅ |  |
| hc&#95;nodeappendchildinvalidnodetype | ✅ | ✅ |  |
| hc&#95;nodeappendchildnewchilddiffdocument | ✅ | ✅ |  |
| hc&#95;nodeappendchildnodeancestor | ✅ | ✅ |  |
| hc&#95;nodeattributenodeattribute | ✅ | ✅ |  |
| hc&#95;nodeattributenodename | ✅ | ✅ |  |
| hc&#95;nodeattributenodetype | ✅ | ✅ |  |
| hc&#95;nodeattributenodevalue | ✅ | ✅ |  |
| hc&#95;nodechildnodes | ✅ | ✅ |  |
| hc&#95;nodechildnodesappendchild | ✅ | ✅ |  |
| hc&#95;nodechildnodesempty | ✅ | ✅ |  |
| hc&#95;nodecloneattributescopied | ✅ | ✅ |  |
| hc&#95;nodeclonefalsenocopytext | ✅ | ✅ |  |
| hc&#95;nodeclonegetparentnull | ✅ | ✅ |  |
| hc&#95;nodeclonenodefalse | ✅ | ✅ |  |
| hc&#95;nodeclonenodetrue | ✅ | ✅ |  |
| hc&#95;nodeclonetruecopytext | ✅ | ✅ |  |
| hc&#95;nodecommentnodeattributes | ✅ | ✅ |  |
| hc&#95;nodecommentnodename | ✅ | ✅ |  |
| hc&#95;nodecommentnodetype | ✅ | ✅ |  |
| hc&#95;nodecommentnodevalue | ✅ | ✅ |  |
| hc&#95;nodedocumentfragmentnodename | ✅ | ✅ |  |
| hc&#95;nodedocumentfragmentnodetype | ✅ | ✅ |  |
| hc&#95;nodedocumentfragmentnodevalue | ✅ | ✅ |  |
| hc&#95;nodedocumentnodeattribute | ✅ | ✅ |  |
| hc&#95;nodedocumentnodename | ✅ | ✅ |  |
| hc&#95;nodedocumentnodetype | ✅ | ✅ |  |
| hc&#95;nodedocumentnodevalue | ✅ | ✅ |  |
| hc&#95;nodeelementnodeattributes | ✅ | ✅ |  |
| hc&#95;nodeelementnodename | ✅ | ✅ |  |
| hc&#95;nodeelementnodetype | ✅ | ✅ |  |
| hc&#95;nodeelementnodevalue | ✅ | ✅ |  |
| hc&#95;nodegetfirstchild | ✅ | ✅ |  |
| hc&#95;nodegetfirstchildnull | ✅ | ✅ |  |
| hc&#95;nodegetlastchild | ✅ | ✅ |  |
| hc&#95;nodegetlastchildnull | ✅ | ✅ |  |
| hc&#95;nodegetnextsibling | ✅ | ✅ |  |
| hc&#95;nodegetnextsiblingnull | ✅ | ✅ |  |
| hc&#95;nodegetownerdocument | ✅ | ✅ |  |
| hc&#95;nodegetownerdocumentnull | ✅ | ✅ |  |
| hc&#95;nodegetprevioussibling | ✅ | ✅ |  |
| hc&#95;nodegetprevioussiblingnull | ✅ | ✅ |  |
| hc&#95;nodehaschildnodes | ✅ | ✅ |  |
| hc&#95;nodehaschildnodesfalse | ✅ | ✅ |  |
| hc&#95;nodeinsertbefore | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforedocfragment | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforeinvalidnodetype | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforenewchilddiffdocument | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforenewchildexists | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforenodeancestor | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforenodename | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforerefchildnonexistent | ✅ | ✅ |  |
| hc&#95;nodeinsertbeforerefchildnull | ✅ | ✅ |  |
| hc&#95;nodelistindexequalzero | ✅ | ✅ |  |
| hc&#95;nodelistindexgetlength | ✅ | ✅ |  |
| hc&#95;nodelistindexgetlengthofemptylist | ✅ | ✅ |  |
| hc&#95;nodelistindexnotzero | ✅ | ✅ |  |
| hc&#95;nodelistreturnfirstitem | ✅ | ✅ |  |
| hc&#95;nodelistreturnlastitem | ✅ | ✅ |  |
| hc&#95;nodelisttraverselist | ✅ | ✅ |  |
| hc&#95;nodeparentnode | ✅ | ✅ |  |
| hc&#95;nodeparentnodenull | ✅ | ✅ |  |
| hc&#95;noderemovechild | ✅ | ✅ |  |
| hc&#95;noderemovechildgetnodename | ✅ | ✅ |  |
| hc&#95;noderemovechildnode | ✅ | ✅ |  |
| hc&#95;noderemovechildoldchildnonexistent | ✅ | ✅ |  |
| hc&#95;nodereplacechild | ✅ | ✅ |  |
| hc&#95;nodereplacechildinvalidnodetype | ✅ | ✅ |  |
| hc&#95;nodereplacechildnewchilddiffdocument | ✅ | ✅ |  |
| hc&#95;nodereplacechildnewchildexists | ✅ | ✅ |  |
| hc&#95;nodereplacechildnodeancestor | ✅ | ✅ |  |
| hc&#95;nodereplacechildnodename | ✅ | ✅ |  |
| hc&#95;nodereplacechildoldchildnonexistent | ✅ | ✅ |  |
| hc&#95;nodetextnodeattribute | ✅ | ✅ |  |
| hc&#95;nodetextnodename | ✅ | ✅ |  |
| hc&#95;nodetextnodetype | ✅ | ✅ |  |
| hc&#95;nodetextnodevalue | ✅ | ✅ |  |
| hc&#95;nodevalue01 | ✅ | ✅ |  |
| hc&#95;nodevalue02 | ✅ | ✅ |  |
| hc&#95;nodevalue03 | ✅ | ✅ |  |
| hc&#95;nodevalue04 | ✅ | ✅ |  |
| hc&#95;nodevalue05 | ✅ | ✅ |  |
| hc&#95;nodevalue06 | ✅ | ✅ |  |
| hc&#95;nodevalue07 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.</details> |
| hc&#95;nodevalue08 | ✅ | ✅ |  |
| hc&#95;notationsremovenameditem1 | ✅ | ✅ |  |
| hc&#95;notationssetnameditem1 | ✅ | ✅ |  |
| hc&#95;textindexsizeerrnegativeoffset | ✅ | ✅ |  |
| hc&#95;textindexsizeerroffsetoutofbounds | ✅ | ✅ |  |
| hc&#95;textparseintolistofelements | ✅ | ✅ |  |
| hc&#95;textsplittextfour | ✅ | ✅ |  |
| hc&#95;textsplittextone | ✅ | ✅ |  |
| hc&#95;textsplittextthree | ✅ | ✅ |  |
| hc&#95;textsplittexttwo | ✅ | ✅ |  |
| hc&#95;textwithnomarkup | ✅ | ✅ |  |
| namednodemapchildnoderange | ✅ | ✅ |  |
| namednodemapgetnameditem | ✅ | ✅ |  |
| namednodemapinuseattributeerr | ✅ | ✅ |  |
| namednodemapnotfounderr | ✅ | ✅ |  |
| namednodemapnumberofnodes | ✅ | ✅ |  |
| namednodemapremovenameditem | ✅ | ✅ |  |
| namednodemapremovenameditemgetvalue | ✅ | ✅ |  |
| namednodemapremovenameditemreturnnodevalue | ✅ | ✅ |  |
| namednodemapreturnattrnode | ✅ | ✅ |  |
| namednodemapreturnfirstitem | ✅ | ✅ |  |
| namednodemapreturnlastitem | ✅ | ✅ |  |
| namednodemapreturnnull | ✅ | ✅ |  |
| namednodemapsetnameditem | ✅ | ✅ |  |
| namednodemapsetnameditemreturnvalue | ✅ | ✅ |  |
| namednodemapsetnameditemthatexists | ✅ | ✅ |  |
| namednodemapsetnameditemwithnewvalue | ✅ | ✅ |  |
| namednodemapwrongdocumenterr | ✅ | ✅ |  |
| nodeappendchild | ✅ | ✅ |  |
| nodeappendchildchildexists | ✅ | ✅ |  |
| nodeappendchilddocfragment | ✅ | ✅ |  |
| nodeappendchildgetnodename | ✅ | ✅ |  |
| nodeappendchildinvalidnodetype | ✅ | ✅ |  |
| nodeappendchildnewchilddiffdocument | ✅ | ✅ |  |
| nodeappendchildnodeancestor | ✅ | ✅ |  |
| nodeappendchildnomodificationallowederr | ✅ | ✅ |  |
| nodeappendchildnomodificationallowederrEE | ✅ | ✅ |  |
| nodeattributenodeattribute | ✅ | ✅ |  |
| nodeattributenodename | ✅ | ✅ |  |
| nodeattributenodetype | ✅ | ✅ |  |
| nodeattributenodevalue | ✅ | ✅ |  |
| nodecdatasectionnodeattribute | ✅ | ✅ |  |
| nodecdatasectionnodename | ✅ | ✅ |  |
| nodecdatasectionnodetype | ✅ | ✅ |  |
| nodecdatasectionnodevalue | ✅ | ✅ |  |
| nodechildnodes | ✅ | ✅ |  |
| nodechildnodesappendchild | ✅ | ✅ |  |
| nodechildnodesempty | ✅ | ✅ |  |
| nodecloneattributescopied | ✅ | ✅ |  |
| nodeclonefalsenocopytext | ✅ | ✅ |  |
| nodeclonegetparentnull | ✅ | ✅ |  |
| nodeclonenodefalse | ✅ | ✅ |  |
| nodeclonenodetrue | ✅ | ✅ |  |
| nodeclonetruecopytext | ✅ | ✅ |  |
| nodecommentnodeattributes | ✅ | ✅ |  |
| nodecommentnodename | ✅ | ✅ |  |
| nodecommentnodetype | ✅ | ✅ |  |
| nodecommentnodevalue | ✅ | ✅ |  |
| nodedocumentfragmentnodename | ✅ | ✅ |  |
| nodedocumentfragmentnodetype | ✅ | ✅ |  |
| nodedocumentfragmentnodevalue | ✅ | ✅ |  |
| nodedocumentnodeattribute | ✅ | ✅ |  |
| nodedocumentnodename | ✅ | ✅ |  |
| nodedocumentnodetype | ✅ | ✅ |  |
| nodedocumentnodevalue | ✅ | ✅ |  |
| nodedocumenttypenodename | ✅ | ✅ |  |
| nodedocumenttypenodetype | ✅ | ✅ |  |
| nodedocumenttypenodevalue | ✅ | ✅ |  |
| nodeelementnodeattributes | ✅ | ✅ |  |
| nodeelementnodename | ✅ | ✅ |  |
| nodeelementnodetype | ✅ | ✅ |  |
| nodeelementnodevalue | ✅ | ✅ |  |
| nodeentitynodeattributes | ✅ | ✅ |  |
| nodeentitynodename | ✅ | ✅ |  |
| nodeentitynodetype | ✅ | ✅ |  |
| nodeentitynodevalue | ✅ | ✅ |  |
| nodeentityreferencenodeattributes | ✅ | ✅ |  |
| nodeentityreferencenodename | ✅ | ✅ |  |
| nodeentityreferencenodetype | ✅ | ✅ |  |
| nodeentityreferencenodevalue | ✅ | ✅ |  |
| nodeentitysetnodevalue | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.</details> |
| nodegetfirstchild | ✅ | ✅ |  |
| nodegetfirstchildnull | ✅ | ✅ |  |
| nodegetlastchild | ✅ | ✅ |  |
| nodegetlastchildnull | ✅ | ✅ |  |
| nodegetnextsibling | ✅ | ✅ |  |
| nodegetnextsiblingnull | ✅ | ✅ |  |
| nodegetownerdocument | ✅ | ✅ |  |
| nodegetownerdocumentnull | ✅ | ✅ |  |
| nodegetprevioussibling | ✅ | ✅ |  |
| nodegetprevioussiblingnull | ✅ | ✅ |  |
| nodehaschildnodes | ✅ | ✅ |  |
| nodehaschildnodesfalse | ✅ | ✅ |  |
| nodeinsertbefore | ✅ | ✅ |  |
| nodeinsertbeforedocfragment | ✅ | ✅ |  |
| nodeinsertbeforeinvalidnodetype | ✅ | ✅ |  |
| nodeinsertbeforenewchilddiffdocument | ✅ | ✅ |  |
| nodeinsertbeforenewchildexists | ✅ | ✅ |  |
| nodeinsertbeforenodeancestor | ✅ | ✅ |  |
| nodeinsertbeforenodename | ✅ | ✅ |  |
| nodeinsertbeforenomodificationallowederr | ✅ | ✅ |  |
| nodeinsertbeforenomodificationallowederrEE | ✅ | ✅ |  |
| nodeinsertbeforerefchildnonexistent | ✅ | ✅ |  |
| nodeinsertbeforerefchildnull | ✅ | ✅ |  |
| nodelistindexequalzero | ✅ | ✅ |  |
| nodelistindexgetlength | ✅ | ✅ |  |
| nodelistindexgetlengthofemptylist | ✅ | ✅ |  |
| nodelistindexnotzero | ✅ | ✅ |  |
| nodelistreturnfirstitem | ✅ | ✅ |  |
| nodelistreturnlastitem | ✅ | ✅ |  |
| nodelisttraverselist | ✅ | ✅ |  |
| nodenotationnodeattributes | ✅ | ✅ |  |
| nodenotationnodename | ✅ | ✅ |  |
| nodenotationnodetype | ✅ | ✅ |  |
| nodenotationnodevalue | ✅ | ✅ |  |
| nodeparentnode | ✅ | ✅ |  |
| nodeparentnodenull | ✅ | ✅ |  |
| nodeprocessinginstructionnodeattributes | ✅ | ✅ |  |
| nodeprocessinginstructionnodename | ✅ | ✅ |  |
| nodeprocessinginstructionnodetype | ✅ | ✅ |  |
| nodeprocessinginstructionnodevalue | ✅ | ✅ |  |
| nodeprocessinginstructionsetnodevalue | ✅ | ✅ |  |
| noderemovechild | ✅ | ✅ |  |
| noderemovechildgetnodename | ✅ | ✅ |  |
| noderemovechildnode | ✅ | ✅ |  |
| noderemovechildnomodificationallowederr | ✅ | ✅ |  |
| noderemovechildnomodificationallowederrEE | ✅ | ✅ |  |
| noderemovechildoldchildnonexistent | ✅ | ✅ |  |
| nodereplacechild | ✅ | ✅ |  |
| nodereplacechildinvalidnodetype | ✅ | ✅ |  |
| nodereplacechildnewchilddiffdocument | ✅ | ✅ |  |
| nodereplacechildnewchildexists | ✅ | ✅ |  |
| nodereplacechildnodeancestor | ✅ | ✅ |  |
| nodereplacechildnodename | ✅ | ✅ |  |
| nodereplacechildnomodificationallowederr | ✅ | ✅ |  |
| nodereplacechildnomodificationallowederrEE | ✅ | ✅ |  |
| nodereplacechildoldchildnonexistent | ✅ | ✅ |  |
| nodesetnodevaluenomodificationallowederr | ✅ | ✅ |  |
| nodesetnodevaluenomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entTextNotNull Expected not to be null</details> |
| nodetextnodeattribute | ✅ | ✅ |  |
| nodetextnodename | ✅ | ✅ |  |
| nodetextnodetype | ✅ | ✅ |  |
| nodetextnodevalue | ✅ | ✅ |  |
| nodevalue01 | ✅ | ✅ |  |
| nodevalue02 | ✅ | ✅ |  |
| nodevalue03 | ✅ | ✅ |  |
| nodevalue04 | ✅ | ✅ |  |
| nodevalue05 | ✅ | ✅ |  |
| nodevalue06 | ✅ | ✅ |  |
| nodevalue07 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.</details> |
| nodevalue08 | ✅ | ✅ |  |
| nodevalue09 | ✅ | ✅ |  |
| notationgetnotationname | ✅ | ✅ |  |
| notationgetpublicid | ✅ | ✅ |  |
| notationgetpublicidnull | ✅ | ✅ |  |
| notationgetsystemid | ✅ | ✅ |  |
| notationgetsystemidnull | ✅ | ✅ |  |
| processinginstructiongetdata | ✅ | ✅ |  |
| processinginstructiongettarget | ✅ | ✅ |  |
| processinginstructionsetdatanomodificationallowederr | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (piNodeNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ piNodeNotNull Expected not to be null</details> |
| processinginstructionsetdatanomodificationallowederrEE | ✅ | ✅ |  |
| textindexsizeerrnegativeoffset | ✅ | ✅ |  |
| textindexsizeerroffsetoutofbounds | ✅ | ✅ |  |
| textparseintolistofelements | ✅ | ✅ |  |
| textsplittextfour | ✅ | ✅ |  |
| textsplittextnomodificationallowederr | ✅ | ✅ |  |
| textsplittextnomodificationallowederrEE | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entTextNotNull Expected not to be null</details> |
| textsplittextone | ✅ | ✅ |  |
| textsplittextthree | ✅ | ✅ |  |
| textsplittexttwo | ✅ | ✅ |  |
| textwithnomarkup | ✅ | ✅ |  |

## DOM Level 2 Core

### DOM Level 2 Core: tests

exemplar: 283 ✅ · 0 ❌ · 0 ⚪<br>JDK: 271 ✅ · 12 ❌ · 0 ⚪

283 tests, 12 with outputs that differ.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| attrgetownerelement01 | ✅ | ✅ |  |
| attrgetownerelement02 | ✅ | ✅ |  |
| attrgetownerelement03 | ✅ | ✅ |  |
| attrgetownerelement04 | ✅ | ✅ |  |
| attrgetownerelement05 | ✅ | ✅ |  |
| createAttributeNS01 | ✅ | ✅ |  |
| createAttributeNS02 | ✅ | ✅ |  |
| createAttributeNS03 | ✅ | ✅ |  |
| createAttributeNS04 | ✅ | ✅ |  |
| createAttributeNS05 | ✅ | ✅ |  |
| createAttributeNS06 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false</details> |
| createDocument01 | ✅ | ✅ |  |
| createDocument02 | ✅ | ✅ |  |
| createDocument03 | ✅ | ✅ |  |
| createDocument04 | ✅ | ✅ |  |
| createDocument05 | ✅ | ✅ |  |
| createDocument06 | ✅ | ✅ |  |
| createDocument07 | ✅ | ✅ |  |
| createDocument08 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false</details> |
| createDocumentType01 | ✅ | ✅ |  |
| createDocumentType02 | ✅ | ✅ |  |
| createDocumentType03 | ✅ | ✅ |  |
| createDocumentType04 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false</details> |
| createElementNS01 | ✅ | ✅ |  |
| createElementNS02 | ✅ | ✅ |  |
| createElementNS03 | ✅ | ✅ |  |
| createElementNS04 | ✅ | ✅ |  |
| createElementNS05 | ✅ | ✅ |  |
| createElementNS06 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false</details> |
| documentcreateattributeNS01 | ✅ | ✅ |  |
| documentcreateattributeNS02 | ✅ | ✅ |  |
| documentcreateattributeNS03 | ✅ | ✅ |  |
| documentcreateattributeNS04 | ✅ | ✅ |  |
| documentcreateattributeNS05 | ✅ | ✅ |  |
| documentcreateattributeNS06 | ✅ | ✅ |  |
| documentcreateattributeNS07 | ✅ | ✅ |  |
| documentcreateelementNS01 | ✅ | ✅ |  |
| documentcreateelementNS02 | ✅ | ✅ |  |
| documentcreateelementNS05 | ✅ | ✅ |  |
| documentcreateelementNS06 | ✅ | ✅ |  |
| documentgetelementbyid01 | ✅ | ✅ |  |
| documentgetelementsbytagnameNS01 | ✅ | ✅ |  |
| documentgetelementsbytagnameNS02 | ✅ | ✅ |  |
| documentgetelementsbytagnameNS03 | ✅ | ✅ |  |
| documentgetelementsbytagnameNS04 | ✅ | ✅ |  |
| documentgetelementsbytagnameNS05 | ✅ | ✅ |  |
| documentimportnode01 | ✅ | ✅ |  |
| documentimportnode02 | ✅ | ✅ |  |
| documentimportnode03 | ✅ | ✅ |  |
| documentimportnode04 | ✅ | ✅ |  |
| documentimportnode05 | ✅ | ✅ |  |
| documentimportnode06 | ✅ | ✅ |  |
| documentimportnode07 | ✅ | ✅ |  |
| documentimportnode08 | ✅ | ✅ |  |
| documentimportnode09 | ✅ | ✅ |  |
| documentimportnode10 | ✅ | ✅ |  |
| documentimportnode11 | ✅ | ✅ |  |
| documentimportnode12 | ✅ | ✅ |  |
| documentimportnode13 | ✅ | ✅ |  |
| documentimportnode14 | ✅ | ✅ |  |
| documentimportnode15 | ✅ | ✅ |  |
| documentimportnode17 | ✅ | ✅ |  |
| documentimportnode18 | ✅ | ✅ |  |
| documentimportnode19 | ✅ | ✅ |  |
| documentimportnode20 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (TypeError: Cannot read properties of null (reading 'childNodes')).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ TypeError: Cannot read properties of null (reading 'childNodes')</details> |
| documentimportnode21 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (TypeError: Cannot read properties of null (reading 'nodeValue')).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ TypeError: Cannot read properties of null (reading 'nodeValue')</details> |
| documentimportnode22 | ✅ | ✅ |  |
| documenttypeinternalSubset01 | ✅ | ✅ |  |
| documenttypepublicid01 | ✅ | ✅ |  |
| documenttypesystemid01 | ✅ | ✅ |  |
| domimplementationcreatedocument03 | ✅ | ✅ |  |
| domimplementationcreatedocument04 | ✅ | ✅ |  |
| domimplementationcreatedocument05 | ✅ | ✅ |  |
| domimplementationcreatedocument07 | ✅ | ✅ |  |
| domimplementationcreatedocumenttype01 | ✅ | ✅ |  |
| domimplementationcreatedocumenttype02 | ✅ | ✅ |  |
| domimplementationcreatedocumenttype04 | ✅ | ✅ |  |
| domimplementationfeaturecore | ✅ | ✅ |  |
| domimplementationfeaturexmlversion2 | ✅ | ✅ |  |
| domimplementationhasfeature01 | ✅ | ✅ |  |
| domimplementationhasfeature02 | ✅ | ✅ |  |
| elementgetattributenodens01 | ✅ | ✅ |  |
| elementgetattributenodens02 | ✅ | ✅ |  |
| elementgetattributenodens03 | ✅ | ✅ |  |
| elementgetattributens02 | ✅ | ✅ |  |
| elementgetelementsbytagnamens02 | ✅ | ✅ |  |
| elementgetelementsbytagnamens04 | ✅ | ✅ |  |
| elementgetelementsbytagnamens05 | ✅ | ✅ |  |
| elementhasattribute01 | ✅ | ✅ |  |
| elementhasattribute02 | ✅ | ✅ |  |
| elementhasattribute03 | ✅ | ✅ |  |
| elementhasattribute04 | ✅ | ✅ |  |
| elementhasattributens01 | ✅ | ✅ |  |
| elementhasattributens02 | ✅ | ✅ |  |
| elementhasattributens03 | ✅ | ✅ |  |
| elementremoveattributens01 | ✅ | ✅ |  |
| elementsetattributenodens01 | ✅ | ✅ |  |
| elementsetattributenodens02 | ✅ | ✅ |  |
| elementsetattributenodens03 | ✅ | ✅ |  |
| elementsetattributenodens04 | ✅ | ✅ |  |
| elementsetattributenodens05 | ✅ | ✅ |  |
| elementsetattributenodens06 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (elementsetattributenodens06 Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ elementsetattributenodens06 Call to assertTrue(boolean) with false</details> |
| elementsetattributens01 | ✅ | ✅ |  |
| elementsetattributens02 | ✅ | ✅ |  |
| elementsetattributens03 | ✅ | ✅ |  |
| elementsetattributens04 | ✅ | ✅ |  |
| elementsetattributens05 | ✅ | ✅ |  |
| elementsetattributens08 | ✅ | ✅ |  |
| elementsetattributensurinull | ✅ | ✅ |  |
| getAttributeNS01 | ✅ | ✅ |  |
| getAttributeNS02 | ✅ | ✅ |  |
| getAttributeNS03 | ✅ | ✅ |  |
| getAttributeNS04 | ✅ | ✅ |  |
| getAttributeNS05 | ✅ | ✅ |  |
| getAttributeNodeNS01 | ✅ | ✅ |  |
| getAttributeNodeNS02 | ✅ | ✅ |  |
| getElementById01 | ✅ | ✅ |  |
| getElementById02 | ✅ | ✅ |  |
| getElementsByTagNameNS01 | ✅ | ✅ |  |
| getElementsByTagNameNS02 | ✅ | ✅ |  |
| getElementsByTagNameNS03 | ✅ | ✅ |  |
| getElementsByTagNameNS04 | ✅ | ✅ |  |
| getElementsByTagNameNS05 | ✅ | ✅ |  |
| getElementsByTagNameNS06 | ✅ | ✅ |  |
| getElementsByTagNameNS07 | ✅ | ✅ |  |
| getElementsByTagNameNS08 | ✅ | ✅ |  |
| getElementsByTagNameNS09 | ✅ | ✅ |  |
| getElementsByTagNameNS10 | ✅ | ✅ |  |
| getElementsByTagNameNS11 | ✅ | ✅ |  |
| getElementsByTagNameNS12 | ✅ | ✅ |  |
| getElementsByTagNameNS13 | ✅ | ✅ |  |
| getElementsByTagNameNS14 | ✅ | ✅ |  |
| getNamedItemNS01 | ✅ | ✅ |  |
| getNamedItemNS02 | ✅ | ✅ |  |
| getNamedItemNS03 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entityNull Expected null but was &#91;JDK object 3&#93;).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entityNull Expected null but was &#91;JDK object 3&#93;</details> |
| getNamedItemNS04 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (notationNull Expected null but was &#91;JDK object 3&#93;).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ notationNull Expected null but was &#91;JDK object 3&#93;</details> |
| hasAttribute01 | ✅ | ✅ |  |
| hasAttribute02 | ✅ | ✅ |  |
| hasAttribute03 | ✅ | ✅ |  |
| hasAttribute04 | ✅ | ✅ |  |
| hasAttributeNS01 | ✅ | ✅ |  |
| hasAttributeNS02 | ✅ | ✅ |  |
| hasAttributeNS03 | ✅ | ✅ |  |
| hasAttributeNS04 | ✅ | ✅ |  |
| hasAttributeNS05 | ✅ | ✅ |  |
| hasAttributes01 | ✅ | ✅ |  |
| hasAttributes02 | ✅ | ✅ |  |
| hc&#95;entitiesremovenameditemns1 | ✅ | ✅ |  |
| hc&#95;entitiessetnameditemns1 | ✅ | ✅ |  |
| hc&#95;namednodemapinvalidtype1 | ✅ | ✅ |  |
| hc&#95;nodedocumentfragmentnormalize1 | ✅ | ✅ |  |
| hc&#95;nodedocumentfragmentnormalize2 | ✅ | ✅ |  |
| hc&#95;notationsremovenameditemns1 | ✅ | ✅ |  |
| hc&#95;notationssetnameditemns1 | ✅ | ✅ |  |
| importNode01 | ✅ | ✅ |  |
| importNode02 | ✅ | ✅ |  |
| importNode03 | ✅ | ✅ |  |
| importNode04 | ✅ | ✅ |  |
| importNode05 | ✅ | ✅ |  |
| importNode06 | ✅ | ✅ |  |
| importNode07 | ✅ | ✅ |  |
| importNode08 | ✅ | ✅ |  |
| importNode09 | ✅ | ✅ |  |
| importNode10 | ✅ | ✅ |  |
| importNode11 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (child Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ child Expected not to be null</details> |
| importNode12 | ✅ | ✅ |  |
| importNode13 | ✅ | ✅ |  |
| importNode14 | ✅ | ✅ |  |
| importNode15 | ✅ | ✅ |  |
| importNode16 | ✅ | ✅ |  |
| importNode17 | ✅ | ✅ |  |
| internalSubset01 | ✅ | ✅ |  |
| isSupported01 | ✅ | ✅ |  |
| isSupported02 | ✅ | ✅ |  |
| isSupported04 | ✅ | ✅ |  |
| isSupported05 | ✅ | ✅ |  |
| isSupported06 | ✅ | ✅ |  |
| isSupported07 | ✅ | ✅ |  |
| isSupported09 | ✅ | ✅ |  |
| isSupported10 | ✅ | ✅ |  |
| isSupported11 | ✅ | ✅ |  |
| isSupported12 | ✅ | ✅ |  |
| isSupported13 | ✅ | ✅ |  |
| isSupported14 | ✅ | ✅ |  |
| localName01 | ✅ | ✅ |  |
| localName02 | ✅ | ✅ |  |
| localName03 | ✅ | ✅ |  |
| localName04 | ✅ | ✅ |  |
| namednodemapgetnameditemns01 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (entityNull Expected null but was &#91;JDK object 4&#93;).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ entityNull Expected null but was &#91;JDK object 4&#93;</details> |
| namednodemapgetnameditemns02 | ✅ | ✅ |  |
| namednodemapgetnameditemns03 | ✅ | ✅ |  |
| namednodemapgetnameditemns04 | ✅ | ✅ |  |
| namednodemapgetnameditemns05 | ✅ | ✅ |  |
| namednodemapgetnameditemns06 | ✅ | ✅ |  |
| namednodemapremovenameditemns01 | ✅ | ✅ |  |
| namednodemapremovenameditemns02 | ✅ | ✅ |  |
| namednodemapremovenameditemns03 | ✅ | ✅ |  |
| namednodemapremovenameditemns04 | ✅ | ✅ |  |
| namednodemapremovenameditemns05 | ✅ | ✅ |  |
| namednodemapremovenameditemns06 | ✅ | ✅ |  |
| namednodemapremovenameditemns07 | ✅ | ✅ |  |
| namednodemapremovenameditemns08 | ✅ | ✅ |  |
| namednodemapremovenameditemns09 | ✅ | ✅ |  |
| namednodemapsetnameditemns01 | ✅ | ✅ |  |
| namednodemapsetnameditemns02 | ✅ | ✅ |  |
| namednodemapsetnameditemns03 | ✅ | ✅ |  |
| namednodemapsetnameditemns04 | ✅ | ✅ |  |
| namednodemapsetnameditemns05 | ✅ | ✅ |  |
| namednodemapsetnameditemns06 | ✅ | ✅ |  |
| namednodemapsetnameditemns07 | ✅ | ✅ |  |
| namednodemapsetnameditemns08 | ✅ | ✅ |  |
| namednodemapsetnameditemns09 | ✅ | ✅ |  |
| namednodemapsetnameditemns10 | ✅ | ✅ |  |
| namednodemapsetnameditemns11 | ✅ | ✅ |  |
| namespaceURI01 | ✅ | ✅ |  |
| namespaceURI02 | ✅ | ✅ |  |
| namespaceURI03 | ✅ | ✅ |  |
| namespaceURI04 | ✅ | ✅ |  |
| nodegetlocalname03 | ✅ | ✅ |  |
| nodegetnamespaceuri03 | ✅ | ✅ |  |
| nodegetownerdocument01 | ✅ | ✅ |  |
| nodegetownerdocument02 | ✅ | ✅ |  |
| nodegetprefix03 | ✅ | ✅ |  |
| nodehasattributes01 | ✅ | ✅ |  |
| nodehasattributes02 | ✅ | ✅ |  |
| nodehasattributes03 | ✅ | ✅ |  |
| nodehasattributes04 | ✅ | ✅ |  |
| nodeissupported01 | ✅ | ✅ |  |
| nodeissupported02 | ✅ | ✅ |  |
| nodeissupported03 | ✅ | ✅ |  |
| nodeissupported04 | ✅ | ✅ |  |
| nodeissupported05 | ✅ | ✅ |  |
| nodenormalize01 | ✅ | ✅ |  |
| nodesetprefix01 | ✅ | ✅ |  |
| nodesetprefix02 | ✅ | ✅ |  |
| nodesetprefix03 | ✅ | ✅ |  |
| nodesetprefix04 | ✅ | ✅ |  |
| nodesetprefix05 | ✅ | ✅ |  |
| nodesetprefix06 | ✅ | ✅ |  |
| nodesetprefix07 | ✅ | ✅ |  |
| nodesetprefix08 | ✅ | ✅ |  |
| nodesetprefix09 | ✅ | ✅ |  |
| normalize01 | ✅ | ✅ |  |
| ownerDocument01 | ✅ | ✅ |  |
| ownerElement01 | ✅ | ✅ |  |
| ownerElement02 | ✅ | ✅ |  |
| prefix01 | ✅ | ✅ |  |
| prefix02 | ✅ | ✅ |  |
| prefix03 | ✅ | ✅ |  |
| prefix04 | ✅ | ✅ |  |
| prefix05 | ✅ | ✅ |  |
| prefix06 | ✅ | ✅ |  |
| prefix07 | ✅ | ✅ |  |
| prefix08 | ✅ | ✅ |  |
| prefix09 | ✅ | ✅ |  |
| prefix10 | ✅ | ✅ |  |
| prefix11 | ✅ | ✅ |  |
| publicId01 | ✅ | ✅ |  |
| removeAttributeNS01 | ✅ | ✅ |  |
| removeAttributeNS02 | ✅ | ✅ |  |
| removeNamedItemNS01 | ✅ | ✅ |  |
| removeNamedItemNS02 | ✅ | ✅ |  |
| removeNamedItemNS03 | ✅ | ✅ |  |
| setAttributeNS01 | ✅ | ✅ |  |
| setAttributeNS02 | ✅ | ✅ |  |
| setAttributeNS03 | ✅ | ✅ |  |
| setAttributeNS04 | ✅ | ✅ |  |
| setAttributeNS05 | ✅ | ✅ |  |
| setAttributeNS06 | ✅ | ✅ |  |
| setAttributeNS07 | ✅ | ✅ |  |
| setAttributeNS09 | ✅ | ✅ |  |
| setAttributeNS10 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ throw&#95;INVALID&#95;CHARACTER&#95;ERR Call to assertTrue(boolean) with false</details> |
| setAttributeNodeNS01 | ✅ | ✅ |  |
| setAttributeNodeNS02 | ✅ | ✅ |  |
| setAttributeNodeNS03 | ✅ | ✅ |  |
| setAttributeNodeNS04 | ✅ | ✅ |  |
| setAttributeNodeNS05 | ✅ | ✅ |  |
| setNamedItemNS01 | ✅ | ✅ |  |
| setNamedItemNS02 | ✅ | ✅ |  |
| setNamedItemNS03 | ✅ | ✅ |  |
| setNamedItemNS04 | ✅ | ✅ |  |
| setNamedItemNS05 | ✅ | ✅ |  |
| systemId01 | ✅ | ✅ |  |

## DOM Level 3 Core

### DOM Level 3 Core: tests

exemplar: 592 ✅ · 0 ❌ · 70 ⚪<br>JDK: 637 ✅ · 25 ❌ · 0 ⚪

662 tests, 24 with outputs that differ, and 60 disputed.

| Test | exemplar | JDK | Notes |
| --- | --- | --- | --- |
| attrgetschematypeinfo01 | ✅ | ✅ |  |
| attrgetschematypeinfo02 | ✅ | ✅ |  |
| attrgetschematypeinfo03 | ⚪ | ✅ |  |
| attrgetschematypeinfo04 | ⚪ | ✅ |  |
| attrgetschematypeinfo05 | ⚪ | ✅ |  |
| attrgetschematypeinfo06 | ✅ | ✅ |  |
| attrgetschematypeinfo07 | ⚪ | ✅ |  |
| attrgetschematypeinfo08 | ⚪ | ✅ |  |
| attrisid01 | ✅ | ✅ |  |
| attrisid02 | ✅ | ✅ |  |
| attrisid03 | ✅ | ✅ |  |
| attrisid04 | ✅ | ✅ |  |
| attrisid05 | ✅ | ✅ |  |
| attrisid06 | ✅ | ✅ |  |
| attrisid07 | ✅ | ✅ |  |
| canonicalform01 | ✅ | ✅ |  |
| canonicalform02 | ✅ | ✅ |  |
| canonicalform03 | ✅ | ✅ |  |
| canonicalform04 | ✅ | ✅ |  |
| canonicalform05 | ✅ | ✅ |  |
| canonicalform06 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| canonicalform07 | ✅ | ✅ |  |
| canonicalform08 | ✅ | ✅ |  |
| canonicalform09 | ✅ | ✅ |  |
| canonicalform10 | ✅ | ✅ |  |
| canonicalform11 | ✅ | ✅ |  |
| canonicalform12 | ✅ | ✅ |  |
| cdatasections01 | ✅ | ✅ |  |
| checkcharacternormalization01 | ✅ | ✅ |  |
| checkcharacternormalization02 | ✅ | ✅ |  |
| checkcharacternormalization03 | ✅ | ✅ |  |
| comments01 | ✅ | ✅ |  |
| datatypenormalization01 | ✅ | ✅ |  |
| datatypenormalization02 | ✅ | ✅ |  |
| datatypenormalization03 | ✅ | ✅ |  |
| datatypenormalization04 | ✅ | ✅ |  |
| datatypenormalization05 | ✅ | ✅ |  |
| datatypenormalization06 | ✅ | ✅ |  |
| datatypenormalization07 | ✅ | ✅ |  |
| datatypenormalization08 | ✅ | ✅ |  |
| datatypenormalization09 | ✅ | ✅ |  |
| datatypenormalization10 | ✅ | ✅ |  |
| datatypenormalization11 | ✅ | ✅ |  |
| datatypenormalization12 | ✅ | ✅ |  |
| datatypenormalization13 | ✅ | ✅ |  |
| datatypenormalization14 | ✅ | ✅ |  |
| datatypenormalization15 | ✅ | ✅ |  |
| datatypenormalization16 | ✅ | ✅ |  |
| datatypenormalization17 | ✅ | ✅ |  |
| datatypenormalization18 | ✅ | ✅ |  |
| documentadoptnode01 | ✅ | ✅ |  |
| documentadoptnode02 | ✅ | ✅ |  |
| documentadoptnode03 | ✅ | ✅ |  |
| documentadoptnode04 | ✅ | ✅ |  |
| documentadoptnode05 | ✅ | ✅ |  |
| documentadoptnode06 | ✅ | ✅ |  |
| documentadoptnode07 | ✅ | ✅ |  |
| documentadoptnode08 | ✅ | ✅ |  |
| documentadoptnode09 | ✅ | ✅ |  |
| documentadoptnode10 | ✅ | ✅ |  |
| documentadoptnode11 | ✅ | ✅ |  |
| documentadoptnode12 | ✅ | ✅ |  |
| documentadoptnode13 | ✅ | ✅ |  |
| documentadoptnode14 | ✅ | ✅ |  |
| documentadoptnode15 | ✅ | ✅ |  |
| documentadoptnode16 | ✅ | ✅ |  |
| documentadoptnode17 | ✅ | ✅ |  |
| documentadoptnode18 | ✅ | ✅ |  |
| documentadoptnode19 | ✅ | ✅ |  |
| documentadoptnode20 | ✅ | ✅ |  |
| documentadoptnode21 | ✅ | ✅ |  |
| documentadoptnode22 | ✅ | ✅ |  |
| documentadoptnode23 | ✅ | ✅ |  |
| documentadoptnode24 | ✅ | ✅ |  |
| documentadoptnode25 | ✅ | ✅ |  |
| documentadoptnode26 | ✅ | ✅ |  |
| documentadoptnode27 | ✅ | ✅ |  |
| documentadoptnode28 | ✅ | ✅ |  |
| documentadoptnode30 | ✅ | ✅ |  |
| documentadoptnode31 | ✅ | ✅ |  |
| documentadoptnode32 | ✅ | ✅ |  |
| documentadoptnode33 | ✅ | ✅ |  |
| documentadoptnode34 | ✅ | ✅ |  |
| documentadoptnode35 | ✅ | ✅ |  |
| documentadoptnode36 | ✅ | ✅ |  |
| documentgetdoctype01 | ✅ | ✅ |  |
| documentgetdocumenturi01 | ✅ | ✅ |  |
| documentgetdocumenturi02 | ✅ | ✅ |  |
| documentgetdocumenturi03 | ✅ | ✅ |  |
| documentgetinputencoding01 | ✅ | ✅ |  |
| documentgetinputencoding02 | ✅ | ✅ |  |
| documentgetinputencoding03 | ✅ | ✅ |  |
| documentgetinputencoding04 | ⚠️ | ⚠️ | <b>Disputed:</b> Accepts a null encoding, but calls toUpperCase() on it before checking for null. DOM Level 3 Core, Document.inputEncoding: "This is null when it is not known, such as when the Document was created in memory." |
| documentgetstricterrorchecking01 | ✅ | ✅ |  |
| documentgetstricterrorchecking02 | ✅ | ✅ |  |
| documentgetxmlencoding01 | ✅ | ✅ |  |
| documentgetxmlencoding02 | ✅ | ✅ |  |
| documentgetxmlencoding03 | ✅ | ✅ |  |
| documentgetxmlencoding04 | ✅ | ✅ |  |
| documentgetxmlencoding05 | ✅ | ✅ |  |
| documentgetxmlstandalone01 | ✅ | ✅ |  |
| documentgetxmlstandalone02 | ✅ | ✅ |  |
| documentgetxmlstandalone03 | ✅ | ✅ |  |
| documentgetxmlstandalone04 | ✅ | ✅ |  |
| documentgetxmlstandalone05 | ✅ | ✅ |  |
| documentgetxmlversion01 | ✅ | ✅ |  |
| documentgetxmlversion02 | ✅ | ✅ |  |
| documentgetxmlversion03 | ✅ | ✅ |  |
| documentnormalizedocument01 | ✅ | ✅ |  |
| documentnormalizedocument02 | ✅ | ✅ |  |
| documentnormalizedocument03 | ✅ | ✅ |  |
| documentnormalizedocument04 | ✅ | ✅ |  |
| documentnormalizedocument05 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (relatedNodeIsL1Node Expected 1 (number) but was 3 (number)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ relatedNodeIsL1Node Expected 1 (number) but was 3 (number)</details> |
| documentnormalizedocument06 | ⚠️ | ⚠️ | <b>Disputed:</b> The script has a stray { and is not valid JavaScript, so it never runs. |
| documentnormalizedocument07 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (relatedNode Expected 4 (number) but was 3 (number)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ relatedNode Expected 4 (number) but was 3 (number)</details> |
| documentnormalizedocument08 | ✅ | ✅ |  |
| documentnormalizedocument09 | ✅ | ✅ |  |
| documentnormalizedocument10 | ⚠️ | ⚠️ | <b>Disputed:</b> Appends a second root element to a document, which must fail. DOM Level 3 Core, Node.appendChild: "if this node is of type Document and the DOM application attempts to append a second DocumentType or Element node" |
| documentnormalizedocument11 | ⚠️ | ⚠️ | <b>Disputed:</b> Looks up an "acronym" element by name and expects it to be called "address". DOM Level 3 Core, Document.getElementsByTagNameNS: "Returns a NodeList of all the Elements with a given local name and namespace URI in document order." |
| documentnormalizedocument12 | ⚪ | ❌ | <details><summary>why</summary><b>JDK</b> ❌ Error: java.lang.NullPointerException: Cannot invoke "com.sun.xml.internal.stream.XMLEntityStorage.addInternalEntity(String, String)" because "this.fEntityStore" is null</details> |
| documentnormalizedocument13 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (relatedNodeIsL1Node Expected 2 (number) but was 3 (number)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ relatedNodeIsL1Node Expected 2 (number) but was 3 (number)</details> |
| documentrenamenode01 | ✅ | ✅ |  |
| documentrenamenode02 | ✅ | ✅ |  |
| documentrenamenode03 | ✅ | ✅ |  |
| documentrenamenode04 | ✅ | ✅ |  |
| documentrenamenode05 | ✅ | ✅ |  |
| documentrenamenode06 | ✅ | ✅ |  |
| documentrenamenode07 | ✅ | ✅ |  |
| documentrenamenode08 | ✅ | ✅ |  |
| documentrenamenode09 | ✅ | ✅ |  |
| documentrenamenode10 | ✅ | ✅ |  |
| documentrenamenode11 | ✅ | ✅ |  |
| documentrenamenode12 | ✅ | ✅ |  |
| documentrenamenode13 | ✅ | ✅ |  |
| documentrenamenode14 | ✅ | ✅ |  |
| documentrenamenode15 | ✅ | ✅ |  |
| documentrenamenode16 | ✅ | ✅ |  |
| documentrenamenode17 | ✅ | ✅ |  |
| documentrenamenode18 | ✅ | ✅ |  |
| documentrenamenode19 | ✅ | ✅ |  |
| documentrenamenode20 | ✅ | ✅ |  |
| documentrenamenode21 | ✅ | ✅ |  |
| documentrenamenode22 | ✅ | ✅ |  |
| documentrenamenode23 | ✅ | ✅ |  |
| documentrenamenode24 | ✅ | ✅ |  |
| documentrenamenode25 | ✅ | ✅ |  |
| documentrenamenode26 | ✅ | ✅ |  |
| documentrenamenode27 | ✅ | ✅ |  |
| documentrenamenode28 | ✅ | ✅ |  |
| documentrenamenode29 | ✅ | ✅ |  |
| documentsetdocumenturi01 | ✅ | ✅ |  |
| documentsetdocumenturi02 | ✅ | ✅ |  |
| documentsetdocumenturi03 | ✅ | ✅ |  |
| documentsetstricterrorchecking01 | ✅ | ✅ |  |
| documentsetstricterrorchecking02 | ✅ | ✅ |  |
| documentsetstricterrorchecking03 | ✅ | ✅ |  |
| documentsetxmlstandalone01 | ✅ | ✅ |  |
| documentsetxmlstandalone02 | ✅ | ✅ |  |
| documentsetxmlversion01 | ✅ | ✅ |  |
| documentsetxmlversion02 | ✅ | ✅ |  |
| documentsetxmlversion03 | ✅ | ✅ |  |
| documentsetxmlversion05 | ✅ | ✅ |  |
| domconfigcanonicalform1 | ✅ | ✅ |  |
| domconfigcdatasections1 | ✅ | ✅ |  |
| domconfigcheckcharacternormalization1 | ✅ | ✅ |  |
| domconfigcomments1 | ✅ | ✅ |  |
| domconfigdatatypenormalization1 | ✅ | ✅ |  |
| domconfigdatatypenormalization2 | ✅ | ✅ |  |
| domconfigelementcontentwhitespace1 | ✅ | ✅ |  |
| domconfigentities1 | ✅ | ✅ |  |
| domconfigerrorhandler1 | ⚠️ | ⚠️ | <b>Disputed:</b> Reads .handleError of the original error handler, which can be null because a default handler is optional. DOM Level 3 Core, DOMConfiguration, "error-handler": "The implementation may provide a default DOMErrorHandler object." |
| domconfigerrorhandler2 | ⚠️ | ⚠️ | <b>Disputed:</b> The script reads .handleError of a variable it has just set to null, so it throws whatever the DOM does. |
| domconfiginfoset1 | ✅ | ✅ |  |
| domconfignamespacedeclarations1 | ✅ | ✅ |  |
| domconfignamespaces1 | ✅ | ✅ |  |
| domconfignamespaces2 | ✅ | ✅ |  |
| domconfignormalizecharacters1 | ✅ | ✅ |  |
| domconfigparameternames01 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (canSetToDefaultValue Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ canSetToDefaultValue Call to assertTrue(boolean) with false</details> |
| domconfigschemalocation1 | ✅ | ✅ |  |
| domconfigschematype1 | ✅ | ✅ |  |
| domconfigsplitcdatasections1 | ✅ | ✅ |  |
| domconfigurationcansetparameter01 | ✅ | ✅ |  |
| domconfigurationcansetparameter02 | ✅ | ✅ |  |
| domconfigurationcansetparameter03 | ⚠️ | ⚠️ | <b>Disputed:</b> Looks up an entity by local name, but an entity has none. getNamedItemNS03 in the same suite requires the opposite. DOM Level 3 Core, Node.localName: "For nodes of any type other than ELEMENT&#95;NODE and ATTRIBUTE&#95;NODE and nodes created with a DOM Level 1 method, such as Document.createElement(), this is always null." |
| domconfigurationcansetparameter04 | ✅ | ✅ |  |
| domconfigurationcansetparameter06 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects spaces in &#60;strong&#62; to count as element content whitespace, but the DTD declares &#60;strong&#62; as (#PCDATA), and the text was set after loading without validating. DOM Level 3 Core, Text.isElementContentWhitespace: "The text node is determined to contain whitespace in element content during the load of the document or if validation occurs while using Document.normalizeDocument()." |
| domconfigurationgetparameter01 | ✅ | ✅ |  |
| domconfigurationgetparameter02 | ✅ | ✅ |  |
| domconfigvalidate1 | ✅ | ✅ |  |
| domconfigvalidateifschema1 | ✅ | ✅ |  |
| domconfigwellformed1 | ✅ | ✅ |  |
| domimplementationgetfeature01 | ✅ | ✅ |  |
| domimplementationgetfeature02 | ✅ | ✅ |  |
| domimplementationgetfeature03 | ✅ | ✅ |  |
| domimplementationgetfeature05 | ✅ | ✅ |  |
| domimplementationgetfeature06 | ✅ | ✅ |  |
| domimplementationregistry01 | ✅ | ✅ |  |
| domimplementationregistry02 | ✅ | ✅ |  |
| domimplementationregistry03 | ✅ | ✅ |  |
| domimplementationregistry04 | ✅ | ✅ |  |
| domimplementationregistry05 | ✅ | ✅ |  |
| domimplementationregistry06 | ✅ | ✅ |  |
| domimplementationregistry07 | ✅ | ✅ |  |
| domimplementationregistry08 | ⚠️ | ⚠️ | <b>Disputed:</b> When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| domimplementationregistry09 | ⚠️ | ⚠️ | <b>Disputed:</b> When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| domimplementationregistry10 | ⚠️ | ⚠️ | <b>Disputed:</b> When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| domimplementationregistry11 | ⚠️ | ⚠️ | <b>Disputed:</b> When the registry returns null, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementation: "The first DOM implementation that support the desired features, or null if this source has none." |
| domimplementationregistry12 | ⚠️ | ⚠️ | <b>Disputed:</b> The script has a stray { and is not valid JavaScript, so it never runs. |
| domimplementationregistry13 | ✅ | ✅ |  |
| domimplementationregistry14 | ✅ | ✅ |  |
| domimplementationregistry15 | ✅ | ✅ |  |
| domimplementationregistry16 | ✅ | ✅ |  |
| domimplementationregistry17 | ✅ | ✅ |  |
| domimplementationregistry18 | ✅ | ✅ |  |
| domimplementationregistry19 | ⚠️ | ⚠️ | <b>Disputed:</b> When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| domimplementationregistry20 | ⚠️ | ⚠️ | <b>Disputed:</b> When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| domimplementationregistry21 | ⚠️ | ⚠️ | <b>Disputed:</b> When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| domimplementationregistry22 | ⚠️ | ⚠️ | <b>Disputed:</b> When the returned list is empty, which is allowed, the script calls hasFeature() without naming an object and throws. DOM Level 3 Core, DOMImplementationSource.getDOMImplementationList: "A list of DOM implementations that support the desired features." |
| domimplementationregistry23 | ⚠️ | ⚠️ | <b>Disputed:</b> The script has a stray { and is not valid JavaScript, so it never runs. |
| domimplementationregistry24 | ✅ | ✅ |  |
| domimplementationregistry25 | ✅ | ✅ |  |
| domstringlistcontains01 | ✅ | ✅ |  |
| domstringlistcontains02 | ✅ | ✅ |  |
| domstringlistgetlength01 | ✅ | ✅ |  |
| domstringlistitem01 | ✅ | ✅ |  |
| domstringlistitem02 | ✅ | ✅ |  |
| elementcontentwhitespace01 | ✅ | ✅ |  |
| elementcontentwhitespace02 | ✅ | ✅ |  |
| elementcontentwhitespace03 | ✅ | ✅ |  |
| elementgetschematypeinfo01 | ✅ | ✅ |  |
| elementgetschematypeinfo02 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| elementgetschematypeinfo03 | ✅ | ✅ |  |
| elementgetschematypeinfo04 | ⚪ | ✅ |  |
| elementgetschematypeinfo05 | ⚪ | ✅ |  |
| elementgetschematypeinfo06 | ⚪ | ✅ |  |
| elementgetschematypeinfo07 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| elementsetidattribute01 | ✅ | ✅ |  |
| elementsetidattribute03 | ✅ | ✅ |  |
| elementsetidattribute04 | ✅ | ✅ |  |
| elementsetidattribute05 | ✅ | ✅ |  |
| elementsetidattribute06 | ✅ | ✅ |  |
| elementsetidattribute07 | ✅ | ✅ |  |
| elementsetidattribute08 | ✅ | ✅ |  |
| elementsetidattribute09 | ✅ | ✅ |  |
| elementsetidattribute10 | ✅ | ✅ |  |
| elementsetidattribute11 | ✅ | ✅ |  |
| elementsetidattributenode01 | ✅ | ✅ |  |
| elementsetidattributenode02 | ✅ | ✅ |  |
| elementsetidattributenode03 | ✅ | ✅ |  |
| elementsetidattributenode04 | ✅ | ✅ |  |
| elementsetidattributenode05 | ✅ | ✅ |  |
| elementsetidattributenode06 | ✅ | ✅ |  |
| elementsetidattributenode07 | ✅ | ✅ |  |
| elementsetidattributenode08 | ✅ | ✅ |  |
| elementsetidattributenode09 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (TypeError: Cannot read properties of null (reading 'attributes')).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ TypeError: Cannot read properties of null (reading 'attributes')</details> |
| elementsetidattributenode10 | ✅ | ✅ |  |
| elementsetidattributens01 | ✅ | ✅ |  |
| elementsetidattributens02 | ✅ | ✅ |  |
| elementsetidattributens03 | ✅ | ✅ |  |
| elementsetidattributens04 | ✅ | ✅ |  |
| elementsetidattributens05 | ✅ | ✅ |  |
| elementsetidattributens06 | ✅ | ✅ |  |
| elementsetidattributens07 | ✅ | ✅ |  |
| elementsetidattributens08 | ✅ | ✅ |  |
| elementsetidattributens09 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (throw&#95;NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR Call to assertTrue(boolean) with false).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ throw&#95;NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR Call to assertTrue(boolean) with false</details> |
| elementsetidattributens10 | ✅ | ✅ |  |
| elementsetidattributens11 | ✅ | ✅ |  |
| elementsetidattributens12 | ✅ | ✅ |  |
| elementsetidattributens13 | ✅ | ✅ |  |
| elementsetidattributens14 | ✅ | ✅ |  |
| entities01 | ✅ | ✅ |  |
| entities02 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (firstChildValue Expected barfoo (string) but was bar (string)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ firstChildValue Expected barfoo (string) but was bar (string)</details> |
| entities03 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (lastChildEntRef Expected 5 (number) but was 3 (number)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ lastChildEntRef Expected 5 (number) but was 3 (number)</details> |
| entities04 | ✅ | ✅ |  |
| entitygetinputencoding01 | ✅ | ✅ |  |
| entitygetinputencoding02 | ✅ | ✅ |  |
| entitygetinputencoding03 | ✅ | ✅ |  |
| entitygetinputencoding04 | ✅ | ✅ |  |
| entitygetxmlencoding01 | ✅ | ✅ |  |
| entitygetxmlencoding02 | ✅ | ✅ |  |
| entitygetxmlencoding03 | ✅ | ✅ |  |
| entitygetxmlencoding04 | ✅ | ✅ |  |
| entitygetxmlversion01 | ✅ | ✅ |  |
| entitygetxmlversion02 | ✅ | ✅ |  |
| entitygetxmlversion03 | ✅ | ✅ |  |
| entitygetxmlversion04 | ✅ | ✅ |  |
| handleerror01 | ✅ | ✅ |  |
| handleerror02 | ✅ | ✅ |  |
| hasFeature01 | ✅ | ✅ |  |
| hasFeature02 | ✅ | ✅ |  |
| hasFeature03 | ✅ | ✅ |  |
| hasFeature04 | ✅ | ✅ |  |
| infoset01 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (firstChildValue Expected barfoo (string) but was bar (string)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ firstChildValue Expected barfoo (string) but was bar (string)</details> |
| infoset02 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (lastChildEntRef Expected 5 (number) but was 3 (number)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ lastChildEntRef Expected 5 (number) but was 3 (number)</details> |
| infoset03 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects the first &#60;code&#62; element to hold 18 characters, where the file holds 15. |
| infoset04 | ✅ | ✅ |  |
| infoset05 | ✅ | ✅ |  |
| infoset06 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| infoset07 | ⚠️ | ⚠️ | <b>Disputed:</b> Allows only one error, but the attribute was made with a Level 1 method, which namespace normalization reports as an error too. DOM Level 3 Core, Appendix B, Namespace normalization: "report an error: no namespace fixup will be performed on this node"; DOM Level 3 Core, DOMErrorHandler: "the sequence and numbers of the errors passed to the error handler are implementation dependent" |
| infoset08 | ✅ | ✅ |  |
| infoset09 | ✅ | ✅ |  |
| namespacedeclarations01 | ✅ | ✅ |  |
| namespacedeclarations02 | ✅ | ✅ |  |
| nodeappendchild01 | ✅ | ✅ |  |
| nodeappendchild02 | ✅ | ✅ |  |
| nodecomparedocumentposition01 | ✅ | ✅ |  |
| nodecomparedocumentposition02 | ✅ | ✅ |  |
| nodecomparedocumentposition03 | ⚠️ | ⚠️ | <b>Disputed:</b> The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| nodecomparedocumentposition04 | ✅ | ✅ |  |
| nodecomparedocumentposition05 | ⚠️ | ⚠️ | <b>Disputed:</b> The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| nodecomparedocumentposition06 | ✅ | ✅ |  |
| nodecomparedocumentposition07 | ✅ | ✅ |  |
| nodecomparedocumentposition08 | ✅ | ✅ |  |
| nodecomparedocumentposition09 | ✅ | ✅ |  |
| nodecomparedocumentposition10 | ✅ | ✅ |  |
| nodecomparedocumentposition11 | ✅ | ✅ |  |
| nodecomparedocumentposition12 | ✅ | ✅ |  |
| nodecomparedocumentposition13 | ✅ | ✅ |  |
| nodecomparedocumentposition14 | ✅ | ✅ |  |
| nodecomparedocumentposition15 | ✅ | ✅ |  |
| nodecomparedocumentposition16 | ⚠️ | ⚠️ | <b>Disputed:</b> The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| nodecomparedocumentposition17 | ✅ | ✅ |  |
| nodecomparedocumentposition18 | ✅ | ✅ |  |
| nodecomparedocumentposition19 | ✅ | ✅ |  |
| nodecomparedocumentposition20 | ✅ | ✅ |  |
| nodecomparedocumentposition21 | ✅ | ✅ |  |
| nodecomparedocumentposition22 | ✅ | ✅ |  |
| nodecomparedocumentposition23 | ⚠️ | ⚠️ | <b>Disputed:</b> The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| nodecomparedocumentposition24 | ✅ | ✅ |  |
| nodecomparedocumentposition25 | ✅ | ✅ |  |
| nodecomparedocumentposition26 | ✅ | ✅ |  |
| nodecomparedocumentposition27 | ✅ | ✅ |  |
| nodecomparedocumentposition28 | ✅ | ✅ |  |
| nodecomparedocumentposition29 | ✅ | ✅ |  |
| nodecomparedocumentposition30 | ✅ | ✅ |  |
| nodecomparedocumentposition31 | ✅ | ✅ |  |
| nodecomparedocumentposition32 | ✅ | ✅ |  |
| nodecomparedocumentposition33 | ⚠️ | ⚠️ | <b>Disputed:</b> The script lost its bit masks: it needs two positions to equal the same number and also to differ from each other. DOM Level 3 Core, Node, DOCUMENT&#95;POSITION&#95;IMPLEMENTATION&#95;SPECIFIC: "The determination of preceding versus following is implementation-specific." |
| nodecomparedocumentposition34 | ✅ | ✅ |  |
| nodecomparedocumentposition35 | ✅ | ✅ |  |
| nodecomparedocumentposition36 | ✅ | ✅ |  |
| nodecomparedocumentposition37 | ✅ | ✅ |  |
| nodecomparedocumentposition38 | ✅ | ✅ |  |
| nodecomparedocumentposition39 | ⚠️ | ⚠️ | <b>Disputed:</b> The script lost its bit masks: it needs one value to equal both 32 and 0. |
| nodecomparedocumentposition40 | ⚠️ | ⚠️ | <b>Disputed:</b> The script lost its bit masks: it needs one value to equal both 32 and 0. |
| nodegetbaseuri01 | ✅ | ✅ |  |
| nodegetbaseuri02 | ✅ | ✅ |  |
| nodegetbaseuri03 | ✅ | ✅ |  |
| nodegetbaseuri04 | ✅ | ✅ |  |
| nodegetbaseuri05 | ✅ | ✅ |  |
| nodegetbaseuri06 | ✅ | ✅ |  |
| nodegetbaseuri07 | ✅ | ✅ |  |
| nodegetbaseuri09 | ✅ | ✅ |  |
| nodegetbaseuri10 | ✅ | ✅ |  |
| nodegetbaseuri11 | ✅ | ✅ |  |
| nodegetbaseuri12 | ✅ | ✅ |  |
| nodegetbaseuri13 | ✅ | ✅ |  |
| nodegetbaseuri14 | ✅ | ✅ |  |
| nodegetbaseuri15 | ✅ | ✅ |  |
| nodegetbaseuri16 | ✅ | ✅ |  |
| nodegetbaseuri17 | ✅ | ✅ |  |
| nodegetbaseuri18 | ✅ | ✅ |  |
| nodegetbaseuri19 | ✅ | ✅ |  |
| nodegetbaseuri20 | ✅ | ✅ |  |
| nodegetfeature01 | ✅ | ✅ |  |
| nodegetfeature02 | ✅ | ✅ |  |
| nodegetfeature03 | ✅ | ✅ |  |
| nodegetfeature04 | ✅ | ✅ |  |
| nodegetfeature05 | ✅ | ✅ |  |
| nodegetfeature06 | ✅ | ✅ |  |
| nodegetfeature07 | ✅ | ✅ |  |
| nodegetfeature08 | ✅ | ✅ |  |
| nodegetfeature09 | ✅ | ✅ |  |
| nodegetfeature10 | ✅ | ✅ |  |
| nodegetfeature11 | ✅ | ✅ |  |
| nodegetfeature12 | ✅ | ✅ |  |
| nodegetfeature13 | ✅ | ✅ |  |
| nodegettextcontent01 | ✅ | ✅ |  |
| nodegettextcontent02 | ✅ | ✅ |  |
| nodegettextcontent03 | ✅ | ✅ |  |
| nodegettextcontent04 | ✅ | ✅ |  |
| nodegettextcontent05 | ✅ | ✅ |  |
| nodegettextcontent06 | ✅ | ✅ |  |
| nodegettextcontent07 | ✅ | ✅ |  |
| nodegettextcontent08 | ✅ | ✅ |  |
| nodegettextcontent09 | ✅ | ✅ |  |
| nodegettextcontent10 | ✅ | ✅ |  |
| nodegettextcontent11 | ✅ | ✅ |  |
| nodegettextcontent12 | ✅ | ✅ |  |
| nodegettextcontent13 | ✅ | ✅ |  |
| nodegettextcontent14 | ✅ | ✅ |  |
| nodegettextcontent15 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (nodegettextcontent15 Expected Text βCData (string) but was Text CData (string)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ nodegettextcontent15 Expected Text βCData (string) but was Text CData (string)</details> |
| nodegettextcontent16 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (nodegettextcontent16 Expected Text βCData (string) but was Text CData (string)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ nodegettextcontent16 Expected Text βCData (string) but was Text CData (string)</details> |
| nodegettextcontent17 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (nodegettextcontent17 Expected β (string) but was (string)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ nodegettextcontent17 Expected β (string) but was (string)</details> |
| nodegettextcontent18 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (nodegettextcontent18 Expected δ (string) but was (string)).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ nodegettextcontent18 Expected δ (string) but was (string)</details> |
| nodegettextcontent19 | ✅ | ✅ |  |
| nodegetuserdata01 | ✅ | ✅ |  |
| nodegetuserdata02 | ✅ | ✅ |  |
| nodegetuserdata03 | ✅ | ✅ |  |
| nodegetuserdata04 | ✅ | ✅ |  |
| nodegetuserdata05 | ✅ | ✅ |  |
| nodegetuserdata06 | ✅ | ✅ |  |
| nodegetuserdata07 | ✅ | ✅ |  |
| nodeinsertbefore01 | ✅ | ✅ |  |
| nodeinsertbefore02 | ✅ | ✅ |  |
| nodeinsertbefore03 | ✅ | ✅ |  |
| nodeinsertbefore04 | ✅ | ✅ |  |
| nodeinsertbefore05 | ✅ | ✅ |  |
| nodeinsertbefore06 | ✅ | ✅ |  |
| nodeinsertbefore07 | ✅ | ✅ |  |
| nodeinsertbefore08 | ✅ | ✅ |  |
| nodeinsertbefore09 | ✅ | ✅ |  |
| nodeinsertbefore10 | ✅ | ✅ |  |
| nodeinsertbefore11 | ✅ | ✅ |  |
| nodeinsertbefore12 | ✅ | ✅ |  |
| nodeinsertbefore13 | ✅ | ✅ |  |
| nodeinsertbefore14 | ✅ | ✅ |  |
| nodeinsertbefore15 | ✅ | ✅ |  |
| nodeinsertbefore16 | ✅ | ✅ |  |
| nodeinsertbefore17 | ✅ | ✅ |  |
| nodeinsertbefore18 | ✅ | ✅ |  |
| nodeinsertbefore19 | ✅ | ✅ |  |
| nodeinsertbefore20 | ✅ | ✅ |  |
| nodeinsertbefore21 | ✅ | ✅ |  |
| nodeinsertbefore22 | ✅ | ✅ |  |
| nodeinsertbefore23 | ✅ | ✅ |  |
| nodeinsertbefore24 | ✅ | ✅ |  |
| nodeinsertbefore25 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (spanNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ spanNotNull Expected not to be null</details> |
| nodeisdefaultnamespace01 | ✅ | ✅ |  |
| nodeisdefaultnamespace02 | ✅ | ✅ |  |
| nodeisdefaultnamespace03 | ✅ | ✅ |  |
| nodeisdefaultnamespace04 | ✅ | ✅ |  |
| nodeisdefaultnamespace05 | ✅ | ✅ |  |
| nodeisdefaultnamespace06 | ✅ | ✅ |  |
| nodeisdefaultnamespace07 | ✅ | ✅ |  |
| nodeisdefaultnamespace08 | ✅ | ✅ |  |
| nodeisdefaultnamespace09 | ✅ | ✅ |  |
| nodeisdefaultnamespace10 | ✅ | ✅ |  |
| nodeisdefaultnamespace11 | ✅ | ✅ |  |
| nodeisdefaultnamespace13 | ✅ | ✅ |  |
| nodeisdefaultnamespace14 | ✅ | ✅ |  |
| nodeisdefaultnamespace15 | ✅ | ✅ |  |
| nodeisdefaultnamespace16 | ✅ | ✅ |  |
| nodeisequalnode01 | ✅ | ✅ |  |
| nodeisequalnode02 | ✅ | ✅ |  |
| nodeisequalnode03 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects two documents to be equal although their DTD subsets and an onload attribute differ. The test's own description says they are not equal. DOM Level 3 Core, Node.isEqualNode: "The following string attributes are equal: publicId, systemId, internalSubset." |
| nodeisequalnode04 | ✅ | ✅ |  |
| nodeisequalnode05 | ✅ | ✅ |  |
| nodeisequalnode06 | ✅ | ✅ |  |
| nodeisequalnode07 | ✅ | ✅ |  |
| nodeisequalnode08 | ✅ | ✅ |  |
| nodeisequalnode09 | ✅ | ✅ |  |
| nodeisequalnode10 | ✅ | ✅ |  |
| nodeisequalnode11 | ✅ | ✅ |  |
| nodeisequalnode12 | ✅ | ✅ |  |
| nodeisequalnode13 | ✅ | ✅ |  |
| nodeisequalnode14 | ✅ | ✅ |  |
| nodeisequalnode15 | ✅ | ✅ |  |
| nodeisequalnode16 | ✅ | ✅ |  |
| nodeisequalnode17 | ✅ | ✅ |  |
| nodeisequalnode18 | ✅ | ✅ |  |
| nodeisequalnode19 | ✅ | ✅ |  |
| nodeisequalnode20 | ✅ | ✅ |  |
| nodeisequalnode21 | ✅ | ✅ |  |
| nodeisequalnode22 | ✅ | ✅ |  |
| nodeisequalnode25 | ✅ | ✅ |  |
| nodeisequalnode26 | ✅ | ✅ |  |
| nodeisequalnode27 | ✅ | ✅ |  |
| nodeisequalnode28 | ✅ | ✅ |  |
| nodeisequalnode29 | ✅ | ✅ |  |
| nodeisequalnode31 | ✅ | ✅ |  |
| nodeisequalnode32 | ✅ | ✅ |  |
| nodeissamenode01 | ✅ | ✅ |  |
| nodeissamenode02 | ✅ | ✅ |  |
| nodeissamenode03 | ✅ | ✅ |  |
| nodeissamenode04 | ✅ | ✅ |  |
| nodeissamenode05 | ✅ | ✅ |  |
| nodeissamenode06 | ✅ | ✅ |  |
| nodeissamenode07 | ✅ | ✅ |  |
| nodeissamenode08 | ✅ | ✅ |  |
| nodeissamenode09 | ✅ | ✅ |  |
| nodeissamenode10 | ✅ | ✅ |  |
| nodelookupnamespaceuri01 | ✅ | ✅ |  |
| nodelookupnamespaceuri02 | ✅ | ✅ |  |
| nodelookupnamespaceuri03 | ✅ | ✅ |  |
| nodelookupnamespaceuri04 | ✅ | ✅ |  |
| nodelookupnamespaceuri05 | ✅ | ✅ |  |
| nodelookupnamespaceuri06 | ✅ | ✅ |  |
| nodelookupnamespaceuri07 | ✅ | ✅ |  |
| nodelookupnamespaceuri08 | ✅ | ✅ |  |
| nodelookupnamespaceuri09 | ✅ | ✅ |  |
| nodelookupnamespaceuri10 | ✅ | ✅ |  |
| nodelookupnamespaceuri11 | ✅ | ✅ |  |
| nodelookupnamespaceuri13 | ✅ | ✅ |  |
| nodelookupnamespaceuri14 | ✅ | ✅ |  |
| nodelookupnamespaceuri15 | ✅ | ✅ |  |
| nodelookupnamespaceuri16 | ✅ | ✅ |  |
| nodelookupnamespaceuri17 | ✅ | ✅ |  |
| nodelookupnamespaceuri18 | ✅ | ✅ |  |
| nodelookupnamespaceuri19 | ✅ | ✅ |  |
| nodelookupnamespaceuri20 | ✅ | ✅ |  |
| nodelookupprefix01 | ✅ | ✅ |  |
| nodelookupprefix02 | ✅ | ✅ |  |
| nodelookupprefix03 | ✅ | ✅ |  |
| nodelookupprefix04 | ✅ | ✅ |  |
| nodelookupprefix05 | ✅ | ✅ |  |
| nodelookupprefix06 | ✅ | ✅ |  |
| nodelookupprefix07 | ✅ | ✅ |  |
| nodelookupprefix08 | ✅ | ✅ |  |
| nodelookupprefix09 | ✅ | ✅ |  |
| nodelookupprefix10 | ✅ | ✅ |  |
| nodelookupprefix11 | ✅ | ✅ |  |
| nodelookupprefix12 | ✅ | ✅ |  |
| nodelookupprefix13 | ✅ | ✅ |  |
| nodelookupprefix14 | ✅ | ✅ |  |
| nodelookupprefix15 | ✅ | ✅ |  |
| nodelookupprefix16 | ✅ | ✅ |  |
| nodelookupprefix17 | ✅ | ✅ |  |
| nodelookupprefix18 | ✅ | ✅ |  |
| nodelookupprefix19 | ✅ | ✅ |  |
| nodelookupprefix20 | ✅ | ✅ |  |
| noderemovechild01 | ✅ | ✅ |  |
| noderemovechild02 | ✅ | ✅ |  |
| noderemovechild03 | ✅ | ✅ |  |
| noderemovechild04 | ✅ | ✅ |  |
| noderemovechild05 | ✅ | ✅ |  |
| noderemovechild07 | ✅ | ✅ |  |
| noderemovechild08 | ✅ | ✅ |  |
| noderemovechild09 | ✅ | ✅ |  |
| noderemovechild10 | ✅ | ✅ |  |
| noderemovechild11 | ✅ | ✅ |  |
| noderemovechild12 | ✅ | ✅ |  |
| noderemovechild13 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (txtNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ txtNotNull Expected not to be null</details> |
| noderemovechild14 | ✅ | ✅ |  |
| noderemovechild15 | ✅ | ✅ |  |
| noderemovechild16 | ✅ | ✅ |  |
| noderemovechild17 | ✅ | ✅ |  |
| noderemovechild18 | ✅ | ✅ |  |
| noderemovechild19 | ✅ | ✅ |  |
| noderemovechild20 | ✅ | ✅ |  |
| noderemovechild21 | ✅ | ✅ |  |
| noderemovechild22 | ✅ | ✅ |  |
| noderemovechild23 | ✅ | ✅ |  |
| noderemovechild24 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (alphaTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ alphaTextNotNull Expected not to be null</details> |
| noderemovechild25 | ✅ | ✅ |  |
| noderemovechild26 | ✅ | ✅ |  |
| noderemovechild27 | ✅ | ✅ |  |
| noderemovechild28 | ✅ | ✅ |  |
| noderemovechild29 | ✅ | ✅ |  |
| noderemovechild30 | ✅ | ✅ |  |
| noderemovechild31 | ✅ | ✅ |  |
| nodereplacechild01 | ✅ | ✅ |  |
| nodereplacechild02 | ✅ | ✅ |  |
| nodereplacechild03 | ✅ | ✅ |  |
| nodereplacechild04 | ✅ | ✅ |  |
| nodereplacechild06 | ✅ | ✅ |  |
| nodereplacechild07 | ✅ | ✅ |  |
| nodereplacechild08 | ✅ | ✅ |  |
| nodereplacechild10 | ✅ | ✅ |  |
| nodereplacechild12 | ✅ | ✅ |  |
| nodereplacechild13 | ✅ | ✅ |  |
| nodereplacechild14 | ✅ | ✅ |  |
| nodereplacechild15 | ✅ | ✅ |  |
| nodereplacechild16 | ✅ | ✅ |  |
| nodereplacechild17 | ✅ | ✅ |  |
| nodereplacechild18 | ✅ | ✅ |  |
| nodereplacechild19 | ✅ | ✅ |  |
| nodereplacechild20 | ✅ | ✅ |  |
| nodereplacechild21 | ✅ | ✅ |  |
| nodereplacechild22 | ✅ | ✅ |  |
| nodereplacechild23 | ✅ | ✅ |  |
| nodereplacechild24 | ✅ | ✅ |  |
| nodereplacechild25 | ✅ | ✅ |  |
| nodereplacechild26 | ✅ | ✅ |  |
| nodereplacechild27 | ✅ | ✅ |  |
| nodereplacechild28 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (betaTextNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ betaTextNotNull Expected not to be null</details> |
| nodereplacechild29 | ✅ | ✅ |  |
| nodereplacechild30 | ✅ | ✅ |  |
| nodereplacechild31 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (spanNotNull Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ spanNotNull Expected not to be null</details> |
| nodereplacechild32 | ✅ | ✅ |  |
| nodereplacechild33 | ✅ | ✅ |  |
| nodereplacechild34 | ✅ | ✅ |  |
| nodereplacechild35 | ✅ | ✅ |  |
| nodereplacechild36 | ✅ | ✅ |  |
| nodereplacechild37 | ✅ | ✅ |  |
| nodereplacechild38 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (alphaText Expected not to be null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ alphaText Expected not to be null</details> |
| nodereplacechild39 | ✅ | ✅ |  |
| nodereplacechild40 | ✅ | ✅ |  |
| nodesettextcontent01 | ✅ | ✅ |  |
| nodesettextcontent02 | ✅ | ✅ |  |
| nodesettextcontent03 | ✅ | ✅ |  |
| nodesettextcontent04 | ✅ | ✅ |  |
| nodesettextcontent05 | ✅ | ✅ |  |
| nodesettextcontent06 | ✅ | ✅ |  |
| nodesettextcontent07 | ✅ | ✅ |  |
| nodesettextcontent08 | ✅ | ✅ |  |
| nodesettextcontent10 | ✅ | ✅ |  |
| nodesettextcontent11 | ✅ | ✅ |  |
| nodesettextcontent12 | ✅ | ✅ |  |
| nodesettextcontent13 | ✅ | ✅ |  |
| nodesetuserdata01 | ⚠️ | ⚠️ | <b>Disputed:</b> The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| nodesetuserdata02 | ⚠️ | ⚠️ | <b>Disputed:</b> The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| nodesetuserdata03 | ⚠️ | ⚠️ | <b>Disputed:</b> The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| nodesetuserdata04 | ✅ | ✅ |  |
| nodesetuserdata05 | ✅ | ✅ |  |
| nodesetuserdata06 | ⚠️ | ⚠️ | <b>Disputed:</b> The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| nodesetuserdata07 | ⚠️ | ⚠️ | <b>Disputed:</b> The script throws away what setUserData returns and then checks a variable that was never set. DOM Level 3 Core, Node.setUserData: "Returns the DOMUserData previously associated to the given key on this node, or null if there was none." |
| nodesetuserdata08 | ✅ | ✅ |  |
| nodesetuserdata09 | ✅ | ✅ |  |
| nodesetuserdata10 | ✅ | ✅ |  |
| normalizecharacters01 | ✅ | ✅ |  |
| normalizecharacters02 | ✅ | ✅ |  |
| normalizecharacters03 | ✅ | ✅ |  |
| normalizecharacters04 | ✅ | ✅ |  |
| normalizecharacters05 | ✅ | ✅ |  |
| normalizecharacters06 | ✅ | ✅ |  |
| normalizecharacters07 | ✅ | ✅ |  |
| normalizecharacters08 | ✅ | ✅ |  |
| splitcdatasections01 | ✅ | ✅ |  |
| textiselementcontentwhitespace01 | ✅ | ✅ |  |
| textiselementcontentwhitespace02 | ✅ | ✅ |  |
| textiselementcontentwhitespace03 | ✅ | ✅ |  |
| textiselementcontentwhitespace04 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (Error: java.lang.NullPointerException: Cannot invoke "com.sun.xml.internal.stream.XMLEntityStorage.addInternalEntity(String, String)" because "this.fEntityStore" is null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ Error: java.lang.NullPointerException: Cannot invoke "com.sun.xml.internal.stream.XMLEntityStorage.addInternalEntity(String, String)" because "this.fEntityStore" is null</details> |
| textiselementcontentwhitespace05 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (Error: java.lang.NullPointerException: Cannot invoke "com.sun.xml.internal.stream.XMLEntityStorage.addInternalEntity(String, String)" because "this.fEntityStore" is null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ Error: java.lang.NullPointerException: Cannot invoke "com.sun.xml.internal.stream.XMLEntityStorage.addInternalEntity(String, String)" because "this.fEntityStore" is null</details> |
| textiselementcontentwhitespace06 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (Error: java.lang.NullPointerException: Cannot invoke "com.sun.xml.internal.stream.XMLEntityStorage.addInternalEntity(String, String)" because "this.fEntityStore" is null).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ Error: java.lang.NullPointerException: Cannot invoke "com.sun.xml.internal.stream.XMLEntityStorage.addInternalEntity(String, String)" because "this.fEntityStore" is null</details> |
| textreplacewholetext01 | ✅ | ✅ |  |
| textreplacewholetext02 | ✅ | ✅ |  |
| textreplacewholetext03 | ✅ | ✅ |  |
| textreplacewholetext04 | ✅ | ✅ |  |
| textreplacewholetext05 | ✅ | ✅ |  |
| textreplacewholetext06 | ✅ | ❌ | <details><summary>≠ outputs differ (suite)</summary><b>Outputs differ.</b> exemplar: passes. JDK: fails (DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.).<br><b>Status: suite</b> (the suite requires exemplar's result, and the reference does not pass)<br><b>exemplar</b>: passes<br><b>JDK</b>: fails<br><b>JDK</b> ❌ DOMException: NO&#95;MODIFICATION&#95;ALLOWED&#95;ERR: An attempt is made to modify an object where modifications are not allowed.</details> |
| textreplacewholetext07 | ✅ | ✅ |  |
| textreplacewholetext08 | ✅ | ✅ |  |
| textwholetext01 | ✅ | ✅ |  |
| textwholetext02 | ✅ | ✅ |  |
| textwholetext03 | ✅ | ✅ |  |
| typeinfogettypename03 | ⚪ | ✅ |  |
| typeinfogettypename04 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfogettypenamespace01 | ⚪ | ✅ |  |
| typeinfogettypenamespace03 | ⚪ | ✅ |  |
| typeinfogettypenamespace04 | ⚪ | ✅ |  |
| typeinfoisderivedfrom01 | ✅ | ✅ |  |
| typeinfoisderivedfrom02 | ⚪ | ✅ |  |
| typeinfoisderivedfrom03 | ⚪ | ✅ |  |
| typeinfoisderivedfrom04 | ⚪ | ✅ |  |
| typeinfoisderivedfrom05 | ⚪ | ✅ |  |
| typeinfoisderivedfrom06 | ⚪ | ✅ |  |
| typeinfoisderivedfrom07 | ⚪ | ✅ |  |
| typeinfoisderivedfrom08 | ⚪ | ✅ |  |
| typeinfoisderivedfrom09 | ⚪ | ✅ |  |
| typeinfoisderivedfrom10 | ⚪ | ✅ |  |
| typeinfoisderivedfrom11 | ⚪ | ✅ |  |
| typeinfoisderivedfrom12 | ⚪ | ✅ |  |
| typeinfoisderivedfrom13 | ⚪ | ✅ |  |
| typeinfoisderivedfrom14 | ⚪ | ✅ |  |
| typeinfoisderivedfrom15 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom16 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom17 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom18 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom19 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom20 | ⚪ | ✅ |  |
| typeinfoisderivedfrom21 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom22 | ⚪ | ✅ |  |
| typeinfoisderivedfrom23 | ⚪ | ✅ |  |
| typeinfoisderivedfrom24 | ⚪ | ✅ |  |
| typeinfoisderivedfrom25 | ⚪ | ✅ |  |
| typeinfoisderivedfrom26 | ⚪ | ✅ |  |
| typeinfoisderivedfrom27 | ⚪ | ✅ |  |
| typeinfoisderivedfrom28 | ⚪ | ✅ |  |
| typeinfoisderivedfrom29 | ⚪ | ✅ |  |
| typeinfoisderivedfrom30 | ⚪ | ✅ |  |
| typeinfoisderivedfrom31 | ⚪ | ✅ |  |
| typeinfoisderivedfrom32 | ⚪ | ✅ |  |
| typeinfoisderivedfrom33 | ⚪ | ✅ |  |
| typeinfoisderivedfrom34 | ⚪ | ✅ |  |
| typeinfoisderivedfrom35 | ⚪ | ✅ |  |
| typeinfoisderivedfrom36 | ⚪ | ✅ |  |
| typeinfoisderivedfrom37 | ⚪ | ✅ |  |
| typeinfoisderivedfrom38 | ⚪ | ✅ |  |
| typeinfoisderivedfrom39 | ⚪ | ✅ |  |
| typeinfoisderivedfrom40 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom41 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom42 | ⚪ | ✅ |  |
| typeinfoisderivedfrom43 | ⚪ | ✅ |  |
| typeinfoisderivedfrom44 | ⚪ | ✅ |  |
| typeinfoisderivedfrom45 | ⚪ | ✅ |  |
| typeinfoisderivedfrom46 | ⚪ | ✅ |  |
| typeinfoisderivedfrom47 | ⚪ | ✅ |  |
| typeinfoisderivedfrom48 | ⚪ | ✅ |  |
| typeinfoisderivedfrom49 | ⚪ | ✅ |  |
| typeinfoisderivedfrom50 | ⚪ | ✅ |  |
| typeinfoisderivedfrom51 | ⚪ | ✅ |  |
| typeinfoisderivedfrom52 | ⚪ | ✅ |  |
| typeinfoisderivedfrom53 | ⚪ | ✅ |  |
| typeinfoisderivedfrom54 | ⚪ | ✅ |  |
| typeinfoisderivedfrom55 | ⚪ | ✅ |  |
| typeinfoisderivedfrom56 | ⚪ | ✅ |  |
| typeinfoisderivedfrom57 | ⚪ | ✅ |  |
| typeinfoisderivedfrom58 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom59 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom60 | ⚪ | ✅ |  |
| typeinfoisderivedfrom61 | ⚪ | ✅ |  |
| typeinfoisderivedfrom62 | ⚪ | ✅ |  |
| typeinfoisderivedfrom63 | ✅ | ✅ |  |
| typeinfoisderivedfrom64 | ⚪ | ✅ |  |
| typeinfoisderivedfrom65 | ⚪ | ✅ |  |
| typeinfoisderivedfrom66 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom67 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom68 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| typeinfoisderivedfrom69 | ⚪ | ✅ |  |
| typeinfoisderivedfrom70 | ⚪ | ✅ |  |
| typeinfoisderivedfrom71 | ⚪ | ✅ |  |
| typeinfoisderivedfrom72 | ⚪ | ✅ |  |
| typeinfoisderivedfrom73 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a union type to be exposed as the type of an element, but the type exposed is the member of the union that matched its value. DOM Level 3 Core, TypeInfo: "If {name} is not absent, then expose {name} and {target namespace} properties of the &#91;member type definition&#93; property"; XML Schema 1.0 Part 1 §3.3.5: "that member of the union's {member type definitions} which actually validated the element item's normalized value" |
| userdatahandler01 | ⚠️ | ⚠️ | <b>Disputed:</b> Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| userdatahandler02 | ⚠️ | ⚠️ | <b>Disputed:</b> Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| userdatahandler03 | ⚠️ | ⚠️ | <b>Disputed:</b> Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| userdatahandler04 | ⚠️ | ⚠️ | <b>Disputed:</b> Passes a handler function that reads this.allNotifications, but DOM Level 3's ECMAScript binding makes a handler a plain function, called without an object, so the list is undefined. |
| wellformed01 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| wellformed02 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
| wellformed03 | ⚠️ | ⚠️ | <b>Disputed:</b> Allows only one error, but the attribute was made with a Level 1 method, which namespace normalization reports as an error too. DOM Level 3 Core, Appendix B, Namespace normalization: "report an error: no namespace fixup will be performed on this node"; DOM Level 3 Core, DOMErrorHandler: "the sequence and numbers of the errors passed to the error handler are implementation dependent" |
| wellformed04 | ⚠️ | ⚠️ | <b>Disputed:</b> Expects an XML 1.0 document to refuse a name with U+088E, which XML 1.0 has allowed since its Fifth Edition. DOM Level 3 Core, INVALID&#95;CHARACTER&#95;ERR: "not an XML name according to the XML version in use specified in the Document.xmlVersion attribute"; XML 1.0 Fifth Edition, Status: "This fifth edition is not a new version of XML."; XML 1.0 Fifth Edition §2.3, NameStartChar: "&#91;#x37F-#x1FFF&#93;" |
