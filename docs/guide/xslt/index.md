# Getting started with XSLT

XSLT is a language for transforming XML. A stylesheet is a set of rules, each saying what to produce for the nodes that
match a pattern, and the result can be HTML, another XML document, JSON or plain text. `@exemplarjs/xslt` is an XSLT 3.0
processor. It runs over the tree built by `@exemplarjs/xdm`, and its expressions are [XPath 3.1](/guide/xpath/).

```bash
npm install @exemplarjs/xml @exemplarjs/xdm @exemplarjs/xpath @exemplarjs/writer @exemplarjs/xslt
```

The examples on the XSLT pages transform the bookshop catalog from the XPath pages:

```xml
<catalog>
  <book id="b1" genre="fiction">
    <title>Dune</title>
    <author>Frank Herbert</author>
    <price>12.50</price>
  </book>
  <book id="b2" genre="fiction">
    <title>Emma</title>
    <author>Jane Austen</author>
    <price>8.00</price>
  </book>
  <book id="b3" genre="science">
    <title>Cosmos</title>
    <author>Carl Sagan</author>
    <price>15.00</price>
  </book>
</catalog>
```

## Transform a document

This stylesheet lists the books in HTML:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html"/>

  <xsl:template match="/catalog">
    <ul>
      <xsl:apply-templates select="book"/>
    </ul>
  </xsl:template>

  <xsl:template match="book">
    <li>{title} by {author}</li>
  </xsl:template>
</xsl:stylesheet>
```

A transform takes a tree and a compiled stylesheet:

```ts twoslash
import { XdmDocumentBuilder } from '@exemplarjs/xdm';
import { XsltCompiler } from '@exemplarjs/xslt';

// 1. Build a tree from the document.
const doc = new XdmDocumentBuilder().parse(source);

// 2. Compile the stylesheet.
const executable = new XsltCompiler().compile(stylesheet);

// 3. Run it over the tree.
console.log(executable.transform(doc));
```

```text
<ul>
  <li>Dune by Frank Herbert</li>
  <li>Emma by Jane Austen</li>
  <li>Cosmos by Carl Sagan</li>
</ul>
```

`source` and `stylesheet` here are strings holding the two documents. Both can also be bytes, such as the result of
`readFileSync('books.xsl')`, or any other synchronous [source](/guide/sources).

`compile` reads and checks the whole stylesheet and returns an `XsltExecutable`. `transform` runs it and returns the
result as a string, serialized as the stylesheet's `xsl:output` declaration specifies.

::: tip Coming from Java
`XsltCompiler.compile` is JAXP's `TransformerFactory.newTemplates`, and the executable is its `Templates`. There is no
`Transformer` object: parameters and other settings are passed to each call.
:::

## How the stylesheet works

A _template rule_ is an `xsl:template` element with a `match` pattern. The transform starts at the document node and
finds the rule that matches it. A rule's content is what it produces: elements outside the `xsl:` namespace, such as
`<ul>`, are _literal elements_, which are copied to the result, and `xsl:` elements are instructions.

- `<xsl:apply-templates select="book"/>` selects nodes with an XPath expression, finds the rule for each, and inserts
  what those rules produce.
- `{title}` is a _text value template_: the XPath expression in braces is evaluated with the matched node as its
  context, and its value is written as text. `expand-text="yes"` turns these on for the whole stylesheet.

No rule matches the document node above. The built-in rules handle nodes that no template matches: for a document or an
element, they apply templates to its children, which is how the transform reaches `catalog`.

[Writing a stylesheet](/guide/xslt/stylesheets) continues from here, with modes, loops, sorting, grouping and functions.

## Choose what comes back

Three methods run a stylesheet over a document. They differ in what they do with the result.

| Method                           | The result                                    |
| -------------------------------- | --------------------------------------------- |
| `transform(doc)`                 | A string, serialized by `xsl:output`          |
| `transformToDocument(doc)`       | An XDM document, to query or transform        |
| `transformToWriter(writer, doc)` | Written to a [stream writer](/guide/writing/) |

A result document can be queried with XPath, or passed to another stylesheet:

```ts twoslash
const list = executable.transformToDocument(doc);

compiler.compile('//li[1]').evaluateString(list); // 'Dune by Frank Herbert'
```

[Getting the result](/guide/xslt/results) covers each method and the serialization settings.

## Reuse a compiled stylesheet

Compile a stylesheet once and keep the executable. It holds no state between runs, so one executable can transform any
number of documents, in any order and concurrently.

```ts twoslash
declare const documents: import('@exemplarjs/xdm').XdmNode[];
// ---cut---
import { XsltCompiler } from '@exemplarjs/xslt';

const executable = new XsltCompiler().compile(stylesheet);
const pages = documents.map((document) => executable.transform(document));
```

Unlike an `XPathCompiler`, an `XsltCompiler` does not cache what it compiles: each call to `compile` returns a new
executable.

## Pass a value in

A top-level `xsl:param` declares a stylesheet parameter. Its value is supplied when the stylesheet runs, and its
`select` gives the default:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="text"/>
  <xsl:param name="genre" select="'fiction'"/>

  <xsl:template match="/">
    <xsl:value-of select="//book[@genre = $genre]/title" separator=", "/>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
executable.transform(doc); // 'Dune, Emma'
executable.transform(doc, { parameters: { genre: 'science' } }); // 'Cosmos'
```

[Passing parameters](/guide/xslt/parameters) covers types and how JavaScript values are converted.

## Handle errors

An error in a stylesheet is thrown as an `XsltException`, at one of two points:

- **At compile time**, for an error in the stylesheet itself: an unknown instruction, a misplaced element, invalid
  XPath. The whole stylesheet is checked, including templates that would never run.
- **When it runs**, for an error that depends on the data or on what the run is given.

This stylesheet has a parenthesis missing on its third line:

```xml
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:template match="/">
    <total><xsl:value-of select="count(//book"/></total>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
import { XsltCompiler, XsltException } from '@exemplarjs/xslt';

try {
  new XsltCompiler().compile({ text: stylesheet, systemId: 'file:///site/books.xsl' });
} catch (error) {
  if (error instanceof XsltException) {
    console.log(error.code, error.location?.line, error.attribute);
    console.log(error.message);
  }
}
// XPST0003 3 select
// XPST0003: Expected ")", but found the end of the expression near "count(//book" at line 3, column 46 of file:///site/books.xsl, at character 13 of the select attribute
```

The code is one of the standard XSLT or XPath codes, and the location is in the stylesheet, not in the document being
transformed. `systemId` names the stylesheet in messages; it is also the base for [relative
URIs](/guide/xslt/modules#give-the-stylesheet-a-uri).

::: info
By default an `XsltException` that ends a compilation or a run is also written to `console.error`, and the output of
`xsl:message` to `console.log`. The `listener` option redirects or silences both; see [Messages and
errors](/guide/xslt/messages).
:::

A stylesheet that is not well-formed XML throws an [`XMLError`](/guide/errors), like any other document.

## What is supported

XSLT 3.0 is supported except for two optional features:

- **Schemas.** There is no `xsl:import-schema`, and nodes have no schema types.
- **Streaming.** A stylesheet that declares streamable modes or uses `xsl:source-document` runs, but each document is
  read into memory as a tree.

Stylesheets written for XSLT 1.0 and 2.0 run too. A stylesheet with `version="1.0"` runs with XSLT 1.0's behaviour, in
which, for example, `xsl:value-of` writes only the first node selected. The [XSLT elements and
functions](/reference/xslt) reference lists every instruction and function.

## Next steps

- [Writing a stylesheet](/guide/xslt/stylesheets): template rules, modes, sorting, grouping and functions.
- [Getting the result](/guide/xslt/results): strings, trees, writers and serialization settings.
- [Passing parameters](/guide/xslt/parameters): typed parameters and how values are converted.

The pages under "XSLT in depth" are independent of each other:

- [Modules and packages](/guide/xslt/modules): split a stylesheet into files, and share libraries.
- [Reading and writing several documents](/guide/xslt/documents): `doc()`, and one result file per chapter.
- [Calling JavaScript functions](/guide/xslt/javascript): use application code from a stylesheet.
- [Asynchronous transforms](/guide/xslt/async): network resources, and long transforms on a busy event loop.
- [Templates and functions as entry points](/guide/xslt/entry-points): run one template or function, or transform JSON.
- [Messages and errors](/guide/xslt/messages): logging, warnings, assertions and error recovery.
