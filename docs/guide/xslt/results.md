# Getting the result

A run constructs one principal result. The method called determines what form it takes in JavaScript: a string, a tree,
calls to a writer, or a sequence of items.

| Result required                                  | Method                                                                       | Returns     |
| ------------------------------------------------ | ---------------------------------------------------------------------------- | ----------- |
| Text to store or send                            | `transform`                                                                  | `string`    |
| A tree to query or transform again               | `transformToDocument`                                                        | `XdmNode`   |
| Output to a stream, or part of a larger document | `transformToWriter`                                                          | `undefined` |
| The items a template returns, unserialized       | [`applyTemplates`, `callTemplate`, `callFunction`](/guide/xslt/entry-points) | `XdmValue`  |

The examples use the catalog from [Getting started](/guide/xslt/) and this stylesheet, compiled as `executable`:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="xml" omit-xml-declaration="yes"/>

  <xsl:template match="/">
    <titles>
      <xsl:for-each select="//book[@genre = 'fiction']">
        <title>{title}</title>
      </xsl:for-each>
    </titles>
  </xsl:template>
</xsl:stylesheet>
```

## Get a string

`transform` serializes the result with the settings of the stylesheet's `xsl:output` declaration.

```ts twoslash
executable.transform(doc); // '<titles><title>Dune</title><title>Emma</title></titles>'
```

`xsl:output` has a `method`, which selects the format, and attributes that adjust it:

| `method`   | Writes                                                           |
| ---------- | ---------------------------------------------------------------- |
| `xml`      | XML, with an XML declaration unless `omit-xml-declaration="yes"` |
| `html`     | HTML5 syntax, indented unless `indent="no"`                      |
| `xhtml`    | HTML that is also well-formed XML                                |
| `text`     | The text of the result alone, with nothing escaped               |
| `json`     | A map, an array or an atomic value as JSON                       |
| `adaptive` | Any value, in a form for debugging                               |

Without a `method`, a result whose outermost element is `html` is written as HTML, or as XHTML when that element is in
the XHTML namespace, and any other result as XML. The formats are those of the XPath `serialize` function; [Serializing
results](/guide/xpath/serialize#choose-an-output-method) shows each one.

### Change the serialization for one run

The `serialization` option overrides `xsl:output` for a run, so a stylesheet can produce indented output for a developer
and compact output in production:

```ts twoslash
const readable = executable.transform(doc, { serialization: { indent: true } });
console.log(readable);
```

```text
<titles>
  <title>Dune</title>
  <title>Emma</title>
</titles>
```

Its properties are the attributes of `xsl:output` in camel case, such as `omitXMLDeclaration` and `doctypeSystem`. A
property left out keeps the stylesheet's setting. [XSLT options](/reference/xslt-options#serialization-options) lists
them.

::: warning
The result is always a string, whatever `encoding` says. `encoding` sets the name in the declaration and determines
which characters are written as references. To get bytes, encode the string: `new TextEncoder().encode(html)` gives
UTF-8. For XML in another encoding, use a [stream writer](#write-to-a-stream) created with that `encoding`.
:::

## Get a tree

`transformToDocument` returns the result as an XDM document, with no serialization. Use it to query the result, or to
pass it to a second stylesheet:

```ts twoslash
import { XsltCompiler } from '@exemplarjs/xslt';

const count = new XsltCompiler().compile(`
  <xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="text"/>
    <xsl:template match="/titles">{count(title)} titles</xsl:template>
  </xsl:stylesheet>
`);

const titles = executable.transformToDocument(doc);
count.transform(titles); // '2 titles'
```

The tree is the same kind as the one `XdmDocumentBuilder` builds. [The XDM
tree](/guide/xpath/tree#look-at-nodes-yourself) lists the members of its nodes.

## Write to a stream

`transformToWriter` writes the result to a [stream writer](/guide/writing/) as it is constructed, without building a
string or a result tree. The writer's destination can be a file, an HTTP response or any other `WritableStream`:

```ts twoslash
import { XMLOutputFactory } from '@exemplarjs/writer';
declare const response: WritableStream<Uint8Array>;
// ---cut---
const writer = new XMLOutputFactory({ encoding: 'UTF-8' }).createStreamWriter(response);

writer.writeStartDocument();
executable.transformToWriter(writer, doc);
writer.writeEndDocument();
await writer.close();
```

The caller starts and ends the document, so the result can also be written inside another one:

```ts twoslash
import { StringSink, XMLOutputFactory } from '@exemplarjs/writer';

const sink = new StringSink();
const writer = new XMLOutputFactory().createStreamWriter(sink);

writer.writeStartElement('report');
executable.transformToWriter(writer, doc);
writer.writeEndElement();
writer.writeEndDocument();

sink.toString(); // '<report><titles><title>Dune</title><title>Emma</title></titles></report>'
```

The output is XML, formatted by the [writer's own options](/reference/writer-options). The stylesheet's `xsl:output` has
no effect on it, and the `serialization` option is not accepted. For HTML, text or JSON, use `transform`.

## Produce JSON

A stylesheet can return maps and arrays in place of elements. With `method="json"` they are written as JSON objects and
arrays:

```xml
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="json" indent="yes"/>

  <xsl:template match="/">
    <xsl:sequence select="array {
      //book ! map { 'id': string(@id), 'title': string(title), 'price': number(price) }
    }"/>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
const books: unknown = JSON.parse(executable.transform(doc));
console.log(books);
// [
//   { id: 'b1', title: 'Dune', price: 12.5 },
//   { id: 'b2', title: 'Emma', price: 8 },
//   { id: 'b3', title: 'Cosmos', price: 15 }
// ]
```

Convert each node to the type the JSON should have, with `string()`, `number()` or `boolean()`. A node left as it is
becomes a string holding its XML.

A map cannot be part of a tree, so `transformToDocument` raises `SENR0001` for this stylesheet. To get the maps
themselves, call [`applyTemplates`](/guide/xslt/entry-points#apply-templates-to-any-items).

## Several results

`xsl:result-document` writes further results beside the principal one, such as a file for each chapter. They are passed
to the run's `resultDocumentHandler`; see [Write several documents](/guide/xslt/documents#write-several-documents).

## Next steps

- [Passing parameters](/guide/xslt/parameters): values from JavaScript.
- [XSLT options](/reference/xslt-options): every option of a run, and the serialization settings.
- [Writing XML](/guide/writing/): the stream writer and its destinations.
