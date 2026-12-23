# Reading and writing several documents

A transform is not limited to one document in and one out. A stylesheet can read other documents, text and JSON while it
runs, and `xsl:result-document` writes additional results. Both go through objects that the run is given: a resolver for
reading and a handler for writing.

## Read other documents

The XPath functions that read resources are available in every expression: `doc()` for XML, `unparsed-text()` for text,
`json-doc()` for JSON and `collection()` for sets of documents. This stylesheet reads stock levels from a second file:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="text"/>
  <xsl:variable name="stock" select="doc('stock.xml')"/>

  <xsl:template match="/">
    <xsl:apply-templates select="//book"/>
  </xsl:template>

  <xsl:template match="book">{title}: {$stock//item[@book = current()/@id]/@count}&#10;</xsl:template>
</xsl:stylesheet>
```

The run's `resources` option says what it may read:

```ts twoslash
import { fileResolver } from '@exemplarjs/xml/resolvers/file';
import { XsltCompiler } from '@exemplarjs/xslt';

const executable = new XsltCompiler().compile({ text: stylesheet, systemId: 'file:///site/books.xsl' });

const resources = { uriResolver: fileResolver({ root: '/site' }) };
console.log(executable.transform(doc, { resources }));
// Dune: 4
// Emma: 0
// Cosmos: 7
```

`stock.xml` is resolved against the stylesheet's own URI, its `systemId`, not the URI of the document being transformed.
To read a file beside the source document, name the base explicitly: `doc(resolve-uri('stock.xml', base-uri(/)))`.

Without a resolver every read fails, and `doc()` raises `FODC0002`. `resources` takes the same settings as an XPath
evaluation, including `documents` for trees that are already built and `collectionResolver` for collections; see
[Reading documents and collections](/guide/xpath/resources).

::: info
The compiler's `resources` and the run's are separate. The first read the modules of the stylesheet, the second what the
stylesheet reads. A stylesheet from an application's own files can then be compiled with file access and run without
any.
:::

Within one run, a URI is read once and always gives the same document. The source document is available under its own
URI too, so a `doc()` call that names it returns the tree already in memory.

`xsl:strip-space` applies to the documents a stylesheet reads as well as to its source.

## Write several documents

`xsl:result-document` sends its content to a separate result. Here each book gets a page, and the principal result is
the index:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html"/>

  <xsl:template match="/">
    <ul><xsl:apply-templates select="//book"/></ul>
  </xsl:template>

  <xsl:template match="book">
    <li><a href="{@id}.html">{title}</a></li>
    <xsl:result-document href="{@id}.html">
      <h1>{title}</h1>
    </xsl:result-document>
  </xsl:template>
</xsl:stylesheet>
```

exemplar does not write files itself. It passes each result to the run's `resultDocumentHandler`:

```ts twoslash
const pages = new Map<string, string>();

const index = executable.transform(doc, {
  baseOutputURI: 'https://example.org/books/index.html',
  resultDocumentHandler: (result) => pages.set(result.uri, result.serialize()),
});

console.log(pages);
// Map(3) {
//   'https://example.org/books/b1.html' => '<h1>Dune</h1>',
//   'https://example.org/books/b2.html' => '<h1>Emma</h1>',
//   'https://example.org/books/b3.html' => '<h1>Cosmos</h1>'
// }
```

| Member        | What it holds                                                                                |
| ------------- | -------------------------------------------------------------------------------------------- |
| `uri`         | The `href`, resolved against `baseOutputURI`; as written when the run has no `baseOutputURI` |
| `serialize()` | The result as a string, in the format its output definition specifies                        |
| `value`       | The result as an `XdmValue`: usually one document node                                       |

The handler is called after the run has finished, once for each result. If the run fails, it is not called at all, so a
failed transform leaves no partial set of files.

A handler may be asynchronous when the stylesheet is run with an [asynchronous method](/guide/xslt/async). The run waits
for its promise before it passes on the next result, and rejects if the promise does:

```ts twoslash
declare function upload(uri: string, body: string): Promise<void>;
// ---cut---
await executable.transformAsync(doc, {
  resultDocumentHandler: (result) => upload(result.uri, result.serialize()),
});
```

In the synchronous methods, a handler that returns a promise throws a `PromiseNotAwaitedError`.

Without a handler the additional results are dropped, with a [warning](/guide/xslt/messages#listen-to-a-run).

### Write files to a directory

`result.uri` comes from the stylesheet, and may name any location. Check it before using it as a file path:

```ts twoslash
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const output = path.resolve('dist');

executable.transform(doc, {
  baseOutputURI: pathToFileURL(path.join(output, 'index.html')).href,
  resultDocumentHandler(result) {
    const file = fileURLToPath(result.uri);
    if (!file.startsWith(output + path.sep)) throw new Error(`${file} is outside ${output}`);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, result.serialize());
  },
});
```

### Give each result its own format

`xsl:result-document` takes the attributes of `xsl:output`, except that `version` is written `output-version`. One run
can write HTML pages and a JSON index:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html"/>

  <xsl:template match="/">
    <h1>Books</h1>
    <xsl:result-document href="titles.json" method="json">
      <xsl:sequence select="array { //title/string() }"/>
    </xsl:result-document>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
executable.transform(doc, {
  resultDocumentHandler: (result) => console.log(result.uri, result.serialize()),
}); // '<h1>Books</h1>'
// titles.json ["Dune","Emma","Cosmos"]
```

A format used in several places can be declared once, as `<xsl:output name="page" method="html"/>`, and named with
`format="page"`. The run's `serialization` option applies to the principal result only.

Writing two results to the same URI in one run raises `XTDE1490`.

## Next steps

- [Asynchronous transforms](/guide/xslt/async): read documents over the network.
- [Reading documents and collections](/guide/xpath/resources): the functions and resolvers in detail.
- [Untrusted input](/guide/production/security): what to restrict when a stylesheet is not your own.
