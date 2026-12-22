# XSLT elements and functions

The elements and functions of XSLT 3.0 that `@exemplarjs/xslt` provides, by purpose, with those that are unavailable or
limited.

The `xsl:` prefix, for `http://www.w3.org/1999/XSL/Transform`, is left out of the element names in the tables.

## Declarations

Children of `xsl:stylesheet`, which can also be written `xsl:transform`, or of `xsl:package`.

| Purpose                  | Elements                                                                                      | Guide                                                                            |
| ------------------------ | --------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| Template rules and modes | `template` `mode`                                                                             | [Writing a stylesheet](/guide/xslt/stylesheets)                                  |
| Parameters and variables | `param` `variable` `global-context-item`                                                      | [Passing parameters](/guide/xslt/parameters)                                     |
| Functions                | `function`                                                                                    | [Define functions](/guide/xslt/stylesheets#define-functions)                     |
| Keys and accumulators    | `key`; `accumulator` with `accumulator-rule` inside it                                        | [Look nodes up by key](/guide/xslt/stylesheets#look-nodes-up-by-key)             |
| Modules                  | `import` `include`                                                                            | [Modules and packages](/guide/xslt/modules)                                      |
| Packages                 | `use-package` `expose`; `accept` and `override` inside `use-package`                          | [Share a library as a package](/guide/xslt/modules#share-a-library-as-a-package) |
| Output                   | `output` `namespace-alias` `attribute-set`; `character-map` with `output-character` inside it | [Getting the result](/guide/xslt/results)                                        |
| Whitespace in the source | `strip-space` `preserve-space`                                                                |                                                                                  |
| Number formats           | `decimal-format`                                                                              |                                                                                  |

A document whose root element is not an XSLT element, but has an `xsl:version` attribute, is compiled as a simplified
stylesheet: a single template for the document node.

## Instructions

Used inside templates, functions and variables.

| Purpose                   | Elements                                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| Apply and call templates  | `apply-templates` `call-template` `next-match` `apply-imports` `with-param` `context-item`        |
| Branch                    | `if` `choose` `when` `otherwise`                                                                  |
| Repeat                    | `for-each` `iterate` `next-iteration` `break` `on-completion`                                     |
| Sort and group            | `sort` `perform-sort` `for-each-group`                                                            |
| Merge sorted inputs       | `merge` `merge-source` `merge-key` `merge-action`                                                 |
| Construct nodes           | `element` `attribute` `text` `value-of` `comment` `processing-instruction` `namespace` `document` |
| Copy nodes                | `copy` `copy-of`                                                                                  |
| Return any value          | `sequence` `map` `map-entry`                                                                      |
| Handle empty content      | `where-populated` `on-empty` `on-non-empty`                                                       |
| Number                    | `number`                                                                                          |
| Match regular expressions | `analyze-string` `matching-substring` `non-matching-substring`                                    |
| Read and write documents  | `source-document` `result-document`                                                               |
| Errors and messages       | `try` `catch` `message` `assert`                                                                  |
| Evaluate and extend       | `evaluate` `fallback`                                                                             |
| Process in one pass       | `fork`                                                                                            |

See [Writing a stylesheet](/guide/xslt/stylesheets), [Reading and writing several documents](/guide/xslt/documents) and
[Messages and errors](/guide/xslt/messages).

## Functions

A stylesheet can call every [XPath function](/reference/xpath-functions), and those that XSLT adds:

| Purpose                    | Functions                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------- |
| The current item           | `current`                                                                                                 |
| Groups                     | `current-group` `current-grouping-key`                                                                    |
| Merging                    | `current-merge-group` `current-merge-key`                                                                 |
| Regular expressions        | `regex-group`                                                                                             |
| Keys and accumulators      | `key` `accumulator-before` `accumulator-after`                                                            |
| Documents                  | `document` `current-output-uri` `stream-available` `unparsed-entity-uri` `unparsed-entity-public-id`      |
| Copies                     | `copy-of` `snapshot`                                                                                      |
| Running another stylesheet | `transform`                                                                                               |
| What is available          | `element-available` `function-available` `type-available` `system-property` `available-system-properties` |

`transform` needs no setting in a stylesheet. In an XPath expression it needs
[`transformFunctions`](/guide/xpath/resources#run-a-stylesheet-from-an-expression).

### System properties

What `system-property` returns, with the `xsl:` prefix left out of the names:

| Property                                                                                                                                                  | Value                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| `version`                                                                                                                                                 | `3.0`                             |
| `vendor`, `product-name`                                                                                                                                  | `exemplar`                        |
| `vendor-url`                                                                                                                                              | The address of the project        |
| `product-version`                                                                                                                                         | The version of `@exemplarjs/xslt` |
| `xpath-version`                                                                                                                                           | `3.1`                             |
| `xsd-version`                                                                                                                                             | `1.1`                             |
| `supports-serialization`, `supports-backwards-compatibility`, `supports-namespace-axis`, `supports-dynamic-evaluation`, `supports-higher-order-functions` | `yes`                             |
| `is-schema-aware`, `supports-streaming`                                                                                                                   | `no`                              |

## EXSLT

Stylesheets written for XSLT 1.0 often use EXSLT extensions. Two are provided, in the namespace
`http://exslt.org/common`:

| Extension       | What it does                                                                |
| --------------- | --------------------------------------------------------------------------- |
| `exsl:node-set` | Returns its argument. In XSLT 3.0 a variable's tree can be queried as it is |
| `exsl:document` | Writes a further result, as `xsl:result-document` does                      |

Calling any other EXSLT function raises `XPST0017` at compilation or, in a stylesheet with `version="1.0"`, `XTDE1425`
when the call is reached. XPath 3.1 has functions for most of them, such as `tokenize` for `str:tokenize`.

## Not available or limited

| Element, function or feature                                       | What happens instead                                                                                                                |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| `xsl:import-schema`                                                | Raises `XTSE1650`: schemas are not supported                                                                                        |
| `validation="strict"`, and the `type` attribute of an instruction  | Raise `XTSE1660`                                                                                                                    |
| `schema-element()` and `schema-attribute()`                        | Raise `XPST0008`                                                                                                                    |
| `streamable="yes"`, `xsl:source-document` and `xsl:fork`           | Run, but each document is read into memory as a tree                                                                                |
| `stream-available`                                                 | Reports whether the document can be read, although it is then read into memory                                                      |
| `xsl:number` and `format-integer` with words                       | Always English                                                                                                                      |
| `xsl:sort` with a collation other than those XPath supports        | Raises `XTDE1035`                                                                                                                   |
| An extension instruction exemplar does not have                    | Runs its `xsl:fallback`; without one, raises `XTDE1450`                                                                             |
| An extension function                                              | Raises `XPST0017`, unless it is [declared as external](/guide/xslt/javascript); under `version="1.0"`, `XTDE1425` when it is called |
| An asynchronous external function in a pattern, key or accumulator | Raises an error; see [Asynchronous functions](/guide/xslt/javascript#asynchronous-functions)                                        |

The limits of the XPath functions are listed under [Not available or
limited](/reference/xpath-functions#not-available-or-limited) on their own page.
