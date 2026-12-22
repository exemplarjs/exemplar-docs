# Passing parameters

A stylesheet declares the values it takes from outside with top-level `xsl:param` elements, and each run supplies them
in its `parameters` option. The stylesheet is compiled once, whatever the values.

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="text"/>
  <xsl:param name="currency" select="'£'"/>

  <xsl:template match="/">{//book ! ($currency || price)}</xsl:template>
</xsl:stylesheet>
```

```ts twoslash
executable.transform(doc); // '£12.50 £8.00 £15.00'
executable.transform(doc, { parameters: { currency: '$' } }); // '$12.50 $8.00 $15.00'
```

The examples use the catalog from [Getting started](/guide/xslt/). Later stylesheets on this page show only the
declarations that matter, inside the [same outer element](/guide/xslt/stylesheets).

## Declare a type and a default

`as` declares the type of a parameter and `select` its default. `required="yes"` makes it an error to leave the
parameter out:

```xml
<xsl:output method="text"/>
<xsl:param name="genre" as="xs:string" required="yes"/>
<xsl:param name="limit" as="xs:double" select="100"/>

<xsl:template match="/">{//book[@genre = $genre][$limit >= price]/title}</xsl:template>
```

```ts twoslash
executable.transform(doc, { parameters: { genre: 'fiction' } }); // 'Dune Emma'
executable.transform(doc, { parameters: { genre: 'fiction', limit: 10 } }); // 'Emma'
executable.transform(doc);
// XsltException: XTDE0050: The stylesheet parameter $genre needs a value
```

A parameter with neither a `select` nor `required="yes"` is the empty string when it has no `as`. With an `as` that does
not allow an empty sequence, it is required too, and leaving it out raises `XTDE0050`.

A name in `parameters` that the stylesheet does not declare has no effect on the result. The run reports it in a
[warning](/guide/xslt/messages#what-is-a-warning), which catches a misspelling:

```ts twoslash
executable.transform(doc, {
  parameters: { genre: 'fiction', limt: 10 },
  listener: { warning: (warning) => console.log(warning.message) },
}); // 'Dune Emma'
// PARAMETERS_NOT_DECLARED: Parameters ignored: the stylesheet declares no parameter limt
```

## Match the declared type

A value is converted to the type the stylesheet declares, as a
[typed variable](/guide/xpath/variables#declared-types-change-the-conversion) of an XPath expression is. A `number` can
be passed for an `xs:decimal` or an `xs:integer`, and a string for a date:

```xml
<xsl:output method="text"/>
<xsl:param name="rate" as="xs:decimal"/>
<xsl:param name="from" as="xs:date"/>

<xsl:template match="/">{$rate * 100}% from {format-date($from, '[D] [MNn] [Y]')}</xsl:template>
```

```ts twoslash
executable.transform(doc, { parameters: { rate: 0.2, from: '2024-01-31' } }); // '20% from 31 January 2024'
```

This table gives the values to pass for common types:

| Declared type             | JavaScript value                                                                   |
| ------------------------- | ---------------------------------------------------------------------------------- |
| `xs:string`               | `string`                                                                           |
| `xs:double`, `xs:decimal` | `number`, or a string such as `'9.99'`                                             |
| `xs:integer`              | A whole `number`, a `bigint`, or a string such as `'12'`                           |
| `xs:boolean`              | `boolean`                                                                          |
| `xs:date`                 | A string such as `'2024-01-31'`, or a `Date`                                       |
| `xs:dateTime`             | A string such as `'2024-01-31T10:00:00'`, or a `Date`, which becomes a time in UTC |
| `xs:string*`              | An array of strings                                                                |
| `element()`, `node()*`    | An `XdmNode`, or an array of them                                                  |
| `map(*)`                  | A plain object or a `Map`                                                          |

A value that the type cannot hold raises `XTTE0590`, at the declaration of the parameter:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema">
  <xsl:output method="text"/>
  <xsl:param name="copies" as="xs:integer" select="1"/>

  <xsl:template match="/">{(1 to $copies) ! 'Dune'}</xsl:template>
</xsl:stylesheet>
```

```ts twoslash
executable.transform(doc, { parameters: { copies: 2 } }); // 'Dune Dune'
executable.transform(doc, { parameters: { copies: 'two' } });
// XsltException: XTTE0590: The parameter $copies: "two" is not a valid xs:integer at line 4, column 3
```

A value is converted when the stylesheet first reads the parameter, so one that is never read raises no error.

A parameter without `as` takes its type from the JavaScript value, by the table for
[untyped variables](/guide/xpath/variables#how-javascript-values-become-xpath-values). There, `2` is an `xs:integer`,
`2.5` is an `xs:double` and a string stays a string, so declare the type of a parameter that holds a decimal or a date.

## Pass structured data

A plain object becomes a map, so related settings can be passed as one parameter and read with the `?` operator:

```xml
<xsl:output method="text"/>
<xsl:param name="shop" as="map(*)"/>

<xsl:template match="/">{$shop?name}: open {$shop?days => string-join(', ')}</xsl:template>
```

```ts twoslash
const shop = { name: 'Corner Books', days: ['Tue', 'Thu', 'Sat'] };
executable.transform(doc, { parameters: { shop } }); // 'Corner Books: open Tue, Thu, Sat'
```

The types of a map's keys and values can be declared too, and what it holds is converted to them. Here the prices become
exact decimals:

```xml
<xsl:output method="text"/>
<xsl:param name="prices" as="map(xs:string, xs:decimal)"/>

<xsl:template match="/">{sum($prices?*)}</xsl:template>
```

```ts twoslash
const prices = { b1: 0.1, b2: 0.2 };
executable.transform(doc, { parameters: { prices } }); // '0.3'
```

A JavaScript array is a sequence, so pass one for a type such as `xs:string*`. For an XPath array, such as
`array(xs:string)`, [wrap it in another](/guide/xpath/variables#lists-are-sequences-not-arrays): `[['a', 'b']]`.

A second document is passed as its tree, and is then a node like any other:

```xml
<xsl:output method="text"/>
<xsl:param name="stock" as="document-node()"/>

<xsl:template match="/">{//book[@id = $stock//item[@count > 0]/@book]/title}</xsl:template>
```

```ts twoslash
import { XdmDocumentBuilder } from '@exemplarjs/xdm';

const stock = new XdmDocumentBuilder().parse('<stock><item book="b1" count="4"/><item book="b2" count="0"/></stock>');
executable.transform(doc, { parameters: { stock } }); // 'Dune'
```

## Name a parameter in a namespace

A parameter whose name has a prefix, such as `<xsl:param name="shop:currency"/>`, is supplied under its expanded name,
`Q{` namespace `}` local name:

```xml
<xsl:output method="text"/>
<xsl:param name="shop:currency" select="'£'"/>

<xsl:template match="/">{$shop:currency}</xsl:template>
```

```ts twoslash
executable.transform(doc, { parameters: { 'Q{urn:example:shop}currency': '€' } }); // '€'
```

The same notation names functions, templates and modes in a namespace wherever an option takes a name.

## Set a value at compile time

A _static_ parameter is fixed when the stylesheet is compiled. Its value can decide which parts of the stylesheet are
compiled at all, through the `use-when` attribute of an `xsl:` element, or `xsl:use-when` on a literal one:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="text"/>
  <xsl:param name="draft" static="yes" select="false()"/>

  <xsl:template match="/">
    <xsl:text use-when="$draft">DRAFT </xsl:text>
    <xsl:text>Catalog</xsl:text>
  </xsl:template>
</xsl:stylesheet>
```

Static parameters are an option of the compiler:

```ts twoslash
import { XsltCompiler } from '@exemplarjs/xslt';

const published = new XsltCompiler().compile(stylesheet);
published.transform(doc); // 'Catalog'

const draft = new XsltCompiler({ staticParameters: { draft: true } }).compile(stylesheet);
draft.transform(doc); // 'DRAFT Catalog'
```

Their values are converted to the declared type too, and a name that no static parameter has is reported in a warning to
the `listener` of the compiler. Conversely, a static parameter given in `parameters`, at run time, has no effect, and the
run warns of it.

## Next steps

- [Calling JavaScript functions](/guide/xslt/javascript): for values that must be computed during the run.
- [Templates and functions as entry points](/guide/xslt/entry-points#pass-parameters-to-the-template): parameters of a
  named template.
- [Passing variables](/guide/xpath/variables): the conversion of JavaScript values in full.
