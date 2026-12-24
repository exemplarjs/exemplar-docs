# XPath conformance: Grammar productions

[Conformance](../index.md) › [XPath](../qt3.md)

W3C QT3 test suite, run as XPath 3.1. Processors: exemplar 0.5.0, exemplar (async) 0.5.0, Saxon-HE 12.10, Saxon-JS 2 2.7.0.

✅ passed · ❌ failed · ⚪ failed, and needs a feature the processor does not claim · ➖ ruled out by the suite, for every processor or for one like this · ⏭️ not run: the runner cannot set the test up for the processor · ⚠️ disputed: we believe the test is invalid, for the reason its note gives, so it counts for no processor · Timed out: failed, as it ran for longer than a test may · Wrong error: failed, as it raised an error with another code than the test expects · ≠ the processors' outputs or errors are not identical; open the note for each output and why they differ

| Test set | Tests | exemplar 0.5.0 | exemplar (async) 0.5.0 | Saxon-HE 12.10 | Saxon-JS 2 2.7.0 |
| --- | ---: | ---: | ---: | ---: | ---: |
| [prod-AllowingEmpty](#prod-allowingempty) | 0 | – | – | – | – |
| [prod-Annotation](#prod-annotation) | 0 | – | – | – | – |
| [prod-ArrayTest](#prod-arraytest) | 47 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ArrowPostfix](#prod-arrowpostfix) | 42 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep](#prod-axisstep) | 236 | 100% ✅ | 100% ✅ | 100% ✅ | 99.2% ✅ · 0.8% ❌ |
| [prod-AxisStep.abbr](#prod-axisstepabbr) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.ancestor](#prod-axisstepancestor) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.ancestor-or-self](#prod-axisstepancestor-or-self) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.following](#prod-axisstepfollowing) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.following-sibling](#prod-axisstepfollowing-sibling) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.preceding](#prod-axissteppreceding) | 17 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.preceding-sibling](#prod-axissteppreceding-sibling) | 18 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-AxisStep.static-typing](#prod-axisstepstatic-typing) | 15 | 100% ⚪ | 100% ⚪ | 100% ⚪ | 100% ⚪ |
| [prod-AxisStep.unabbr](#prod-axisstepunabbr) | 26 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-BaseURIDecl](#prod-baseuridecl) | 0 | – | – | – | – |
| [prod-BoundarySpaceDecl](#prod-boundaryspacedecl) | 0 | – | – | – | – |
| [prod-CastableExpr](#prod-castableexpr) | 840 | 99.8% ✅ · 0.2% ⚪ | 99.8% ✅ · 0.2% ⚪ | 100% ✅ | 99.6% ✅ · 0.1% ❌ · 0.2% ⚪ |
| [prod-CastExpr](#prod-castexpr) | 2739 | 99.7% ✅ · 0.3% ⚪ | 99.7% ✅ · 0.3% ⚪ | 100% ✅ | 99.6% ✅ · 0.2% ❌ · 0.3% ⚪ |
| [prod-CastExpr.derived](#prod-castexprderived) | 151 | 98.0% ✅ · 2.0% ⚪ | 98.0% ✅ · 2.0% ⚪ | 100% ✅ | 98.0% ✅ · 2.0% ⚪ |
| [prod-CastExpr.schema](#prod-castexprschema) | 0 | – | – | – | – |
| [prod-Comment](#prod-comment) | 27 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-CompAttrConstructor](#prod-compattrconstructor) | 0 | – | – | – | – |
| [prod-CompDocConstructor](#prod-compdocconstructor) | 0 | – | – | – | – |
| [prod-CompCommentConstructor](#prod-compcommentconstructor) | 0 | – | – | – | – |
| [prod-CompElemConstructor](#prod-compelemconstructor) | 0 | – | – | – | – |
| [prod-CompNamespaceConstructor](#prod-compnamespaceconstructor) | 0 | – | – | – | – |
| [prod-CompPIConstructor](#prod-comppiconstructor) | 0 | – | – | – | – |
| [prod-CompTextConstructor](#prod-comptextconstructor) | 0 | – | – | – | – |
| [prod-ConstructionDecl](#prod-constructiondecl) | 0 | – | – | – | – |
| [prod-ConstructionDecl.schema](#prod-constructiondeclschema) | 0 | – | – | – | – |
| [prod-ContextItemDecl](#prod-contextitemdecl) | 0 | – | – | – | – |
| [prod-ContextItemExpr](#prod-contextitemexpr) | 43 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-CopyNamespacesDecl](#prod-copynamespacesdecl) | 0 | – | – | – | – |
| [prod-CountClause](#prod-countclause) | 0 | – | – | – | – |
| [prod-CurlyArrayConstructor](#prod-curlyarrayconstructor) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-DecimalFormatDecl](#prod-decimalformatdecl) | 0 | – | – | – | – |
| [prod-DefaultCollationDecl](#prod-defaultcollationdecl) | 0 | – | – | – | – |
| [prod-DefaultNamespaceDecl](#prod-defaultnamespacedecl) | 0 | – | – | – | – |
| [prod-DirAttributeList](#prod-dirattributelist) | 0 | – | – | – | – |
| [prod-DirectConstructor](#prod-directconstructor) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-DirElemConstructor](#prod-direlemconstructor) | 0 | – | – | – | – |
| [prod-DirElemContent](#prod-direlemcontent) | 4 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-DirElemContent.namespace](#prod-direlemcontentnamespace) | 0 | – | – | – | – |
| [prod-DirElemContent.whitespace](#prod-direlemcontentwhitespace) | 0 | – | – | – | – |
| [prod-EmptyOrderDecl](#prod-emptyorderdecl) | 0 | – | – | – | – |
| [prod-EQName](#prod-eqname) | 28 | 100% ✅ | 100% ✅ | 100% ✅ | 96.4% ✅ · 3.6% ❌ |
| [prod-ExtensionExpr](#prod-extensionexpr) | 0 | – | – | – | – |
| [prod-FLWORExpr](#prod-flworexpr) | 0 | – | – | – | – |
| [prod-FLWORExpr.static-typing](#prod-flworexprstatic-typing) | 0 | – | – | – | – |
| [prod-ForClause](#prod-forclause) | 75 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-FunctionCall](#prod-functioncall) | 59 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-FunctionDecl](#prod-functiondecl) | 0 | – | – | – | – |
| [prod-GeneralComp.eq](#prod-generalcompeq) | 119 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.ge](#prod-generalcompge) | 58 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.gt](#prod-generalcompgt) | 67 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.le](#prod-generalcomple) | 57 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.lt](#prod-generalcomplt) | 74 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GeneralComp.ne](#prod-generalcompne) | 89 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-GroupByClause](#prod-groupbyclause) | 0 | – | – | – | – |
| [prod-IfExpr](#prod-ifexpr) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-InlineFunctionExpr](#prod-inlinefunctionexpr) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-InstanceofExpr](#prod-instanceofexpr) | 272 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-LetClause](#prod-letclause) | 23 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-Literal](#prod-literal) | 118 | 100% ✅ | 100% ✅ | 100% ✅ | 98.3% ✅ · 1.7% ❌ |
| [prod-Lookup](#prod-lookup) | 102 | 100% ✅ | 100% ✅ | 100% ✅ | 99.0% ✅ · 1.0% ❌ |
| [prod-MapConstructor](#prod-mapconstructor) | 22 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-MapTest](#prod-maptest) | 44 | 100% ✅ | 100% ✅ | 100% ✅ | 93.2% ✅ · 6.8% ❌ |
| [prod-ModuleImport](#prod-moduleimport) | 0 | – | – | – | – |
| [prod-NamedFunctionRef](#prod-namedfunctionref) | 546 | 100% ✅ | 100% ✅ | 100% ✅ | 99.4% ✅ · 0.6% ❌ |
| [prod-NamespaceDecl](#prod-namespacedecl) | 0 | – | – | – | – |
| [prod-NameTest](#prod-nametest) | 51 | 100% ✅ | 100% ✅ | 100% ✅ | 90.2% ✅ · 9.8% ❌ |
| [prod-NodeTest](#prod-nodetest) | 29 | 100% ✅ | 100% ✅ | 100% ✅ | 86.2% ✅ · 13.8% ❌ |
| [prod-OptionDecl](#prod-optiondecl) | 0 | – | – | – | – |
| [prod-OptionDecl.serialization](#prod-optiondeclserialization) | 0 | – | – | – | – |
| [prod-OrExpr](#prod-orexpr) | 329 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-OrderByClause](#prod-orderbyclause) | 0 | – | – | – | – |
| [prod-OrderingModeDecl](#prod-orderingmodedecl) | 0 | – | – | – | – |
| [prod-PathExpr](#prod-pathexpr) | 19 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ParenthesizedExpr](#prod-parenthesizedexpr) | 14 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-PositionalVar](#prod-positionalvar) | 0 | – | – | – | – |
| [prod-Predicate](#prod-predicate) | 165 | 100% ✅ | 100% ✅ | 100% ✅ | 99.4% ✅ · 0.6% ❌ |
| [prod-QuantifiedExpr](#prod-quantifiedexpr) | 161 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ReturnClause](#prod-returnclause) | 15 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-SchemaImport](#prod-schemaimport) | 0 | – | – | – | – |
| [prod-SequenceType](#prod-sequencetype) | 21 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-SquareArrayConstructor](#prod-squarearrayconstructor) | 2 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-StepExpr](#prod-stepexpr) | 3 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-StringConstructor](#prod-stringconstructor) | 0 | – | – | – | – |
| [prod-SwitchExpr](#prod-switchexpr) | 0 | – | – | – | – |
| [prod-TreatExpr](#prod-treatexpr) | 61 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-TryCatchExpr](#prod-trycatchexpr) | 0 | – | – | – | – |
| [prod-TypeswitchExpr](#prod-typeswitchexpr) | 0 | – | – | – | – |
| [prod-UnorderedExpr](#prod-unorderedexpr) | 0 | – | – | – | – |
| [prod-UnaryLookup](#prod-unarylookup) | 31 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-ValidateExpr](#prod-validateexpr) | 0 | – | – | – | – |
| [prod-ValueComp](#prod-valuecomp) | 95 | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| [prod-VarDecl](#prod-vardecl) | 0 | – | – | – | – |
| [prod-VarDecl.external](#prod-vardeclexternal) | 0 | – | – | – | – |
| [prod-VarDefaultValue](#prod-vardefaultvalue) | 0 | – | – | – | – |
| [prod-VersionDecl](#prod-versiondecl) | 0 | – | – | – | – |
| [prod-WhereClause](#prod-whereclause) | 0 | – | – | – | – |
| [prod-WindowClause](#prod-windowclause) | 0 | – | – | – | – |
| **All** | 7121 | 99.6% ✅ · 0.4% ⚪ | 99.6% ✅ · 0.4% ⚪ | 99.8% ✅ · 0.2% ⚪ | 99.2% ✅ · 0.4% ❌ · 0.4% ⚪ |

## prod-AllowingEmpty

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

19 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| outer-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| outer-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-Annotation

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

58 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| annotation-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| annotation-assertion-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ArrayTest

exemplar: 47 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 47 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 47 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 47 ✅ · 0 ❌ · 0 ⚪

55 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ArrayTest-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ArrayTest-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ArrayTest-030 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6", Saxon-JS 2 "1 2 3 4 5 6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6</code></details> |
| ArrayTest-031 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-032 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-033 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-034 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-035 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-036 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-037 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-038 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-039 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-040 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-041 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-042 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-043 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-044 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-045 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-046 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-047 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ArrayTest-048 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ArrayTest-049 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ArrayTest-050 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ArrayTest-051 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ArrayTest-052 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-053 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-054 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-055 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-056 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-057 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-058 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-059 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-060 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-061 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-062 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-063 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-064 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-065 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-066 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-067 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-075 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-076 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-077 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-078 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-079 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-080 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-081 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-082 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-083 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-084 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-085 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-086 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-087 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-088 | ✅ | ✅ | ✅ | ✅ |  |
| ArrayTest-089 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ArrowPostfix

exemplar: 42 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 42 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 42 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 42 ✅ · 0 ❌ · 0 ⚪

42 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ArrowPostfix-001 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-002 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-003 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-004 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-005 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-006 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-007 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-008 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-009 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-010 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-011 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-012 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-013 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-014 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ONE&#92;"&#92;n&#92;"TWO&#92;"&#92;n&#92;"THREE&#92;"&#92;n&#92;"FOUR&#92;"&#92;n&#92;"FIVE&#92;"&#92;n&#92;"SIX&#92;"", Saxon-JS 2 "&#92;"ONE&#92;" &#92;"TWO&#92;" &#92;"THREE&#92;" &#92;"FOUR&#92;" &#92;"FIVE&#92;" &#92;"SIX&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE" "SIX"</code><br><b>Saxon-JS 2</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE" "SIX"</code></details> |
| ArrowPostfix-016 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-017 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-018 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-019 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-020 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-021 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-022 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-023 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-024 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-025 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-026 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-027 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"one&#92;"&#92;n&#92;"two&#92;"&#92;n&#92;"three&#92;"&#92;n&#92;"four&#92;"&#92;n&#92;"five&#92;"", Saxon-JS 2 "&#92;"one&#92;" &#92;"two&#92;" &#92;"three&#92;" &#92;"four&#92;" &#92;"five&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"one" "two" "three" "four" "five"</code><br><b>Saxon-JS 2</b>: result <code>"one" "two" "three" "four" "five"</code></details> |
| ArrowPostfix-028 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ONE&#92;"&#92;n&#92;"TWO&#92;"&#92;n&#92;"THREE&#92;"&#92;n&#92;"FOUR&#92;"&#92;n&#92;"FIVE&#92;"", Saxon-JS 2 "&#92;"ONE&#92;" &#92;"TWO&#92;" &#92;"THREE&#92;" &#92;"FOUR&#92;" &#92;"FIVE&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE"</code><br><b>Saxon-JS 2</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE"</code></details> |
| ArrowPostfix-029 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"one&#92;"&#92;n&#92;"two&#92;"&#92;n&#92;"three&#92;"&#92;n&#92;"four&#92;"&#92;n&#92;"five&#92;"", Saxon-JS 2 "&#92;"one&#92;" &#92;"two&#92;" &#92;"three&#92;" &#92;"four&#92;" &#92;"five&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"one" "two" "three" "four" "five"</code><br><b>Saxon-JS 2</b>: result <code>"one" "two" "three" "four" "five"</code></details> |
| ArrowPostfix-030 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"one&#92;"&#92;n&#92;"two&#92;"&#92;n&#92;"three&#92;"&#92;n&#92;"four&#92;"&#92;n&#92;"five&#92;"", Saxon-JS 2 "&#92;"one&#92;" &#92;"two&#92;" &#92;"three&#92;" &#92;"four&#92;" &#92;"five&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"one" "two" "three" "four" "five"</code><br><b>Saxon-JS 2</b>: result <code>"one" "two" "three" "four" "five"</code></details> |
| ArrowPostfix-031 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-032 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ONE&#92;"&#92;n&#92;"TWO&#92;"&#92;n&#92;"THREE&#92;"&#92;n&#92;"FOUR&#92;"&#92;n&#92;"FIVE&#92;"", Saxon-JS 2 "&#92;"ONE&#92;" &#92;"TWO&#92;" &#92;"THREE&#92;" &#92;"FOUR&#92;" &#92;"FIVE&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE"</code><br><b>Saxon-JS 2</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE"</code></details> |
| ArrowPostfix-101 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ONE&#92;"&#92;n&#92;"TWO&#92;"&#92;n&#92;"THREE&#92;"&#92;n&#92;"FOUR&#92;"&#92;n&#92;"FIVE&#92;"", Saxon-JS 2 "&#92;"ONE&#92;" &#92;"TWO&#92;" &#92;"THREE&#92;" &#92;"FOUR&#92;" &#92;"FIVE&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE"</code><br><b>Saxon-JS 2</b>: result <code>"ONE" "TWO" "THREE" "FOUR" "FIVE"</code></details> |
| ArrowPostfix-102 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-103 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-104 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-105 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-106 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-107 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-108 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-109 | ✅ | ✅ | ✅ | ✅ |  |
| ArrowPostfix-110 | ✅ | ✅ | ✅ | ✅ |  |

## prod-AxisStep

exemplar: 236 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 236 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 236 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 234 ✅ · 2 ❌ · 0 ⚪

349 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Axes001-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes001-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes001-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes002-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes002-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes002-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes002-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes003-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes003-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes003-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes003-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes004-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes004-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes004-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes005-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes005-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes005-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes005-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes006-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes006-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes006-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes006-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes007-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes007-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes007-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes008-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes008-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes008-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes009-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes009-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes009-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes010-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes010-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes010-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes011-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes011-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes011-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes012-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes013-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes014-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes015-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes016-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes017-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes018-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes019-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes020-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes021-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes023-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes027-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes030-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes030-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes031-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes031-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes031-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes031-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes032-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes032-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes032-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes032-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes033-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes033-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes033-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes033-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes034-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes034-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes035-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes035-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes035-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes035-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes036-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes036-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes037-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes037-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes041-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes043-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes043-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes044-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes044-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes045-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes045-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes046-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes046-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes047-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes047-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes048-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes048-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes049-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes049-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes055-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes056-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes056-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes056-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes057-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes057-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes057-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes057-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes058-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes058-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes058-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes059-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes059-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes060-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes060-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes060-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes060-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes061-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes061-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes062-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes062-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes063-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes063-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes063-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes063-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes064-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes064-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes064-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes065-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes065-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes066-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes066-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes066-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes066-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes067-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes067-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes067-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes068-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes068-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes068-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes069-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes069-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes069-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes070-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes070-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes070-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes071-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes071-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes071-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes072-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes072-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes073-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes073-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes074-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes074-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes074-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes074-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes075-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes075-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes075-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes075-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes076-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes076-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes076-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes076-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes077-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes077-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes077-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes078-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes078-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes078-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes078-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes079-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes079-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes079-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes079-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes080-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes080-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes080-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes081-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes081-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes081-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes081-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes082-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes082-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes082-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes083-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes083-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes083-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes084-1 | ✅ | ✅ | ✅ | ✅ |  |
| Axes084-2 | ✅ | ✅ | ✅ | ✅ |  |
| Axes084-3 | ✅ | ✅ | ✅ | ✅ |  |
| Axes084-4 | ✅ | ✅ | ✅ | ✅ |  |
| Axes084-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes085 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes086 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes087 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes088 | ✅ | ✅ | ✅ | ✅ |  |
| Axes089 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes090 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes091 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes092 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes093 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes094 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes095 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes096 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes097 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes098 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes099 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes100 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes101 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes102 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes103 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes104 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes105 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes106 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes107 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes108 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes109 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes110 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes111 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes112 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes113 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xmlns:xml=&#92;"http://www.w3.org/XML/1998/namespace&#92;"", Saxon-JS 2 "xmlns:xml"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xmlns:xml="http://www.w3.org/XML/1998/namespace"</code><br><b>Saxon-JS 2</b>: result <code>xmlns:xml</code></details> |
| Axes114 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xmlns:xml=&#92;"http://www.w3.org/XML/1998/namespace&#92;"", Saxon-JS 2 "xmlns:xml"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xmlns:xml="http://www.w3.org/XML/1998/namespace"</code><br><b>Saxon-JS 2</b>: result <code>xmlns:xml</code></details> |
| Axes115 | ✅ | ✅ | ✅ | ✅ |  |
| Axes116 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xmlns:xml=&#92;"http://www.w3.org/XML/1998/namespace&#92;"", Saxon-JS 2 "xmlns:xml"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xmlns:xml="http://www.w3.org/XML/1998/namespace"</code><br><b>Saxon-JS 2</b>: result <code>xmlns:xml</code></details> |
| Axes117 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes118 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xmlns:xml=&#92;"http://www.w3.org/XML/1998/namespace&#92;"&#92;nxmlns:ma=&#92;"http://www.example.com/AuctionWatch&#92;"&#92;nxmlns:xlink=&#92;"http://www.w3.org/1999/xlink&#92;"&#92;nxmlns:anyzone=&#92;"http:/", Saxon-HE "xmlns:anyzone=&#92;"http://www.example.com/auctioneers#anyzone&#92;"&#92;nxmlns:eachbay=&#92;"http://www.example.com/auctioneers#eachbay&#92;"&#92;nxmlns:ma=&#92;"http://www.example.com/AuctionWa"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xmlns:xml="http://www.w3.org/XML/1998/namespace" xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:yabadoo="http://www.example.com/aucti…</code><br><b>Saxon-HE</b>: result <code>xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:yabadoo="http://www.example.com/auctioneers#yabadoo" xmlns:xml="http://www.w3.org/XML/…</code><br><b>Saxon-JS 2</b>: result <code>xmlns:anyzone xmlns:eachbay xmlns:ma xmlns:xlink xmlns:xml xmlns:yabadoo</code></details> |
| Axes119 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#60;ma:AuctionWatchList xmlns:ma=&#92;"http://www.example.com/AuctionWatch&#92;" xmlns:xlink=&#92;"http://www.w3.org/1999/xlink&#92;" xmlns:anyzone=&#92;"http://www.example.com/auctioneers", Saxon-HE "&#60;ma:AuctionWatchList xmlns:anyzone=&#92;"http://www.example.com/auctioneers#anyzone&#92;" xmlns:eachbay=&#92;"http://www.example.com/auctioneers#eachbay&#92;" xmlns:ma=&#92;"http://www."<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>&#60;ma:AuctionWatchList xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:yabadoo="http://www.example.com/auctioneers#yabadoo"&#62; &#60;!-- &#95;&#95;&#95;&#95;&#95;&#95;…</code><br><b>Saxon-HE, Saxon-JS 2</b>: result <code>&#60;ma:AuctionWatchList xmlns:anyzone="http://www.example.com/auctioneers#anyzone" xmlns:eachbay="http://www.example.com/auctioneers#eachbay" xmlns:ma="http://www.example.com/AuctionWatch" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:yabadoo="http://www.example.com/auctioneers#yabadoo"&#62; &#60;!-- &#95;&#95;&#95;&#95;&#95;&#95;…</code></details> |
| Axes120 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"xml&#92;"&#92;n&#92;"ma&#92;"&#92;n&#92;"xlink&#92;"&#92;n&#92;"anyzone&#92;"&#92;n&#92;"eachbay&#92;"&#92;n&#92;"yabadoo&#92;"", Saxon-HE "&#92;"anyzone&#92;"&#92;n&#92;"eachbay&#92;"&#92;n&#92;"ma&#92;"&#92;n&#92;"xlink&#92;"&#92;n&#92;"yabadoo&#92;"&#92;n&#92;"xml&#92;""<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"xml" "ma" "xlink" "anyzone" "eachbay" "yabadoo"</code><br><b>Saxon-HE</b>: result <code>"anyzone" "eachbay" "ma" "xlink" "yabadoo" "xml"</code><br><b>Saxon-JS 2</b>: result <code>"anyzone" "eachbay" "ma" "xlink" "xml" "yabadoo"</code></details> |
| Axes121 | ✅ | ✅ | ✅ | ✅ |  |
| Axes122 | ✅ | ✅ | ✅ | ✅ |  |
| Axes123 | ✅ | ✅ | ✅ | ✅ |  |
| Axes124 | ✅ | ✅ | ✅ | ✅ |  |
| Axes125 | ✅ | ✅ | ✅ | ✅ |  |
| Axes126 | ✅ | ✅ | ✅ | ✅ |  |
| Axes127 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Axes128 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| axis-err-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-12 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-13 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-14 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-16 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-17 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-29 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-34 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-35 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-37 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-38 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-39 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-43 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-44 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-45 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-46 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-50 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-53 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-55 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-56 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-69 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-70 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-71 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-72 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-73 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-74 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-75 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-76 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-77 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-78 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-79 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-80 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-81 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-82 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-83 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-84 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-85 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-86 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-87 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-88 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-89 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-90 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Expected an operator or the end of the expression, but found ":" at line 1, column 7). Saxon-JS 2: error FORG0001 (Supplied value "prefix:" is not a valid xs:QName).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0003<br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ expected XPST0003, got FORG0001: Supplied value "prefix:" is not a valid xs:QName</details> |
| K2-Axes-91 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Expected an operator or the end of the expression, but found ":" at line 1, column 7). Saxon-JS 2: error FORG0001 (Supplied value "prefix:" is not a valid xs:QName).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0003<br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ expected XPST0003, got FORG0001: Supplied value "prefix:" is not a valid xs:QName</details> |
| K2-Axes-92 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-93 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-94 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-95 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-96 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-97 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-98 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Axes-99 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-100 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-101 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-102 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-103 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-104 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-105 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Axes-106 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictypingaxis-1 | ✅ | ✅ | ✅ | ✅ |  |
| statictypingaxis-2 | ✅ | ✅ | ✅ | ✅ |  |
| statictypingaxis-3 | ✅ | ✅ | ✅ | ✅ |  |
| statictypingaxis-4 | ✅ | ✅ | ✅ | ✅ |  |
| statictypingaxis-5 | ✅ | ✅ | ✅ | ✅ |  |
| statictypingaxis-6 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-selfAxis-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-childAxis-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-followingAxis-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-precedingAxis-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-precedingAxis-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-precedingAxis-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-except-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-wild-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-wild-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-path-nodes-and-atomics | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.abbr

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

23 tests, 9 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| abbreviatedSyntax-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"20&#92;"&#92;n&#92;"40&#92;"", Saxon-JS 2 "&#92;"20&#92;" &#92;"40&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"20" "40"</code><br><b>Saxon-JS 2</b>: result <code>"20" "40"</code></details> |
| abbreviatedSyntax-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;n &#92;n&#92;n &#92;n&#92;n &#92;n&#92;n &#92;nText data from Employee&#91;2&#93;&#92;n ", Saxon-JS 2 "&#92;n &#92;n &#92;n &#92;n Text data from Employee&#91;2&#93;&#92;n "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Text data from Employee&#91;2&#93;</code><br><b>Saxon-JS 2</b>: result <code>Text data from Employee&#91;2&#93;</code></details> |
| abbreviatedSyntax-3 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-5 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-6 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"40&#92;"&#92;n&#92;"70&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"80&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"30&#92;"&#92;n&#92;"12&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"80&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"80&#92;"", Saxon-JS 2 "&#92;"40&#92;" &#92;"70&#92;" &#92;"20&#92;" &#92;"80&#92;" &#92;"20&#92;" &#92;"40&#92;" &#92;"20&#92;" &#92;"30&#92;" &#92;"12&#92;" &#92;"40&#92;" &#92;"80&#92;" &#92;"20&#92;" &#92;"20&#92;" &#92;"20&#92;" &#92;"40&#92;" &#92;"80&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"40" "70" "20" "80" "20" "40" "20" "30" "12" "40" "80" "20" "20" "20" "40" "80"</code><br><b>Saxon-JS 2</b>: result <code>"40" "70" "20" "80" "20" "40" "20" "30" "12" "40" "80" "20" "20" "20" "40" "80"</code></details> |
| abbreviatedSyntax-8 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"40&#92;"&#92;n&#92;"70&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"80&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"30&#92;"&#92;n&#92;"12&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"80&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"80&#92;"", Saxon-JS 2 "&#92;"40&#92;" &#92;"70&#92;" &#92;"20&#92;" &#92;"80&#92;" &#92;"20&#92;" &#92;"40&#92;" &#92;"20&#92;" &#92;"30&#92;" &#92;"12&#92;" &#92;"40&#92;" &#92;"80&#92;" &#92;"20&#92;" &#92;"20&#92;" &#92;"20&#92;" &#92;"40&#92;" &#92;"80&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"40" "70" "20" "80" "20" "40" "20" "30" "12" "40" "80" "20" "20" "20" "40" "80"</code><br><b>Saxon-JS 2</b>: result <code>"40" "70" "20" "80" "20" "40" "20" "30" "12" "40" "80" "20" "20" "20" "40" "80"</code></details> |
| abbreviatedSyntax-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"40&#92;"&#92;n&#92;"70&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"80&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"30&#92;"&#92;n&#92;"12&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"80&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"20&#92;"&#92;n&#92;"40&#92;"&#92;n&#92;"80&#92;"", Saxon-JS 2 "&#92;"40&#92;" &#92;"70&#92;" &#92;"20&#92;" &#92;"80&#92;" &#92;"20&#92;" &#92;"40&#92;" &#92;"20&#92;" &#92;"30&#92;" &#92;"12&#92;" &#92;"40&#92;" &#92;"80&#92;" &#92;"20&#92;" &#92;"20&#92;" &#92;"20&#92;" &#92;"40&#92;" &#92;"80&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"40" "70" "20" "80" "20" "40" "20" "30" "12" "40" "80" "20" "20" "20" "40" "80"</code><br><b>Saxon-JS 2</b>: result <code>"40" "70" "20" "80" "20" "40" "20" "30" "12" "40" "80" "20" "20" "20" "40" "80"</code></details> |
| abbreviatedSyntax-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Monday&#92;"&#92;n&#92;"Tuesday&#92;"", Saxon-JS 2 "&#92;"Monday&#92;" &#92;"Tuesday&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Monday" "Tuesday"</code><br><b>Saxon-JS 2</b>: result <code>"Monday" "Tuesday"</code></details> |
| abbreviatedSyntax-13 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Monday&#92;"&#92;n&#92;"Tuesday&#92;"", Saxon-JS 2 "&#92;"Monday&#92;" &#92;"Tuesday&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Monday" "Tuesday"</code><br><b>Saxon-JS 2</b>: result <code>"Monday" "Tuesday"</code></details> |
| abbreviatedSyntax-14 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-16 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-17 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-18 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-19 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-20 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-21 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-22 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Monday&#92;"&#92;n&#92;"Tuesday&#92;"", Saxon-JS 2 "&#92;"Monday&#92;" &#92;"Tuesday&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Monday" "Tuesday"</code><br><b>Saxon-JS 2</b>: result <code>"Monday" "Tuesday"</code></details> |
| abbreviatedSyntax-24 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"Monday&#92;"&#92;n&#92;"Tuesday&#92;"", Saxon-JS 2 "&#92;"Monday&#92;" &#92;"Tuesday&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"Monday" "Tuesday"</code><br><b>Saxon-JS 2</b>: result <code>"Monday" "Tuesday"</code></details> |
| abbreviatedSyntax-25 | ✅ | ✅ | ✅ | ✅ |  |
| abbreviatedSyntax-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-AbbrAxes-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.ancestor

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

43 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ancestor-1 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-2 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-3 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-4 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-5 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-6 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-7 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-8 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-9 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-10 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-11 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-12 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-13 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-14 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-15 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-16 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-17 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-18 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-19 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-20 | ✅ | ✅ | ✅ | ✅ |  |
| ancestor-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| unabbreviatedSyntax-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-ancestorAxis-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestorAxis-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.ancestor-or-self

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

31 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ancestorself-1 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-2 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-3 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-4 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-5 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-6 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-7 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-8 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-9 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-10 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-11 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-12 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-13 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-14 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-15 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-16 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-17 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-18 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-19 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-20 | ✅ | ✅ | ✅ | ✅ |  |
| ancestorself-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| unabbreviatedSyntax-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-ancestor-or-selfAxis-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ancestor-or-selfAxis-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.following

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

26 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| following-1 | ✅ | ✅ | ✅ | ✅ |  |
| following-2 | ✅ | ✅ | ✅ | ✅ |  |
| following-3 | ✅ | ✅ | ✅ | ✅ |  |
| following-4 | ✅ | ✅ | ✅ | ✅ |  |
| following-5 | ✅ | ✅ | ✅ | ✅ |  |
| following-6 | ✅ | ✅ | ✅ | ✅ |  |
| following-7 | ✅ | ✅ | ✅ | ✅ |  |
| following-8 | ✅ | ✅ | ✅ | ✅ |  |
| following-9 | ✅ | ✅ | ✅ | ✅ |  |
| following-10 | ✅ | ✅ | ✅ | ✅ |  |
| following-11 | ✅ | ✅ | ✅ | ✅ |  |
| following-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;day&#62;Monday&#60;/day&#62;&#92;n&#60;day&#62;Tuesday&#60;/day&#62;", Saxon-JS 2 "&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code></details> |
| following-13 | ✅ | ✅ | ✅ | ✅ |  |
| following-14 | ✅ | ✅ | ✅ | ✅ |  |
| following-15 | ✅ | ✅ | ✅ | ✅ |  |
| following-16 | ✅ | ✅ | ✅ | ✅ |  |
| following-17 | ✅ | ✅ | ✅ | ✅ |  |
| following-18 | ✅ | ✅ | ✅ | ✅ |  |
| following-19 | ✅ | ✅ | ✅ | ✅ |  |
| following-20 | ✅ | ✅ | ✅ | ✅ |  |
| following-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| following-22 | ✅ | ✅ | ✅ | ✅ |  |
| K2-followingAxis-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-followingAxis-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-followingAxis-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-followingAxis-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.following-sibling

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

33 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| followingsibling-1 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-2 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-3 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-4 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-5 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-6 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-7 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-8 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-9 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-10 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-11 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;day&#62;Monday&#60;/day&#62;&#92;n&#60;day&#62;Tuesday&#60;/day&#62;", Saxon-JS 2 "&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code></details> |
| followingsibling-13 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-14 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-15 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-16 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-17 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-18 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-19 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-20 | ✅ | ✅ | ✅ | ✅ |  |
| followingsibling-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| unabbreviatedSyntax-24 | ✅ | ✅ | ✅ | ✅ |  |
| K2-following-siblingAxis-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-following-siblingAxis-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| following-sibling-attr | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.preceding

exemplar: 17 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 17 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 17 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 17 ✅ · 0 ❌ · 0 ⚪

32 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| preceding-1 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-2 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-3 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-4 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-8 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-9 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-10 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-11 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;day&#62;Monday&#60;/day&#62;&#92;n&#60;day&#62;Tuesday&#60;/day&#62;", Saxon-JS 2 "&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code></details> |
| preceding-13 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-14 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-15 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-16 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-17 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-18 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-19 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-20 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-precedingAxis-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.preceding-sibling

exemplar: 18 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 18 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 18 ✅ · 0 ❌ · 0 ⚪

28 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| preceding-sibling-1 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-2 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-3 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-4 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-sibling-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-sibling-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-sibling-8 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-9 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-10 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-11 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;day&#62;Monday&#60;/day&#62;&#92;n&#60;day&#62;Tuesday&#60;/day&#62;", Saxon-JS 2 "&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code></details> |
| preceding-sibling-13 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-14 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-15 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-16 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-17 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-18 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-19 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-20 | ✅ | ✅ | ✅ | ✅ |  |
| preceding-sibling-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| unabbreviatedSyntax-25 | ✅ | ✅ | ✅ | ✅ |  |
| K2-preceding-siblingAxis-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-preceding-siblingAxis-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-preceding-siblingAxis-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-preceding-siblingAxis-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-preceding-siblingAxis-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| preceding-sibling-attr | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-AxisStep.static-typing

exemplar: 0 ✅ · 0 ❌ · 15 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 15 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 15 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 15 ⚪

15 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ST-Axes001 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes002 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes003 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes004 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes005 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes006 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes007 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes008 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes009 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes010 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes011 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes012 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes013 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes014 | ⚪ | ⚪ | ⚪ | ⚪ |  |
| ST-Axes015 | ⚪ | ⚪ | ⚪ | ⚪ |  |

## prod-AxisStep.unabbr

exemplar: 26 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 26 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 26 ✅ · 0 ❌ · 0 ⚪

26 tests, 13 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| unabbreviatedSyntax-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n", Saxon-JS 2 "&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code></details> |
| unabbreviatedSyntax-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#60;hours&#62;40&#60;/hours&#62;", Saxon-JS 2 "&#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62;</code></details> |
| unabbreviatedSyntax-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;n &#92;n&#92;n &#92;n&#92;n &#92;n&#92;n &#92;nText data from Employee&#91;2&#93;&#92;n ", Saxon-JS 2 "&#92;n &#92;n &#92;n &#92;n Text data from Employee&#91;2&#93;&#92;n "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Text data from Employee&#91;2&#93;</code><br><b>Saxon-JS 2</b>: result <code>Text data from Employee&#91;2&#93;</code></details> |
| unabbreviatedSyntax-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;n &#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#92;n &#92;n&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#92;n &#92;n&#60;hours&#62;40&#60;/hours&#62;&#92;n&#92;n ", Saxon-JS 2 "&#92;n &#60;empnum&#62;E1&#60;/empnum&#62; &#92;n &#60;pnum&#62;P1&#60;/pnum&#62; &#92;n &#60;hours&#62;40&#60;/hours&#62; &#92;n "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62;</code></details> |
| unabbreviatedSyntax-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;n &#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#92;n &#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#92;n &#92;n&#60;hours&#62;70&#60;/hours&#62;&#92;n&#92;n &#92;n&#60;hours&#62;20&#60;/hours&#62;&#92;nText data from Employee&#91;2&#93;&#92;n ", Saxon-JS 2 "&#92;n &#60;empnum&#62;E1&#60;/empnum&#62; &#92;n &#60;pnum&#62;P2&#60;/pnum&#62; &#92;n &#60;hours&#62;70&#60;/hours&#62; &#92;n &#60;hours&#62;20&#60;/hours&#62; Text data from Employee&#91;2&#93;&#92;n "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;70&#60;/hours&#62; &#60;hours&#62;20&#60;/hours&#62; Text data from Employee&#91;2&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;70&#60;/hours&#62; &#60;hours&#62;20&#60;/hours&#62; Text data from Employee&#91;2&#93;</code></details> |
| unabbreviatedSyntax-8 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n", Saxon-JS 2 "&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code></details> |
| unabbreviatedSyntax-12 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-13 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-14 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-15 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E1&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n", Saxon-JS 2 "&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62; &#60;empnum&#62;E4&#60;/empnum&#62;</code></details> |
| unabbreviatedSyntax-16 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P3&#60;/pnum&#62;&#92;n&#60;pnum&#62;P4&#60;/pnum&#62;&#92;n&#60;pnum&#62;P5&#60;/pnum&#62;&#92;n&#60;pnum&#62;P6&#60;/pnum&#62;&#92;n&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n", Saxon-JS 2 "&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62;</code></details> |
| unabbreviatedSyntax-18 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P3&#60;/pnum&#62;&#92;n&#60;pnum&#62;P4&#60;/pnum&#62;&#92;n&#60;pnum&#62;P5&#60;/pnum&#62;&#92;n&#60;pnum&#62;P6&#60;/pnum&#62;&#92;n&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n", Saxon-JS 2 "&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62;</code></details> |
| unabbreviatedSyntax-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P3&#60;/pnum&#62;&#92;n&#60;pnum&#62;P4&#60;/pnum&#62;&#92;n&#60;pnum&#62;P5&#60;/pnum&#62;&#92;n&#60;pnum&#62;P6&#60;/pnum&#62;&#92;n&#60;pnum&#62;P1&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n&#60;pnum&#62;P2&#60;/pnum&#62;&#92;n", Saxon-JS 2 "&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62; &#60;pnum&#62;P6&#60;/pnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;pnum&#62;P4&#60;/pnum&#62; &#60;pnum&#62;P5&#60;/pnum&#62;</code></details> |
| unabbreviatedSyntax-20 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-21 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-22 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-23 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;hours&#62;20&#60;/hours&#62;&#92;n&#60;hours&#62;40&#60;/hours&#62;&#92;n&#60;hours&#62;30&#60;/hours&#62;", Saxon-JS 2 "&#60;hours&#62;20&#60;/hours&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;hours&#62;30&#60;/hours&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;hours&#62;20&#60;/hours&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;hours&#62;30&#60;/hours&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;hours&#62;20&#60;/hours&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;hours&#62;30&#60;/hours&#62;</code></details> |
| unabbreviatedSyntax-26 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-27 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-28 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-29 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-30 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "pnum&#62;&#92;n &#60;hours&#62;20&#60;/hours&#62;&#92;n &#60;/employee&#62;&#92;n&#60;employee name=&#92;"John Doe 10&#92;" gender=&#92;"male&#92;"&#62;&#92;n &#60;empnum&#62;E3&#60;/empnum&#62;&#92;n &#60;pnum&#62;P2&#60;/pnum&#62;&#92;n &#60;hours&#62;20&#60;/hours&#62;&#92;n &#60;/employee", Saxon-JS 2 "pnum&#62;&#92;n &#60;hours&#62;20&#60;/hours&#62;&#92;n &#60;/employee&#62; &#60;employee name=&#92;"John Doe 10&#92;" gender=&#92;"male&#92;"&#62;&#92;n &#60;empnum&#62;E3&#60;/empnum&#62;&#92;n &#60;pnum&#62;P2&#60;/pnum&#62;&#92;n &#60;hours&#62;20&#60;/hours&#62;&#92;n &#60;/employee"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;employee name="Jane Doe 9" gender="female"&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;20&#60;/hours&#62; &#60;/employee&#62; &#60;employee name="John Doe 10" gender="male"&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;20&#60;/hours&#62; &#60;/employee&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;employee name="Jane Doe 9" gender="female"&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;20&#60;/hours&#62; &#60;/employee&#62; &#60;employee name="John Doe 10" gender="male"&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;20&#60;/hours&#62; &#60;/employee&#62;</code></details> |
| unabbreviatedSyntax-31 | ✅ | ✅ | ✅ | ✅ |  |
| unabbreviatedSyntax-32 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;empnum&#62;E2&#60;/empnum&#62;&#92;n&#60;pnum&#62;P1&#60;/pnum&#62;", Saxon-JS 2 "&#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62;</code></details> |
| unabbreviatedSyntax-33 | ✅ | ✅ | ✅ | ✅ |  |

## prod-BaseURIDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

38 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| base-URI-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-uri-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-uri-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-uri-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-uri-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-uri-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-BaseURIProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-BaseURIProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-BaseURIProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BaseURIProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BaseURIProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BaseURIProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BaseURIProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BaseURIProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BaseURIProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BaseURIProlog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| base-URI-modules-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-BoundarySpaceDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

28 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| boundary-space-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundary-space-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| boundaryspacedeclerr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-BoundarySpaceProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-BoundarySpaceProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-BoundarySpaceProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-BoundarySpaceProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-BoundarySpaceProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CastableExpr

exemplar: 838 ✅ · 0 ❌ · 2 ⚪<br>exemplar (async): 838 ✅ · 0 ❌ · 2 ⚪<br>Saxon-HE: 840 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 837 ✅ · 1 ❌ · 2 ⚪

955 tests, 5 with outputs that differ, and 4 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| CastableAs001 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs002 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs003 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs004 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs005 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs006 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs007 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs008 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs009 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs010 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs011 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs012 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs013 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs014 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs015 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs016 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs017 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs018 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs019 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs020 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs021 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs022 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs023 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs024 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs025 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs026 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs027 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs028 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs029 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs030 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs031 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs032 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs033 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs034 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs035 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs036 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs037 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs038 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs039 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs040 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs041 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs042 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs043 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs044 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs045 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs046 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs047 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs048 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs049 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs050 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs051 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs052 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs053 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs054 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs055 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs056 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs057 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs058 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs059 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs060 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs061 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs062 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs063 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs064 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs065 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs066 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs067 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs068 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs069 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs070 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs071 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs072 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs073 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs074 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs075 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs076 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs077 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs078 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs079 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs080 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs081 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs082 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs083 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs084 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs085 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs086 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs087 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs088 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs089 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs090 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs091 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs092 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs093 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs094 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs095 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs096 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs097 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs098 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs099 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs100 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs101 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs102 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs103 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs104 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs105 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs106 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs107 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs108 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs109 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs110 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs111 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs112 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs113 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs114 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs115 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs116 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs117 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs118 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs119 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs120 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs121 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs122 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs123 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs124 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs125 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs126 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs127 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs128 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs129 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs130 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs131 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs132 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs133 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs134 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs135 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs136 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs137 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs138 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs139 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs140 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs141 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs142 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs143 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs144 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs145 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs146 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs147 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs148 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs149 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs150 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs151 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs152 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs153 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs154 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs155 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs156 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs157 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs158 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs159 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs160 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs161 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs162 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs163 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs164 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs165 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs166 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs167 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs168 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs169 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs170 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs171 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs172 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs173 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs174 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs175 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs176 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs177 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs178 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs179 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs180 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs181 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs182 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs183 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs184 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs185 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs186 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs187 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs188 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs189 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs190 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs191 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs192 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs193 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs194 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs195 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs196 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs197 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs198 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs199 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs200 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs201 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs202 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs203 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs204 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs205 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs206 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs207 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs208 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs209 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs210 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs211 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs212 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs213 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs214 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs215 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs216 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs217 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs218 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs219 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs220 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs221 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs222 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs223 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs224 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs225 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs226 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs227 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs228 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs229 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs230 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs231 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs232 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs233 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs234 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs235 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs236 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs237 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs238 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs239 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs240 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs241 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs242 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs243 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs244 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs245 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs246 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs247 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs248 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs249 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs250 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs251 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs252 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs253 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs254 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs255 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs256 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs257 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs258 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs259 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs260 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs261 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs262 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs263 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs264 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs265 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs266 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs267 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs268 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs269 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs270 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs271 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs272 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs273 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs274 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs275 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs276 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs277 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs278 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs279 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs280 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs281 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs282 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs283 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs284 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs285 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs286 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs287 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs288 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs289 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs290 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs291 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs292 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs293 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs294 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs295 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs296 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs297 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs298 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs299 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs300 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs301 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs302 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs303 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs304 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs305 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs306 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs307 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs308 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs309 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs310 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs311 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs312 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs313 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs314 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs315 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs316 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs317 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs318 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs319 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs320 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs321 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs322 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs323 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs324 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs325 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs326 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs327 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs328 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs329 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs330 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs331 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs332 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs333 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs334 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs335 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs336 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs337 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs338 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs339 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs340 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs341 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs342 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs343 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs344 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs345 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs346 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs347 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs348 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs349 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs350 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs351 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs352 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs353 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs354 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs355 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs356 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs357 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs358 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs359 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs360 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs361 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs362 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs363 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs364 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs365 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs366 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs367 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs368 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs369 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs370 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs371 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs372 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs373 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs374 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs375 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs376 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs377 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs378 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs379 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs380 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs381 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs382 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs383 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs384 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs385 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs386 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs387 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs388 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs389 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs390 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs391 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs392 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs393 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs394 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs395 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs396 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs397 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs398 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs399 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs400 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs401 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs402 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs403 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs404 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs405 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs406 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs407 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs408 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs409 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs410 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs411 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs412 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs413 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs414 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs415 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs416 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs417 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs418 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs419 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs420 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs421 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs422 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs423 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs424 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs425 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs426 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs427 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs428 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs429 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs430 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs431 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs432 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs433 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs434 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs435 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs436 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs437 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs438 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs439 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs440 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs441 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs442 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs443 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs444 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs445 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs446 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs447 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs448 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs449 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs450 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs451 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs452 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs453 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs454 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs455 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs456 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs457 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs458 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs459 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs460 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs461 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs462 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs463 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs464 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs465 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs466 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs467 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs468 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs469 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs470 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs471 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs472 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs473 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs474 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs475 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs476 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs477 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs478 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs479 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs480 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs481 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs482 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs483 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs484 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs485 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs486 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs487 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs488 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs489 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs490 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs491 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs492 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs493 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs494 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs495 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs496 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs497 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs498 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs499 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs500 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs501 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs502 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs503 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs504 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs505 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs506 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs507 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs508 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs509 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs510 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs511 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs512 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs513 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs514 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs515 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs516 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs517 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs518 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs519 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs520 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs521 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs522 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs523 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs524 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs525 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs526 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs527 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs528 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs529 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs530 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs531 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs532 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs533 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs534 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs535 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs536 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs537 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs538 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs539 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs540 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs541 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs542 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs543 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs544 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs545 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs546 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs547 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs548 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs549 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs550 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs551 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs552 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs553 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs554 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs555 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs556 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs557 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs558 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs559 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs560 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs561 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs562 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs563 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs564 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs565 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs566 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs567 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs568 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs569 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs570 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs571 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs572 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs573 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs574 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs575 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs576 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs577 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs578 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs579 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs580 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs581 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs582 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs583 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs584 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs585 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs586 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs587 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs588 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs589 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs590 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs591 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs592 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs593 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs594 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs595 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs596 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs597 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs598 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs599 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs600 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs601 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs602 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs603 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs604 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs605 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs606 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs607 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs608 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs609 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs610 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs611 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs612 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs613 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs614 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs615 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs616 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs617 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs618 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs619 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs620 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs621 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs622 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs623 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs624 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs625 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs626 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs627 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs628 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs629 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs630 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs631 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs632 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs633 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs634 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs635 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs636 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs637 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs638 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs639 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs640 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs641 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs642 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs643 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs644 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs645 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs646 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs647 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs648 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs648a | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs649 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs650 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs651 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs652 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs653 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs654 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs655 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs656 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs657 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs658 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs659 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs660 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs661 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs662 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastableAs663 | ✅ | ✅ | ✅ | ✅ |  |
| CastableAs664 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |
| CastableAs665 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| CastableAs666 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| CastableAs667 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| CastableAs668 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| K-SeqExprCastable-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-4a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-5a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-6a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-12a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-13a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCastable-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCastable-38 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCastable-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCastable-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCastable-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCastable-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCastable-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCastable-6 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>true()</code><br><b>Saxon-HE</b>: result <code>false()</code></details> |
| K2-SeqExprCastable-7 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-HE "false()"<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>true()</code><br><b>Saxon-HE</b>: result <code>false()</code></details> |
| K2-SeqExprCastable-8 | ✅ | ✅ | ✅ | ✅ |  |
| Castable-UnionType-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-UnionType-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Castable-ListType-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-byte-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-byte-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-byte-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-byte-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-date-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-date-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-dateTime-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-dayTimeDuration-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |
| cbcl-castable-dayTimeDuration-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |
| cbcl-castable-decimal-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-006 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-decimal-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-duration-001 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-castable-duration-002 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-castable-int-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-int-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-int-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-int-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-integer-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-integer-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-integer-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-integer-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-language-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-language-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-language-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-language-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-long-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-long-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-long-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-long-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-name-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-name-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-name-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-name-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ncname-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ncname-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ncname-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ncname-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-negativeInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-negativeInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-nmtoken-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-nmtoken-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-nmtoken-002b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-nonNegativeInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-nonNegativeInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-nonPositiveInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-nonPositiveInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-positiveInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-positiveInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-short-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-short-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-short-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-short-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedByte-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedByte-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedByte-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedByte-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedInt-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedInt-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedInt-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedInt-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedLong-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedLong-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedLong-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedLong-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedShort-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedShort-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedShort-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedShort-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-yearMonthDuration-001 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-castable-yearMonthDuration-002 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Expects a duration of 768614336404564651 years not to be castable, but that holds only in a processor that limits its digits. One without a limit must answer true. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-castable-nonNegativeInteger-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-nonPositiveInteger-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedByte-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedInt-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedLong-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-unsignedShort-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-gYear-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-gYearMonth-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-gYearMonth-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-gYear-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-gYear-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-gYearMonth-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-gYearMonth-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-006 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-011 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-012 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-013 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-014 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-015 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-016 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-017 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-018 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-019 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-ENTITIES-020 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-006 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-011 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-012 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-013 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-014 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-015 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-016 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-017 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-018 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-019 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-NMTOKENS-020 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-006 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-008 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-011 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-012 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-013 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-014 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-015 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-016 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-017 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-018 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-019 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-IDREFS-020 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-castable-impure-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-impure-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-castable-restricted-union-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CastExpr

exemplar: 2732 ✅ · 0 ❌ · 7 ⚪<br>exemplar (async): 2732 ✅ · 0 ❌ · 7 ⚪<br>Saxon-HE: 2739 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 2727 ✅ · 5 ❌ · 7 ⚪

2778 tests, 254 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| casthc1 | ✅ | ✅ | ✅ | ✅ |  |
| casthc2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| casthc3 | ✅ | ✅ | ✅ | ✅ |  |
| casthc4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e1", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e1</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| casthc5 | ✅ | ✅ | ✅ | ✅ |  |
| casthc6 | ✅ | ✅ | ✅ | ✅ |  |
| casthc7 | ✅ | ✅ | ✅ | ✅ |  |
| casthc8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"2100&#92;")", Saxon-JS 2 "2100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("2100")</code><br><b>Saxon-JS 2</b>: result <code>2100</code></details> |
| casthc9 | ✅ | ✅ | ✅ | ✅ |  |
| casthc10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.1e3", Saxon-JS 2 "2100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.1e3</code><br><b>Saxon-JS 2</b>: result <code>2100</code></details> |
| casthc11 | ✅ | ✅ | ✅ | ✅ |  |
| casthc12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.26743233e15", Saxon-JS 2 "1.26743233E15"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.26743233e15</code><br><b>Saxon-JS 2</b>: result <code>1.26743233E15</code></details> |
| casthc13 | ✅ | ✅ | ✅ | ✅ |  |
| casthc14 | ✅ | ✅ | ✅ | ✅ |  |
| casthc15 | ✅ | ✅ | ✅ | ✅ |  |
| casthc16 | ✅ | ✅ | ✅ | ✅ |  |
| casthc17 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1.2678968E7&#92;")", Saxon-JS 2 "1.2678968E7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1.2678968E7")</code><br><b>Saxon-JS 2</b>: result <code>1.2678968E7</code></details> |
| casthc18 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.2678967543233e7", Saxon-JS 2 "1.2678967543233E7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.2678967543233e7</code><br><b>Saxon-JS 2</b>: result <code>1.2678967543233E7</code></details> |
| casthc19 | ✅ | ✅ | ✅ | ✅ |  |
| casthc20 | ✅ | ✅ | ✅ | ✅ |  |
| casthc21 | ✅ | ✅ | ✅ | ✅ |  |
| casthc22 | ✅ | ✅ | ✅ | ✅ |  |
| casthc23 | ✅ | ✅ | ✅ | ✅ |  |
| casthc24 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.2678967543233e13", Saxon-JS 2 "1.2678967543233E13"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.2678967543233e13</code><br><b>Saxon-JS 2</b>: result <code>1.2678967543233E13</code></details> |
| casthc25 | ✅ | ✅ | ✅ | ✅ |  |
| casthc26 | ✅ | ✅ | ✅ | ✅ |  |
| casthc27 | ✅ | ✅ | ✅ | ✅ |  |
| casthc28 | ✅ | ✅ | ✅ | ✅ |  |
| casthc29 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-05-31T13:20:00-05:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-05-31T13:20:00-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-05-31T13:20:00-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-05-31T13:20:00-05:00")</code></details> |
| casthc30 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00-05:00&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00-05:00")</code></details> |
| casthc31 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31-05:00&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31-05:00")</code></details> |
| casthc32 | ✅ | ✅ | ✅ | ✅ |  |
| casthc33 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-05-31T00:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-05-31T00:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-05-31T00:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-05-31T00:00:00")</code></details> |
| casthc34 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31")</code></details> |
| casthc35 | ✅ | ✅ | ✅ | ✅ |  |
| casthc36 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"12:00:00&#92;")", Saxon-JS 2 "xs:time (&#92;"12:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("12:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("12:00:00")</code></details> |
| casthc37 | ✅ | ✅ | ✅ | ✅ |  |
| casthc38 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1&#92;")", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1")</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| casthc39 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| casthc40 | ✅ | ✅ | ✅ | ✅ |  |
| casthc41 | ✅ | ✅ | ✅ | ✅ |  |
| casthc42 | ✅ | ✅ | ✅ | ✅ |  |
| casthc43 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs001 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs002 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs003 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs004 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs005 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs006 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| CastAs008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| CastAs009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0.00001&#92;")", Saxon-JS 2 "0.00001"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0.00001")</code><br><b>Saxon-JS 2</b>: result <code>0.00001</code></details> |
| CastAs010 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-1.0E7&#92;")", Saxon-JS 2 "-1.0E7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-1.0E7")</code><br><b>Saxon-JS 2</b>: result <code>-1.0E7</code></details> |
| CastAs011 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| CastAs013 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e-5", Saxon-JS 2 "0.00001"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e-5</code><br><b>Saxon-JS 2</b>: result <code>0.00001</code></details> |
| CastAs015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e7", Saxon-JS 2 "-1.0E7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e7</code><br><b>Saxon-JS 2</b>: result <code>-1.0E7</code></details> |
| CastAs016 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs017 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs018 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs019 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs020 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs021 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs022 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs023 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs024 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs025 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs026 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs027 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"P1Y2M3DT10H30M23S&#92;")", Saxon-JS 2 "xs:duration (&#92;"P1Y2M3DT10H30M23S&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("P1Y2M3DT10H30M23S")</code><br><b>Saxon-JS 2</b>: result <code>xs:duration ("P1Y2M3DT10H30M23S")</code></details> |
| CastAs028 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"-P1Y1M1DT1H1M1.123S&#92;")", Saxon-JS 2 "xs:duration (&#92;"-P1Y1M1DT1H1M1.123S&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("-P1Y1M1DT1H1M1.123S")</code><br><b>Saxon-JS 2</b>: result <code>xs:duration ("-P1Y1M1DT1H1M1.123S")</code></details> |
| CastAs029 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs030 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs031 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P2Y&#92;")", Saxon-HE "xs:duration(&#92;"P2Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P2Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P2Y")</code></details> |
| CastAs032 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P1Y9M&#92;")", Saxon-HE "xs:duration(&#92;"-P1Y9M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P1Y9M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1Y9M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P1Y9M")</code></details> |
| CastAs033 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs034 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs035 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P3DT10H30M&#92;")", Saxon-HE "xs:duration(&#92;"P3DT10H30M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P3DT10H30M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P3DT10H30M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P3DT10H30M")</code></details> |
| CastAs036 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT1H40M&#92;")", Saxon-HE "xs:duration(&#92;"-PT1H40M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT1H40M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT1H40M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT1H40M")</code></details> |
| CastAs037 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs038 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-05-31T13:20:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-05-31T13:20:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-05-31T13:20:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-05-31T13:20:00")</code></details> |
| CastAs039 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"-1999-05-31T13:20:00+14:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"-1999-05-31T13:20:00+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("-1999-05-31T13:20:00+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("-1999-05-31T13:20:00+14:00")</code></details> |
| CastAs040 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2000-01-16T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2000-01-16T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2000-01-16T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2000-01-16T00:00:00Z")</code></details> |
| CastAs041 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs042 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00-05:00&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00-05:00")</code></details> |
| CastAs043 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:02.123&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:02.123&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:02.123")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:02.123")</code></details> |
| CastAs044 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00Z&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00Z")</code></details> |
| CastAs045 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs046 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31")</code></details> |
| CastAs047 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"-0012-12-03-05:00&#92;")", Saxon-JS 2 "xs:date (&#92;"-0012-12-03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("-0012-12-03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("-0012-12-03-05:00")</code></details> |
| CastAs048 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31Z")</code></details> |
| CastAs049 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs050 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05")</code></details> |
| CastAs051 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"-0012-12-05:00&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"-0012-12-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("-0012-12-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("-0012-12-05:00")</code></details> |
| CastAs052 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05Z&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05Z")</code></details> |
| CastAs053 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs054 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999")</code></details> |
| CastAs055 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"-0012-05:00&#92;")", Saxon-JS 2 "xs:gYear (&#92;"-0012-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("-0012-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("-0012-05:00")</code></details> |
| CastAs056 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999Z&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999Z")</code></details> |
| CastAs057 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs058 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31")</code></details> |
| CastAs059 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31+14:00&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31+14:00")</code></details> |
| CastAs060 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31Z&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31Z")</code></details> |
| CastAs061 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs062 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31")</code></details> |
| CastAs063 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---03-05:00&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---03-05:00")</code></details> |
| CastAs064 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31Z&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31Z")</code></details> |
| CastAs065 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs066 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05")</code></details> |
| CastAs067 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--12-05:00&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--12-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--12-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--12-05:00")</code></details> |
| CastAs068 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05Z&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05Z")</code></details> |
| CastAs069 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs070 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs071 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs072 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs073 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"true&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"true&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("true")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("true")</code></details> |
| CastAs074 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"00000000&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"00000000&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("00000000")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("00000000")</code></details> |
| CastAs075 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("D74D35D35D35")</code></details> |
| CastAs076 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs077 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs078 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"0FB7&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"0FB7&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("0FB7")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("0FB7")</code></details> |
| CastAs079 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("D74D35D35D35")</code></details> |
| CastAs080 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs081 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs082 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs083 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs084 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs085 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs086 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs087 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs088 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs089 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| CastAs090 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| CastAs091 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0.00001&#92;")", Saxon-JS 2 "0.00001"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0.00001")</code><br><b>Saxon-JS 2</b>: result <code>0.00001</code></details> |
| CastAs092 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-1.0E7&#92;")", Saxon-JS 2 "-1.0E7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-1.0E7")</code><br><b>Saxon-JS 2</b>: result <code>-1.0E7</code></details> |
| CastAs093 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs094 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| CastAs095 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs096 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e-5", Saxon-JS 2 "0.00001"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e-5</code><br><b>Saxon-JS 2</b>: result <code>0.00001</code></details> |
| CastAs097 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e7", Saxon-JS 2 "-1.0E7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e7</code><br><b>Saxon-JS 2</b>: result <code>-1.0E7</code></details> |
| CastAs098 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs099 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs100 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs101 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs102 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs103 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs104 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs105 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs106 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs107 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs108 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs109 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"P1Y2M3DT10H30M23S&#92;")", Saxon-JS 2 "xs:duration (&#92;"P1Y2M3DT10H30M23S&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("P1Y2M3DT10H30M23S")</code><br><b>Saxon-JS 2</b>: result <code>xs:duration ("P1Y2M3DT10H30M23S")</code></details> |
| CastAs110 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"-P1Y1M1DT1H1M1.123S&#92;")", Saxon-JS 2 "xs:duration (&#92;"-P1Y1M1DT1H1M1.123S&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("-P1Y1M1DT1H1M1.123S")</code><br><b>Saxon-JS 2</b>: result <code>xs:duration ("-P1Y1M1DT1H1M1.123S")</code></details> |
| CastAs111 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs112 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs113 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P2Y&#92;")", Saxon-HE "xs:duration(&#92;"P2Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P2Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P2Y")</code></details> |
| CastAs114 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P1Y9M&#92;")", Saxon-HE "xs:duration(&#92;"-P1Y9M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P1Y9M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1Y9M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P1Y9M")</code></details> |
| CastAs115 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs116 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs117 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P3DT10H30M&#92;")", Saxon-HE "xs:duration(&#92;"P3DT10H30M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P3DT10H30M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P3DT10H30M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P3DT10H30M")</code></details> |
| CastAs118 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT1H40M&#92;")", Saxon-HE "xs:duration(&#92;"-PT1H40M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT1H40M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT1H40M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT1H40M")</code></details> |
| CastAs119 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs120 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-05-31T13:20:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-05-31T13:20:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-05-31T13:20:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-05-31T13:20:00")</code></details> |
| CastAs121 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"-1999-05-31T13:20:00+14:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"-1999-05-31T13:20:00+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("-1999-05-31T13:20:00+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("-1999-05-31T13:20:00+14:00")</code></details> |
| CastAs122 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2000-01-16T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2000-01-16T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2000-01-16T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2000-01-16T00:00:00Z")</code></details> |
| CastAs123 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs124 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00-05:00&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00-05:00")</code></details> |
| CastAs125 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:02.123&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:02.123&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:02.123")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:02.123")</code></details> |
| CastAs126 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00Z&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00Z")</code></details> |
| CastAs127 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs128 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31")</code></details> |
| CastAs129 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"-0012-12-03-05:00&#92;")", Saxon-JS 2 "xs:date (&#92;"-0012-12-03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("-0012-12-03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("-0012-12-03-05:00")</code></details> |
| CastAs130 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31Z")</code></details> |
| CastAs131 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs132 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05")</code></details> |
| CastAs133 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"-0012-12-05:00&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"-0012-12-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("-0012-12-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("-0012-12-05:00")</code></details> |
| CastAs134 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05Z&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05Z")</code></details> |
| CastAs135 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs136 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999")</code></details> |
| CastAs137 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"-0012-05:00&#92;")", Saxon-JS 2 "xs:gYear (&#92;"-0012-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("-0012-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("-0012-05:00")</code></details> |
| CastAs138 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999Z&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999Z")</code></details> |
| CastAs139 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs140 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31")</code></details> |
| CastAs141 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31+14:00&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31+14:00")</code></details> |
| CastAs142 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31Z&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31Z")</code></details> |
| CastAs143 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs144 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31")</code></details> |
| CastAs145 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---03-05:00&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---03-05:00")</code></details> |
| CastAs146 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31Z&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31Z")</code></details> |
| CastAs147 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs148 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05")</code></details> |
| CastAs149 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--12-05:00&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--12-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--12-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--12-05:00")</code></details> |
| CastAs150 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05Z&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05Z")</code></details> |
| CastAs151 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs152 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs153 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs154 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs155 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"true&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"true&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("true")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("true")</code></details> |
| CastAs156 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"00000000&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"00000000&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("00000000")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("00000000")</code></details> |
| CastAs157 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("D74D35D35D35")</code></details> |
| CastAs158 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs159 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs160 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"0FB7&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"0FB7&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("0FB7")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("0FB7")</code></details> |
| CastAs161 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("D74D35D35D35")</code></details> |
| CastAs162 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs163 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs164 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs165 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs166 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs167 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs168 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs169 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| CastAs170 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0.00175&#92;")", Saxon-JS 2 "-0.00175"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0.00175")</code><br><b>Saxon-JS 2</b>: result <code>-0.00175</code></details> |
| CastAs171 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"INF&#92;")", Saxon-JS 2 "INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("INF")</code><br><b>Saxon-JS 2</b>: result <code>INF</code></details> |
| CastAs172 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| CastAs173 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs174 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs175 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs176 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs177 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs178 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs179 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs180 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs181 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs182 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs183 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs184 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs185 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs186 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs187 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs188 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs189 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs190 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs191 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs192 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs193 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs194 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs195 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs196 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs197 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs198 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs199 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs200 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs201 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs202 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs203 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0&#92;")", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0")</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| CastAs204 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| CastAs205 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"100000&#92;")", Saxon-JS 2 "100000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("100000")</code><br><b>Saxon-JS 2</b>: result <code>100000</code></details> |
| CastAs206 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-0.00175&#92;")", Saxon-JS 2 "-0.00175"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-0.00175")</code><br><b>Saxon-JS 2</b>: result <code>-0.00175</code></details> |
| CastAs207 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| CastAs208 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e5", Saxon-JS 2 "100000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e5</code><br><b>Saxon-JS 2</b>: result <code>100000</code></details> |
| CastAs209 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs210 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs211 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs212 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs213 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs214 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs215 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs216 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs217 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs218 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs219 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs220 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs221 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs222 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs223 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs224 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs225 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs226 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs227 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs228 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs229 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs230 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs231 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs232 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs233 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs234 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs235 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs236 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-1.1234&#92;")", Saxon-JS 2 "-1.1234"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-1.1234")</code><br><b>Saxon-JS 2</b>: result <code>-1.1234</code></details> |
| CastAs237 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.1234e0", Saxon-JS 2 "-1.1234"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.1234e0</code><br><b>Saxon-JS 2</b>: result <code>-1.1234</code></details> |
| CastAs238 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs239 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs240 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs241 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs242 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs243 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs244 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs245 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs246 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs247 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs248 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs249 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs250 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs251 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs252 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs253 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs254 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs255 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs256 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs257 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs258 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-100&#92;")", Saxon-JS 2 "-100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-100")</code><br><b>Saxon-JS 2</b>: result <code>-100</code></details> |
| CastAs259 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.0e2", Saxon-JS 2 "-100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.0e2</code><br><b>Saxon-JS 2</b>: result <code>-100</code></details> |
| CastAs260 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs261 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs262 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs263 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs264 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs265 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs266 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs267 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs268 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs269 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs270 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs271 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs272 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs273 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs274 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs275 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs276 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs277 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs278 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs279 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs280 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs281 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs282 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs283 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"P1Y2M3DT10H30M23S&#92;")", Saxon-JS 2 "xs:duration (&#92;"P1Y2M3DT10H30M23S&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("P1Y2M3DT10H30M23S")</code><br><b>Saxon-JS 2</b>: result <code>xs:duration ("P1Y2M3DT10H30M23S")</code></details> |
| CastAs284 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"PT10H&#92;")", Saxon-JS 2 "xs:duration (&#92;"PT10H&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("PT10H")</code><br><b>Saxon-JS 2</b>: result <code>xs:duration ("PT10H")</code></details> |
| CastAs285 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1Y2M&#92;")", Saxon-HE "xs:duration(&#92;"P1Y2M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1Y2M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1Y2M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1Y2M")</code></details> |
| CastAs286 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| CastAs287 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P2Y&#92;")", Saxon-HE "xs:duration(&#92;"P2Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P2Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P2Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P2Y")</code></details> |
| CastAs288 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P3DT10H30M23S&#92;")", Saxon-HE "xs:duration(&#92;"P3DT10H30M23S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P3DT10H30M23S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P3DT10H30M23S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P3DT10H30M23S")</code></details> |
| CastAs289 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT10H&#92;")", Saxon-HE "xs:duration(&#92;"PT10H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT10H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT10H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT10H")</code></details> |
| CastAs290 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| CastAs291 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs292 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs293 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs294 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs295 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs296 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs297 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs298 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs299 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs300 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs301 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs302 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs303 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs304 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs305 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs306 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs307 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs308 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs309 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"P1Y2M&#92;")", Saxon-JS 2 "xs:yearMonthDuration (&#92;"P1Y2M&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("P1Y2M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1Y2M")</code></details> |
| CastAs310 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1Y2M&#92;")", Saxon-HE "xs:duration(&#92;"P1Y2M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1Y2M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1Y2M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1Y2M")</code></details> |
| CastAs311 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"-P1Y9M&#92;")", Saxon-HE "xs:duration(&#92;"-P1Y9M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("-P1Y9M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-P1Y9M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("-P1Y9M")</code></details> |
| CastAs312 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| CastAs313 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs314 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs315 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs316 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs317 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs318 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs319 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs320 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs321 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs322 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs323 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs324 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs325 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs326 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs327 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs328 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs329 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs330 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs331 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs332 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs333 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"P3DT10H30M&#92;")", Saxon-JS 2 "xs:dayTimeDuration (&#92;"P3DT10H30M&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("P3DT10H30M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P3DT10H30M")</code></details> |
| CastAs334 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"P1D&#92;")", Saxon-JS 2 "xs:dayTimeDuration (&#92;"P1D&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("P1D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P1D")</code></details> |
| CastAs335 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"-PT1H40M&#92;")", Saxon-JS 2 "xs:dayTimeDuration (&#92;"-PT1H40M&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("-PT1H40M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT1H40M")</code></details> |
| CastAs336 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P0M&#92;")", Saxon-HE "xs:duration(&#92;"P0M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P0M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P0M")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P0M")</code></details> |
| CastAs337 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P3DT10H30M&#92;")", Saxon-HE "xs:duration(&#92;"P3DT10H30M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P3DT10H30M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P3DT10H30M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P3DT10H30M")</code></details> |
| CastAs338 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"P14D&#92;")", Saxon-HE "xs:duration(&#92;"P14D&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("P14D")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P14D")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P14D")</code></details> |
| CastAs339 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"-PT1H40M&#92;")", Saxon-HE "xs:duration(&#92;"-PT1H40M&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("-PT1H40M")</code><br><b>Saxon-HE</b>: result <code>xs:duration("-PT1H40M")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-PT1H40M")</code></details> |
| CastAs340 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs341 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs342 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs343 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs344 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs345 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs346 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs347 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs348 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs349 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs350 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs351 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs352 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs353 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs354 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs355 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs356 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs357 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs358 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs359 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs360 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs361 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs362 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs363 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-05-31T13:20:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-05-31T13:20:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-05-31T13:20:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-05-31T13:20:00")</code></details> |
| CastAs364 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00")</code></details> |
| CastAs365 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00+14:00&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00+14:00")</code></details> |
| CastAs366 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31")</code></details> |
| CastAs367 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"-1999-05-31+14:00&#92;")", Saxon-JS 2 "xs:date (&#92;"-1999-05-31+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("-1999-05-31+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("-1999-05-31+14:00")</code></details> |
| CastAs368 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05")</code></details> |
| CastAs369 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"-1999-05+14:00&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"-1999-05+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("-1999-05+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("-1999-05+14:00")</code></details> |
| CastAs370 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999")</code></details> |
| CastAs371 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"-1999+14:00&#92;")", Saxon-JS 2 "xs:gYear (&#92;"-1999+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("-1999+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("-1999+14:00")</code></details> |
| CastAs372 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31")</code></details> |
| CastAs373 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31+14:00&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31+14:00")</code></details> |
| CastAs374 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31")</code></details> |
| CastAs375 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31+14:00&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31+14:00")</code></details> |
| CastAs376 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05")</code></details> |
| CastAs377 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05+14:00&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05+14:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05+14:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05+14:00")</code></details> |
| CastAs378 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs379 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs380 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs381 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs382 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs383 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs384 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs385 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs386 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs387 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs388 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs389 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs390 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs391 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs392 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00-05:00&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00-05:00")</code></details> |
| CastAs393 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:02.123&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:02.123&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:02.123")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:02.123")</code></details> |
| CastAs394 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"13:20:00Z&#92;")", Saxon-JS 2 "xs:time (&#92;"13:20:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("13:20:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("13:20:00Z")</code></details> |
| CastAs395 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs396 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs397 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs398 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs399 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs400 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs401 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs402 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs403 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs404 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs405 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs406 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs407 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs408 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs409 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs410 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs411 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs412 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs413 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs414 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs415 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs416 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1999-05-31T00:00:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1999-05-31T00:00:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1999-05-31T00:00:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1999-05-31T00:00:00")</code></details> |
| CastAs417 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs418 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31")</code></details> |
| CastAs419 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"-0012-12-03-05:00&#92;")", Saxon-JS 2 "xs:date (&#92;"-0012-12-03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("-0012-12-03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("-0012-12-03-05:00")</code></details> |
| CastAs420 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1999-05-31Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1999-05-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1999-05-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1999-05-31Z")</code></details> |
| CastAs421 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05")</code></details> |
| CastAs422 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999")</code></details> |
| CastAs423 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"-0012-05:00&#92;")", Saxon-JS 2 "xs:gYear (&#92;"-0012-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("-0012-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("-0012-05:00")</code></details> |
| CastAs424 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999Z&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999Z")</code></details> |
| CastAs425 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31")</code></details> |
| CastAs426 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--12-03-05:00&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--12-03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--12-03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--12-03-05:00")</code></details> |
| CastAs427 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31Z&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31Z")</code></details> |
| CastAs428 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31Z&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31Z")</code></details> |
| CastAs429 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--12-05:00&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--12-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--12-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--12-05:00")</code></details> |
| CastAs430 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05Z&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05Z")</code></details> |
| CastAs431 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs432 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs433 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs434 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs435 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs436 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs437 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs438 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs439 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs440 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs441 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs442 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs443 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs444 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs445 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs446 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs447 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs448 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05")</code></details> |
| CastAs449 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"-0012-12-05:00&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"-0012-12-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("-0012-12-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("-0012-12-05:00")</code></details> |
| CastAs450 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"1999-05Z&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"1999-05Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("1999-05Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("1999-05Z")</code></details> |
| CastAs451 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs452 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs453 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs454 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs455 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs456 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs457 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs458 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs459 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs460 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs461 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs462 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs463 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs464 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs465 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs466 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs467 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs468 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs469 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs470 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs471 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999")</code></details> |
| CastAs472 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"-0012-05:00&#92;")", Saxon-JS 2 "xs:gYear (&#92;"-0012-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("-0012-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("-0012-05:00")</code></details> |
| CastAs473 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"1999Z&#92;")", Saxon-JS 2 "xs:gYear (&#92;"1999Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("1999Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("1999Z")</code></details> |
| CastAs474 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs475 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs476 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs477 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs478 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs479 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs480 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs481 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs482 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs483 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs484 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs485 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs486 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs487 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs488 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs489 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs490 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs491 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs492 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs493 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs494 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs495 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31")</code></details> |
| CastAs496 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--12-03-05:00&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--12-03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--12-03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--12-03-05:00")</code></details> |
| CastAs497 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--05-31Z&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--05-31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--05-31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--05-31Z")</code></details> |
| CastAs498 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs499 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs500 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs501 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs502 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs503 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs504 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs505 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs506 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs507 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs508 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs509 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs510 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs511 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs512 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs513 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs514 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs515 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs516 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs517 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs518 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs519 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31")</code></details> |
| CastAs520 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---03-05:00&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---03-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---03-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---03-05:00")</code></details> |
| CastAs521 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---31Z&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---31Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---31Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---31Z")</code></details> |
| CastAs522 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs523 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs524 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs525 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs526 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs527 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs528 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs529 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs530 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs531 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs532 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs533 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs534 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs535 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs536 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs537 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs538 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs539 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs540 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs541 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs542 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs543 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05")</code></details> |
| CastAs544 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--12-05:00&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--12-05:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--12-05:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--12-05:00")</code></details> |
| CastAs545 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--05Z&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--05Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--05Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--05Z")</code></details> |
| CastAs546 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs547 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs548 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs549 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs550 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs551 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs552 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1&#92;")", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1")</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| CastAs553 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| CastAs554 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| CastAs555 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| CastAs556 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs557 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs558 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs559 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs560 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs561 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs562 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs563 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs564 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs565 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs566 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs567 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs568 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs569 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs570 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs571 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs572 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs573 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs574 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs575 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs576 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs577 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs578 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs579 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs580 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs581 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs582 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs583 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs584 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs585 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs586 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs587 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs588 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs589 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs590 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs591 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs592 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs593 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs594 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs595 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs596 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"01001010&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"01001010&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("01001010")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("01001010")</code></details> |
| CastAs597 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"0FB7&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"0FB7&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("0FB7")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("0FB7")</code></details> |
| CastAs598 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"D34D34D34D34&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"D34D34D34D34&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("D34D34D34D34")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("D34D34D34D34")</code></details> |
| CastAs599 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("D74D35D35D35")</code></details> |
| CastAs600 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"680FB367FD3D&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"680FB367FD3D&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("680FB367FD3D")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("680FB367FD3D")</code></details> |
| CastAs601 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"D0507B&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"D0507B&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("D0507B")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("D0507B")</code></details> |
| CastAs602 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs603 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs604 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs605 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs606 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs607 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs608 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs609 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs610 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs611 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs612 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs613 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs614 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs615 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs616 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs617 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs618 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs619 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs620 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs621 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"10010101&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"10010101&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("10010101")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("10010101")</code></details> |
| CastAs622 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"D7c=&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"D7c=&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("D7c=")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("D7c=")</code></details> |
| CastAs623 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("D74D35D35D35")</code></details> |
| CastAs624 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("D74D35D35D35")</code></details> |
| CastAs625 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs626 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs627 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs628 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs629 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs630 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs631 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs632 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs633 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs634 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs635 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs636 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs637 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs638 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs639 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs640 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs641 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs642 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs643 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs644 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs645 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs646 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs647 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs648 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs649 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs650 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs651 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs652 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs653 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs654 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs655 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs656 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs657 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs658 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs659 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs660 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs661 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs662 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs663 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs664 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs665 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs666 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs667 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs668 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs669 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs670 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs671 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs672 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs673a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs673b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{}ABC", Saxon-JS 2 "xs:QName (&#92;"ABC&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{}ABC</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("ABC")</code></details> |
| CastAs674 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs674a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs675 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs675a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs676 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"9999-12-31T23:59:59.9999999&#92;"", Saxon-JS 2 "&#92;"10000-01-01T00:00:00&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"9999-12-31T23:59:59.9999999"</code><br><b>Saxon-JS 2</b>: result <code>"10000-01-01T00:00:00"</code></details> |
| CastAs677 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "32&#92;n32&#92;n48&#92;n32&#92;n32&#92;n48&#92;n160&#92;n32&#92;n32", Saxon-JS 2 "32 32 48 32 32 48 160 32 32"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>32 32 48 32 32 48 160 32 32</code><br><b>Saxon-JS 2</b>: result <code>32 32 48 32 32 48 160 32 32</code></details> |
| CastAs678 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "48&#92;n32&#92;n48&#92;n160", Saxon-JS 2 "48 32 48 160"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>48 32 48 160</code><br><b>Saxon-JS 2</b>: result <code>48 32 48 160</code></details> |
| CastAs679 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2017-07-19T12:00:00-00:30&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2017-07-19T12:00:00-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2017-07-19T12:00:00-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2017-07-19T12:00:00-00:30")</code></details> |
| CastAs680 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"12:00:00-00:30&#92;")", Saxon-JS 2 "xs:time (&#92;"12:00:00-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("12:00:00-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("12:00:00-00:30")</code></details> |
| CastAs681 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2017-07-19-00:30&#92;")", Saxon-JS 2 "xs:date (&#92;"2017-07-19-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2017-07-19-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2017-07-19-00:30")</code></details> |
| CastAs682 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"2017-00:30&#92;")", Saxon-JS 2 "xs:gYear (&#92;"2017-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("2017-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("2017-00:30")</code></details> |
| CastAs683 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"2017-07-00:30&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"2017-07-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("2017-07-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("2017-07-00:30")</code></details> |
| CastAs684 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--07-00:30&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--07-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--07-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--07-00:30")</code></details> |
| CastAs685 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--07-12-00:30&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--07-12-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--07-12-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--07-12-00:30")</code></details> |
| CastAs686 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---12-00:30&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---12-00:30&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---12-00:30")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---12-00:30")</code></details> |
| CastAs687 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs688 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs689 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs690 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs691 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs692 | ✅ | ✅ | ✅ | ✅ |  |
| CastAs693 | ✅ | ✅ | ✅ | ✅ |  |
| CastAsNamespaceSensitiveType-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAsNamespaceSensitiveType-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastFOCA0001-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "989999999999999971062477677470550235220096190889648004812994130017827049653182301025734968880029237248", Saxon-JS 2 "990000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>989999999999999971062477677470550235220096190889648004812994130017827049653182301025734968880029237248</code><br><b>Saxon-JS 2</b>: result <code>990000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000</code></details> |
| CastFOCA0003-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "989999999999999971062477677470550235220096190889648004812994130017827049653182301025734968880029237248", Saxon-JS 2 "990000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>989999999999999971062477677470550235220096190889648004812994130017827049653182301025734968880029237248</code><br><b>Saxon-JS 2</b>: result <code>990000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000</code></details> |
| K-SeqExprCast-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-3a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-4a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-5a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-7a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-9a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-10a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-11a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-12a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-13a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-42 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: fn).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: fn</details> |
| K-SeqExprCast-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-53 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-54 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-55 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: fn).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: fn</details> |
| K-SeqExprCast-56 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-57 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-58 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-59 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-60 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-61 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-62 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-63 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-64 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-65 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-66 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-67 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-68 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-69 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-70 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-71a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-71b | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{}ncname", Saxon-JS 2 "xs:QName (&#92;"ncname&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{}ncname</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("ncname")</code></details> |
| K-SeqExprCast-72 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-73 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-74 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-75 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-76 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-77 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-78 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-79 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-80 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-81 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "true()", Saxon-JS 2 "false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: result <code>false()</code></details> |
| K-SeqExprCast-82 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-83 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-84 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-85 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-86 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-87 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-88 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-89 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-90 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-91 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-92 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-93 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-94 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-95 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-96 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-97 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-98 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-99 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-100 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-101 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-102 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-103 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-104 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-105 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-106 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-107 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-108 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-109 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-110 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-111 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-112 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-113 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-114 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-115 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-116 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-117 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-118 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-119 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-120 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-121 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-122 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-123 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-124 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-125 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-126 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-127 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-128 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-129 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-130 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-131 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-132 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-133 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-134 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-135 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-136 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-137 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-138 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-139 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-140 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-141 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-142 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-143 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"3B&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"3B&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("3B")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("3B")</code></details> |
| K-SeqExprCast-144 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-145 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-147 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-148 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-149 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-150 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-151 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-152 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-153 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-154 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-155 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-156 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-157 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-158 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-159 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-160 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-161 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-162 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-163 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-164 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-165 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-166 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-167 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-168 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-169 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-170 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-171 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-172 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-173 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-174 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-175 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-176 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-177 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-178 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-179 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-180 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-181 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-182 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-183 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-184 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-185 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-186 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-187 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-188 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-189 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-190 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-191 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-192 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-193 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-194 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-195 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-196 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-197 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-198 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-199 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-200 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-201 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-202 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-203 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-204 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-205 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-206 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-207 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-208 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-209 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-210 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-211 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-213 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-214 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-215 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-216 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-217 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-218 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-219 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-220 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-221 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-222 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-223 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-224 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-225 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-226 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-227 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-228 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-229 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-230 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-231 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-232 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-233 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-234 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-235 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-236 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-237 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-238 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-239 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-240 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-241 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-242 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-243 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-244 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-245 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-246 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-247 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-248 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-249 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-250 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-251 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-252 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-253 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-254 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-255 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-256 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-257 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-258 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-259 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-260 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-261 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-262 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-263 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-264 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-265 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-266 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-267 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-268 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-269 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-270 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-271 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-272 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-273 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-274 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-275 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-276 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-277 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-278 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-279 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-280 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-281 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-282 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-283 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-284 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-285 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-286 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-287 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-288 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-289 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-290 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-291 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-292 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-293 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-294 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-295 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-296 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-297 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-298 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-299 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-300 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-301 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-302 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-303 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-304 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-305 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-306 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-307 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-308 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-309 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-310 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-311 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-312 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-313 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-314 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-315 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-316 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-317 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-318 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-319 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-320 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-321 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-322 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-323 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-324 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-325 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-326 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-327 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-328 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-329 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-330 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-331 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-332 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-333 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-334 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-335 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-336 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-337 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-338 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-339 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-340 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-341 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-342 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-343 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-344 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-345 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-346 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-347 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-348 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-349 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-350 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-351 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-352 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-353 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-354 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-355 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-356 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-357 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-358 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-359 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-360 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-361 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-362 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-363 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-364 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-365 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-366 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-367 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-368 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-369 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-370 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-371 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-372 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-373 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-374 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-375 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-376 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-377 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-378 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-379 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-380 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-381 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-382 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-383 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-384 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-385 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-386 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-387 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-388 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-389 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-390 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-391 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-392 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-393 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-394 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-395 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-396 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-397 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-398 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-399 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-400 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-401 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-402 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-403 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-404 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-405 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-406 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-407 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-408 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-409 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-411 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-412 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-413 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-414 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-415 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-416 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-417 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-418 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-419 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-420 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-421 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-422 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprCast-422a | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-423 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-424 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-425 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-426 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-427 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-428 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-429 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-430 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-431 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-432 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-433 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-434 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-435 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-436 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-437 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-438 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-439 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-440 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-441 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-442 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-443 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-444 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-445 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-446 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-447 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-448 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-449 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-450 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-451 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-452 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-453 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-454 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-455 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-456 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-457 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-458 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-459 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-460 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-461 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-462 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-463 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-464 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-465 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-466 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-467 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-468 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-469 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-470 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-471 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-472 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-473 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-474 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-475 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-476 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-477 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-478 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-479 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-480 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-481 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-482 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-483 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-484 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-485 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-486 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-487 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-488 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-489 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-490 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-491 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-492 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-493 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-494 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-495 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-496 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-497 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-498 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-499 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-500 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-501 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-502 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-503 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-504 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-505 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-506 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-507 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-508 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-509 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-510 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-511 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-512 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-513 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-514 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-515 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-516 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-517 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-518 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-519 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-520 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-521 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-522 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-523 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-524 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-525 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-526 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-527 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-528 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-529 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-530 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-531 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-532 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-533 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-534 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-535 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-536 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-537 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-538 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-539 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-540 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-541 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-542 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-543 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-544 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-545 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-546 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-547 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-548 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-549 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-550 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-551 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-552 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-553 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-554 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-555 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-556 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-557 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-558 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-559 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-560 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-561 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-562 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-563 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-564 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-565 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-566 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-567 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-568 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-569 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-570 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-571 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-572 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-573 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-574 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-575 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-576 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-577 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-578 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-579 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-580 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-581 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-582 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-583 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-584 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-585 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-586 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-587 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-588 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-589 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-590 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-591 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-592 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-593 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-594 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-595 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-596 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-597 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-598 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-599 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-600 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-601 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-602 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-603 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-604 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-605 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-606 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-607 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-608 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-609 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-610 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-611 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-612 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-613 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-614 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-615 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-616 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-617 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-618 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-619 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-620 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-621 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-622 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-623 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-624 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-625 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-626 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-627 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-628 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-629 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-630 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-631 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-632 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-633 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-634 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-635 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-636 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-637 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-638 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-639 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-640 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-641 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-642 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-643 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-644 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-645 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-646 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-647 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-648 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-649 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-650 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-651 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-652 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-653 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-654 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-655 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-656 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-657 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-658 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-659 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-660 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-661 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-662 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-663 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-664 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-665 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-666 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-667 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-668 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-669 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-670 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-671 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-672 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-673 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-674 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-675 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-676 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-677 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-678 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-679 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-680 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-681 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-682 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-683 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-684 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-685 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-686 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-687 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-688 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-689 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-690 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-691 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-692 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-693 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-694 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-695 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-696 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-697 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-698 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-699 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-700 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-701 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-702 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-703 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-704 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-705 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-706 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-707 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-708 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-709 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-710 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-711 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-712 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-713 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-714 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-715 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-716 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-717 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-718 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-719 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-720 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-721 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-722 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-723 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-724 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-725 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-726 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-727 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-728 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-729 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-730 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-731 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-732 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-733 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-734 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-735 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-736 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-737 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-738 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-739 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-740 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-741 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-742 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-743 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-744 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-745 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-746 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-747 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-748 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-749 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-750 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-751 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-752 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-753 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-754 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-755 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-756 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-757 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-758 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-759 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-760 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-761 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-762 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-763 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-764 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-765 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-766 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-767 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-768 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-769 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-770 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-771 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-772 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-773 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-774 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-775 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-776 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-777 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-778 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-779 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-780 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-781 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-782 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-783 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-784 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-785 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-786 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-787 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-788 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-789 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-790 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-791 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-792 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-793 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-794 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-795 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-796 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-797 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-798 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-799 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-800 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-801 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-802 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-803 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-804 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-805 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-806 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-807 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-808 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-809 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-810 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-811 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-812 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-813 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-814 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-815 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-816 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-817 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-818 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-819 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-820 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-821 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-822 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-823 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-824 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-825 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-826 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-827 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-828 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-829 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-830 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-831 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-832 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-833 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-834 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-835 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-836 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-837 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-838 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-839 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-840 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-841 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-842 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-843 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-844 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-845 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-846 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-847 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-848 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-849 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-850 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-851 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-852 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-853 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-854 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-855 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-856 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-857 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-858 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-859 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-860 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-861 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-862 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-863 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-864 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-865 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-866 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-867 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-868 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-869 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-870 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-871 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-872 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-873 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-874 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-875 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-876 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-877 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-878 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-879 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-880 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-881 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-882 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-883 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-884 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-885 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-886 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-887 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-888 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-889 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-890 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-891 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-892 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-893 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-894 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-895 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-896 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-897 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-898 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-899 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-900 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-901 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-902 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-903 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-904 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-905 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-906 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-907 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-908 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-909 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-910 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-911 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-912 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-913 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-914 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-915 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-916 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-917 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-918 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-919 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-920 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-921 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-922 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-923 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-924 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-925 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-926 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-927 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-928 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-929 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-930 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-931 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-932 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-933 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-934 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-935 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-936 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-937 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-938 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-939 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-940 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-941 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-942 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-943 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-944 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-945 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-946 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-947 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-948 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-949 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-950 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-951 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-952 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-953 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-954 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-955 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-956 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-957 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-958 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-959 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-960 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-961 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-962 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-963 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-964 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-965 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-966 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-967 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-968 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-969 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-970 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-971 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-972 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-973 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-974 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-975 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-976 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-977 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-978 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-979 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-980 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-981 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-982 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-983 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-984 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-985 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-986 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-987 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-988 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-989 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-990 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-991 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-992 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-993 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-994 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-995 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-996 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-997 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-998 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-999 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1000 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1001 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1002 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1003 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1004 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1005 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1006 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1007 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1008 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1009 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1010 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1011 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1012 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1013 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1014 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1015 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1016 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1017 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1018 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1019 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1020 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1021 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1022 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1023 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1024 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1025 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1026 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1027 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1028 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1029 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1030 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1031 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1032 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1033 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1034 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1035 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1036 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1037 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1038 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1039 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1040 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1041 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1042 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1043 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1044 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1045 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1046 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1047 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1048 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1049 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1050 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1051 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1052 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1053 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1054 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1055 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1056 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1057 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1058 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1059 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1060 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1061 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1062 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1063 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1064 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1065 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1066 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1067 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1068 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1069 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1070 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1071 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1072 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1073 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1074 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1075 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1076 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1077 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1078 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1079 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1080 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1081 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1082 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1083 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1084 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1085 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1086 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1087 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1088 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1089 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1090 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1091 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1092 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1093 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1094 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1095 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1096 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1097 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1098 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1099 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1100 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1101 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1102 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1103 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1104 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1105 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1106 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1107 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1108 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1109 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1110 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1111 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1112 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1113 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1114 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1115 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1116 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1117 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1118 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1119 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1120 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1121 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1122 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1123 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1124 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1125 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1126 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1127 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1128 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1129 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1130 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1131 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1132 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1133 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1134 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1135 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1136 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1137 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1138 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1139 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1140 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1141 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1142 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1143 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1144 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1145 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1146 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1147 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1148 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1149 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1150 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1151 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1152 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1153 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1154 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1155 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1156 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1157 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1158 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1159 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1160 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1161 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1162 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1163 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1164 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1165 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1166 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1167 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1168 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1169 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1170 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1171 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1172 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1173 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1174 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1175 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1176 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1177 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1178 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1179 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1180 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1181 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1182 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1183 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1184 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1185 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1186 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1187 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1188 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1189 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1190 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1191 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1192 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1193 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1194 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1195 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1196 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1197 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1198 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1199 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1200 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1201 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1202 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1203 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1204 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1205 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1206 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1207 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1208 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1209 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1210 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1211 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1212 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1213 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1214 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1215 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1216 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1217 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1218 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1219 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1220 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1221 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1222 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1223 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1224 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1225 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1226 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1227 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1228 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1229 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1230 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1231 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1232 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1233 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1234 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1235 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1236 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1237 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1238 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1239 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1240 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1241 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1242 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1243 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1244 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1245 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1246 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1247 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1248 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1249 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1250 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1251 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1252 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1253 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1254 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1255 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1256 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1257 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1258 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1259 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1260 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1261 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1262 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1263 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1264 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1265 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1266 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1267 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1268 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1269 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1270 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1271 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1272 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1273 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1274 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1275 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1276 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1277 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1278 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1279 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1280 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1281 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1282 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1283 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1284 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1285 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1286 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1287 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1288 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1289 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1290 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1291 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1292 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1293 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1294 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1295 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1296 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1297 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1298 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1299 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1300 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1301 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1302 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1303 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1304 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1305 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1306 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1307 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1308 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1309 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1310 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1311 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1312 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1313 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1314 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1315 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1316 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1317 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1318 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1319 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1320 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1321 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1322 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1323 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1324 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1325 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1326 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1327 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1328 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1329 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1330 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1331 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1332 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1333 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1334 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1335 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1336 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1337 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1338 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1339 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1340 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1341 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1342 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1343 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1344 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1345 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1346 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1347 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1348 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1349 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1350 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1351 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1352 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1353 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1354 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1355 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1356 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1357 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1358 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1359 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1360 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1361 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1362 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1363 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1364 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1365 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1366 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1367 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1368 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1369 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1370 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1371 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1372 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1373 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1374 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1375 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1376 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1377 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1378 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1379 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1380 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1381 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1382 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1383 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1384 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1385 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1386 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1387 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1388 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1389 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1390 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1391 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1392 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1393 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1394 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1395 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1396 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1397 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1398 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1399 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1400 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1401 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1402 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1403 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1404 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1405 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1406 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1407 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1408 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1409 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1410 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1411 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1412 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1413 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1414 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1415 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1416 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1417 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1418 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1419 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1420 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1421 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1422 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1423 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1424 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1425 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1426 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1427 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1428 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1429 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1430 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1431 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1432 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1433 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1434 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1435 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1436 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1437 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1438 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1439 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1440 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1441 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1442 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1443 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1444 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1445 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1446 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1447 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1448 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1449 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1450 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1451 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1452 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1453 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1454 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1455 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1456 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1457 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1458 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1459 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1460 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1461 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1462 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1463 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1464 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1465 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1466 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1467 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1468 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1469 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1470 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1471 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1472 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1473 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1474 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1475 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1476 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1477 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1478 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1479 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1480 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1481 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1482 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1483 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1484 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1485 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1486 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1487 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1488 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1489 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1490 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprCast-1491 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-1 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: myPrefix).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true()</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: myPrefix</details> |
| K2-SeqExprCast-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-12 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-13 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-14 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-16 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-17 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-18 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-19 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-20 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-21 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-22 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-23 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-24 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-25 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-26 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-27 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-28 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-29 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-30 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-31 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-32 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-33 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-34 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-35 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-36 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-37 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-38 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-39 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-40 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-41 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-42 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-43 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-44 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-45 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-46 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-47 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-48 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-49 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-50 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-51 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-52 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-53 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-54 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-55 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-56 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-57 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-58 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-59 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-60 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-61 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-62 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-63 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-64 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-65 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-66 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-67 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-68 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-69 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-70 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-71 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-72 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-73 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-74 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-75 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-76 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-77 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-78 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-79 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-80 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-81 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-82 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-83 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-84 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-85 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-86 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-87 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-88 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-89 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-90 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-91 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-92 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-93 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-94 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-95 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-96 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-97 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-98 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-99 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-100 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-101 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-102 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-103 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-104 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-105 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-106 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-107 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-108 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-109 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-110 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-111 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-112 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-113 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-114 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-115 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-116 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-117 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-118 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-119 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-120 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-121 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-122 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-123 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-124 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-125 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-126 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-127 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-128 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-129 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-130 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-131 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-132 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-133 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-134 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-135 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-136 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-137 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-138 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-139 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-140 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-141 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-142 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-143 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-144 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-145 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-146 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-147 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-148 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-149 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-150 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-151 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-152 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-153 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-154 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-155 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-156 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-157 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-158 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-159 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-160 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-161 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-162 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-163 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-164 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-165 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-166 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-167 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-168 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-169 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-170 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-171 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-172 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-173 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-174 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-175 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-176 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-177 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-178 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-179 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-180 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-181 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-182 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-183 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-184 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-185 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-186 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-187 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-188 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-189 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-190 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-191 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-192 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-193 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-194 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-195 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-196 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-197 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-198 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-199 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-200 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-201 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"http://example.com/defelementns&#92;"", Saxon-JS 2 "&#92;"&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"http://example.com/defelementns"</code><br><b>Saxon-JS 2</b>: result <code>""</code></details> |
| K2-SeqExprCast-202 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-203 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-204 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-205 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-206 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-207 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-208 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-209 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-210 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid URI: http://www.example.com/file%GF.html).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>"http://www.example.com/file%GF.html"</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| K2-SeqExprCast-211 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-212 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-213 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "5.2e1", Saxon-JS 2 "52"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5.2e1</code><br><b>Saxon-JS 2</b>: result <code>52</code></details> |
| K2-SeqExprCast-214 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-1.87391441e9", Saxon-JS 2 "-1.87391441E9"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-1.87391441e9</code><br><b>Saxon-JS 2</b>: result <code>-1.87391441E9</code></details> |
| K2-SeqExprCast-215 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-216 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-217 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-218 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-219 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-220 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-221 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"NaN&#92;")", Saxon-JS 2 "NaN"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("NaN")</code><br><b>Saxon-JS 2</b>: result <code>NaN</code></details> |
| K2-SeqExprCast-222 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-223 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"INF&#92;")", Saxon-JS 2 "INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("INF")</code><br><b>Saxon-JS 2</b>: result <code>INF</code></details> |
| K2-SeqExprCast-224 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-225 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-226 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-227 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-228 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-229 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-230 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-231 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Cannot convert string "+INF" to double).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>INF</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| K2-SeqExprCast-231a | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-232 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Cannot convert string to float: +INF).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async)</b>: result <code>xs:float("INF")</code><br><b>Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: result <code>INF</code></details> |
| K2-SeqExprCast-232a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"INF&#92;")", Saxon-JS 2 "INF"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("INF")</code><br><b>Saxon-JS 2</b>: result <code>INF</code></details> |
| K2-SeqExprCast-233 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-234 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-235 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-236 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-237 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-238 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-239 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-240 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-241 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-242 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-243 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-244 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-245 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-246 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-247 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-248 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-249 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-250 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-251 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-252 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-253 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-254 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-255 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-256 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-257 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-258 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-259 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-260 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-261 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-262 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-263 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-264 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-265 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-266 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-267 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-268 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-269 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-270 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-271 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-272 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-273 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-274 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-275 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-276 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-277 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-278 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-279 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-280 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-281 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-282 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-283 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-284 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-285 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-286 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-287 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-288 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-289 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-290 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-291 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-292 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-293 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-294 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-295 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-296 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-297 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-298 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-299 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-300 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-301 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-302 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-303 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-304 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-305 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-306 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-307 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-308 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-309 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-310 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-311 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-312 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-313 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-314 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-315 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-316 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-317 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-318 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-319 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-320 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-321 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-322 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-323 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-324 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-325 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-326 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-327 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-328 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-329 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-330 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-331 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-332 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-333 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-334 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-335 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-336 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-3.0e0", Saxon-JS 2 "-3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-3.0e0</code><br><b>Saxon-JS 2</b>: result <code>-3</code></details> |
| K2-SeqExprCast-337 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-338 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-SeqExprCast-339 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-340 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-341 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-342 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-343 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-344 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.0e0", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.0e0</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-345 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-346 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-347 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-348 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-3&#92;")", Saxon-JS 2 "-3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-3")</code><br><b>Saxon-JS 2</b>: result <code>-3</code></details> |
| K2-SeqExprCast-349 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-350 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"0&#92;")", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("0")</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-SeqExprCast-351 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-352 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-353 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-354 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-355 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-356 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"3&#92;")", Saxon-JS 2 "3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("3")</code><br><b>Saxon-JS 2</b>: result <code>3</code></details> |
| K2-SeqExprCast-357 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-358 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-359 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-360 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-361 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-362 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-363 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-364 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-365 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-366 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-367 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-368 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-369 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-370 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-371 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-372 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-373 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-374 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-375 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-376 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-377 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-378 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-379 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-380 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-381 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-382 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-383 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-384 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-385 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-386 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-387 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-388 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-389 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-390 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-391 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-392 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-393 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-394 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-395 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-396 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-397 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-398 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-399 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-400 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-401 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-402 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-403 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-404 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-405 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-406 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-407 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-408 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-409 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-410 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-411 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-412 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-413 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-414 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-415 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-416 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-417 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-418 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-419 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-420 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-421 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-422 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid URI: %gg).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>"%gg"</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| K2-SeqExprCast-423 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid URI: :/cut.jpg).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>":/cut.jpg"</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| K2-SeqExprCast-424 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid URI: :/images/cut.png).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>":/images/cut.png"</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| K2-SeqExprCast-425 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-426 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-427 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-428 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-429 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-430 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-431 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-432 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-433 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-434 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-435 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-436 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-437 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-438 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-439 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-440 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-441 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-442 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-443 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-444 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-445 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-446 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-447 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-448 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-449 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-450 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-451 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-452 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-453 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-454 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-455 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-456 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-457 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-458 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-459 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-460 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-461 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-462 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-463 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-464 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-465 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-466 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-467 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-468 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-469 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-470 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-471 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-472 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-473 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-474 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-475 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-476 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-477 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"0040&#92;")", Saxon-JS 2 "xs:gYear (&#92;"0040&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("0040")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("0040")</code></details> |
| K2-SeqExprCast-478 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"0040-01&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"0040-01&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("0040-01")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("0040-01")</code></details> |
| K2-SeqExprCast-479 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprCast-480 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "ime(&#92;"23:02:12Z&#92;")&#92;nxs:duration(&#92;"P1Y&#92;")&#92;nxs:dayTimeDuration(&#92;"PT1S&#92;")&#92;nxs:yearMonthDuration(&#92;"P1M&#92;")&#92;nxs:float(&#92;"3000&#92;")&#92;n4.0e4&#92;n2&#92;n16&#92;n0&#92;n-4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11&#92;n12&#92;n13&#92;n14&#92;nxs:gYearMon", Saxon-HE "ime(&#92;"23:02:12Z&#92;")&#92;nxs:duration(&#92;"P1Y&#92;")&#92;nxs:duration(&#92;"PT1S&#92;")&#92;nxs:duration(&#92;"P1M&#92;")&#92;nxs:float(&#92;"3000&#92;")&#92;n4.0e4&#92;n2&#92;n16&#92;n0&#92;n-4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11&#92;n12&#92;n13&#92;n14&#92;nxs:gYearMonth(&#92;"1976-02Z&#92;")&#92;nx"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"xs:untypedAtomic" xs:dateTime("2002-10-10T23:02:12Z") xs:date("2002-10-10Z") xs:time("23:02:12Z") xs:duration("P1Y") xs:dayTimeDuration("PT1S") xs:yearMonthDuration("P1M") xs:float("3000") 4.0e4 2 16 0 -4 5 6 7 8 9 10 11 12 13 14 xs:gYearMonth("1976-02Z") xs:gYear("2005-12:00") xs:gMonthDay("--12-2…</code><br><b>Saxon-HE</b>: result <code>"xs:untypedAtomic" xs:dateTime("2002-10-10T23:02:12Z") xs:date("2002-10-10Z") xs:time("23:02:12Z") xs:duration("P1Y") xs:duration("PT1S") xs:duration("P1M") xs:float("3000") 4.0e4 2 16 0 -4 5 6 7 8 9 10 11 12 13 14 xs:gYearMonth("1976-02Z") xs:gYear("2005-12:00") xs:gMonthDay("--12-25-14:00") xs:gDa…</code><br><b>Saxon-JS 2</b>: result <code>"xs:untypedAtomic" xs:dateTime ("2002-10-10T23:02:12Z") xs:date ("2002-10-10Z") xs:time ("23:02:12Z") xs:duration ("P1Y") xs:dayTimeDuration ("PT1S") xs:yearMonthDuration ("P1M") 3000 40000 2 16 0 -4 5 6 7 8 9 10 11 12 13 14 xs:gYearMonth ("1976-02Z") xs:gYear ("2005-12:00") xs:gMonthDay ("--12-25-1…</code></details> |
| K2-SeqExprCast-481 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-482 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-483 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-484 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-485 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-486 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-487 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-488 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-489 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-490 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-491 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-492 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-493 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-494 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-495 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-496 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-497 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-498 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-499 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-500 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-501 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-502 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-503 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-504 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-505 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid URI: :/).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>":/"</code><br><b>Saxon-HE</b>: error FORG0001</details> |
| K2-SeqExprCast-506 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-507 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-508 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-509 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-510 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-511 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-512 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-513 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-514 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-515 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-516 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-517 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-518 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-519 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-520 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-521 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-522 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-523 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprCast-524 | ✅ | ✅ | ✅ | ✅ |  |

## prod-CastExpr.derived

exemplar: 148 ✅ · 0 ❌ · 3 ⚪<br>exemplar (async): 148 ✅ · 0 ❌ · 3 ⚪<br>Saxon-HE: 151 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 148 ✅ · 0 ❌ · 3 ⚪

155 tests, 38 with outputs that differ, and 4 disputed.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| cast-derived-1 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-2 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-3 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-4 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-5 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-6 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-7 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-8 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-9 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-10 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-11 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-12 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-13 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-14 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-15 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-16 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-17 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-18 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-19 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-20 | ✅ | ✅ | ✅ | ✅ |  |
| cast-derived-21 | ✅ | ✅ | ✅ | ✅ |  |
| cast-to-parent-1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-10&#92;")", Saxon-JS 2 "-10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-10")</code><br><b>Saxon-JS 2</b>: result <code>-10</code></details> |
| cast-to-parent-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"-10&#92;")", Saxon-JS 2 "-10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("-10")</code><br><b>Saxon-JS 2</b>: result <code>-10</code></details> |
| cast-to-parent-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-11 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-13 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"10&#92;")", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("10")</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| cast-to-parent-15 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| cast-to-parent-16 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| cast-to-parent-17 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| cast-to-parent-18 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| cast-to-parent-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| cast-to-parent-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| cast-to-parent-21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e3", Saxon-JS 2 "1000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e3</code><br><b>Saxon-JS 2</b>: result <code>1000</code></details> |
| cast-within-1 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-2 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-3 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-4 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-5 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-6 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-7 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-8 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-9 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-10 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-11 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-12 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-13 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-14 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-15 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-16 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-17 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-18 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-19 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-20 | ✅ | ✅ | ✅ | ✅ |  |
| cast-within-21 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-derived-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-cast-byte-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-byte-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-byte-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-byte-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-date-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-date-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-dateTime-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-dateTime-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-dayTimeDuration-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FODT0002 (FODT0002: A duration of 11768614336404564651 days is out of range at line 1, column 1). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FODT0002<br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("P11768614336404564000DT20H13M10.016S")</code></details> |
| cbcl-cast-dayTimeDuration-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error FODT0002 (FODT0002: A duration of -11768614336404564651 days is out of range at line 1, column 1). Saxon-JS 2: result.<br><b>exemplar, exemplar (async), Saxon-HE</b>: error FODT0002<br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("-P11768614336404564000DT20H13M10.016S")</code></details> |
| cbcl-cast-decimal-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1797693134862315708145274237317043567980705675258449965989174768031572607800285387605895586327668781715404589535143824642343213268894641827684675467035375169860", Saxon-JS 2 "1797693134862315700000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>179769313486231570814527423731704356798070567525844996598917476803157260780028538760589558632766878171540458953514382464234321326889464182768467546703537516986049910576551282076245490090389328944075868508455133942304583236903222948165808559332123348274797826204144723168738177180919299881250404026184…</code><br><b>Saxon-JS 2</b>: result <code>179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000…</code></details> |
| cbcl-cast-decimal-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-179769313486231570814527423731704356798070567525844996598917476803157260780028538760589558632766878171540458953514382464234321326889464182768467546703537516986", Saxon-JS 2 "-179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-17976931348623157081452742373170435679807056752584499659891747680315726078002853876058955863276687817154045895351438246423432132688946418276846754670353751698604991057655128207624549009038932894407586850845513394230458323690322294816580855933212334827479782620414472316873817718091929988125040402618…</code><br><b>Saxon-JS 2</b>: result <code>-17976931348623157000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000…</code></details> |
| cbcl-cast-decimal-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "340282306073709652508363335590014353408", Saxon-JS 2 "340282306073709650000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>340282306073709652508363335590014353408</code><br><b>Saxon-JS 2</b>: result <code>340282306073709650000000000000000000000</code></details> |
| cbcl-cast-decimal-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-340282306073709652508363335590014353408", Saxon-JS 2 "-340282306073709650000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-340282306073709652508363335590014353408</code><br><b>Saxon-JS 2</b>: result <code>-340282306073709650000000000000000000000</code></details> |
| cbcl-cast-duration-001 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-cast-duration-002 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-cast-entity-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-entity-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-id-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-id-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-idref-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-idref-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-int-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-int-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-int-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-int-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-integer-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1797693134862315708145274237317043567980705675258449965989174768031572607800285387605895586327668781715404589535143824642343213268894641827684675467035375169860", Saxon-JS 2 "1797693134862315700000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>179769313486231570814527423731704356798070567525844996598917476803157260780028538760589558632766878171540458953514382464234321326889464182768467546703537516986049910576551282076245490090389328944075868508455133942304583236903222948165808559332123348274797826204144723168738177180919299881250404026184…</code><br><b>Saxon-JS 2</b>: result <code>179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000…</code></details> |
| cbcl-cast-integer-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-179769313486231570814527423731704356798070567525844996598917476803157260780028538760589558632766878171540458953514382464234321326889464182768467546703537516986", Saxon-JS 2 "-179769313486231570000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-17976931348623157081452742373170435679807056752584499659891747680315726078002853876058955863276687817154045895351438246423432132688946418276846754670353751698604991057655128207624549009038932894407586850845513394230458323690322294816580855933212334827479782620414472316873817718091929988125040402618…</code><br><b>Saxon-JS 2</b>: result <code>-17976931348623157000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000…</code></details> |
| cbcl-cast-integer-003 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "340282306073709652508363335590014353408", Saxon-JS 2 "340282306073709650000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>340282306073709652508363335590014353408</code><br><b>Saxon-JS 2</b>: result <code>340282306073709650000000000000000000000</code></details> |
| cbcl-cast-integer-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-340282306073709652508363335590014353408", Saxon-JS 2 "-340282306073709650000000000000000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-340282306073709652508363335590014353408</code><br><b>Saxon-JS 2</b>: result <code>-340282306073709650000000000000000000000</code></details> |
| cbcl-cast-language-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-long-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-long-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-long-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-long-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-name-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-name-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-ncname-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-ncname-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-negativeInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-negativeInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-nmtoken-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-cast-nmtoken-001b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-nmtoken-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-nonNegativeInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-nonNegativeInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-nonPositiveInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-nonPositiveInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-normalizedString-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-cast-normalizedString-001b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-positiveInteger-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-positiveInteger-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-short-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-short-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-short-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-short-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-token-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-cast-token-001b | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedByte-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedByte-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedByte-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedByte-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedInt-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedInt-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedInt-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedInt-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedLong-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedLong-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedLong-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedLong-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedShort-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedShort-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedShort-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedShort-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-yearMonthDuration-001 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-cast-yearMonthDuration-002 | ⚠️ | ⚠️ | ⚠️ | ⚠️ | <b>Disputed:</b> Requires a duration of 768614336404564651 years to overflow, but that happens only in a processor that limits its digits. One without a limit must accept the value. Functions and Operators 3.1 §19.2: "In casting to a duration value, if the value is too large or too small to be represented by the implementation, a dynamic error &#91;err:FODT0002&#93; is raised." |
| cbcl-cast-date-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-date-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: "18446744073709551616-QQ-15" is not a valid xs:date at line 1, column 1). Saxon-HE: error FODT0001 (Invalid date "18446744073709551616-QQ-15" (Year is outside the range that Saxon can handle)).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FORG0001<br><b>Saxon-HE</b>: error FODT0001</details> |
| cbcl-cast-dateTime-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-dateTime-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FORG0001 (FORG0001: "18446744073709551616-QQ-15T16:15:00" is not a valid xs:dateTime at line 1, column 1). Saxon-HE: error FODT0001 (Invalid dateTime value "18446744073709551616-QQ-15T16:..." (Year is outside the range that Saxon can handle)).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FORG0001<br><b>Saxon-HE</b>: error FODT0001</details> |
| cbcl-cast-nonNegativeInteger-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-nonPositiveInteger-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedByte-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedInt-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedLong-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-unsignedShort-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-gYear-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-gYearMonth-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-gYearMonth-002 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-cast-gYear-002 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid date "0000-01-01" (Year zero is not allowed)).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async)</b>: result <code>xs:gYear("0000")</code><br><b>Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: result <code>xs:gYear ("0000")</code></details> |
| cbcl-cast-gYear-003 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid date "-0000-01-01" (Year zero is not allowed)).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async)</b>: result <code>xs:gYear("0000")</code><br><b>Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: result <code>xs:gYear ("0000")</code></details> |
| cbcl-cast-gYear-003a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"0000&#92;")", Saxon-JS 2 "xs:gYear (&#92;"0000&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("0000")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("0000")</code></details> |
| cbcl-cast-gYearMonth-003 | ⚪ | ⚪ | ✅ | ⚪ | <details><summary>≠ outputs differ (unsupported)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0001 (Invalid date "0000-05-01" (Year zero is not allowed)).<br><b>Status: unsupported</b> (the test needs a feature exemplar does not claim): needs xsd-version:1.0<br><b>exemplar, exemplar (async)</b>: result <code>xs:gYearMonth("0000-05")</code><br><b>Saxon-HE</b>: error FORG0001<br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("0000-05")</code></details> |
| cbcl-cast-gYearMonth-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"0000-05&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"0000-05&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("0000-05")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("0000-05")</code></details> |
| cbcl-case-anyUri-001 | ✅ | ✅ | ✅ | ✅ |  |

## prod-CastExpr.schema

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

130 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| qname-cast-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qname-cast-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qname-cast-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qname-cast-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| notation-cast-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| notation-cast-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| casthcds42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| user-defined-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-5a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-UnionType-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CastAs-ListType-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-Comment

exemplar: 27 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 27 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 27 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 27 ✅ · 0 ❌ · 0 ⚪

45 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| XQueryComment001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment002 | ✅ | ✅ | ✅ | ✅ |  |
| XQueryComment003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment009 | ✅ | ✅ | ✅ | ✅ |  |
| XQueryComment010 | ✅ | ✅ | ✅ | ✅ |  |
| XQueryComment011 | ✅ | ✅ | ✅ | ✅ |  |
| XQueryComment012 | ✅ | ✅ | ✅ | ✅ |  |
| XQueryComment013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4", Saxon-JS 2 "1 2 3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4</code></details> |
| XQueryComment014 | ✅ | ✅ | ✅ | ✅ |  |
| XQueryComment015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| XQueryComment020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-XQueryComment-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-XQueryComment-20 | ✅ | ✅ | ✅ | ✅ |  |
| K2-XQueryComment-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-XQueryComment-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-XQueryComment-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-XQueryComment-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-XQueryComment-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CompAttrConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

132 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-compattr-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-name-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-name-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-name-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-compname-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-doc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-data-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-id-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-id-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constattrerr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConAttr-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-attr-bad-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-attr-bad-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-attr-bad-name-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-attr-bad-name-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-attr-bad-name-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-attr-bad-name-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-attr-bad-name-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compattr-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-entities-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-entities-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-entities-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-entities-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-entities-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-entities-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-entities-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-error-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-error-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-error-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-error-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-error-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-error-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compattr-eqname-error-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CompDocConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

59 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-docnode-adjtext-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-adjtext-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-adjtext-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nested-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nested-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nested-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nested-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nodeid-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nodeid-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nodeid-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-nodeid-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-constrmod-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-constrmod-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-constrmod-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-constrmod-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-doc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-data-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-attr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-attr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-docnode-attr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConDocNode-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CompCommentConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

29 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-compcomment-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-enclexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-doc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-data-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-nested-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-nested-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-nested-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-dash-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-dash-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-dash-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-dash-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-doubledash-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-doubledash-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-doubledash-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-doubledash-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compcomment-doubledash-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConComment-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConComment-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConComment-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConComment-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConComment-4a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConComment-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compcomment-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-compcomment-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CompElemConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

96 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-compelem-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-compname-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-name-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-adjtext-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-adjtext-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-adjtext-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-nested-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-nested-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-nodeid-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-nodeid-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-nodeid-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-nodeid-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-nodeid-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-constrmod-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-constrmod-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-constrmod-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-constrmod-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-baseuri-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-baseuri-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-baseuri-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-doc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-data-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-attr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-attr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-attr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-attr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConElem-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-elem-bad-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-elem-bad-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-elem-bad-name-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-elem-bad-name-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-elem-bad-name-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| comp-elem-bad-name-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-entities-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-entities-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-entities-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-entities-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-entities-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-entities-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-entities-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-error-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-error-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-error-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-error-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-error-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-error-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-eqname-error-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CompNamespaceConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

44 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| nscons-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-036 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-038 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-039 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-040 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-042 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-043 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nscons-044 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CompPIConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

57 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-comppi-name-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-name-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-compname-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-doc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-data-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-enclexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-namexml-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-namexml-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-namexml-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-namexml-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-invalid-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-invalid-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-invalid-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-space-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-space-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-space-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-space-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-empty-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comppi-empty-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ComputeConPI-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-comppi-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-constr-comppi-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CompTextConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

39 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-text-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-enclexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-doc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-data-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-count-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-count-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-count-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-count-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-count-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-count-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-adjtext-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-adjtext-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-nested-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-nested-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-text-nested-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-5a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConText-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ConstructionDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

26 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| constprolog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| constprolog-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ConstructionProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ConstructionProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ConstructionProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ConstructionProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConstructionProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ConstructionDecl.schema

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

4 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-compelem-constrmod-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-constrmod-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-constrmod-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-compelem-constrmod-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ContextItemDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

44 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| contextDecl-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-036 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-038 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-039 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-040 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-042 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-043 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-044 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-045 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-046 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-047 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-048 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-049 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-050 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-051 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-052 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-053 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-054 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-055 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-056 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-057 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-058 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-059 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-060 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| contextDecl-061 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ContextItemExpr

exemplar: 43 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 43 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 43 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 43 ✅ · 0 ❌ · 0 ⚪

45 tests, 27 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| externalcontextitem-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| externalcontextitem-2 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-3 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-4 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"40&#92;")", Saxon-JS 2 "40"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("40")</code><br><b>Saxon-JS 2</b>: result <code>40</code></details> |
| externalcontextitem-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "4.0e1", Saxon-JS 2 "40"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4.0e1</code><br><b>Saxon-JS 2</b>: result <code>40</code></details> |
| externalcontextitem-7 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-8 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-9 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "8.0e1", Saxon-JS 2 "80"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>8.0e1</code><br><b>Saxon-JS 2</b>: result <code>80</code></details> |
| externalcontextitem-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "8.0e1", Saxon-JS 2 "80"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>8.0e1</code><br><b>Saxon-JS 2</b>: result <code>80</code></details> |
| externalcontextitem-11 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| externalcontextitem-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.6e3", Saxon-JS 2 "1600"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.6e3</code><br><b>Saxon-JS 2</b>: result <code>1600</code></details> |
| externalcontextitem-13 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| externalcontextitem-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| externalcontextitem-15 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-16 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-17 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-18 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "4.0e1", Saxon-JS 2 "40"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4.0e1</code><br><b>Saxon-JS 2</b>: result <code>40</code></details> |
| externalcontextitem-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "2.2e1", Saxon-JS 2 "22"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2.2e1</code><br><b>Saxon-JS 2</b>: result <code>22</code></details> |
| externalcontextitem-21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "4.1e1", Saxon-JS 2 "41"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4.1e1</code><br><b>Saxon-JS 2</b>: result <code>41</code></details> |
| externalcontextitem-22 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-23 | ✅ | ✅ | ✅ | ✅ |  |
| externalcontextitem-24 | ✅ | ✅ | ✅ | ✅ |  |
| internalcontextitem-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| internalcontextitem-2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"A&#92;"&#92;n&#92;"B&#92;"&#92;n&#92;"C&#92;"", Saxon-JS 2 "&#92;"A&#92;" &#92;"B&#92;" &#92;"C&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"A" "B" "C"</code><br><b>Saxon-JS 2</b>: result <code>"A" "B" "C"</code></details> |
| internalcontextitem-3 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| internalcontextitem-4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| internalcontextitem-5 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| internalcontextitem-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| internalcontextitem-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()", Saxon-JS 2 "true() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true()</code></details> |
| internalcontextitem-8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "false()&#92;nfalse()", Saxon-JS 2 "false() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false() false()</code><br><b>Saxon-JS 2</b>: result <code>false() false()</code></details> |
| internalcontextitem-9 | ✅ | ✅ | ✅ | ✅ |  |
| internalcontextitem-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| internalcontextitem-11 | ✅ | ✅ | ✅ | ✅ |  |
| internalcontextitem-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n4&#92;n5", Saxon-JS 2 "3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 4 5</code><br><b>Saxon-JS 2</b>: result <code>3 4 5</code></details> |
| internalcontextitem-13 | ✅ | ✅ | ✅ | ✅ |  |
| internalcontextitem-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n14", Saxon-JS 2 "10 14"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 14</code><br><b>Saxon-JS 2</b>: result <code>10 14</code></details> |
| internalcontextitem-15 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n14", Saxon-JS 2 "10 14"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 14</code><br><b>Saxon-JS 2</b>: result <code>10 14</code></details> |
| internalcontextitem-16 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()", Saxon-JS 2 "true() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true()</code></details> |
| internalcontextitem-17 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;ntrue()", Saxon-JS 2 "true() true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() true()</code><br><b>Saxon-JS 2</b>: result <code>true() true()</code></details> |
| internalcontextitem-18 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ABC&#92;"&#92;n&#92;"DEF&#92;"", Saxon-JS 2 "&#92;"ABC&#92;" &#92;"DEF&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ABC" "DEF"</code><br><b>Saxon-JS 2</b>: result <code>"ABC" "DEF"</code></details> |
| internalcontextitem-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3", Saxon-JS 2 "2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3</code><br><b>Saxon-JS 2</b>: result <code>2 3</code></details> |
| internalcontextitem-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3", Saxon-JS 2 "2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3</code><br><b>Saxon-JS 2</b>: result <code>2 3</code></details> |
| internalcontextitem-21 | ✅ | ✅ | ✅ | ✅ |  |

## prod-CopyNamespacesDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

36 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| copynamespace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| copynamespace-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CopyNamespacesProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CopyNamespacesProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CopyNamespacesProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CopyNamespacesProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CopyNamespacesProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CopyNamespacesProlog-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CountClause

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

13 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| count-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-901 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-902 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| count-903 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-CurlyArrayConstructor

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 2 ✅ · 0 ❌ · 0 ⚪

5 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| CurlyArray-002 | ✅ | ✅ | ✅ | ✅ |  |
| CurlyArray-004 | ✅ | ✅ | ✅ | ✅ |  |
| CurlyArray-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CurlyArray-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CurlyArray-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DecimalFormatDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

41 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| decimal-format-01 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-02 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-03 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-04 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-05 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-06 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-07 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-09 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-901err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-902err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-903err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-904err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-905err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-906err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-907err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-908err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-909err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-910err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-911err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| decimal-format-912err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DefaultCollationDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

12 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| defaultcolldecl-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultcolldecl-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultcolldecl-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultcolldecl-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultcolldecl-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultcolldecl-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CollationProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CollationProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CollationProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CollationProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-CollationProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CollationProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DefaultNamespaceDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

60 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| default&#95;namespace-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| default&#95;namespace-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| defaultnamespacedeclerr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultNamespaceProlog-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-12a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultNamespaceProlog-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DirAttributeList

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

136 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-attr-syntax-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-syntax-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nsdecl-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nsdecl-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nspre-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nspre-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nsprein-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nsprein-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nsprein-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-nsprein-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-distnames-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-distnames-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-distnames-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-distnames-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-content-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-content-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-content-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-content-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-content-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-ws-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-ws-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-ws-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-ws-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-ws-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-entref-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-entref-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-charref-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-enclexpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-id-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-attr-id-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-4a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-6a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-69 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-70 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-71 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-72 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-73 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-74 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-75 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemAttr-76 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| DirectConElemAttr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| DirectConElemAttr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DirectConstructor

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 2 ✅ · 0 ❌ · 0 ⚪

91 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-pi-content-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-content-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-content-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-content-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-content-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-content-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-content-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-content-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-target-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-target-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-target-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-pi-target-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-comment-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-55 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DirectConOther-56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-57 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DirectConOther-58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-69 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-70 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConOther-71 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DirElemConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

71 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-elem-empty-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-empty-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-empty-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-empty-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-empty-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-matchtag-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-matchtag-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-matchtag-2a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-curlybr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-curlybr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-curlybr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-curlybr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-curlybr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-elem-curlybr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-53a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElem-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-directconelem-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-directconelem-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DirElemContent

exemplar: 4 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 4 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 4 ✅ · 0 ❌ · 0 ⚪

135 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-cont-invalid-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-invalid-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-invalid-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-invalid-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-eol-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-eol-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-eol-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-eol-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-entref-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-entref-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-entref-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-entref-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-entref-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-charref-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-charref-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-cdata-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-text-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-text-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nested-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nested-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nested-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nested-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-enclexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nested-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nodeid-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nodeid-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nodeid-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nodeid-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nodeid-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-constrmod-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-nsmode-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-uripres-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-adjtext-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-adjtext-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-adjtext-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-adjtext-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-doc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-baseuri-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-baseuri-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-baseuri-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-parent-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-attr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-string-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-data-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-document-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-document-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-document-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-document-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-cont-document-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DirectConElemContent-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DirectConElemContent-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DirectConElemContent-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-DirectConElemContent-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-26a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-26b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-35a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-35b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemContent-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-ns-fixup-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ElemContentArray-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ElemContentArray-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DirElemContent.namespace

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

133 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-namespace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-namespace-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-69 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-70 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-71 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-72 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-73 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-74 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-75 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-76 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-77 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-78 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemNamespace-79 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| DirectConElemNamespace-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| DirectConElemNamespace-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| DirectConElemNamespace-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| DirectConElemNamespace-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-inscope-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ConInScopeNamespace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-DirElemContent.whitespace

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

83 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Constr-ws-tag-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-tag-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-enclexpr-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-nobound-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-nobound-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-nobound-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-nobound-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-nobound-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-nobound-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-genchref-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-genchref-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-genchref-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-genchref-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-gencdata-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-gencdata-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-adjchref-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-adjchref-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-adjchref-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-adjcdata-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-adjcdata-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-adjcdata-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-genenclexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-genenclexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-genenclexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-xmlspace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Constr-ws-xmlspace-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DirectConElemWhitespace-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-EmptyOrderDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

32 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| emptyorderdecl-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| emptyorderdecl-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-EmptyOrderProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-EmptyOrderProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-EmptyOrderProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-EQName

exemplar: 28 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 28 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 27 ✅ · 1 ❌ · 0 ⚪

49 tests, 10 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| eqname-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-014 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11", Saxon-JS 2 "2 3 4 5 6 7 8 9 10 11"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3 4 5 6 7 8 9 10 11</code><br><b>Saxon-JS 2</b>: result <code>2 3 4 5 6 7 8 9 10 11</code></details> |
| eqname-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"http://www.w3.org/XML/1998/namespace&#92;"&#92;n&#92;"http://www.example.com/AuctionWatch&#92;"&#92;n&#92;"http://www.w3.org/1999/xlink&#92;"&#92;n&#92;"http://www.example.com/auctioneers#anyzone&#92;"&#92;n&#92;"http:/", Saxon-HE "&#92;"http://www.example.com/auctioneers#anyzone&#92;"&#92;n&#92;"http://www.example.com/auctioneers#eachbay&#92;"&#92;n&#92;"http://www.example.com/AuctionWatch&#92;"&#92;n&#92;"http://www.w3.org/1999/xlink&#92;"&#92;n&#92;""<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"http://www.w3.org/XML/1998/namespace" "http://www.example.com/AuctionWatch" "http://www.w3.org/1999/xlink" "http://www.example.com/auctioneers#anyzone" "http://www.example.com/auctioneers#eachbay" "http://www.example.com/auctioneers#yabadoo"</code><br><b>Saxon-HE</b>: result <code>"http://www.example.com/auctioneers#anyzone" "http://www.example.com/auctioneers#eachbay" "http://www.example.com/AuctionWatch" "http://www.w3.org/1999/xlink" "http://www.example.com/auctioneers#yabadoo" "http://www.w3.org/XML/1998/namespace"</code><br><b>Saxon-JS 2</b>: result <code>"http://www.example.com/auctioneers#anyzone" "http://www.example.com/auctioneers#eachbay" "http://www.example.com/AuctionWatch" "http://www.w3.org/1999/xlink" "http://www.w3.org/XML/1998/namespace" "http://www.example.com/auctioneers#yabadoo"</code></details> |
| eqname-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-020 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| eqname-021 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| eqname-022 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| eqname-023 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"http://www.w3.org/XML/1998/namespace&#92;"&#92;n&#92;"http://www.example.com/AuctionWatch&#92;"&#92;n&#92;"http://www.w3.org/1999/xlink&#92;"&#92;n&#92;"http://www.example.com/auctioneers#anyzone&#92;"&#92;n&#92;"http:/", Saxon-HE "&#92;"http://www.example.com/auctioneers#anyzone&#92;"&#92;n&#92;"http://www.example.com/auctioneers#eachbay&#92;"&#92;n&#92;"http://www.example.com/AuctionWatch&#92;"&#92;n&#92;"http://www.w3.org/1999/xlink&#92;"&#92;n&#92;""<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"http://www.w3.org/XML/1998/namespace" "http://www.example.com/AuctionWatch" "http://www.w3.org/1999/xlink" "http://www.example.com/auctioneers#anyzone" "http://www.example.com/auctioneers#eachbay" "http://www.example.com/auctioneers#yabadoo"</code><br><b>Saxon-HE</b>: result <code>"http://www.example.com/auctioneers#anyzone" "http://www.example.com/auctioneers#eachbay" "http://www.example.com/AuctionWatch" "http://www.w3.org/1999/xlink" "http://www.example.com/auctioneers#yabadoo" "http://www.w3.org/XML/1998/namespace"</code><br><b>Saxon-JS 2</b>: result <code>"http://www.example.com/auctioneers#anyzone" "http://www.example.com/auctioneers#eachbay" "http://www.example.com/AuctionWatch" "http://www.w3.org/1999/xlink" "http://www.w3.org/XML/1998/namespace" "http://www.example.com/auctioneers#yabadoo"</code></details> |
| eqname-024 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4&#92;n6&#92;n8&#92;n10", Saxon-JS 2 "2 4 6 8 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4 6 8 10</code><br><b>Saxon-JS 2</b>: result <code>2 4 6 8 10</code></details> |
| eqname-025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4&#92;n6&#92;n8&#92;n10", Saxon-JS 2 "2 4 6 8 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4 6 8 10</code><br><b>Saxon-JS 2</b>: result <code>2 4 6 8 10</code></details> |
| eqname-026 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-027 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-028 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-029p | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| eqname-030 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-031 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-032 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-033 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-034 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-901 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-902 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-903 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-904 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-905 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Expected a local name or "&#42;" after a braced URI at line 1, column 47). Saxon-JS 2: error FORG0001 (Invalid local name: '' (prefix='', uri='http://www.w3.org/2005/xpath-functions/math')).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0003<br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ expected XPST0003, got FORG0001: Invalid local name: '' (prefix='', uri='http://www.w3.org/2005/xpath-functions/math')</details> |
| eqname-906 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-907 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-908 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-909 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| eqname-909p | ✅ | ✅ | ✅ | ✅ |  |
| eqname-910 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-911 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-912 | ✅ | ✅ | ✅ | ✅ |  |
| eqname-913 | ✅ | ✅ | ✅ | ✅ |  |

## prod-ExtensionExpr

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

57 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| extexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extexpr-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-4a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ExtensionExpression-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExtensionExpression-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| pragma-no-namespace-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| pragma-no-namespace-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| pragma-no-namespace-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| pragma-no-namespace-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| pragma-no-namespace-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-FLWORExpr

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

21 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ForExprType010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType038 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType039 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType040 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType042 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType043 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType044 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType048 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType049 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType050 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType051 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType052 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType053 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| step-expr-si-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| step-expr-si-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| step-expr-si-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-FLWORExpr.static-typing

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

28 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| statictyping-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ST-WhereExpr001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ST-WhereExpr002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| statictyping-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ST-PITest-01 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ST-PITest-02 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ForClause

exemplar: 75 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 75 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 75 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 75 ✅ · 0 ❌ · 0 ⚪

189 tests, 8 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ForExpr001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"test&#92;"&#92;n&#92;"test1&#92;"&#92;n&#92;"test2&#92;"", Saxon-JS 2 "&#92;"test&#92;" &#92;"test1&#92;" &#92;"test2&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"test" "test1" "test2"</code><br><b>Saxon-JS 2</b>: result <code>"test" "test1" "test2"</code></details> |
| ForExpr002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr005 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr007 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr009 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"File00000000000&#92;"&#92;n&#92;"File00000000001&#92;"&#92;n&#92;"File00000000002&#92;"&#92;n&#92;"File00000000003&#92;"&#92;n&#92;"File00000000004&#92;"&#92;n&#92;"File00000000005&#92;"&#92;n&#92;"File00000000006&#92;"&#92;n&#92;"File00000000007&#92;"&#92;n&#92;"File00000000008", Saxon-JS 2 "&#92;"File00000000000&#92;" &#92;"File00000000001&#92;" &#92;"File00000000002&#92;" &#92;"File00000000003&#92;" &#92;"File00000000004&#92;" &#92;"File00000000005&#92;" &#92;"File00000000006&#92;" &#92;"File00000000007&#92;" &#92;"File00000000008"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code><br><b>Saxon-JS 2</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code></details> |
| ForExpr013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "olderName&#62;Folder00000000026&#60;/FolderName&#62;&#92;n&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62;&#92;n&#60;FileName&#62;File00000000001&#60;/FileName&#62;&#92;n&#60;F", Saxon-JS 2 "olderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;F"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File000…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000026&#60;/FolderName&#62; &#60;FileName&#62;File000…</code></details> |
| ForExpr014 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"File00000000000&#92;"&#92;n&#92;"File00000000001&#92;"&#92;n&#92;"File00000000002&#92;"&#92;n&#92;"File00000000003&#92;"&#92;n&#92;"File00000000004&#92;"&#92;n&#92;"File00000000005&#92;"&#92;n&#92;"File00000000006&#92;"&#92;n&#92;"File00000000007&#92;"&#92;n&#92;"File00000000008", Saxon-JS 2 "&#92;"File00000000000&#92;" &#92;"File00000000001&#92;" &#92;"File00000000002&#92;" &#92;"File00000000003&#92;" &#92;"File00000000004&#92;" &#92;"File00000000005&#92;" &#92;"File00000000006&#92;" &#92;"File00000000007&#92;" &#92;"File00000000008"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code><br><b>Saxon-JS 2</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code></details> |
| ForExpr016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000001&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000002&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000031&#60;/FileName&#62;&#92;n&#60;FileName&#62;Fi", Saxon-JS 2 "&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;Fi"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000032&#60;/FileName&#62; &#60;FileName&#62;File00000000033&#60;/FileName&#62; &#60;FileName&#62;File00000000034&#60;/FileName&#62; &#60;FileName&#62;File00000000035&#60;/FileName&#62; &#60;Fil…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000032&#60;/FileName&#62; &#60;FileName&#62;File00000000033&#60;/FileName&#62; &#60;FileName&#62;File00000000034&#60;/FileName&#62; &#60;FileName&#62;File00000000035&#60;/FileName&#62; &#60;Fil…</code></details> |
| ForExpr017 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr018 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr019 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr020 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr021 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n3&#92;n1&#92;n4&#92;n2&#92;n3&#92;n2&#92;n4", Saxon-JS 2 "1 3 1 4 2 3 2 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 3 1 4 2 3 2 4</code><br><b>Saxon-JS 2</b>: result <code>1 3 1 4 2 3 2 4</code></details> |
| ForExpr022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;FileName&#62;File00000000031&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000031&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000031&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000031&#60;/FileName&#62;&#92;n&#60;FileName&#62;Fi", Saxon-JS 2 "&#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;Fi"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;Fil…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;FileName&#62;File00000000031&#60;/FileName&#62; &#60;Fil…</code></details> |
| ForExpr026 | ✅ | ✅ | ✅ | ✅ |  |
| ForExpr027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr030 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "4&#92;n4&#92;n4&#92;n4", Saxon-JS 2 "4 4 4 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>4 4 4 4</code><br><b>Saxon-JS 2</b>: result <code>4 4 4 4</code></details> |
| ForExpr031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExpr032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprWithout-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprWithout-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprWithout-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprWithout-55 | ✅ | ✅ | ✅ | ✅ |  |
| K-ForExprWithout-56 | ✅ | ✅ | ✅ | ✅ |  |
| K2-ForExprWithout-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-ForExprWithout-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-ForExprWithout-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-40 | ✅ | ✅ | ✅ | ✅ |  |
| K2-ForExprWithout-41 | ✅ | ✅ | ✅ | ✅ |  |
| K2-ForExprWithout-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWithout-45 | ✅ | ✅ | ✅ | ✅ |  |
| ForExprType001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType036 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType045 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType046 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType047 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType054 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType055 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType056 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType057 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType058 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType059 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType060 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType061 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType062 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType063 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType064 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType065 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType066 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType067 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType068 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType069 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType070 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType071 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType072 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ForExprType073 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprWith-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-FunctionCall

exemplar: 59 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 59 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 59 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 59 ✅ · 0 ❌ · 0 ⚪

152 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| FunctionCall-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-010 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-011 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-012 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.75e0", Saxon-JS 2 "1.75"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.75e0</code><br><b>Saxon-JS 2</b>: result <code>1.75</code></details> |
| FunctionCall-026 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-027 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-036 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-038 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-039 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-040 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-042 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-043 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-044 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-045 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-046 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-047 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-048 | ✅ | ✅ | ✅ | ✅ |  |
| FunctionCall-049 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-050 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-051 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-052 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-053 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-054 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| FunctionCall-055 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Expected an operator or the end of the expression, but found ":" at line 1, column 4). Saxon-HE: error XPST0081 (Namespace prefix 'f' has not been declared).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: error XPST0003<br><b>Saxon-HE, Saxon-JS 2</b>: error XPST0081</details> |
| K-FunctionCallExpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Expected an operator or the end of the expression, but found ":" at line 1, column 4). Saxon-HE: error XPST0081 (Namespace prefix 'p' has not been declared).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: error XPST0003<br><b>Saxon-HE, Saxon-JS 2</b>: error XPST0081</details> |
| K-FunctionCallExpr-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-15a | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-16a | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-17a | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-25a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionCallExpr-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-FunctionCallExpr-28 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FunctionCallExpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionCallExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FunctionCallExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FunctionCallExpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FunctionCallExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FunctionCallExpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionCallExpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionCallExpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FunctionCallExpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FunctionCallExpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionCallExpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionCallExpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionCallExpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-promotion-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-promotion-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-promotion-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-promotion-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-promotion-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-promotion-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-promotion-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-020 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-021 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-022 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-023 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-024 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-025 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-026 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-027 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-028 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-029 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-030 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-031 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-032 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-036 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-037 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-038 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-039 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-040 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-042 | ✅ | ✅ | ✅ | ✅ |  |
| function-call-reserved-function-names-043 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-044 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-045 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-call-reserved-function-names-046 | ✅ | ✅ | ✅ | ✅ |  |

## prod-FunctionDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

173 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| function-declaration-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-declaration-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-12a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-12b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FunctionProlog-68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FunctionProlog-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-function-decl-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-function-declaration-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-decl-reserved-function-names-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-GeneralComp.eq

exemplar: 119 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 119 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 119 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 119 ✅ · 0 ❌ · 0 ⚪

193 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| generalexpression1 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression2 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression3 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression4 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression8 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression9 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression10 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression11 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression12 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression13 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression17 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression18 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression19 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression20 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression21 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression22 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression23 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression27 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression28 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression29 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression30 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression31 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression32 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression33 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression37 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression38 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression39 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression69 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression70 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression71 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression72 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression73 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression74 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression75 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression76 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression77 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression78 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression79 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression80 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression81 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression82 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression83 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression84 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression85 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression86 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression87 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression88 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression89 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression90 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression91 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression92 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression93 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression94 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression95 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression96 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression97 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression98 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression99 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-53 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-54 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-55 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-56 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-57 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-58 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompEq-59 | ✅ | ✅ | ✅ | ✅ |  |
| K2-GenCompEq-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompEq-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompEq-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompEq-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompEq-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompEq-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompEq-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-GenCompEq-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-1 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-2 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-3 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-4 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-5 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-6 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-7 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-8 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-9 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-24 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-25 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompEq-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompEq-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-GeneralComp.ge

exemplar: 58 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 58 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 58 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 58 ✅ · 0 ❌ · 0 ⚪

112 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| generalexpression496 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression497 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression498 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression499 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression500 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression501 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression502 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression503 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression504 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression505 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression506 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression507 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression508 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression509 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression510 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression511 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression512 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression513 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression514 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression515 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression516 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression517 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression518 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression519 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression520 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression521 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression522 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression523 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression524 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression525 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression526 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression527 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression528 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression529 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression530 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression531 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression532 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression533 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression534 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression535 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression536 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression537 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression538 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression539 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression540 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression541 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression542 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression543 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression544 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression545 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression546 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression547 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression548 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression549 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression550 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression551 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression552 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression553 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression554 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression555 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression556 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression557 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression558 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression559 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression560 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression561 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression562 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression563 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression564 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression565 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression566 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression567 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression568 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression569 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression570 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression571 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression572 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression573 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression574 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression575 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression576 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression577 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression578 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression579 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression580 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression581 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression582 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression583 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression584 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression585 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression586 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression587 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression588 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression589 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression590 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression591 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression592 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression593 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression594 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression595 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression596 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| greaterthaneqonanyuri-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGTEQ-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-GeneralComp.gt

exemplar: 67 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 67 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 67 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 67 ✅ · 0 ❌ · 0 ⚪

118 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| generalexpression397 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression398 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression399 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression400 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression401 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression402 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression403 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression404 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression405 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression406 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression407 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression408 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression409 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression410 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression411 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression412 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression413 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression414 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression415 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression416 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression417 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression418 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression419 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression420 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression421 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression422 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression423 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression424 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression425 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression426 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression427 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression428 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression429 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression430 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression431 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression432 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression433 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression434 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression435 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression436 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression437 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression438 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression439 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression440 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression441 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression442 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression443 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression444 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression445 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression446 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression447 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression448 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression449 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression450 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression451 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression452 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression453 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression454 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression455 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression456 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression457 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression458 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression459 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression460 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression461 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression462 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression463 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression464 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression465 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression466 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression467 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression468 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression469 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression470 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression471 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression472 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression473 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression474 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression475 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression476 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression477 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression478 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression479 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression480 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression481 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression482 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression483 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression484 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression485 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression486 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression487 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression488 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression489 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression490 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression491 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression492 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression493 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression494 | ✅ | ✅ | ✅ | ✅ |  |
| greaterthanonanyuri-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompGT-19 | ✅ | ✅ | ✅ | ✅ |  |

## prod-GeneralComp.le

exemplar: 57 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 57 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 57 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 57 ✅ · 0 ❌ · 0 ⚪

108 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| generalexpression298 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression299 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression300 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression301 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression302 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression303 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression304 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression305 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression306 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression307 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression308 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression309 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression310 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression311 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression312 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression313 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression314 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression315 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression316 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression317 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression318 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression319 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression320 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression321 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression322 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression323 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression324 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression325 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression326 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression327 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression328 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression329 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression330 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression331 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression332 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression333 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression334 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression335 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression336 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression337 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression338 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression339 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression340 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression341 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression342 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression343 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression344 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression345 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression346 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression347 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression348 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression349 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression350 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression351 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression352 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression353 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression354 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression355 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression356 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression357 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression358 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression359 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression360 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression361 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression362 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression363 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression364 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression365 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression366 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression367 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression368 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression369 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression370 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression371 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression372 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression373 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression374 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression375 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression376 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression377 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression378 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression379 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression380 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression381 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression382 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression383 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression384 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression385 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression386 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression387 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression388 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression389 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression390 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression391 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression392 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression393 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression394 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression395 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression396 | ✅ | ✅ | ✅ | ✅ |  |
| lessthaneqonanyuri-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLTEQ-8 | ✅ | ✅ | ✅ | ✅ |  |

## prod-GeneralComp.lt

exemplar: 74 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 74 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 74 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 74 ✅ · 0 ❌ · 0 ⚪

133 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| generalexpression199 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression200 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression201 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression202 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression203 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression204 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression205 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression206 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression207 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression208 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression209 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression210 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression211 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression212 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression213 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression214 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression215 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression216 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression217 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression218 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression219 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression220 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression221 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression222 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression223 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression224 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression225 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression226 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression227 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression228 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression229 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression230 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression231 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression232 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression233 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression234 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression235 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression236 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression237 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression238 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression239 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression240 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression241 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression242 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression243 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression244 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression245 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression246 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression247 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression248 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression249 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression250 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression251 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression252 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression253 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression254 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression255 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression256 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression257 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression258 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression259 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression260 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression261 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression262 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression263 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression264 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression265 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression266 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression267 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression268 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression269 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression270 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression271 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression272 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression273 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression274 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression275 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression276 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression277 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression278 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression279 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression280 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression281 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression282 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression283 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression284 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression285 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression286 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression287 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression288 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression289 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression290 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression291 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression292 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression293 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression294 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression295 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression296 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression297 | ✅ | ✅ | ✅ | ✅ |  |
| lessthanonanyuri-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompLT-19 | ✅ | ✅ | ✅ | ✅ |  |
| K2-GenCompLT-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompLT-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompLT-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompLT-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompLT-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompLT-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompLT-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-GenCompLT-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| GenCompLT-9 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompLT-10 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompLT-11 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompLT-12 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompLT-13 | ✅ | ✅ | ✅ | ✅ |  |
| GenCompLT-14 | ✅ | ✅ | ✅ | ✅ |  |

## prod-GeneralComp.ne

exemplar: 89 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 89 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 89 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 89 ✅ · 0 ❌ · 0 ⚪

140 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| generalexpression100 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression101 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression102 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression103 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression104 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression105 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression106 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression107 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression108 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression109 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression110 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression111 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression112 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression113 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression114 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression115 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression116 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression117 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression118 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression119 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression120 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression121 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression122 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression123 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression124 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression125 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression126 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression127 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression128 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression129 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression130 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression131 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression132 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression133 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression134 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression135 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression136 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression137 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression138 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression139 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression140 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression141 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression142 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression143 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression144 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression145 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression146 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression147 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression148 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression149 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression150 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression151 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression152 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression153 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression154 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression155 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression156 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression157 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression158 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression159 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression160 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression161 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression162 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression163 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression164 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression165 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression166 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression167 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression168 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression169 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression170 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression171 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression172 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression173 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression174 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression175 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression176 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression177 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression178 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression179 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression180 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression181 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression182 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression183 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression184 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression185 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression186 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression187 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression188 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression189 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression190 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression191 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression192 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression193 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression194 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression195 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| generalexpression196 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression197 | ✅ | ✅ | ✅ | ✅ |  |
| generalexpression198 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-GenCompNE-41 | ✅ | ✅ | ✅ | ✅ |  |

## prod-GroupByClause

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

36 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| group-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-001a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-002a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-003a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-009a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| group-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| use-case-groupby-Q8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-IfExpr

exemplar: 29 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 29 ✅ · 0 ❌ · 0 ⚪

42 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| CondExpr002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr008 | ✅ | ✅ | ✅ | ✅ |  |
| CondExpr009 | ✅ | ✅ | ✅ | ✅ |  |
| CondExpr010 | ✅ | ✅ | ✅ | ✅ |  |
| CondExpr011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| CondExpr014 | ✅ | ✅ | ✅ | ✅ |  |
| CondExpr015 | ✅ | ✅ | ✅ | ✅ |  |
| CondExpr016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;FileName&#62;File00000000001&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000002&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000003&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000004&#60;/FileName&#62;&#92;n&#60;FileName&#62;Fi", Saxon-JS 2 "&#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;File00000000004&#60;/FileName&#62; &#60;FileName&#62;Fi"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;File00000000004&#60;/FileName&#62; &#60;FileName&#62;File00000000005&#60;/FileName&#62; &#60;FileName&#62;File00000000006&#60;/FileName&#62; &#60;FileName&#62;File00000000007&#60;/FileName&#62; &#60;FileName&#62;File00000000008&#60;/FileName&#62; &#60;Fil…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;File00000000004&#60;/FileName&#62; &#60;FileName&#62;File00000000005&#60;/FileName&#62; &#60;FileName&#62;File00000000006&#60;/FileName&#62; &#60;FileName&#62;File00000000007&#60;/FileName&#62; &#60;FileName&#62;File00000000008&#60;/FileName&#62; &#60;Fil…</code></details> |
| CondExpr017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#92;"File00000000001&#92;"&#92;n&#92;"File00000000002&#92;"&#92;n&#92;"File00000000003&#92;"&#92;n&#92;"File00000000004&#92;"&#92;n&#92;"File00000000005&#92;"&#92;n&#92;"File00000000006&#92;"&#92;n&#92;"File0000000000", Saxon-JS 2 "&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#92;"File00000000001&#92;" &#92;"File00000000002&#92;" &#92;"File00000000003&#92;" &#92;"File00000000004&#92;" &#92;"File00000000005&#92;" &#92;"File00000000006&#92;" &#92;"File0000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File000000…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File000000…</code></details> |
| CondExpr018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"File00000000000&#92;"&#92;n&#92;"File00000000001&#92;"&#92;n&#92;"File00000000002&#92;"&#92;n&#92;"File00000000003&#92;"&#92;n1&#92;n&#92;"File00000000005&#92;"&#92;n&#92;"File00000000006&#92;"&#92;n&#92;"File00000000007&#92;"&#92;n&#92;"File00000000008&#92;"&#92;n&#92;"File000000000", Saxon-JS 2 "&#92;"File00000000000&#92;" &#92;"File00000000001&#92;" &#92;"File00000000002&#92;" &#92;"File00000000003&#92;" 1 &#92;"File00000000005&#92;" &#92;"File00000000006&#92;" &#92;"File00000000007&#92;" &#92;"File00000000008&#92;" &#92;"File000000000"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" 1 "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File00000000016" "File00000…</code><br><b>Saxon-JS 2</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" 1 "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File00000000016" "File00000…</code></details> |
| CondExpr019 | ✅ | ✅ | ✅ | ✅ |  |
| CondExpr20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e1", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e1</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| CondExpr21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e1", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e1</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| CondExpr022 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e1", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e1</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| K-CondExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-CondExpr-12 | ✅ | ✅ | ✅ | ✅ |  |
| K2-CondExpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CondExpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CondExpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CondExpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-CondExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-CondExpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-CondExpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-condexpr-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-condexpr-002 | ✅ | ✅ | ✅ | ✅ |  |

## prod-InlineFunctionExpr

exemplar: 29 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 29 ✅ · 0 ❌ · 0 ⚪

38 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| inline-fn-001 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-002 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-003 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-004 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-005 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-007 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-008 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-009 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-010 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-011 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-012 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-012a | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-013 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.0e0", Saxon-JS 2 "7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.0e0</code><br><b>Saxon-JS 2</b>: result <code>7</code></details> |
| inline-fn-014 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-016 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-021 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-022 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-023 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-024 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-025 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-026 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-027 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-028 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-029 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-030 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-031 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-032 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "(anonymous-function)#2", Saxon-JS 2 "(anonymous function)#2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>(anonymous-function)#2</code><br><b>Saxon-JS 2</b>: result <code>(anonymous function)#2</code></details> |
| inline-fn-033 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "(anonymous-function)#2", Saxon-JS 2 "(anonymous function)#2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>(anonymous-function)#2</code><br><b>Saxon-JS 2</b>: result <code>(anonymous function)#2</code></details> |
| inline-fn-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| inline-fn-036 | ✅ | ✅ | ✅ | ✅ |  |
| inline-fn-037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-InstanceofExpr

exemplar: 272 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 272 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 272 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 272 ✅ · 0 ❌ · 0 ⚪

309 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| instanceof1 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof2 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof3 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof4 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof5 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof6 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof7 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof8 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof9 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof10 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof11 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof12 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof13 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof14 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof15 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof16 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof17 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof18 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof19 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof20 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof21 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof22 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof23 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof24 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof25 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof26 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof27 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof28 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof29 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof30 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof31 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof32 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof33 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof34 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof35 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof36 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof37 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof38 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof39 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof40 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof41 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof42 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof43 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof44 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof45 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof46 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof47 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof48 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof49 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof50 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof51 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof52 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof53 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof54 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof55 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof56 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof57 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof58 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof59 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof60 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof61 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof62 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof63 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof64 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof65 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof66 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof67 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof68 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof69 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof70 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof71 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof72 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof73 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof74 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof75 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof76 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof77 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof78 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof79 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof80 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof81 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof82 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof83 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof84 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof85 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof86 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof87 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof88 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof89 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof90 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof91 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof92 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof93 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof94 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof95 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof96 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof97 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof98 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof99 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof100 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof101 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof102 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof103 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof104 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof105 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof106 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof107 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof108 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof109 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof110 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof111 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof112 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof113 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof114 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof115 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof116 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof117 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof118 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof119 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof120 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof121 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof122 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof123 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof124 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof125 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof126 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof127 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof128 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof129 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof130 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof131 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof132 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof133 | ✅ | ✅ | ✅ | ✅ |  |
| instanceof134 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| instanceof135 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof136 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof137 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof138 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof139 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof140 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof141 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| instanceof142 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-SeqExprInstanceOf-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-53 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-54 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-55 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-56 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-57 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-58 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-59 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FOER0000 (FOER0000: An error was raised by fn:error() at line 1, column 2). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOER0000<br><b>Saxon-HE</b>: result <code>false()</code></details> |
| K-SeqExprInstanceOf-60 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-61 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-62 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-63 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-64 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-65 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprInstanceOf-66 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-16 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-17 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-18 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-19 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-20 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-21 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-22 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-23 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-24 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-25 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-26 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-27 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-28 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-29 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-30 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-31 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-32 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-33 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-34 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-35 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-36 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-37 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-38 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-39 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-40 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-41 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-42 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-43 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-44 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-45 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-46 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-47 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-48 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-49 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-50 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-51 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-52 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-53 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-54 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-55 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-56 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-57 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-58 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-59 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-60 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-61 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-62 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-63 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-64 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-65 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-66 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-67 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-68 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-69 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-70 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-71 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-72 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-73 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-74 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-75 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-76 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-77 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-78 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-79 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-80 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-81 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-82 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-83 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-84 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-85 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-86 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-87 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-88 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-89 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-90 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-91 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-92 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-93 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-94 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-95 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-96 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-97 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprInstanceOf-98 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-99 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-SeqExprInstanceOf-100 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-instance-of-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "true()&#92;nfalse()", Saxon-JS 2 "true() false()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>true() false()</code><br><b>Saxon-JS 2</b>: result <code>true() false()</code></details> |

## prod-LetClause

exemplar: 23 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 23 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 23 ✅ · 0 ❌ · 0 ⚪

89 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| letexprwith-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| letexprwith-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr001 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr002 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr003 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr004 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr005 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.7976931348623157e308", Saxon-JS 2 "1.7976931348623157E308"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.7976931348623157e308</code><br><b>Saxon-JS 2</b>: result <code>1.7976931348623157E308</code></details> |
| LetExpr007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr008 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr010 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n10&#92;n15&#92;n20&#92;n25&#92;n30&#92;n35&#92;n40&#92;n45&#92;n50&#92;n55&#92;n60&#92;n65&#92;n70&#92;n75&#92;n80&#92;n85&#92;n90&#92;n95&#92;n100", Saxon-JS 2 "5 10 15 20 25 30 35 40 45 50 55 60 65 70 75 80 85 90 95 100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 10 15 20 25 30 35 40 45 50 55 60 65 70 75 80 85 90 95 100</code><br><b>Saxon-JS 2</b>: result <code>5 10 15 20 25 30 35 40 45 50 55 60 65 70 75 80 85 90 95 100</code></details> |
| LetExpr012 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n20&#92;n30&#92;n40&#92;n50&#92;n60&#92;n70&#92;n80&#92;n90&#92;n100", Saxon-JS 2 "10 20 30 40 50 60 70 80 90 100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 20 30 40 50 60 70 80 90 100</code><br><b>Saxon-JS 2</b>: result <code>10 20 30 40 50 60 70 80 90 100</code></details> |
| LetExpr013 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr014 | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0&#92;n1.0e-2&#92;n2&#92;n&#92;"a&#92;"&#92;n&#92;"cat&#92;"&#92;n&#92;"&#92;"&#92;ntrue()", Saxon-JS 2 "0 0.01 2 &#92;"a&#92;" &#92;"cat&#92;" &#92;"&#92;" true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0 1.0e-2 2 "a" "cat" "" true()</code><br><b>Saxon-JS 2</b>: result <code>0 0.01 2 "a" "cat" "" true()</code></details> |
| LetExpr016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| LetExpr020a | ✅ | ✅ | ✅ | ✅ |  |
| LetExpr021 | ✅ | ✅ | ✅ | ✅ |  |
| K-LetExprWithout-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-LetExprWithout-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-LetExprWithout-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-LetExprWithout-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-LetExprWithout-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPDY0002 (XPDY0002: There is no context item). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error XPDY0002<br><b>Saxon-HE</b>: result <code>1</code></details> |
| K2-LetExprWithout-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-LetExprWithout-25 | ✅ | ✅ | ✅ | ✅ |  |
| K2-LetExprWithout-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery10keywords | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery10keywords2 | ✅ | ✅ | ✅ | ✅ |  |
| xquery10keywords3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery30keywords | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery30keywords2 | ✅ | ✅ | ✅ | ✅ |  |
| xquery30keywords3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery30keywords4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery30keywords5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery31keywords1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery31keywords2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery31keywords3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery31keywords4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| xquery31keywords5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-Literal

exemplar: 118 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 118 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 118 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 116 ✅ · 2 ❌ · 0 ⚪

174 tests, 28 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Literals001 | ✅ | ✅ | ✅ | ✅ |  |
| Literals002 | ✅ | ✅ | ✅ | ✅ |  |
| Literals003 | ✅ | ✅ | ✅ | ✅ |  |
| Literals004 | ✅ | ✅ | ✅ | ✅ |  |
| Literals005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals006 | ✅ | ✅ | ✅ | ✅ |  |
| Literals007 | ✅ | ✅ | ✅ | ✅ |  |
| Literals008 | ✅ | ✅ | ✅ | ✅ |  |
| Literals009 | ✅ | ✅ | ✅ | ✅ |  |
| Literals010 | ✅ | ✅ | ✅ | ✅ |  |
| Literals011 | ✅ | ✅ | ✅ | ✅ |  |
| Literals012 | ✅ | ✅ | ✅ | ✅ |  |
| Literals013 | ✅ | ✅ | ✅ | ✅ |  |
| Literals014 | ✅ | ✅ | ✅ | ✅ |  |
| Literals015 | ✅ | ✅ | ✅ | ✅ |  |
| Literals016 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e9", Saxon-JS 2 "6.5535032E9"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e9</code><br><b>Saxon-JS 2</b>: result <code>6.5535032E9</code></details> |
| Literals017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e6", Saxon-JS 2 "6.5535032E6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e6</code><br><b>Saxon-JS 2</b>: result <code>6.5535032E6</code></details> |
| Literals018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e1", Saxon-JS 2 "65.535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e1</code><br><b>Saxon-JS 2</b>: result <code>65.535032</code></details> |
| Literals019 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.5535032e1", Saxon-JS 2 "-65.535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.5535032e1</code><br><b>Saxon-JS 2</b>: result <code>-65.535032</code></details> |
| Literals020 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e1", Saxon-JS 2 "65.535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e1</code><br><b>Saxon-JS 2</b>: result <code>65.535032</code></details> |
| Literals021 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e2", Saxon-JS 2 "655.35032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e2</code><br><b>Saxon-JS 2</b>: result <code>655.35032</code></details> |
| Literals022 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e-3", Saxon-JS 2 "0.0065535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e-3</code><br><b>Saxon-JS 2</b>: result <code>0.0065535032</code></details> |
| Literals023 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.5535032e-3", Saxon-JS 2 "-0.0065535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.5535032e-3</code><br><b>Saxon-JS 2</b>: result <code>-0.0065535032</code></details> |
| Literals024 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e-3", Saxon-JS 2 "0.0065535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e-3</code><br><b>Saxon-JS 2</b>: result <code>0.0065535032</code></details> |
| Literals025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.5535032e6", Saxon-JS 2 "-6.5535032E6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.5535032e6</code><br><b>Saxon-JS 2</b>: result <code>-6.5535032E6</code></details> |
| Literals026 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.5535032e2", Saxon-JS 2 "-655.35032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.5535032e2</code><br><b>Saxon-JS 2</b>: result <code>-655.35032</code></details> |
| Literals027 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e9", Saxon-JS 2 "6.5535032E9"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e9</code><br><b>Saxon-JS 2</b>: result <code>6.5535032E9</code></details> |
| Literals028 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e6", Saxon-JS 2 "6.5535032E6"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e6</code><br><b>Saxon-JS 2</b>: result <code>6.5535032E6</code></details> |
| Literals029 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e1", Saxon-JS 2 "65.535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e1</code><br><b>Saxon-JS 2</b>: result <code>65.535032</code></details> |
| Literals030 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.5535032e1", Saxon-JS 2 "-65.535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.5535032e1</code><br><b>Saxon-JS 2</b>: result <code>-65.535032</code></details> |
| Literals031 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e1", Saxon-JS 2 "65.535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e1</code><br><b>Saxon-JS 2</b>: result <code>65.535032</code></details> |
| Literals032 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e2", Saxon-JS 2 "655.35032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e2</code><br><b>Saxon-JS 2</b>: result <code>655.35032</code></details> |
| Literals033 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e-3", Saxon-JS 2 "0.0065535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e-3</code><br><b>Saxon-JS 2</b>: result <code>0.0065535032</code></details> |
| Literals034 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-6.5535032e-3", Saxon-JS 2 "-0.0065535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-6.5535032e-3</code><br><b>Saxon-JS 2</b>: result <code>-0.0065535032</code></details> |
| Literals035 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "6.5535032e-3", Saxon-JS 2 "0.0065535032"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6.5535032e-3</code><br><b>Saxon-JS 2</b>: result <code>0.0065535032</code></details> |
| Literals036 | ✅ | ✅ | ✅ | ✅ |  |
| Literals037 | ✅ | ✅ | ✅ | ✅ |  |
| Literals038 | ✅ | ✅ | ✅ | ✅ |  |
| Literals039 | ✅ | ✅ | ✅ | ✅ |  |
| Literals040 | ✅ | ✅ | ✅ | ✅ |  |
| Literals041 | ✅ | ✅ | ✅ | ✅ |  |
| Literals042 | ✅ | ✅ | ✅ | ✅ |  |
| Literals043 | ✅ | ✅ | ✅ | ✅ |  |
| Literals044 | ✅ | ✅ | ✅ | ✅ |  |
| Literals045 | ✅ | ✅ | ✅ | ✅ |  |
| Literals046 | ✅ | ✅ | ✅ | ✅ |  |
| Literals047 | ✅ | ✅ | ✅ | ✅ |  |
| Literals048 | ✅ | ✅ | ✅ | ✅ |  |
| Literals049 | ✅ | ✅ | ✅ | ✅ |  |
| Literals050 | ✅ | ✅ | ✅ | ✅ |  |
| Literals051 | ✅ | ✅ | ✅ | ✅ |  |
| Literals052 | ✅ | ✅ | ✅ | ✅ |  |
| Literals053 | ✅ | ✅ | ✅ | ✅ |  |
| Literals054 | ✅ | ✅ | ✅ | ✅ |  |
| Literals055 | ✅ | ✅ | ✅ | ✅ |  |
| Literals056 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals056a | ✅ | ✅ | ✅ | ✅ |  |
| Literals057 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals057a | ✅ | ✅ | ✅ | ✅ |  |
| Literals058 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals058a | ✅ | ✅ | ✅ | ✅ |  |
| Literals059 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals059a | ✅ | ✅ | ✅ | ✅ |  |
| Literals060 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals060a | ✅ | ✅ | ✅ | ✅ |  |
| Literals061 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals061a | ✅ | ✅ | ✅ | ✅ |  |
| Literals062 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"&#92;"&#92;"&#92;"", Saxon-JS 2 "'&#92;"'"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>""""</code><br><b>Saxon-JS 2</b>: result <code>'"'</code></details> |
| Literals063 | ✅ | ✅ | ✅ | ✅ |  |
| Literals064 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"He said, &#92;"&#92;"I don't like it.&#92;"&#92;"&#92;"", Saxon-JS 2 "'He said, &#92;"I don''t like it.&#92;"'"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"He said, ""I don't like it."""</code><br><b>Saxon-JS 2</b>: result <code>'He said, "I don''t like it."'</code></details> |
| Literals065 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"He said, &#92;"&#92;"I don't like it.&#92;"&#92;"&#92;"", Saxon-JS 2 "'He said, &#92;"I don''t like it.&#92;"'"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"He said, ""I don't like it."""</code><br><b>Saxon-JS 2</b>: result <code>'He said, "I don''t like it."'</code></details> |
| Literals066 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals067 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals068 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Literals069 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-31a | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-47a | ✅ | ✅ | ✅ | ✅ |  |
| K-Literals-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-Literals-50 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-8 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0003 (Invalid numeric literal (999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999E100000000000000000000000000000000000000000000000000000000)).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>INF</code><br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected FOAR0002, got XPST0003: Invalid numeric literal (999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999E100000000000000000</details> |
| K2-Literals-9 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XPST0003 (Invalid numeric literal (999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999E100000000000000000000000000000000000000000000000000000000)).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-INF</code><br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected FOAR0002, got XPST0003: Invalid numeric literal (999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999999E100000000000000000</details> |
| K2-Literals-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-Literals-11 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "-0.0e0", Saxon-JS 2 "-0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>-0.0e0</code><br><b>Saxon-JS 2</b>: result <code>-0</code></details> |
| K2-Literals-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| K2-Literals-13 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-14 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-20 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-21 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-30 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-31 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-32 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-33 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Literals-37 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-38 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Literals-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-literals-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-Lookup

exemplar: 102 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 102 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 102 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 101 ✅ · 1 ❌ · 0 ⚪

108 tests, 28 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Lookup-001 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-002 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-003 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-004 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-005 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-006 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93;&#92;n&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;", Saxon-JS 2 "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93; &#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code></details> |
| Lookup-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;&#92;n&#91;&#92;"e&#92;",&#92;"f&#92;",&#92;"b&#92;"&#93;", Saxon-JS 2 "&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93; &#91;&#92;"e&#92;",&#92;"f&#92;",&#92;"b&#92;"&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;"b","c","d"&#93; &#91;"e","f","b"&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;"b","c","d"&#93; &#91;"e","f","b"&#93;</code></details> |
| Lookup-009 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-010 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-011 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-012 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-013 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93;&#92;n&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;", Saxon-JS 2 "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93; &#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code></details> |
| Lookup-015 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-016 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-017 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-018 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-019 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Lookup-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Lookup-022 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-023 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"e&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"e&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "e"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "e"</code></details> |
| Lookup-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Lookup-025 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-040 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-041 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-042 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-043 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-044 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-045 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "map{1:1,2:2,3:3}&#92;nmap{1:2,2:3,3:4}", Saxon-JS 2 "map{1:1,2:2,3:3} map{1:2,2:3,3:4}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{1:1,2:2,3:3} map{1:2,2:3,3:4}</code><br><b>Saxon-JS 2</b>: result <code>map{1:1,2:2,3:3} map{1:2,2:3,3:4}</code></details> |
| Lookup-046 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-101 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "c"</code></details> |
| Lookup-102 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "c"</code></details> |
| Lookup-103 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "c"</code></details> |
| Lookup-104 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-105 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-106 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-107 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"e&#92;"&#92;n&#92;"f&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"e&#92;" &#92;"f&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "b" "c" "e" "f"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "b" "c" "e" "f"</code></details> |
| Lookup-108 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"e&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"c&#92;" &#92;"b&#92;" &#92;"d&#92;" &#92;"e&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "c" "b" "d" "e" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "c" "b" "d" "e" "b"</code></details> |
| Lookup-109 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-110 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-111 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-112 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-113 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-114 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"e&#92;"&#92;n&#92;"f&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"d&#92;" &#92;"e&#92;" &#92;"f&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c" "b" "c" "d" "e" "f" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c" "b" "c" "d" "e" "f" "b"</code></details> |
| Lookup-115 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-116 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-117 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-118 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-119 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-120 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Lookup-121 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Lookup-122 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n&#92;"d&#92;"&#92;n&#92;"e&#92;"&#92;n&#92;"f&#92;"&#92;n&#92;"b&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"b&#92;" &#92;"c&#92;" &#92;"d&#92;" &#92;"e&#92;" &#92;"f&#92;" &#92;"b&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c" "b" "c" "d" "e" "f" "b"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c" "b" "c" "d" "e" "f" "b"</code></details> |
| Lookup-123 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-140 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3", Saxon-JS 2 "2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3</code><br><b>Saxon-JS 2</b>: result <code>2 3</code></details> |
| Lookup-141 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3", Saxon-JS 2 "2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3</code><br><b>Saxon-JS 2</b>: result <code>2 3</code></details> |
| Lookup-142 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| Lookup-143 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n4", Saxon-JS 2 "3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 4</code><br><b>Saxon-JS 2</b>: result <code>3 4</code></details> |
| Lookup-144 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3", Saxon-JS 2 "2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3</code><br><b>Saxon-JS 2</b>: result <code>2 3</code></details> |
| Lookup-145 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n2&#92;n3&#92;n4", Saxon-JS 2 "1 2 3 2 3 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 2 3 4</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 2 3 4</code></details> |
| Lookup-146 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-147 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-148 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-149 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-150 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-151 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-152 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-153 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-154 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "1&#92;n2&#92;n1&#92;n1.3", Saxon-HE "1.3&#92;n2&#92;n1&#92;n1"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>1 2 1 1.3</code><br><b>Saxon-HE</b>: result <code>1.3 2 1 1</code><br><b>Saxon-JS 2</b>: result <code>1 2 1 1.3</code></details> |
| Lookup-155 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-156 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-157 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-158 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-159 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-160 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-161 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-162 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-163 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-164 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n3", Saxon-JS 2 "2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 3</code><br><b>Saxon-JS 2</b>: result <code>2 3</code></details> |
| Lookup-165 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-166 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-167 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-168 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-211 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-212 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-213 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-214 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-215 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"B&#92;"&#92;n&#92;"C&#92;"", Saxon-JS 2 "&#92;"B&#92;" &#92;"C&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"B" "C"</code><br><b>Saxon-JS 2</b>: result <code>"B" "C"</code></details> |
| Lookup-216 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"B&#92;"&#92;n&#92;"C&#92;"", Saxon-JS 2 "&#92;"B&#92;" &#92;"C&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"B" "C"</code><br><b>Saxon-JS 2</b>: result <code>"B" "C"</code></details> |
| Lookup-217 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"A&#92;"&#92;n&#92;"B&#92;"&#92;n&#92;"C&#92;"", Saxon-JS 2 "&#92;"A&#92;" &#92;"B&#92;" &#92;"C&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"A" "B" "C"</code><br><b>Saxon-JS 2</b>: result <code>"A" "B" "C"</code></details> |
| Lookup-218 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"D&#92;"&#92;n&#92;"E&#92;"", Saxon-JS 2 "&#92;"D&#92;" &#92;"E&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"D" "E"</code><br><b>Saxon-JS 2</b>: result <code>"D" "E"</code></details> |
| Lookup-219 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-220 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-221 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"A&#92;"&#92;n&#92;"B&#92;"&#92;n&#92;"C&#92;"&#92;n&#92;"D&#92;"&#92;n&#92;"E&#92;"", Saxon-JS 2 "&#92;"A&#92;" &#92;"B&#92;" &#92;"C&#92;" &#92;"D&#92;" &#92;"E&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"A" "B" "C" "D" "E"</code><br><b>Saxon-JS 2</b>: result <code>"A" "B" "C" "D" "E"</code></details> |
| Lookup-222 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-223 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-224 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-225 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"B&#92;"&#92;n&#92;"E&#92;"", Saxon-JS 2 "&#92;"B&#92;" &#92;"E&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"B" "E"</code><br><b>Saxon-JS 2</b>: result <code>"B" "E"</code></details> |
| Lookup-226 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-227 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n5", Saxon-JS 2 "3 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 5</code><br><b>Saxon-JS 2</b>: result <code>3 5</code></details> |
| Lookup-228 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-229 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-230 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Lookup-231 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPDY0002 (XPDY0002: There is no context item at line 1, column 1). Saxon-JS 2: error XPST0003 (Unexpected token &#42; at start of expression).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPDY0002<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPDY0002, got XPST0003: Unexpected token &#42; at start of expression</details> |
| Lookup-232 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-233 | ✅ | ✅ | ✅ | ✅ |  |
| Lookup-234 | ✅ | ✅ | ✅ | ✅ |  |

## prod-MapConstructor

exemplar: 22 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 22 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 22 ✅ · 0 ❌ · 0 ⚪

42 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| MapConstructor-001 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-002 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-003 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-004 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-005 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-006 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-007 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-008 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-009 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-010 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-011 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-022 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-023 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-024 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-025 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Expected a key after "?", but found "a:true" at line 1, column 45). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: error XPST0003<br><b>Saxon-HE, Saxon-JS 2</b>: result <code>1</code></details> |
| MapConstructor-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapConstructor-036 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-037 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-038 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-039 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-040 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-041 | ✅ | ✅ | ✅ | ✅ |  |
| MapConstructor-042 | ✅ | ✅ | ✅ | ✅ |  |

## prod-MapTest

exemplar: 44 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 44 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 44 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 41 ✅ · 3 ❌ · 0 ⚪

46 tests, 3 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| MapTest-001 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-002 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-003 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-004 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-005 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-006 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-007 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-008 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-009 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-010 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-011 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-012 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-013 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-014 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-015 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-016 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-017 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-018 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-019 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-020 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-040 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-041 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-042 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-043 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-044 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-045 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-046 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-047 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-048 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-049 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapTest-050 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-051 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-052 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-053 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-054 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-055 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-057 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-058 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| MapTest-059 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-060 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-061 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |
| MapTest-062 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |
| MapTest-063 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-064 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-065 | ✅ | ✅ | ✅ | ✅ |  |
| MapTest-066 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "false()", Saxon-JS 2 "true()"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false()</code><br><b>Saxon-JS 2</b>: result <code>true()</code></details> |

## prod-ModuleImport

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

128 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K2-ModuleProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-simple | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-bad-ns | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| module-URIs-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-two-import | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-two-import-ok | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-collide-var-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-collide-var-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-collide-fn-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-collide-fn-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-emptyns | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-circular | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-19b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-20b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-28a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ModuleImport-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ModuleImport-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ModuleImport-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ModuleImport-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata6-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata6-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata6-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata6-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata6-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata6-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata6-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata8-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata8-001a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata8-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata8-002a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| errata8-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-pub-priv-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-module-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-module-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-module-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-module-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-NamedFunctionRef

exemplar: 546 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 546 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 546 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 532 ✅ · 3 ❌ · 0 ⚪

556 tests, 72 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| function-literal-001 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{}root", Saxon-JS 2 "xs:QName (&#92;"root&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{}root</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("root")</code></details> |
| function-literal-003 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-004 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{}root", Saxon-JS 2 "xs:QName (&#92;"root&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{}root</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("root")</code></details> |
| function-literal-005 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-006 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-007 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-008 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-009 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-010 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-011 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-012 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-013 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-014 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-015 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-016 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-017 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-018 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-019 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-020 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-021 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-022 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-023 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-024 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-025 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-026 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-027 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-028 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-029 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-030 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-031 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-032 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-033 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-033a | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-034 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-034a | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-035 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-036 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-037 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-038 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-039 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-040 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-041 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-042 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-043 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-044 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-045 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-046 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-047 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-048 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-049 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-050 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| function-literal-051 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-052 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| function-literal-053 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-054 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-055 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-056 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-057 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-058 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error without a code (Cannot read properties of undefined (reading 'N')).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"1"</code><br><b>Saxon-JS 2</b>: error without a code<br><b>Saxon-JS 2</b> ❌ no code: Cannot read properties of undefined (reading 'N')</details> |
| function-literal-059 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-060 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error without a code (Cannot read properties of undefined (reading 'N')).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"1"</code><br><b>Saxon-JS 2</b>: error without a code<br><b>Saxon-JS 2</b> ❌ no code: Cannot read properties of undefined (reading 'N')</details> |
| function-literal-061 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-062 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "3.141592653589793e0", Saxon-JS 2 "3.141592653589793"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3.141592653589793e0</code><br><b>Saxon-JS 2</b>: result <code>3.141592653589793</code></details> |
| function-literal-063 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-064 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-065 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-066 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e1", Saxon-JS 2 "10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e1</code><br><b>Saxon-JS 2</b>: result <code>10</code></details> |
| function-literal-067 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-068 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| function-literal-069 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-070 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| function-literal-071 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-072 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| function-literal-073 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-074 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| function-literal-075 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-076 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "8.414709848078965e-1", Saxon-JS 2 "0.8414709848078965"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>8.414709848078965e-1</code><br><b>Saxon-JS 2</b>: result <code>0.8414709848078965</code></details> |
| function-literal-077 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-078 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "5.403023058681398e-1", Saxon-JS 2 "0.5403023058681398"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5.403023058681398e-1</code><br><b>Saxon-JS 2</b>: result <code>0.5403023058681398</code></details> |
| function-literal-079 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-080 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5574077246549023e0", Saxon-JS 2 "1.5574077246549023"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5574077246549023e0</code><br><b>Saxon-JS 2</b>: result <code>1.5574077246549023</code></details> |
| function-literal-081 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-082 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.5707963267948966e0", Saxon-JS 2 "1.5707963267948966"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.5707963267948966e0</code><br><b>Saxon-JS 2</b>: result <code>1.5707963267948966</code></details> |
| function-literal-083 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-084 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0.0e0", Saxon-JS 2 "0"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0.0e0</code><br><b>Saxon-JS 2</b>: result <code>0</code></details> |
| function-literal-085 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-086 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.853981633974483e-1", Saxon-JS 2 "0.7853981633974483"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.853981633974483e-1</code><br><b>Saxon-JS 2</b>: result <code>0.7853981633974483</code></details> |
| function-literal-087 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-088 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "7.853981633974483e-1", Saxon-JS 2 "0.7853981633974483"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7.853981633974483e-1</code><br><b>Saxon-JS 2</b>: result <code>0.7853981633974483</code></details> |
| function-literal-089 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-090 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-091 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-092 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-093 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-094 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-095 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-096 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-097 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-098 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-099 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-100 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-101 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-102 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-103 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-104 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-105 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-106 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-107 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-108 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-109 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-110 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-111 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-112 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-113 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-114 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-115 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-116 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-117 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-118 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-119 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-120 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-121 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-122 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-123 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-124 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-125 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-126 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-127 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-128 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-129 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-130 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-131 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-132 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-133 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-134 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-135 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-136 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-137 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-138 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-139 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-140 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-141 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-142 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-143 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-144 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-145 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-146 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-147 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-148 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-149 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-150 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-151 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-152 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-153 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-154 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-155 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-155a | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-156 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"str&#92;"&#92;n&#92;"ng&#92;"", Saxon-JS 2 "&#92;"str&#92;" &#92;"ng&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"str" "ng"</code><br><b>Saxon-JS 2</b>: result <code>"str" "ng"</code></details> |
| function-literal-156a | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "c"</code></details> |
| function-literal-157 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-158 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"str&#92;"&#92;n&#92;"ng&#92;"", Saxon-JS 2 "&#92;"str&#92;" &#92;"ng&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"str" "ng"</code><br><b>Saxon-JS 2</b>: result <code>"str" "ng"</code></details> |
| function-literal-159 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-160 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;analyze-string-result xmlns=&#92;"http://www.w3.org/2005/xpath-functions&#92;"/&#62;", Saxon-JS 2 "&#60;analyze-string-result/&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;analyze-string-result xmlns="http://www.w3.org/2005/xpath-functions"/&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;analyze-string-result/&#62;</code></details> |
| function-literal-161 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-162 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "&#60;analyze-string-result xmlns=&#92;"http://www.w3.org/2005/xpath-functions&#92;"/&#62;", Saxon-JS 2 "&#60;analyze-string-result/&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;analyze-string-result xmlns="http://www.w3.org/2005/xpath-functions"/&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;analyze-string-result/&#62;</code></details> |
| function-literal-163 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-164 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-165 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-166 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-167 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-168 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-169 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-170 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-171 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-172 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-173 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-174 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-175 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-176 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-177 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-178 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-179 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-180 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-181 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-182 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-183 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-184 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-185 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-186 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-187 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-188 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-189 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-190 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-191 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-192 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-193 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-194 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2012-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2012-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2012-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2012-01-01T00:00:00Z")</code></details> |
| function-literal-195 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-196 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-197 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-198 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-199 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-200 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-201 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-202 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-203 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-204 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-205 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-206 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-207 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-208 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| function-literal-209 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-210 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-211 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-212 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-213 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-214 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-215 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-216 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| function-literal-217 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-218 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-219 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-220 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-221 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-222 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-223 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-224 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| function-literal-225 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-226 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"2012-01-01T00:00:00Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"2012-01-01T00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("2012-01-01T00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("2012-01-01T00:00:00Z")</code></details> |
| function-literal-227 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-228 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1969-12-31T14:00:00-10:00&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1969-12-31T14:00:00-10:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1969-12-31T14:00:00-10:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1969-12-31T14:00:00-10:00")</code></details> |
| function-literal-229 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-230 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2012-01-01Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2012-01-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2012-01-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2012-01-01Z")</code></details> |
| function-literal-231 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-232 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1969-12-31-10:00&#92;")", Saxon-JS 2 "xs:date (&#92;"1969-12-31-10:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1969-12-31-10:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1969-12-31-10:00")</code></details> |
| function-literal-233 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-234 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"00:00:00Z&#92;")", Saxon-JS 2 "xs:time (&#92;"00:00:00Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("00:00:00Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("00:00:00Z")</code></details> |
| function-literal-235 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-236 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"14:00:00-10:00&#92;")", Saxon-JS 2 "xs:time (&#92;"14:00:00-10:00&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("14:00:00-10:00")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("14:00:00-10:00")</code></details> |
| function-literal-237 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-238 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-239 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-240 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-241 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-242 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-243 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-244 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-245 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-246 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-247 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-248 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-249 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-250 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{http://www.example.org/}local", Saxon-JS 2 "xs:QName (&#92;"ns:local&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://www.example.org/}local</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("ns:local")</code></details> |
| function-literal-251 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-252 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{http://www.example.org/}local", Saxon-JS 2 "xs:QName (&#92;"ns:local&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://www.example.org/}local</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("ns:local")</code></details> |
| function-literal-253 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-254 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-255 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-256 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-257 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-258 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-259 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-260 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-261 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-262 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-263 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-264 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-265 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-266 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-267 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-268 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-269 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-270 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-271 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-272 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-273 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-274 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-275 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-276 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-277 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-278 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-279 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-280 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-281 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-282 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-283 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-284 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-285 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-286 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-287 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-288 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-289 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-290 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-291 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-292 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-293 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-294 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-295 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-296 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-297 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-298 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-299 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-300 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-301 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-302 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-303 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-304 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"c&#92;"&#92;n2&#92;n3", Saxon-JS 2 "1 &#92;"a&#92;" &#92;"b&#92;" &#92;"c&#92;" 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 "a" "b" "c" 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 "a" "b" "c" 2 3</code></details> |
| function-literal-305 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-306 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"c&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"c&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "c"</code><br><b>Saxon-JS 2</b>: result <code>"a" "c"</code></details> |
| function-literal-307 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-308 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n2&#92;n1", Saxon-JS 2 "3 2 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 2 1</code><br><b>Saxon-JS 2</b>: result <code>3 2 1</code></details> |
| function-literal-309 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-310 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-311 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-312 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-313 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-314 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-315 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-316 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-317 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-318 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-319 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-320 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-321 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-322 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-323 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-324 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-325 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-326 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-327 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-328 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-329 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-330 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-331 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-332 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-333 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-334 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-335 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-336 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-337 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-338 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-339 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-340 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-341 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-342 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-343 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-344 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-345 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-346 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-347 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-348 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-349 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-350 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-351 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-352 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-353 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-354 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-355 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-356 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-357 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-358 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-359 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-360 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-361 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-362 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"t355k9i0&#92;"", Saxon-HE "&#92;"d114&#92;""<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar</b>: result <code>"t355k9i0"</code><br><b>exemplar (async)</b>: result <code>"t107k9i0"</code><br><b>Saxon-HE</b>: result <code>"d114"</code><br><b>Saxon-JS 2</b>: result <code>"d20a"</code></details> |
| function-literal-363 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-364 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-365 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-366 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a document by URI |
| function-literal-367 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-368 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-369 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-370 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a collection |
| function-literal-371 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-372 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a collection |
| function-literal-373 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-374 | ✅ | ✅ | ✅ | ⏭️ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-", Saxon-HE "&#92;"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-1."<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-1.xml" "data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/…</code><br><b>Saxon-HE</b>: result <code>"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-1.xml" "data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/func…</code><br><b>Saxon-JS 2</b> ⏭️ reads a collection</details> |
| function-literal-375 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-376 | ✅ | ✅ | ✅ | ⏭️ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "&#92;"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-", Saxon-HE "&#92;"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-1."<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-1.xml" "data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/…</code><br><b>Saxon-HE</b>: result <code>"data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/function-lookup/collection-1.xml" "data/conformance/qt3/qt3tests-201a6e466940cdfc727f4babfedcde5332b9f578/fn/func…</code><br><b>Saxon-JS 2</b> ⏭️ reads a collection</details> |
| function-literal-377 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-378 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| function-literal-379 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-380 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| function-literal-381 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-382 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| function-literal-383 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-384 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| function-literal-385 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-386 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| function-literal-387 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-388 | ✅ | ✅ | ✅ | ⏭️ | <b>Saxon-JS 2</b> ⏭️ reads a text resource by URI |
| function-literal-389 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-390 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-391 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-392 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "", Saxon-HE "&#92;"ANDROID&#95;NDK&#95;HOME&#92;"&#92;n&#92;"ANDROID&#95;NDK&#95;ROOT&#92;"&#92;n&#92;"GITHUB&#95;EVENT&#95;NAME&#92;"&#92;n&#92;"HOMEBREW&#95;CLEANUP&#95;PERIODIC&#95;FULL&#95;DAYS&#92;"&#92;n&#92;"ANT&#95;HOME&#92;"&#92;n&#92;"GITHUB&#95;STEP&#95;SUMMARY&#92;"&#92;n&#92;"ANDROID&#95;HOME&#92;"&#92;n&#92;"GITHUB&#95;OUTPUT&#92;"&#92;n"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code></code><br><b>Saxon-HE</b>: result <code>"ANDROID&#95;NDK&#95;HOME" "ANDROID&#95;NDK&#95;ROOT" "GITHUB&#95;EVENT&#95;NAME" "HOMEBREW&#95;CLEANUP&#95;PERIODIC&#95;FULL&#95;DAYS" "ANT&#95;HOME" "GITHUB&#95;STEP&#95;SUMMARY" "ANDROID&#95;HOME" "GITHUB&#95;OUTPUT" "GHCUP&#95;INSTALL&#95;BASE&#95;PREFIX" "npm&#95;package&#95;version" "GITHUB&#95;REPOSITORY&#95;OWNER" "npm&#95;command" "JAVA&#95;HOME" "CI" "GITHUB&#95;RUN&#95;ATTEMPT" "GITHUB&#95;PATH…</code></details> |
| function-literal-393 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-394 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-395 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-396 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-397 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-398 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-399 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-400 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-401 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-402 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3", Saxon-JS 2 "1 2 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3</code><br><b>Saxon-JS 2</b>: result <code>1 2 3</code></details> |
| function-literal-403 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-404 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "3&#92;n3&#92;n3", Saxon-JS 2 "3 3 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>3 3 3</code><br><b>Saxon-JS 2</b>: result <code>3 3 3</code></details> |
| function-literal-405 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-406 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTimeStamp(&#92;"2026-12-23T21:56:58.928Z&#92;")", Saxon-HE "xs:dateTime(&#92;"2026-12-23T21:57:25.015444829Z&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar</b>: result <code>xs:dateTimeStamp("2026-12-23T21:56:58.928Z")</code><br><b>exemplar (async)</b>: result <code>xs:dateTimeStamp("2026-12-23T21:57:08.205Z")</code><br><b>Saxon-HE</b>: result <code>xs:dateTime("2026-12-23T21:57:25.015444829Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTimeStamp ("2026-12-23T22:04:29.753Z")</code></details> |
| function-literal-407 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-408 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"2026-12-23Z&#92;")", Saxon-JS 2 "xs:date (&#92;"2026-12-23Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("2026-12-23Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("2026-12-23Z")</code></details> |
| function-literal-409 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-410 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"21:56:58.928Z&#92;")", Saxon-HE "xs:time(&#92;"21:57:25.015932224Z&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar</b>: result <code>xs:time("21:56:58.928Z")</code><br><b>exemplar (async)</b>: result <code>xs:time("21:57:08.205Z")</code><br><b>Saxon-HE</b>: result <code>xs:time("21:57:25.015932224Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("22:04:29.754Z")</code></details> |
| function-literal-411 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-412 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT0S&#92;")", Saxon-HE "xs:duration(&#92;"PT0S&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT0S")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT0S")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT0S")</code></details> |
| function-literal-413 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-414 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-415 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-416 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-417 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-418 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-419 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-420 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "Q{http://www.w3.org/2005/xpath-functions}abs", Saxon-JS 2 "xs:QName (&#92;"abs&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://www.w3.org/2005/xpath-functions}abs</code><br><b>Saxon-JS 2</b>: result <code>xs:QName ("abs")</code></details> |
| function-literal-421 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-422 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-423 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-424 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "23&#92;n29", Saxon-JS 2 "23 29"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>23 29</code><br><b>Saxon-JS 2</b>: result <code>23 29</code></details> |
| function-literal-425 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-426 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4&#92;n6&#92;n8&#92;n10", Saxon-JS 2 "2 4 6 8 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4 6 8 10</code><br><b>Saxon-JS 2</b>: result <code>2 4 6 8 10</code></details> |
| function-literal-427 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-428 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-429 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-430 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-431 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-432 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ax&#92;"&#92;n&#92;"by&#92;"&#92;n&#92;"cz&#92;"", Saxon-JS 2 "&#92;"ax&#92;" &#92;"by&#92;" &#92;"cz&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ax" "by" "cz"</code><br><b>Saxon-JS 2</b>: result <code>"ax" "by" "cz"</code></details> |
| function-literal-433 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-434 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-435 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-436 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:dateTime(&#92;"1970-01-02T04:05:06Z&#92;")", Saxon-JS 2 "xs:dateTime (&#92;"1970-01-02T04:05:06Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:dateTime("1970-01-02T04:05:06Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:dateTime ("1970-01-02T04:05:06Z")</code></details> |
| function-literal-437 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-438 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:date(&#92;"1970-01-02Z&#92;")", Saxon-JS 2 "xs:date (&#92;"1970-01-02Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:date("1970-01-02Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:date ("1970-01-02Z")</code></details> |
| function-literal-439 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-440 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:time(&#92;"01:02:03Z&#92;")", Saxon-JS 2 "xs:time (&#92;"01:02:03Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:time("01:02:03Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:time ("01:02:03Z")</code></details> |
| function-literal-441 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-442 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:duration(&#92;"P5Y2M10DT15H&#92;")", Saxon-JS 2 "xs:duration (&#92;"P5Y2M10DT15H&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:duration("P5Y2M10DT15H")</code><br><b>Saxon-JS 2</b>: result <code>xs:duration ("P5Y2M10DT15H")</code></details> |
| function-literal-443 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-444 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:yearMonthDuration(&#92;"P1Y&#92;")", Saxon-HE "xs:duration(&#92;"P1Y&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:yearMonthDuration("P1Y")</code><br><b>Saxon-HE</b>: result <code>xs:duration("P1Y")</code><br><b>Saxon-JS 2</b>: result <code>xs:yearMonthDuration ("P1Y")</code></details> |
| function-literal-445 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-446 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> Different results. exemplar "xs:dayTimeDuration(&#92;"PT15H&#92;")", Saxon-HE "xs:duration(&#92;"PT15H&#92;")"<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async)</b>: result <code>xs:dayTimeDuration("PT15H")</code><br><b>Saxon-HE</b>: result <code>xs:duration("PT15H")</code><br><b>Saxon-JS 2</b>: result <code>xs:dayTimeDuration ("PT15H")</code></details> |
| function-literal-447 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-448 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"1&#92;")", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("1")</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| function-literal-449 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-450 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e0", Saxon-JS 2 "1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e0</code><br><b>Saxon-JS 2</b>: result <code>1</code></details> |
| function-literal-451 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-452 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-453 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-454 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-455 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-456 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-457 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-458 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-459 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-460 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-461 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-462 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-463 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-464 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-465 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-466 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-467 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-468 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-469 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-470 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-471 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-472 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-473 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-474 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-475 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-476 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-477 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-478 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-479 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-480 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-481 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-482 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYearMonth(&#92;"2001-10Z&#92;")", Saxon-JS 2 "xs:gYearMonth (&#92;"2001-10Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYearMonth("2001-10Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYearMonth ("2001-10Z")</code></details> |
| function-literal-483 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-484 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gYear(&#92;"2012Z&#92;")", Saxon-JS 2 "xs:gYear (&#92;"2012Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gYear("2012Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gYear ("2012Z")</code></details> |
| function-literal-485 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-486 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonthDay(&#92;"--11-01Z&#92;")", Saxon-JS 2 "xs:gMonthDay (&#92;"--11-01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonthDay("--11-01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonthDay ("--11-01Z")</code></details> |
| function-literal-487 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-488 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gDay(&#92;"---01Z&#92;")", Saxon-JS 2 "xs:gDay (&#92;"---01Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gDay("---01Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gDay ("---01Z")</code></details> |
| function-literal-489 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-490 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:gMonth(&#92;"--11Z&#92;")", Saxon-JS 2 "xs:gMonth (&#92;"--11Z&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:gMonth("--11Z")</code><br><b>Saxon-JS 2</b>: result <code>xs:gMonth ("--11Z")</code></details> |
| function-literal-491 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-492 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-493 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-494 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-495 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-496 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-497 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-498 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-499 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-500 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-501 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-502 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-503 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-504 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-505 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-506 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-507 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-508 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-509 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-510 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-511 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-512 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-513 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-514 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:base64Binary(&#92;"D74D35D35D35&#92;")", Saxon-JS 2 "xs:base64Binary (&#92;"D74D35D35D35&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:base64Binary("D74D35D35D35")</code><br><b>Saxon-JS 2</b>: result <code>xs:base64Binary ("D74D35D35D35")</code></details> |
| function-literal-515 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-516 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:hexBinary(&#92;"0FB7&#92;")", Saxon-JS 2 "xs:hexBinary (&#92;"0FB7&#92;")"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:hexBinary("0FB7")</code><br><b>Saxon-JS 2</b>: result <code>xs:hexBinary ("0FB7")</code></details> |
| function-literal-517 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-518 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-519 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-520 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: result. Saxon-JS 2: error XTDE0290 (Undeclared prefix: fn).<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>Q{http://www.w3.org/2005/xpath-functions}QName</code><br><b>Saxon-JS 2</b>: error XTDE0290<br><b>Saxon-JS 2</b> ❌ XTDE0290: Undeclared prefix: fn</details> |
| function-literal-523 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-524 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ID1&#92;"&#92;n&#92;"ID2&#92;"&#92;n&#92;"ID3&#92;"", Saxon-JS 2 "&#92;"ID1&#92;" &#92;"ID2&#92;" &#92;"ID3&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ID1" "ID2" "ID3"</code><br><b>Saxon-JS 2</b>: result <code>"ID1" "ID2" "ID3"</code></details> |
| function-literal-525 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-526 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"NMTOKEN1&#92;"&#92;n&#92;"NMTOKEN2&#92;"&#92;n&#92;"NMTOKEN3&#92;"", Saxon-JS 2 "&#92;"NMTOKEN1&#92;" &#92;"NMTOKEN2&#92;" &#92;"NMTOKEN3&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"NMTOKEN1" "NMTOKEN2" "NMTOKEN3"</code><br><b>Saxon-JS 2</b>: result <code>"NMTOKEN1" "NMTOKEN2" "NMTOKEN3"</code></details> |
| function-literal-527 | ✅ | ✅ | ✅ | ✅ |  |
| function-literal-528 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"ENTITY1&#92;"&#92;n&#92;"ENTITY2&#92;"&#92;n&#92;"ENTITY3&#92;"", Saxon-JS 2 "&#92;"ENTITY1&#92;" &#92;"ENTITY2&#92;" &#92;"ENTITY3&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"ENTITY1" "ENTITY2" "ENTITY3"</code><br><b>Saxon-JS 2</b>: result <code>"ENTITY1" "ENTITY2" "ENTITY3"</code></details> |
| function-literal-701 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-literal-702 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-literal-703 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-literal-704 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-literal-705 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-literal-706 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-literal-707 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| function-literal-708 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| named-function-ref-reserved-function-names-001 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-002 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-003 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-004 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-005 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-006 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-007 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-008 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-009 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-010 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-011 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-012 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-013 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-014 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| named-function-ref-reserved-function-names-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| named-function-ref-reserved-function-names-017 | ✅ | ✅ | ✅ | ✅ |  |
| named-function-ref-reserved-function-names-018 | ✅ | ✅ | ✅ | ✅ |  |

## prod-NamespaceDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

44 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| namespaceDecl-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| namespaceDecl-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NamespaceProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NamespaceProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NamespaceProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NamespaceProlog-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-declare-namespace-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-NameTest

exemplar: 51 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 51 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 51 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 46 ✅ · 5 ❌ · 0 ⚪

127 tests, 7 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| NodeTest003 | ✅ | ✅ | ✅ | ✅ |  |
| NodeTest004 | ✅ | ✅ | ✅ | ✅ |  |
| NodeTest005 | ✅ | ✅ | ✅ | ✅ |  |
| nametest-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;day&#62;Monday&#60;/day&#62;&#92;n&#60;day&#62;Tuesday&#60;/day&#62;", Saxon-JS 2 "&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code></details> |
| nametest-13 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;day&#62;Monday&#60;/day&#62;&#92;n&#60;day&#62;Tuesday&#60;/day&#62;", Saxon-JS 2 "&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;day&#62;Monday&#60;/day&#62; &#60;day&#62;Tuesday&#60;/day&#62;</code></details> |
| nametest-14 | ✅ | ✅ | ✅ | ✅ |  |
| nametest-15 | ✅ | ✅ | ✅ | ✅ |  |
| nametest-16 | ✅ | ✅ | ✅ | ✅ |  |
| nametest-17 | ✅ | ✅ | ✅ | ✅ |  |
| nametest-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| nametest-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-NameTest-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-NameTest-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-33 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-34 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-35 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0081 (XPST0081: The prefix "notDeclared" is not bound to a namespace at line 1, column 16). Saxon-JS 2: error XPST0003 (Type schema-element() not allowed: SaxonJS is not schema-aware).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0081<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0081, got XPST0003: Type schema-element() not allowed: SaxonJS is not schema-aware</details> |
| K2-NameTest-36 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0081 (XPST0081: The prefix "notDeclared" is not bound to a namespace at line 1, column 18). Saxon-JS 2: error XPST0003 (Type schema-attribute() not allowed: SaxonJS is not schema-aware).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0081<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0081, got XPST0003: Type schema-attribute() not allowed: SaxonJS is not schema-aware</details> |
| K2-NameTest-37 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0008 (XPST0008: There is no schema declaration of thisTypeDoesNotExistExample.Com at line 1, column 16). Saxon-JS 2: error XPST0003 (Type schema-element() not allowed: SaxonJS is not schema-aware).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0008<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0008, got XPST0003: Type schema-element() not allowed: SaxonJS is not schema-aware</details> |
| K2-NameTest-38 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0008 (XPST0008: There is no schema declaration of thisTypeDoesNotExistExample.Com at line 1, column 18). Saxon-JS 2: error XPST0003 (Type schema-attribute() not allowed: SaxonJS is not schema-aware).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0008<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0008, got XPST0003: Type schema-attribute() not allowed: SaxonJS is not schema-aware</details> |
| K2-NameTest-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-41 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-42 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-43 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-44 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-45 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-46 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-58 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-69 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-70 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-71 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-72 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-73 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-74 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-75 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-76 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-77 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-78 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-79 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-80 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-81 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-82 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0003 (XPST0003: Expected an operator or the end of the expression, but found ":" at line 1, column 6). Saxon-JS 2: error FORG0001 (Supplied value "child:" is not a valid xs:QName).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0003<br><b>Saxon-JS 2</b>: error FORG0001<br><b>Saxon-JS 2</b> ❌ expected XPST0003, got FORG0001: Supplied value "child:" is not a valid xs:QName</details> |
| K2-NameTest-83 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-84 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-85 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-86 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NameTest-87 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-88 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-89 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NameTest-90 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-NodeTest

exemplar: 29 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 29 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 25 ✅ · 4 ❌ · 0 ⚪

68 tests, 6 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| NodeTest001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "ew comments and PI nodes for testing --&#62;&#92;n&#60;!-- Comment 1 --&#62;&#92;n&#60;!-- Comment 2 --&#62;", Saxon-JS 2 "ew comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;!-- Comment 2 --&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;!-- Comment 2 --&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;!-- this file is a copy of bib.xml; just adds a few comments and PI nodes for testing --&#62; &#60;!-- Comment 1 --&#62; &#60;!-- Comment 2 --&#62;</code></details> |
| NodeTest002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;?PI1 Processing Instruction 1?&#62;&#92;n&#60;?PI2 Processing Instruction 2?&#62;", Saxon-JS 2 "&#60;?PI1 Processing Instruction 1?&#62; &#60;?PI2 Processing Instruction 2?&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;?PI2 Processing Instruction 2?&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;?PI1 Processing Instruction 1?&#62; &#60;?PI2 Processing Instruction 2?&#62;</code></details> |
| NodeTest006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest007-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest007-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest008-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest008-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest009-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest009-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest010-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest010-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest011-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest011-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest012-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest012-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest013-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTest013-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| NodeTesthc-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-5 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-6 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-7 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-10 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-12 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-13 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-14 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-15 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-16 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-17 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-18 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-19 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0008 (XPST0008: There is no schema declaration of thisTypeIsNotRecognizedExample.Com at line 1, column 30). Saxon-JS 2: error XPST0003 (Argument to document-node() must be an element type).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0008<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0008, got XPST0003: Argument to document-node() must be an element type</details> |
| K2-NodeTest-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-22 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-23 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-24 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-25 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0081 (XPST0081: The prefix "notBound" is not bound to a namespace at line 1, column 30). Saxon-JS 2: error XPST0003 (Argument to document-node() must be an element type).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0081<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0081, got XPST0003: Argument to document-node() must be an element type</details> |
| K2-NodeTest-26 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0081 (XPST0081: The prefix "notBound" is not bound to a namespace at line 1, column 16). Saxon-JS 2: error XPST0003 (Type schema-element() not allowed: SaxonJS is not schema-aware).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0081<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0081, got XPST0003: Type schema-element() not allowed: SaxonJS is not schema-aware</details> |
| K2-NodeTest-27 | ✅ | ✅ | ✅ | ❌ Wrong error | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> exemplar: error XPST0081 (XPST0081: The prefix "notBound" is not bound to a namespace at line 1, column 18). Saxon-JS 2: error XPST0003 (Type schema-attribute() not allowed: SaxonJS is not schema-aware).<br><b>exemplar, exemplar (async), Saxon-HE</b>: error XPST0081<br><b>Saxon-JS 2</b>: error XPST0003<br><b>Saxon-JS 2</b> ❌ expected XPST0081, got XPST0003: Type schema-attribute() not allowed: SaxonJS is not schema-aware</details> |
| K2-NodeTest-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-29 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-30 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-NodeTest-42 | ✅ | ✅ | ✅ | ✅ |  |
| K2-NodeTest-43 | ✅ | ✅ | ✅ | ✅ |  |

## prod-OptionDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

9 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| optiondeclprolog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| optiondeclprolog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OptionDeclarationProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OptionDeclarationProlog-1b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OptionDeclarationProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OptionDeclarationProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OptionDeclarationProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OptionDeclarationProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OptionDeclarationProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-OptionDecl.serialization

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

39 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Serialization-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-026a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-027a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-036 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Serialization-037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-OrExpr

exemplar: 329 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 329 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 329 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 329 ✅ · 0 ❌ · 0 ⚪

371 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| op-logical-and-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-036 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| op-logical-and-038 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-039 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-040 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-041 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-042 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-043 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-044 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-045 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-046 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-047 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-048 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-049 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-050 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-051 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-052 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-053 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-054 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-055 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-056 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-057 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-058 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-059 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-060 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-061 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-062 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-063 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-064 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-065 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-066 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-067 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-068 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-069 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-070 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-071 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-072 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-073 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-074 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-075 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-076 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-077 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-078 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-079 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-080 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-081 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-082 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-083 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-084 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-085 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-086 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-087 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-088 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-089 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-090 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-091 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-092 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-093 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-094 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-095 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-096 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-097 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-098 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-099 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-100 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-101 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-102 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-103 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-104 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-105 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-106 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-107 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-108 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-109 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-110 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-111 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-112 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-113 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-114 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-115 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-116 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-117 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-118 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-119 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-120 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-121 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-122 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-123 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-124 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-125 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-126 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-127 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-128 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-129 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-130 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-131 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-132 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-133 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-134 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-135 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-136 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-137 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-138 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-139 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-140 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-141 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-142 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-143 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-144 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-145 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-146 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-147 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-148 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-149 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-150 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-151 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-152 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-153 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-154 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-155 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-156 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-157 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-158 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-and-159 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-001 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-002 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-003 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-004 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-005 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-006 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-007 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-008 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-009 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-010 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-011 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-012 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-013 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-014 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-015 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-016 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-017 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-018 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-019 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-020 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-021 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-022 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-023 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-024 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-025 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-026 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-027 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-028 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-029 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-030 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-031 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-032 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-033 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-034 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-035 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-036 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-037 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-038 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-039 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-040 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-041 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-042 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-043 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-044 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-045 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-046 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-047 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-048 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-049 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-050 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-051 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-052 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-053 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-054 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-055 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-056 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-057 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-058 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-059 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-060 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-061 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-062 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-063 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-064 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-065 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-066 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-067 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-068 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-069 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-070 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-071 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-072 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-073 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-074 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-075 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-076 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-077 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-078 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-079 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-080 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-081 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-082 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-083 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-084 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-085 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-086 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-087 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-088 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-089 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-090 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-091 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-092 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-093 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-094 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-095 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-096 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-097 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-098 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-099 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-100 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-101 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-102 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-103 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-104 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-105 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-106 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-107 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-108 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-109 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-110 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-111 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-112 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-113 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-114 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-115 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-116 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-117 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-118 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-119 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-120 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-121 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-122 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-123 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-124 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-125 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-126 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-127 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-128 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-129 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-130 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-131 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-132 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-133 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-134 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-135 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-136 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-137 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-138 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-139 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-140 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-141 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-142 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-143 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-144 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-145 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-146 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-147 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-148 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-149 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-150 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-151 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-152 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-153 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-154 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-155 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-156 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-157 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-158 | ✅ | ✅ | ✅ | ✅ |  |
| op-logical-or-159 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-LogicExpr-46 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: result. Saxon-HE: error FORG0006 (Effective boolean value is defined only for sequences containing booleans, strings, numbers, URIs, or nodes).<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: result <code>true()</code><br><b>Saxon-HE</b>: error FORG0006</details> |
| K2-LogicExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-LogicExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-logical-and-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-logical-and-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-logical-or-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-logical-or-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-logical-or-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-OrderByClause

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

205 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| orderBy1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy29a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy52a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy53 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy54 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderBy68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-50 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-51 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-52 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-55 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-56 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-57 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-59 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbylocal-60 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderbywithout-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-46 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-47 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-48 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-OrderbyExprWithout-49 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-OrderingModeDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

27 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| orderDecl-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderdecl-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderdecl-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderdecl-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderdecl-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderDecl-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultOrderingProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultOrderingProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-DefaultOrderingProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultOrderingProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-DefaultOrderingProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-PathExpr

exemplar: 19 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 19 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 19 ✅ · 0 ❌ · 0 ⚪

28 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| PathExprErr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-5p | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-6 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-7p | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-8p | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-9p | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-10 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-11 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-12 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-13 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-15 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-16 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-17 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-19 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-20 | ✅ | ✅ | ✅ | ✅ |  |
| PathExpr-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| PathExpr-24 | ✅ | ✅ | ✅ | ✅ |  |

## prod-ParenthesizedExpr

exemplar: 14 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 14 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 14 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 14 ✅ · 0 ❌ · 0 ⚪

20 tests, 2 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Parenexpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-6 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-10 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Parenexpr-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n3", Saxon-JS 2 "1 3"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 3</code><br><b>Saxon-JS 2</b>: result <code>1 3</code></details> |
| Parenexpr-13 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5", Saxon-JS 2 "1 2 3 4 5"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5</code></details> |
| Parenexpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Parenexpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Parenexpr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Parenexpr-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Parenexpr-19 | ✅ | ✅ | ✅ | ✅ |  |
| Parenexpr-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-PositionalVar

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

34 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K-ForExprPositionalVar-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-ForExprPositionalVar-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprPositionalVar-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprPositionalVar-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprPositionalVar-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ForExprPositionalVar-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-Predicate

exemplar: 165 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 165 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 165 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 164 ✅ · 1 ❌ · 0 ⚪

207 tests, 24 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| filterexpressionhc1 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "pnum&#62;&#92;n &#60;hours&#62;40&#60;/hours&#62;&#92;n &#60;/employee&#62;&#92;n&#60;employee&#62;&#92;n &#60;empnum&#62;E1&#60;/empnum&#62;&#92;n &#60;pnum&#62;P3&#60;/pnum&#62;&#92;n &#60;hours&#62;80&#60;/hours&#62;&#92;n &#60;/employee&#62;&#92;n&#60;employee&#62;&#92;n &#60;empnum&#62;E2&#60;/empnu", Saxon-JS 2 "pnum&#62;&#92;n &#60;hours&#62;40&#60;/hours&#62;&#92;n &#60;/employee&#62; &#60;employee&#62;&#92;n &#60;empnum&#62;E1&#60;/empnum&#62;&#92;n &#60;pnum&#62;P3&#60;/pnum&#62;&#92;n &#60;hours&#62;80&#60;/hours&#62;&#92;n &#60;/employee&#62; &#60;employee&#62;&#92;n &#60;empnum&#62;E2&#60;/empnu"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/em…</code><br><b>Saxon-JS 2</b>: result <code>&#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/em…</code></details> |
| filterexpressionhc2 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4&#92;n6&#92;n8&#92;n10&#92;n12&#92;n14&#92;n16&#92;n18&#92;n20&#92;n22&#92;n24", Saxon-JS 2 "2 4 6 8 10 12 14 16 18 20 22 24"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4 6 8 10 12 14 16 18 20 22 24</code><br><b>Saxon-JS 2</b>: result <code>2 4 6 8 10 12 14 16 18 20 22 24</code></details> |
| filterexpressionhc3 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc4 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "pnum&#62;&#92;n &#60;hours&#62;40&#60;/hours&#62;&#92;n &#60;/employee&#62;&#92;n&#60;employee&#62;&#92;n &#60;empnum&#62;E1&#60;/empnum&#62;&#92;n &#60;pnum&#62;P3&#60;/pnum&#62;&#92;n &#60;hours&#62;80&#60;/hours&#62;&#92;n &#60;/employee&#62;&#92;n&#60;employee&#62;&#92;n &#60;empnum&#62;E2&#60;/empnu", Saxon-JS 2 "pnum&#62;&#92;n &#60;hours&#62;40&#60;/hours&#62;&#92;n &#60;/employee&#62; &#60;employee&#62;&#92;n &#60;empnum&#62;E1&#60;/empnum&#62;&#92;n &#60;pnum&#62;P3&#60;/pnum&#62;&#92;n &#60;hours&#62;80&#60;/hours&#62;&#92;n &#60;/employee&#62; &#60;employee&#62;&#92;n &#60;empnum&#62;E2&#60;/empnu"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/em…</code><br><b>Saxon-JS 2</b>: result <code>&#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E1&#60;/empnum&#62; &#60;pnum&#62;P3&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/em…</code></details> |
| filterexpressionhc5 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "10&#92;n11&#92;n12&#92;n13&#92;n14&#92;n15&#92;n16&#92;n17&#92;n18&#92;n19&#92;n20&#92;n21&#92;n22&#92;n23&#92;n24&#92;n25", Saxon-JS 2 "10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25</code><br><b>Saxon-JS 2</b>: result <code>10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25</code></details> |
| filterexpressionhc7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9", Saxon-JS 2 "1 2 3 4 5 6 7 8 9"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9</code></details> |
| filterexpressionhc8 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10", Saxon-JS 2 "1 2 3 4 5 6 7 8 9 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9 10</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9 10</code></details> |
| filterexpressionhc9 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n11", Saxon-JS 2 "1 2 3 4 5 6 7 8 9 11"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9 11</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9 11</code></details> |
| filterexpressionhc11 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "5&#92;n10", Saxon-JS 2 "5 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>5 10</code><br><b>Saxon-JS 2</b>: result <code>5 10</code></details> |
| filterexpressionhc13 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc14 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc15 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc16 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc17 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "6&#92;n7", Saxon-JS 2 "6 7"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6 7</code><br><b>Saxon-JS 2</b>: result <code>6 7</code></details> |
| filterexpressionhc18 | ✅ | ✅ | ✅ | ✅ |  |
| filterexpressionhc19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11", Saxon-JS 2 "6 7 8 9 10 11"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6 7 8 9 10 11</code><br><b>Saxon-JS 2</b>: result <code>6 7 8 9 10 11</code></details> |
| filterexpressionhc20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "7&#92;n8&#92;n9&#92;n10&#92;n11", Saxon-JS 2 "7 8 9 10 11"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>7 8 9 10 11</code><br><b>Saxon-JS 2</b>: result <code>7 8 9 10 11</code></details> |
| filterexpressionhc21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n2&#92;n3&#92;n4&#92;n5&#92;n6&#92;n7&#92;n8&#92;n9&#92;n10&#92;n11", Saxon-JS 2 "1 2 3 4 5 6 7 8 9 10 11"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 2 3 4 5 6 7 8 9 10 11</code><br><b>Saxon-JS 2</b>: result <code>1 2 3 4 5 6 7 8 9 10 11</code></details> |
| filterexpressionhc22 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FilterExpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-FilterExpr-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-42 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-43 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-44 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-45 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-53 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-54 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-55 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-56 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-57 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-58 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-59 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-60 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-61 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-62 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-63 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-64 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-65 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-66 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-67 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-68 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-69 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-70 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-71 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-72 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-73 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-74 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-75 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-76 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-77 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-78 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-79 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-80 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-81 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-82 | ✅ | ✅ | ✅ | ❌ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "0", Saxon-JS 2 "0 1 2"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>0</code><br><b>Saxon-JS 2</b>: result <code>0 1 2</code></details> |
| K-FilterExpr-83 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-84 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-85 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-86 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-87 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-88 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-89 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-90 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-91 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-92 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-93 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-94 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-95 | ✅ | ✅ | ✅ | ✅ |  |
| K-FilterExpr-96 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FilterExpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FilterExpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FilterExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-FilterExpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FilterExpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FilterExpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FilterExpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-FilterExpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| predicates-1 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-2 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-3 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-4 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-5 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-6 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-7 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-8 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-9 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-10 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-11 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-12 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-13 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-14 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-17 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-18 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-19 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-20 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;", Saxon-JS 2 "&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code></details> |
| predicates-22 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;", Saxon-JS 2 "&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code></details> |
| predicates-23 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-24 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "pnum&#62;&#92;n &#60;hours&#62;40&#60;/hours&#62;&#92;n &#60;/employee&#62;&#92;n&#60;employee name=&#92;"John Doe 8&#92;" gender=&#92;"male&#92;"&#62;&#92;n &#60;empnum&#62;E2&#60;/empnum&#62;&#92;n &#60;pnum&#62;P2&#60;/pnum&#62;&#92;n &#60;hours&#62;80&#60;/hours&#62;&#92;n &#60;/employee&#62;", Saxon-JS 2 "pnum&#62;&#92;n &#60;hours&#62;40&#60;/hours&#62;&#92;n &#60;/employee&#62; &#60;employee name=&#92;"John Doe 8&#92;" gender=&#92;"male&#92;"&#62;&#92;n &#60;empnum&#62;E2&#60;/empnum&#62;&#92;n &#60;pnum&#62;P2&#60;/pnum&#62;&#92;n &#60;hours&#62;80&#60;/hours&#62;&#92;n &#60;/employee&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;employee name="Jane Doe 7" gender="female"&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee name="John Doe 8" gender="male"&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/employee&#62; &#60;employee name="Jane Doe 9" gender="female"&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;employee name="Jane Doe 7" gender="female"&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P1&#60;/pnum&#62; &#60;hours&#62;40&#60;/hours&#62; &#60;/employee&#62; &#60;employee name="John Doe 8" gender="male"&#62; &#60;empnum&#62;E2&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;/employee&#62; &#60;employee name="Jane Doe 9" gender="female"&#62; &#60;empnum&#62;E3&#60;/empnum&#62; &#60;pnum&#62;P2&#60;/pnum&#62;…</code></details> |
| predicates-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| predicates-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| predicates-27 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;", Saxon-JS 2 "&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code></details> |
| predicates-28 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;&#92;n&#60;hours&#62;80&#60;/hours&#62;", Saxon-JS 2 "&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code><br><b>Saxon-JS 2</b>: result <code>&#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62; &#60;hours&#62;80&#60;/hours&#62;</code></details> |
| predicates-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| predicates-30 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"E1&#92;"&#92;n&#92;"P1&#92;"&#92;n&#92;"E1&#92;"&#92;n&#92;"P3&#92;"", Saxon-JS 2 "&#92;"E1&#92;" &#92;"P1&#92;" &#92;"E1&#92;" &#92;"P3&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"E1" "P1" "E1" "P3"</code><br><b>Saxon-JS 2</b>: result <code>"E1" "P1" "E1" "P3"</code></details> |
| predicates-31 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"E1&#92;"&#92;n&#92;"P1&#92;"&#92;n&#92;"E1&#92;"&#92;n&#92;"P3&#92;"&#92;n&#92;"E1&#92;"&#92;n&#92;"P5&#92;"&#92;n&#92;"E2&#92;"&#92;n&#92;"P1&#92;"", Saxon-JS 2 "&#92;"E1&#92;" &#92;"P1&#92;" &#92;"E1&#92;" &#92;"P3&#92;" &#92;"E1&#92;" &#92;"P5&#92;" &#92;"E2&#92;" &#92;"P1&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"E1" "P1" "E1" "P3" "E1" "P5" "E2" "P1"</code><br><b>Saxon-JS 2</b>: result <code>"E1" "P1" "E1" "P3" "E1" "P5" "E2" "P1"</code></details> |
| predicates-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| predicates-33 | ✅ | ✅ | ✅ | ✅ |  |
| predicates-34 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"E1P3&#92;"&#92;n&#92;"E2P2&#92;"&#92;n&#92;"E4P5&#92;"", Saxon-JS 2 "&#92;"E1P3&#92;" &#92;"E2P2&#92;" &#92;"E4P5&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"E1P3" "E2P2" "E4P5"</code><br><b>Saxon-JS 2</b>: result <code>"E1P3" "E2P2" "E4P5"</code></details> |
| predicates-35 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"E1P1&#92;"&#92;n&#92;"E2P1&#92;"&#92;n&#92;"E4P4&#92;"", Saxon-JS 2 "&#92;"E1P1&#92;" &#92;"E2P1&#92;" &#92;"E4P4&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"E1P1" "E2P1" "E4P4"</code><br><b>Saxon-JS 2</b>: result <code>"E1P1" "E2P1" "E4P4"</code></details> |
| predicates-36 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"E1P1&#92;"&#92;n&#92;"E2P1&#92;"&#92;n&#92;"E4P4&#92;"", Saxon-JS 2 "&#92;"E1P1&#92;" &#92;"E2P1&#92;" &#92;"E4P4&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"E1P1" "E2P1" "E4P4"</code><br><b>Saxon-JS 2</b>: result <code>"E1P1" "E2P1" "E4P4"</code></details> |
| predicatesns-1 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-2 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-3 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-4 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-5 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-6 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-7 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-8 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-9 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-10 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-11 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-12 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-13 | ✅ | ✅ | ✅ | ✅ |  |
| predicatesns-14 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Predicates-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Predicates-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Predicates-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Predicates-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Predicates-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Predicates-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Predicates-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Predicates-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Predicates-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-filterexpr-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-first-in-sequence-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-filter-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "6&#92;n12&#92;n18&#92;n24&#92;n30&#92;n36&#92;n42&#92;n48&#92;n54&#92;n60&#92;n66&#92;n72&#92;n78&#92;n84&#92;n90&#92;n96", Saxon-JS 2 "6 12 18 24 30 36 42 48 54 60 66 72 78 84 90 96"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>6 12 18 24 30 36 42 48 54 60 66 72 78 84 90 96</code><br><b>Saxon-JS 2</b>: result <code>6 12 18 24 30 36 42 48 54 60 66 72 78 84 90 96</code></details> |
| filter-limits-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| filter-limits-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| filter-limits-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| filter-limits-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| filter-limits-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| filter-limits-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| filter-limits-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| filter-limits-008 | ✅ | ✅ | ✅ | ✅ |  |
| filter-limits-009 | ✅ | ✅ | ✅ | ✅ |  |
| filter-limits-010 | ✅ | ✅ | ✅ | ✅ |  |

## prod-QuantifiedExpr

exemplar: 161 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 161 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 161 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 161 ✅ · 0 ❌ · 0 ⚪

203 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| quantExpr-1 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-2 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-3 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-4 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-5 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-6 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-7 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-8 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-9 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-10 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-11 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-12 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-13 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-14 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-15 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-16 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-17 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-18 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-19 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-20 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-21 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-22 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-23 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-24 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-25 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-26 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-27 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-28 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-29 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-30 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-31 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-32 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-33 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-34 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-35 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-36 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-37 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-38 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-39 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-40 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-41 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-42 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-43 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-44 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-45 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-46 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-47 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-48 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-49 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-50 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-51 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-52 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-53 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-54 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-55 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-56 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-57 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-58 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-59 | ✅ | ✅ | ✅ | ✅ |  |
| quantExpr-60 | ✅ | ✅ | ✅ | ✅ |  |
| quantexpr-61 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| quantexpr-62 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| quantexpr-63 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| quantexpr-64 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| quantexpr-65 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| quantexpr-66 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| quantexpr-67 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| quantexpr-68 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWithout-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWithout-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWithout-44 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWithout-45 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWithout-46 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-47 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-48 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-49 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-50 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-51 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-52 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-53 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-54 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-55 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-56 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-57 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-58 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-59 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-60 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-61 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-62 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-63 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-64 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-65 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-66 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-67 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-68 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-69 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-70 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-71 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-72 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-73 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-74 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-75 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-76 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-77 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-78 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-79 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-80 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-81 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-82 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-83 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-84 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-85 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-86 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-87 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-88 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-89 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-90 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-91 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-92 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-93 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-94 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-95 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-96 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-97 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-98 | ✅ | ✅ | ✅ | ✅ |  |
| K-QuantExprWithout-99 | ✅ | ✅ | ✅ | ✅ |  |
| K2-QuantExprWithout-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-QuantExprWithout-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-QuantExprWithout-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-QuantExprWithout-4 | ✅ | ✅ | ✅ | ✅ |  |
| K2-QuantExprWithout-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-QuantExprWithout-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-QuantExprWithout-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-QuantExprWithout-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-QuantExprWithout-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-QuantExprWith-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-every-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-some-001 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-every-002 | ✅ | ✅ | ✅ | ✅ |  |

## prod-ReturnClause

exemplar: 15 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 15 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 15 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 15 ✅ · 0 ❌ · 0 ⚪

21 tests, 10 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| ReturnExpr001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ReturnExpr002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ReturnExpr003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ReturnExpr004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ReturnExpr005 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000001&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000002&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000003&#60;/FileName&#62;&#92;n&#60;FileName&#62;Fi", Saxon-JS 2 "&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;Fi"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;File00000000004&#60;/FileName&#62; &#60;FileName&#62;File00000000005&#60;/FileName&#62; &#60;FileName&#62;File00000000006&#60;/FileName&#62; &#60;FileName&#62;File00000000007&#60;/FileName&#62; &#60;Fil…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;File00000000004&#60;/FileName&#62; &#60;FileName&#62;File00000000005&#60;/FileName&#62; &#60;FileName&#62;File00000000006&#60;/FileName&#62; &#60;FileName&#62;File00000000007&#60;/FileName&#62; &#60;Fil…</code></details> |
| ReturnExpr006 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"File00000000000&#92;"&#92;n&#92;"File00000000001&#92;"&#92;n&#92;"File00000000002&#92;"&#92;n&#92;"File00000000003&#92;"&#92;n&#92;"File00000000004&#92;"&#92;n&#92;"File00000000005&#92;"&#92;n&#92;"File00000000006&#92;"&#92;n&#92;"File00000000007&#92;"&#92;n&#92;"File00000000008", Saxon-JS 2 "&#92;"File00000000000&#92;" &#92;"File00000000001&#92;" &#92;"File00000000002&#92;" &#92;"File00000000003&#92;" &#92;"File00000000004&#92;" &#92;"File00000000005&#92;" &#92;"File00000000006&#92;" &#92;"File00000000007&#92;" &#92;"File00000000008"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code><br><b>Saxon-JS 2</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code></details> |
| ReturnExpr007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "olderName&#62;Folder00000000000&#60;/FolderName&#62;&#92;n&#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62;&#92;n&#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62;&#92;n&#60;FolderName&#62;Folder00000000000&#60;/Fo", Saxon-JS 2 "olderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/Fo"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62;…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62;…</code></details> |
| ReturnExpr008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1&#92;n1", Saxon-JS 2 "1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1</code><br><b>Saxon-JS 2</b>: result <code>1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1</code></details> |
| ReturnExpr009 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FileName&#62;Fi", Saxon-JS 2 "&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;Fi"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;Fil…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;Fil…</code></details> |
| ReturnExpr010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ReturnExpr011 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "olderName&#62;Folder00000000000&#60;/FolderName&#62;&#92;n&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62;&#92;n&#60;FileName&#62;File00000000001&#60;/FileName&#62;&#92;n&#60;F", Saxon-JS 2 "olderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;F"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File000…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FolderName&#62;Folder00000000000&#60;/FolderName&#62; &#60;FileName&#62;File000…</code></details> |
| ReturnExpr012 | ✅ | ✅ | ✅ | ✅ |  |
| ReturnExpr013 | ✅ | ✅ | ✅ | ✅ |  |
| ReturnExpr014 | ✅ | ✅ | ✅ | ✅ |  |
| ReturnExpr015 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#60;FileName&#62;File00000000000&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000001&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000002&#60;/FileName&#62;&#92;n&#60;FileName&#62;File00000000003&#60;/FileName&#62;&#92;n&#60;FileName&#62;Fi", Saxon-JS 2 "&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;Fi"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;File00000000004&#60;/FileName&#62; &#60;FileName&#62;File00000000005&#60;/FileName&#62; &#60;FileName&#62;File00000000006&#60;/FileName&#62; &#60;FileName&#62;File00000000007&#60;/FileName&#62; &#60;Fil…</code><br><b>Saxon-JS 2</b>: result <code>&#60;FileName&#62;File00000000000&#60;/FileName&#62; &#60;FileName&#62;File00000000001&#60;/FileName&#62; &#60;FileName&#62;File00000000002&#60;/FileName&#62; &#60;FileName&#62;File00000000003&#60;/FileName&#62; &#60;FileName&#62;File00000000004&#60;/FileName&#62; &#60;FileName&#62;File00000000005&#60;/FileName&#62; &#60;FileName&#62;File00000000006&#60;/FileName&#62; &#60;FileName&#62;File00000000007&#60;/FileName&#62; &#60;Fil…</code></details> |
| ReturnExpr016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| ReturnExpr017 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.00233e3&#92;n1.00333e3&#92;n1.00433e3&#92;n1.00533e3&#92;n1.00633e3&#92;n1.00733e3&#92;n1.00833e3&#92;n1.00933e3&#92;n1.01033e3&#92;n1.01133e3&#92;n1.01233e3&#92;n1.01333e3&#92;n1.01433e3&#92;n1.01533e3&#92;n1.01633e3&#92;n1.01733e3&#92;n", Saxon-JS 2 "1002.33 1003.33 1004.33 1005.33 1006.33 1007.33 1008.33 1009.33 1010.33 1011.33 1012.33 1013.33 1014.33 1015.33 1016.33 1017.33 1018.33 1019.33 1020.33 1021.33 "<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.00233e3 1.00333e3 1.00433e3 1.00533e3 1.00633e3 1.00733e3 1.00833e3 1.00933e3 1.01033e3 1.01133e3 1.01233e3 1.01333e3 1.01433e3 1.01533e3 1.01633e3 1.01733e3 1.01833e3 1.01933e3 1.02033e3 1.02133e3 1.02233e3 1.02333e3 1.02433e3 1.02533e3 1.02633e3 1.02733e3 1.02833e3 1.02933e3 1.03033e3 1.03133e3 …</code><br><b>Saxon-JS 2</b>: result <code>1002.33 1003.33 1004.33 1005.33 1006.33 1007.33 1008.33 1009.33 1010.33 1011.33 1012.33 1013.33 1014.33 1015.33 1016.33 1017.33 1018.33 1019.33 1020.33 1021.33 1022.33 1023.33 1024.33 1025.33 1026.33 1027.33 1028.33 1029.33 1030.33 1031.33 1032.33</code></details> |
| ReturnExpr018 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "false()&#92;nfalse()&#92;nfalse()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntrue()&#92;ntru", Saxon-JS 2 "false() false() false() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() tru"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>false() false() false() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true()</code><br><b>Saxon-JS 2</b>: result <code>false() false() false() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true() true()</code></details> |
| ReturnExpr019 | ✅ | ✅ | ✅ | ✅ |  |
| ReturnExpr020 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"File00000000000&#92;"&#92;n&#92;"File00000000001&#92;"&#92;n&#92;"File00000000002&#92;"&#92;n&#92;"File00000000003&#92;"&#92;n&#92;"File00000000004&#92;"&#92;n&#92;"File00000000005&#92;"&#92;n&#92;"File00000000006&#92;"&#92;n&#92;"File00000000007&#92;"&#92;n&#92;"File00000000008", Saxon-JS 2 "&#92;"File00000000000&#92;" &#92;"File00000000001&#92;" &#92;"File00000000002&#92;" &#92;"File00000000003&#92;" &#92;"File00000000004&#92;" &#92;"File00000000005&#92;" &#92;"File00000000006&#92;" &#92;"File00000000007&#92;" &#92;"File00000000008"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code><br><b>Saxon-JS 2</b>: result <code>"File00000000000" "File00000000001" "File00000000002" "File00000000003" "File00000000004" "File00000000005" "File00000000006" "File00000000007" "File00000000008" "File00000000009" "File00000000010" "File00000000011" "File00000000012" "File00000000013" "File00000000014" "File00000000015" "File0000000…</code></details> |
| K2-ReturnExpr-1 | ✅ | ✅ | ✅ | ✅ |  |

## prod-SchemaImport

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

140 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| schema-import-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| modules-schema-context | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| schema-import-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema032a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema032b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema032c | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema040 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema040a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema042 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema043 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema044 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema061 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema062 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema063 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema063q02-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema064 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema065 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema070 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema072-01 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema072-02 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema072-03 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema072-04 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema072-05 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema072-06 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema080 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema083 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema265 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema266 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90031-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90041-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90042-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90051-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90061-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90071-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90081-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90082-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90101-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90102-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90131-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90151-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90171-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90172-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90401-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90431-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90431-no-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90611-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90612-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90613-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90614-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90621-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90631-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90701-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90702-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| qischema90703-err | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| substitution-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-element-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validated-schema-element-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validated-schema-element-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validated-schema-element-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validated-schema-element-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-attribute-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-schema-attribute-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-default-attribute-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-default-attribute-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-fixed-attribute-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-fixed-attribute-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-SequenceType

exemplar: 21 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 21 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 21 ✅ · 0 ❌ · 0 ⚪

21 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| sequence-type-1 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-2 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-3 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-4 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-5 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-6 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-7 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-8 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-9 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-10 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-11 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-12 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-13 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-14 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-15 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-16 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-17 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-18 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-19 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-20 | ✅ | ✅ | ✅ | ✅ |  |
| sequence-type-21 | ✅ | ✅ | ✅ | ✅ |  |

## prod-SquareArrayConstructor

exemplar: 2 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 2 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 2 ✅ · 0 ❌ · 0 ⚪

6 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| SquareArray-001 | ✅ | ✅ | ✅ | ✅ |  |
| SquareArray-003 | ✅ | ✅ | ✅ | ✅ |  |
| SquareArray-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SquareArray-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SquareArray-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SquareArray-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-StepExpr

exemplar: 3 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 3 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 3 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 3 ✅ · 0 ❌ · 0 ⚪

58 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K2-Steps-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-8 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Steps-9 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Steps-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-11 | ✅ | ✅ | ✅ | ✅ |  |
| K2-Steps-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-Steps-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-1a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-2a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-3a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-5a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-7a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-8a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Steps-leading-lone-slash-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-StringConstructor

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

52 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| string-constructor-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-901 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-902 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-903 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-904 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-905 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-906 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-907 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-908 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-909 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-910 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-911 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-912 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-913 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-914 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-915 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-916 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-917 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| string-constructor-918 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-SwitchExpr

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

27 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| switch-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-901 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-902 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-903 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-904 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-905 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-906 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-907 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-908 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| switch-909 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-TreatExpr

exemplar: 61 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 61 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 61 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 61 ✅ · 0 ❌ · 0 ⚪

71 tests, 13 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| treat-as-1 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-2 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-3 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-4 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-5 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-6 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"100&#92;")", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("100")</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-7 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e2", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e2</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-8 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-9 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-10 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-11 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-12 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "100&#92;n100&#92;n100", Saxon-JS 2 "100 100 100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>100 100 100</code><br><b>Saxon-JS 2</b>: result <code>100 100 100</code></details> |
| treat-as-13 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "100&#92;n1.0e2&#92;nxs:float(&#92;"100&#92;")&#92;n100", Saxon-JS 2 "100 100 100 100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>100 1.0e2 xs:float("100") 100</code><br><b>Saxon-JS 2</b>: result <code>100 100 100 100</code></details> |
| treat-as-14 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"100&#92;")", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("100")</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-15 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e2", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e2</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-16 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-17 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-18 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"100&#92;")", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("100")</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-19 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e2", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e2</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-20 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "1.0e2", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>1.0e2</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-21 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> Different results. exemplar "xs:float(&#92;"100&#92;")", Saxon-JS 2 "100"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>xs:float("100")</code><br><b>Saxon-JS 2</b>: result <code>100</code></details> |
| treat-as-22 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-23 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-24 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-25 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-26 | ✅ | ✅ | ✅ | ✅ |  |
| treat-as-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-SeqExprTreat-17 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprTreat-1 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprTreat-2 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprTreat-3 | ✅ | ✅ | ✅ | ✅ |  |
| K2-SeqExprTreat-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-001 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4&#92;n6&#92;n8&#92;n10", Saxon-JS 2 "2 4 6 8 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4 6 8 10</code><br><b>Saxon-JS 2</b>: result <code>2 4 6 8 10</code></details> |
| cbcl-treat-as-002 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4&#92;n6&#92;n8&#92;n10", Saxon-JS 2 "2 4 6 8 10"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4 6 8 10</code><br><b>Saxon-JS 2</b>: result <code>2 4 6 8 10</code></details> |
| cbcl-treat-as-003 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-004 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-005 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-006 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-007 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "2&#92;n4", Saxon-JS 2 "2 4"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>2 4</code><br><b>Saxon-JS 2</b>: result <code>2 4</code></details> |
| cbcl-treat-as-009 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-010 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-011 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-012 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-013 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-014 | ✅ | ✅ | ✅ | ✅ |  |
| cbcl-treat-as-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-treat-as-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-TryCatchExpr

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

173 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| try-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| no-try-catch-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| no-try-catch-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| no-try-catch-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-static-error-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-static-error-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-static-error-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-static-error-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-type-error-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-type-error-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-type-error-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-type-error-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-before-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-before-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-before-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-before-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-after-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-after-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-after-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-after-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-dynamic-error-outside-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-no-error-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-no-error-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-no-error-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-no-error-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-no-error-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-tests-namespace-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-tests-namespace-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-no-matching-catch-clause-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-no-matching-catch-clause-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-no-matching-catch-clause-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-no-matching-catch-clause-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-no-matching-catch-clause-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-name-no-matching-catch-clause-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-several-name-tests-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-several-name-tests-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-several-name-tests-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-first-matching-catch-clause-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-code-variable-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-description-variable-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-description-variable-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-description-variable-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-value-variable-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-value-variable-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-value-variable-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-module-variable-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-module-variable-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-module-variable-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-line-number-variable-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-line-number-variable-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-line-number-variable-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-column-number-variable-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-column-number-variable-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-column-number-variable-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-other-variable-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-dynamic-error-in-catch-clause-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-dynamic-error-in-catch-clause-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-dynamic-error-in-catch-clause-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-dynamic-error-in-catch-clause-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-err-dynamic-error-in-catch-clause-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-function-call-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-function-call-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-function-call-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-function-call-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-error-function-with-static-error-code | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-variable-binding-outside-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-variable-binding-outside-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-variable-binding-outside-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-variable-binding-outside-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-variable-binding-outside-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-variable-binding-outside-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-optimizations-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-optimizations-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-optimizations-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-spec-example-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-spec-example-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-spec-example-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-spec-example-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-spec-example-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-function-result-type-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-13b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-all-dynamic-errors-caught-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-nest-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-nest-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| try-catch-fn-error-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-TypeswitchExpr

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

73 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| typeswitchhc1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitchhc25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-sequenceExprTypeswitch-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-sequenceExprTypeswitch-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-nomatch | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-nomatch-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-branch-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-branch-1-dup | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-branch-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-branch-2-dup | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-branch-both | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-branch-both-dup | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-multi | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-union-in-xquery-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-112 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-113 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-114 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-115 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-116 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-117 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-118 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| typeswitch-119 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-typeswitch-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-typeswitch-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-typeswitch-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-typeswitch-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-typeswitch-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-typeswitch-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-UnorderedExpr

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

28 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| Orderexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| Orderexpr-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderedunorderedexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderedunorderedexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderedunorderedexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderedunorderedexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderedunorderedexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| orderedunorderedexpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OrderExpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OrderExpr-1a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OrderExpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OrderExpr-2a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OrderExpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-OrderExpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-UnaryLookup

exemplar: 31 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 31 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 31 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 31 ✅ · 0 ❌ · 0 ⚪

34 tests, 5 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| UnaryLookup-001 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-002 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-003 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-004 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-005 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-006 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-007 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93;&#92;n&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;", Saxon-JS 2 "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93; &#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code></details> |
| UnaryLookup-008 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;&#92;n&#91;&#92;"e&#92;",&#92;"f&#92;",&#92;"b&#92;"&#93;", Saxon-JS 2 "&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93; &#91;&#92;"e&#92;",&#92;"f&#92;",&#92;"b&#92;"&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;"b","c","d"&#93; &#91;"e","f","b"&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;"b","c","d"&#93; &#91;"e","f","b"&#93;</code></details> |
| UnaryLookup-009 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-010 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-011 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-012 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-013 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-014 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93;&#92;n&#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;", Saxon-JS 2 "&#91;&#92;"a&#92;",&#92;"b&#92;",&#92;"c&#92;"&#93; &#91;&#92;"b&#92;",&#92;"c&#92;",&#92;"d&#92;"&#93;"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code><br><b>Saxon-JS 2</b>: result <code>&#91;"a","b","c"&#93; &#91;"b","c","d"&#93;</code></details> |
| UnaryLookup-015 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-016 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-017 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-018 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-019 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UnaryLookup-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UnaryLookup-022 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-023 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "&#92;"a&#92;"&#92;n&#92;"b&#92;"&#92;n&#92;"e&#92;"", Saxon-JS 2 "&#92;"a&#92;" &#92;"b&#92;" &#92;"e&#92;""<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>"a" "b" "e"</code><br><b>Saxon-JS 2</b>: result <code>"a" "b" "e"</code></details> |
| UnaryLookup-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| UnaryLookup-025 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-040 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-041 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-042 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-043 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-044 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-045 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ</summary><b>Outputs differ.</b> The same result, written differently: indentation. exemplar "map{1:1,2:2,3:3}&#92;nmap{1:2,2:3,3:4}", Saxon-JS 2 "map{1:1,2:2,3:3} map{1:2,2:3,3:4}"<br><b>exemplar, exemplar (async), Saxon-HE</b>: result <code>map{1:1,2:2,3:3} map{1:2,2:3,3:4}</code><br><b>Saxon-JS 2</b>: result <code>map{1:1,2:2,3:3} map{1:2,2:3,3:4}</code></details> |
| UnaryLookup-046 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-047 | ✅ | ✅ | ✅ | ✅ |  |
| UnaryLookup-048 | ✅ | ✅ | ✅ | ✅ |  |

## prod-ValidateExpr

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

86 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| validateexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-28 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-29 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-30 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-32 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-33 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-34 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-35 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-36 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-37 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-38 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-39 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-40 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-41 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-42 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-43 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ValidateExpression-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-constraints-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-constraints-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-constraints-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-constraints-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-sc-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-sc-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-sc-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-sc-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-sc-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-sc-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-sc-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validateexpr-sc-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-101 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-102 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-103 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-104 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-105 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-106 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-107 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-91011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-91012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-91013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-91014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-91015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-91016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| validate-as-91017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-validateexpr-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-ValueComp

exemplar: 95 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 95 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 95 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 95 ✅ · 0 ❌ · 0 ⚪

101 tests, 1 with outputs that differ.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| K-ValCompTypeChecking-1 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-2 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-3 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-4 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-5 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-6 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-7 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-8 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-9 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-10 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-11 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-12 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-13 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-14 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-15 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-16 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-17 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-18 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-19 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-20 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-21 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-22 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-23 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-24 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-25 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-26 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-27 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-28 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-29 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-30 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-31 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-32 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-33 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-34 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-35 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-36 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-37 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-38 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-39 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-40 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-41 | ✅ | ✅ | ✅ | ✅ |  |
| K-ValCompTypeChecking-42 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| value-comparison-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| value-comparison-5 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-6 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-7 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-8 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-9 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-10 | ✅ | ✅ | ✅ | ✅ | <details><summary>≠ outputs differ (allowed)</summary><b>Outputs differ.</b> exemplar: error FOTY0013 (FOTY0013: A function item cannot be atomized at line 1, column 1). Saxon-HE: result.<br><b>Status: allowed</b> (both pass: the suite allows either result)<br><b>exemplar, exemplar (async), Saxon-JS 2</b>: error FOTY0013<br><b>Saxon-HE</b>: result <code></code></details> |
| value-comparison-11 | ✅ | ✅ | ✅ | ✅ |  |
| value-comparison-12 | ⏭️ | ⏭️ | ⏭️ | ⏭️ | environment declares schema |
| value-comparison-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| value-comparison-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| value-comparison-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| value-comp-eq-string-1 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-2 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-3 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-4 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-5 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-6 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-7 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-8 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-9 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-10 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-11 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-12 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-13 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-14 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-string-15 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-1 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-2 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-3 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-4 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-5 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-6 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-7 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-8 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-9 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-10 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-11 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-12 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-13 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-14 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-ne-string-15 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-1 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-2 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-3 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-4 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-5 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-6 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-7 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-int-8 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-1 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-2 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-3 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-4 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-5 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-6 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-7 | ✅ | ✅ | ✅ | ✅ |  |
| value-comp-eq-double-8 | ✅ | ✅ | ✅ | ✅ |  |

## prod-VarDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

147 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| VarDecl001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl036 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl037 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl038 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl039 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl040 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl041 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl042 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl043 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl044 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl045 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl046 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl047 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl048 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl049 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl050 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl051 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl052 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl053 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl054 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl055 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl056 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl057 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl058 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl059 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl060 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl061 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl062 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl063 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VarDecl064 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclerr | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclerr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| internalvar-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-1a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-1b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-1c | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-2a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-3a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-4a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-5a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-6a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-7a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-8a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-9a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWithout-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-15a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-15b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| vardeclwithtype-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| internalvar-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-6a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-6b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-9a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-9b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-15a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-15b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-16a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-17a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-18a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-19a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-20a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-InternalVariablesWith-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-InternalVariablesWith-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-VarDecl.external

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

99 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| extvardeclwithouttype-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithouttype-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-18b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWithout-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardeclwithtype-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-20 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-21 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-22 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-22a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-23 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-24 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-25 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-26 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-ExternalVariablesWith-27 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-VarDefaultValue

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

37 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| extvardef-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-001a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-002a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-002b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-003a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-003b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-006a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-006b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-010a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-011a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-016a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-016b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| extvardef-027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-VersionDecl

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

50 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| version&#95;declaration-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-3-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-022-v1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-022-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-023-v1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VersionDecl-v1-processor-and-v3-query | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| VersionDecl-v3-processor-and-v1-query | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-010-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-3-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-4-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-2-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-2-v31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-4-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-4-v31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-5-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-5-v31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-6-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-6-v31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-7-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-7-v31 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-1-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| prolog-version-3-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-VersionProlog-5-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| version&#95;declaration-023-v3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-3-v4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-VersionProlog-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-WhereClause

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

85 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| WhereExpr001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr013 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr014 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr015 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr016 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr017 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr018 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr019 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr020 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr020a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr021 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr022 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr023 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr024 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr025 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr026 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr027 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr028 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr029 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr030 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr031 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr032 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr033 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr034 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WhereExpr035 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| whereClause-12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-5 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-6 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-7 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-8 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-9 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K-WhereExpr-11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-WhereExpr-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-WhereExpr-1b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| K2-WhereExpr-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-1 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-2 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-3 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-4 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-005 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-product-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-set-from-optional-item-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-006 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-007 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-008 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-009 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-010 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-group-by-key-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-group-by-key-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-group-by-key-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-group-by-key-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-left-outer-join-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-011 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-map-concat-001 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-map-concat-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-map-concat-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-left-outer-join-002 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-left-outer-join-003 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-left-outer-join-004 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| cbcl-hash-join-012 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |

## prod-WindowClause

exemplar: 0 ✅ · 0 ❌ · 0 ⚪<br>exemplar (async): 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-HE: 0 ✅ · 0 ❌ · 0 ⚪<br>Saxon-JS 2: 0 ✅ · 0 ❌ · 0 ⚪

135 tests, all outputs identical.

| Test | exemplar | exemplar (async) | Saxon-HE | Saxon-JS 2 | Notes |
| --- | --- | --- | --- | --- | --- |
| SlidingWindowExpr501 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr501a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr502 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr502a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr503 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr503 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase01 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase01S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase02 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase02S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase03 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase03S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase04 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase04S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase05 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase05S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase06 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase06S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase07 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase07S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase08 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase08S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase09 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase09S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase10 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase10S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase11 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase11S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase12 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase12S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase13 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase13S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase14 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase14S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase15 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase15S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase16 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase16S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase17 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase17S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase18 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase18S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase19 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowingUseCase19S | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr504 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr504 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr505 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr505a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr505 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr505a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr506 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr506a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr507 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr507 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr508 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr508 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr509 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr509 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr510 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr510 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr511 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr511 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr512 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr512 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr513 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr513 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr514 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr514 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr515 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr515 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr516 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr517 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr517 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr518 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr518a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr518 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr519 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr519 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr520 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr521 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr522 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr523 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr524 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr525 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr526 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr527 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr528 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr529 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr529 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr530 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr531 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr531a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr532 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr533 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr534 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr534 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr535a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr535b | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr536 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr537 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr538 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr538 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr539 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr539 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr540 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr540 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr541 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr542 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr544 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr544 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr545 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr546 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr547 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr549 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr550 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr550 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr551 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr552 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr553 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr554 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr555 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr556 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr556 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr557 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr557 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr558 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr558 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr559 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr559 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| TumblingWindowExpr560 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr561 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr562 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr563 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| SlidingWindowExpr563a | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
| WindowExpr500 | ➖ | ➖ | ➖ | ➖ | XQuery or another XPath version only |
