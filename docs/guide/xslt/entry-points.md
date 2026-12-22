# Templates and functions as entry points

By default a run applies templates to the document node, in the unnamed mode or the one named by the `default-mode`
attribute of `xsl:stylesheet`. It can also start in another mode, at a named template, at a function, or with items that
are not a document at all. Use this to render one part of a page, to test a single template, or to transform JSON.

The examples use the catalog from [Getting started](/guide/xslt/) and one stylesheet, compiled as `executable`:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:shop="urn:example:shop"
    exclude-result-prefixes="#all">
  <xsl:output method="html" indent="no"/>

  <xsl:template match="/">
    <ul><xsl:apply-templates select="//book"/></ul>
  </xsl:template>

  <xsl:template match="book">
    <li>{title}</li>
  </xsl:template>

  <xsl:template match="/" mode="summary">
    <p>{count(//book)} books</p>
  </xsl:template>

  <xsl:template name="footer">
    <xsl:param name="year" as="xs:string"/>
    <footer>© {$year} Corner Books</footer>
  </xsl:template>

  <xsl:function name="shop:with-tax" as="xs:double" visibility="public">
    <xsl:param name="price" as="xs:double"/>
    <xsl:sequence select="round($price * 1.2, 2)"/>
  </xsl:function>
</xsl:stylesheet>
```

## Start in a mode

`initialMode` names the [mode](/guide/xslt/stylesheets#process-the-same-nodes-in-several-ways) in which templates are
first applied:

```ts twoslash
executable.transform(doc); // '<ul><li>Dune</li><li>Emma</li><li>Cosmos</li></ul>'
executable.transform(doc, { initialMode: 'summary' }); // '<p>3 books</p>'
```

## Apply templates to any items

`applyTemplates` applies templates to the items it is given, instead of to a document. It returns what the templates
construct, one entry for each node or value, without joining them into a document or serializing them:

```ts twoslash
import { isNode } from '@exemplarjs/xdm';

const books = compiler.compile('//book[price > 10]').selectNodes(doc);
const entries = executable.applyTemplates(books);

entries.length; // 2
entries
  .toArray()
  .filter(isNode)
  .map((node) => node.stringValue); // ['Dune', 'Cosmos']
```

The result is an `XdmValue`, as `evaluate` returns [in XPath](/guide/xpath/results#get-the-items-as-xpath-holds-them).

This run has no source document. If the stylesheet has global variables that read one, pass it as `globalContextItem`:

```ts twoslash
const books = compiler.compile('//book[price > 10]').selectNodes(doc);
// ---cut---
executable.applyTemplates(books, { globalContextItem: doc });
```

To apply templates to chosen items and still get a string, a document or writer output, pass them to the ordinary
methods as `initialMatchSelection`:

```ts twoslash
const books = compiler.compile('//book[price > 10]').selectNodes(doc);
executable.transform(doc, { initialMatchSelection: books }); // '<li>Dune</li><li>Cosmos</li>'
```

## Call a named template

`callTemplate` calls a template by its name, and returns what it constructs as an `XdmValue`:

```ts twoslash
const footer = executable.callTemplate('footer', { templateParameters: { year: '2024' } });

compiler.compile('serialize($footer)', { variables: ['footer'] }).evaluateString(null, { variables: { footer } });
// '<footer>© 2024 Corner Books</footer>'
```

For a serialized result, name the template in the `initialTemplate` option of `transform`:

```ts twoslash
executable.transform(undefined, {
  initialTemplate: 'footer',
  templateParameters: { year: '2024' },
}); // '<footer>© 2024 Corner Books</footer>'
```

There is no document in either call, and the template does not need one. When a template does read the document, pass it
as the first argument of `transform`, or as `globalContextItem` in the options of `callTemplate`. `callFunction` takes
the same option.

### Give a stylesheet a default entry point

A stylesheet that generates its output without a source document can name its main template `xsl:initial-template`.
`transform()` with no arguments starts there:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="text"/>

  <xsl:template name="xsl:initial-template">{(1 to 5) ! (. * .)}</xsl:template>
</xsl:stylesheet>
```

```ts twoslash
executable.transform(); // '1 4 9 16 25'
```

### Pass parameters to the template

Two options supply the parameters of the template a run starts with, as distinct from the [stylesheet
parameters](/guide/xslt/parameters) in `parameters`:

- `templateParameters` are those the template declares with `xsl:param`.
- `tunnelParameters` are passed on through every template the run applies, and are read by those that declare the
  parameter with `tunnel="yes"`.

Values are [converted to the declared type](/guide/xslt/parameters#match-the-declared-type) like stylesheet parameters.
A name that the template does not declare is ignored, without a warning.

## Call a function

`callFunction` calls an `xsl:function` with JavaScript arguments. The name is the function's expanded name, and the
function must have `visibility="public"`:

```xml
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:shop="urn:example:shop">
  <xsl:function name="shop:with-tax" as="xs:double" visibility="public">
    <xsl:param name="price" as="xs:double"/>
    <xsl:sequence select="round($price * 1.2, 2)"/>
  </xsl:function>
</xsl:stylesheet>
```

```ts twoslash
import { itemsToJS } from '@exemplarjs/xslt';

const result = executable.callFunction('Q{urn:example:shop}with-tax', [12.5]);
itemsToJS(result); // [15]
```

Arguments are [converted to the declared types](/guide/xslt/parameters#match-the-declared-type) as parameters are. The
result is an `XdmValue`, and `itemsToJS` converts each of its items to
[plain JavaScript](/guide/xpath/results#get-plain-javascript-values), as `evaluateJS` does for an XPath expression.

## Transform JSON

Templates can match maps and arrays as well as nodes, so JSON needs no conversion to XML. Parse it with XPath's
`parse-json`, and use the value as the `initialMatchSelection`. The pattern `.` matches any item, and a predicate
narrows it:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" indent="no"/>

  <xsl:template match=".[. instance of map(*)]">
    <h1>{?name}</h1>
    <ul>
      <xsl:for-each select="?books?*">
        <li>{?title}, {?price}</li>
      </xsl:for-each>
    </ul>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
const json = '{ "name": "Corner Books", "books": [{ "title": "Dune", "price": 12.5 }] }';

const parse = compiler.compile('parse-json($json)', { variables: { json: 'xs:string' } });
const initialMatchSelection = parse.evaluate(null, { variables: { json } });

executable.transform(undefined, { initialMatchSelection });
// '<h1>Corner Books</h1><ul><li>Dune, 12.5</li></ul>'
```

[Maps, arrays, JSON and functions](/guide/xpath/maps-arrays) covers the `?` operator. For JSON as the output, see
[Produce JSON](/guide/xslt/results#produce-json).

## What can be an entry point

In a stylesheet, a named template or a mode can start a run unless it is declared `visibility="private"`, but a function
only when it is declared `visibility="public"`. In an [`xsl:package`](/guide/xslt/modules#share-a-library-as-a-package),
all three must be public or final, except that the default mode can always start a run. Anything else raises an
`XsltException`:

| Code       | Cause                                                            |
| ---------- | ---------------------------------------------------------------- |
| `XTDE0040` | No such named template, or it is private                         |
| `XTDE0041` | No such function with that number of arguments, or it is private |
| `XTDE0045` | No such mode, or it is private                                   |

## Next steps

- [Passing parameters](/guide/xslt/parameters): the values each entry point can be given.
- [Getting the result](/guide/xslt/results): the methods that serialize or build a tree.
- [XSLT options](/reference/xslt-options#transform-options): every option of a run.
