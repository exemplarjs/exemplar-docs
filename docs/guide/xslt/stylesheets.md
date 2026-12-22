# Writing a stylesheet

A stylesheet is made of template rules and the declarations that support them. This page builds up from single rules to
sorting, grouping and functions, in the order you are likely to need them.

The examples transform the catalog from [Getting started](/guide/xslt/). They show only the declarations and leave out
the element around them, which is the same each time:

```xml
<xsl:stylesheet version="3.0" expand-text="yes"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:shop="urn:example:shop"
    exclude-result-prefixes="#all">
  <!-- The declarations go here. -->
</xsl:stylesheet>
```

`exclude-result-prefixes="#all"` keeps the stylesheet's own namespaces, such as `xs` and `shop`, out of the result.
Without it, every literal element is written with the namespace declarations in scope for it in the stylesheet.

## Match nodes with patterns

A rule's `match` attribute is a pattern: a restricted XPath expression that a node either matches or does not.

| Pattern                    | Matches                                 |
| -------------------------- | --------------------------------------- |
| `/`                        | The document node                       |
| `book`                     | Every `book` element                    |
| `book/title`               | A `title` whose parent is a `book`      |
| `appendix//title`          | A `title` anywhere inside an `appendix` |
| `@id`                      | An `id` attribute                       |
| `book[@genre = 'science']` | A `book` that satisfies the predicate   |
| `title \| author`          | Either                                  |
| `text()`                   | A text node                             |
| `*`                        | Any element                             |

More than one rule can match a node. The most specific pattern wins: `book[@genre = 'science']` over `book`, and `book`
over `*`. When two rules are equally specific, the last one in the stylesheet is used. A `priority` attribute, such as
`priority="2"`, overrides the ranking, and the highest number wins.

```xml
<xsl:output method="text"/>
<xsl:strip-space elements="*"/>

<xsl:template match="book">{title}&#10;</xsl:template>
<xsl:template match="book[@genre = 'science']">{title} (science)&#10;</xsl:template>
```

```text
Dune
Emma
Cosmos (science)
```

`xsl:strip-space` removes the whitespace-only text between elements from the document before it is processed. Without
it, that whitespace would reach the result here, for the reason the next section gives.

To report overlapping rules instead of resolving them silently, declare `<xsl:mode warning-on-multiple-match="yes"/>`
for a [warning](/guide/xslt/messages#listen-to-a-run), or `on-multiple-match="fail"` for an error.

## Decide what happens to unmatched nodes

Nodes that no rule matches are handled by built-in rules. By default these apply templates to the children of an
element, and copy the value of a text node. A stylesheet with no rules at all therefore writes the text of the document
without its markup.

The `on-no-match` attribute of `xsl:mode` selects other behaviour:

| `on-no-match`    | An unmatched element                    | Unmatched text  |
| ---------------- | --------------------------------------- | --------------- |
| `text-only-copy` | Is replaced by its content; the default | Is copied       |
| `shallow-copy`   | Is copied, and its content processed    | Is copied       |
| `shallow-skip`   | Is dropped, and its content processed   | Is dropped      |
| `deep-copy`      | Is copied whole, with no rules applied  | Is copied       |
| `deep-skip`      | Is dropped with everything in it        | Is dropped      |
| `fail`           | Raises an error                         | Raises an error |

### Change a document and keep the rest

With `shallow-copy`, the stylesheet needs a rule only for what changes. Here the prices are raised by a tenth and the
authors removed:

```xml
<xsl:output indent="yes" omit-xml-declaration="yes"/>
<xsl:strip-space elements="*"/>
<xsl:mode on-no-match="shallow-copy"/>

<xsl:template match="price">
  <price currency="GBP">{format-number(. * 1.1, '0.00')}</price>
</xsl:template>

<xsl:template match="author"/>
```

```xml [output]
<catalog>
  <book id="b1" genre="fiction">
    <title>Dune</title>
    <price currency="GBP">13.75</price>
  </book>
  <book id="b2" genre="fiction">
    <title>Emma</title>
    <price currency="GBP">8.80</price>
  </book>
  <book id="b3" genre="science">
    <title>Cosmos</title>
    <price currency="GBP">16.50</price>
  </book>
</catalog>
```

A rule with no content, like the one for `author`, removes what it matches.

::: tip
For a document too large to hold in memory, make the change in a streaming [pipeline](/guide/pipelines) instead.
:::

## Write elements, attributes and text

Literal elements and attributes in a rule are copied to the result. Values are inserted in three ways:

```xml
<xsl:output indent="yes" omit-xml-declaration="yes"/>

<xsl:template match="/">
  <books>
    <xsl:apply-templates select="//book"/>
  </books>
</xsl:template>

<xsl:template match="book">
  <book ref="#{@id}">
    <name>{title}</name>
    <xsl:element name="{@genre}"/>
    <xsl:copy-of select="price"/>
  </book>
</xsl:template>
```

```xml [output]
<books>
  <book ref="#b1">
    <name>Dune</name>
    <fiction/>
    <price>12.50</price>
  </book>
  <book ref="#b2">
    <name>Emma</name>
    <fiction/>
    <price>8.00</price>
  </book>
  <book ref="#b3">
    <name>Cosmos</name>
    <science/>
    <price>15.00</price>
  </book>
</books>
```

- **Braces** in an attribute of a literal element, or in text under `expand-text="yes"`, hold an expression whose value
  is written as text. Write <code v-pre>{{</code> and <code v-pre>}}</code> for literal braces.
- **`xsl:element`** and `xsl:attribute` create nodes whose names are computed.
- **`xsl:copy-of`** copies nodes with their markup. `xsl:value-of` writes only their text, as braces do, and takes a
  `separator` to put between several values.

Whitespace between instructions is ignored, but text next to other characters is kept as written. Wrap text in
`xsl:text` to control it exactly: `<xsl:text> </xsl:text>` writes one space.

## Branch and loop

`xsl:if`, `xsl:choose` and `xsl:for-each` work as in most languages, and `xsl:variable` names a value. Inside
`xsl:for-each`, the current item is the context, so paths are relative to it.

```xml
<xsl:output method="text"/>

<xsl:template match="/">
  <xsl:variable name="average" select="avg(//price)"/>
  <xsl:for-each select="//book">
    <xsl:choose>
      <xsl:when test="price > $average">{title}: above average</xsl:when>
      <xsl:otherwise>{title}: {format-number($average - price, '0.00')} below average</xsl:otherwise>
    </xsl:choose>
    <xsl:text>&#10;</xsl:text>
  </xsl:for-each>
</xsl:template>
```

```text
Dune: above average
Emma: 3.83 below average
Cosmos: above average
```

A variable cannot be reassigned. To carry a value from one item to the next, such as a running total, use `xsl:iterate`,
whose parameters are set again for each item:

```xml
<xsl:output method="text"/>

<xsl:template match="/">
  <xsl:iterate select="//book">
    <xsl:param name="total" as="xs:decimal" select="0"/>
    <xsl:variable name="new-total" select="$total + xs:decimal(price)"/>
    <xsl:text>{title}: {$new-total}&#10;</xsl:text>
    <xsl:next-iteration>
      <xsl:with-param name="total" select="$new-total"/>
    </xsl:next-iteration>
  </xsl:iterate>
</xsl:template>
```

```text
Dune: 12.5
Emma: 20.5
Cosmos: 35.5
```

::: tip Choosing between `xsl:for-each` and `xsl:apply-templates`
Use `xsl:for-each` for a list whose items are all handled alike in one place. Use `xsl:apply-templates` when the
handling depends on what each node is, as with the paragraphs, lists and tables of a document.
:::

## Process the same nodes in several ways

A _mode_ is a named set of rules. A document's sections can then have one rule for the table of contents and another for
the body:

```xml
<xsl:output method="html"/>

<xsl:template match="/">
  <main>
    <nav><xsl:apply-templates select="//book" mode="toc"/></nav>
    <xsl:apply-templates select="//book"/>
  </main>
</xsl:template>

<xsl:template match="book" mode="toc">
  <a href="#{@id}">{title}</a>
</xsl:template>

<xsl:template match="book">
  <h2 id="{@id}">{title}</h2>
</xsl:template>
```

```text
<main>
  <nav><a href="#b1">Dune</a><a href="#b2">Emma</a><a href="#b3">Cosmos</a></nav>
  <h2 id="b1">Dune</h2>
  <h2 id="b2">Emma</h2>
  <h2 id="b3">Cosmos</h2>
</main>
```

A run starts in the unnamed mode, unless `default-mode` on `xsl:stylesheet` names another or the run is [given
one](/guide/xslt/entry-points#start-in-a-mode).

## Sort and group

`xsl:sort` inside `xsl:for-each` or `xsl:apply-templates` sets the order in which items are processed. Text from an
untyped document is compared as strings, so convert numbers with `number()` or a constructor such as `xs:decimal()`:

```xml
<xsl:output method="text"/>

<xsl:template match="/">
  <xsl:for-each select="//book">
    <xsl:sort select="xs:decimal(price)" order="descending"/>
    <xsl:text>{title} {price}&#10;</xsl:text>
  </xsl:for-each>
</xsl:template>
```

```text
Cosmos 15.00
Dune 12.50
Emma 8.00
```

`xsl:for-each-group` collects the items that share a key. In its body, `current-grouping-key()` is the key and
`current-group()` the items that have it:

```xml
<xsl:output method="html"/>

<xsl:template match="/">
  <dl>
    <xsl:for-each-group select="//book" group-by="@genre">
      <xsl:sort select="current-grouping-key()"/>
      <dt>{current-grouping-key()} ({count(current-group())})</dt>
      <xsl:for-each select="current-group()">
        <dd>{title}</dd>
      </xsl:for-each>
    </xsl:for-each-group>
  </dl>
</xsl:template>
```

```text
<dl>
  <dt>fiction (2)</dt>
  <dd>Dune</dd>
  <dd>Emma</dd>
  <dt>science (1)</dt>
  <dd>Cosmos</dd>
</dl>
```

Three other attributes group by position instead of value: `group-adjacent` collects neighbours with equal keys, and
`group-starting-with` and `group-ending-with` start or end a group at each item that matches a pattern.

::: details Sort for a language
Strings are ordered by code point unless `xsl:sort`, or a `default-collation` attribute, says otherwise. `lang="sv"`
sorts by the rules of a language, and `collation` takes any of the [collations XPath
has](/guide/xpath/text#compare-and-sort-with-a-collation).
:::

## Name a template

A template with a `name` is called, not matched. Use one for output that several rules share. `xsl:call-template` calls
it, and `xsl:with-param` passes the parameters it declares:

```xml
<xsl:output indent="yes" omit-xml-declaration="yes"/>

<xsl:template match="/">
  <ul>
    <xsl:for-each select="//book">
      <li>
        <xsl:call-template name="price">
          <xsl:with-param name="amount" select="price"/>
        </xsl:call-template>
      </li>
    </xsl:for-each>
  </ul>
</xsl:template>

<xsl:template name="price">
  <xsl:param name="amount"/>
  <xsl:param name="currency" select="'£'"/>
  <b>{$currency}{format-number($amount, '0.00')}</b>
</xsl:template>
```

```xml [output]
<ul>
  <li>
    <b>£12.50</b>
  </li>
  <li>
    <b>£8.00</b>
  </li>
  <li>
    <b>£15.00</b>
  </li>
</ul>
```

A parameter that is not passed takes the value of its `select`, as `currency` does here. Template rules can declare
parameters too, and `xsl:apply-templates` passes them in the same way.

## Define functions

`xsl:function` declares a function that any expression in the stylesheet can call. Its name must be in a namespace of
your own, which is what the `shop` prefix is for here:

```xml
<xsl:output method="text"/>

<xsl:function name="shop:label" as="xs:string">
  <xsl:param name="book" as="element(book)"/>
  <xsl:sequence select="$book/title || ' — £' || format-number($book/price, '0.00')"/>
</xsl:function>

<xsl:template match="/">
  <xsl:value-of select="//book[shop:label(.) => contains('£8')] ! shop:label(.)"/>
</xsl:template>
```

```text
Emma — £8.00
```

`xsl:sequence` returns values and nodes as they are, where `xsl:value-of` would create a text node from them. The `as`
attributes declare types, which are checked when the function is called. They use the same [type
syntax](/guide/xpath/variables#the-types-you-can-declare) as XPath variables.

A function can also be [implemented in JavaScript](/guide/xslt/javascript).

## Look nodes up by key

`xsl:key` declares an index over a document, and `key()` reads it. Use it in place of a path such as `//book[@id =
$ref]` that is evaluated many times:

```xml
<xsl:output method="text"/>
<xsl:key name="books-by-genre" match="book" use="@genre"/>

<xsl:template match="/">{key('books-by-genre', 'fiction')/title => string-join(', ')}</xsl:template>
```

```text
Dune, Emma
```

The index is built the first time `key()` is called for a document, and kept for the rest of the run.

## Next steps

- [Getting the result](/guide/xslt/results): HTML, XML, text and JSON output.
- [Passing parameters](/guide/xslt/parameters): values from JavaScript.
- [Modules and packages](/guide/xslt/modules): split a stylesheet that has grown.
- [XSLT elements and functions](/reference/xslt): every instruction and function, for the ones this page leaves out.
