# Calling JavaScript functions

A stylesheet can call functions of the application that runs it, to look a price up in a database, format a value with a
library, or highlight code. The stylesheet declares the function, and each run supplies the implementation.

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:shop="urn:example:shop"
    xmlns:exemplar="urn:exemplarjs:xslt">
  <xsl:output method="text"/>

  <xsl:function name="shop:stock" as="xs:integer" exemplar:external="yes">
    <xsl:param name="id" as="xs:string"/>
  </xsl:function>

  <xsl:template match="/">
    <xsl:apply-templates select="//book"/>
  </xsl:template>

  <xsl:template match="book">{title}: {shop:stock(@id)}&#10;</xsl:template>
</xsl:stylesheet>
```

```ts twoslash
const stock = new Map([
  ['b1', 4],
  ['b3', 7],
]);

const text = executable.transform(doc, {
  externalFunctions: {
    'Q{urn:example:shop}stock': (id: string) => stock.get(id) ?? 0,
  },
});
console.log(text);
// Dune: 4
// Emma: 0
// Cosmos: 7
```

The examples use the catalog from [Getting started](/guide/xslt/).

## Declare the function

An external function is an ordinary `xsl:function` with the attribute `exemplar:external="yes"`, in which the prefix is
bound to `urn:exemplarjs:xslt`. It is called like any other function, and its declaration is all the stylesheet knows
about it: the name, the parameters and the types.

The implementations are given in `externalFunctions`, by [expanded
name](/guide/xslt/parameters#name-a-parameter-in-a-namespace). Every run must supply all of them. The names are checked
before the run starts, so a missing implementation, or one for a function the stylesheet does not declare, raises an
`XsltException` with the code `EXTERNAL_FUNCTIONS_NOT_BOUND` instead of failing part of the way through.

### Give a function a fallback

A declaration with a body is optional to implement. The body is used in runs that supply no implementation, which lets
the stylesheet run on its own, in a test or in another processor:

```xml
<xsl:output method="text"/>

<xsl:function name="shop:price" as="xs:string" exemplar:external="yes">
  <xsl:param name="amount" as="xs:decimal"/>
  <xsl:sequence select="'£' || format-number($amount, '0.00')"/>
</xsl:function>

<xsl:template match="/">{shop:price(sum(//price) => xs:decimal())}</xsl:template>
```

```ts twoslash
executable.transform(doc); // '£35.50'

const euros = new Intl.NumberFormat('de', { style: 'currency', currency: 'EUR' });
executable.transform(doc, {
  externalFunctions: { 'Q{urn:example:shop}price': (amount: number) => euros.format(amount) },
}); // '35,50 €'
```

## Arguments and results

Arguments are first converted to the declared parameter types, as for any XSLT function, and then to JavaScript:

| Declared type of the parameter                        | What the function receives                   |
| ----------------------------------------------------- | -------------------------------------------- |
| `xs:string`, and an attribute or element passed to it | `string`                                     |
| `xs:integer`, `xs:decimal`, `xs:double`               | `number`                                     |
| `xs:boolean`                                          | `boolean`                                    |
| `xs:date`, `xs:dateTime`, `xs:time`                   | [`XMLGregorianCalendar`](/guide/xpath/dates) |
| `xs:QName`                                            | `QName`                                      |
| `element()`, `node()`                                 | `XdmNode`                                    |
| `map(*)`                                              | `Map`                                        |
| `array(*)`                                            | An array                                     |
| Any of these with `?`                                 | The value, or `undefined`                    |
| Any of these with `*` or `+`                          | An array, even for one item                  |
| None declared                                         | An array, as for `item()*`                   |

Declare a type for every parameter, so that the function receives a value and not an array. An integer too large for a
JavaScript `number` raises `XTDE1420`; declare that parameter `xs:string`, and pass it `string($id)`. An `xs:decimal` is
rounded to the nearest `number`.

The result is converted to the type in the function's `as` attribute. A `number` is accepted for `xs:integer` when it is
whole, a string such as `'2024-01-31'` for `xs:date`, and an array for a type with `*`. An array is returned as a
sequence of its members; for a function declared `as="array(*)"`, wrap it in another, as in `[['a', 'b']]`. `null` and
`undefined` are the empty sequence.

A result that does not fit raises an `XsltException` that names the function, such as
`The result of stock(): "none" is not a valid xs:integer`. A value with no XPath type, such as a `Set`, raises
`XTDE1420`.

A function that takes nodes can read them with the [members of `XdmNode`](/guide/xpath/tree#look-at-nodes-yourself) or a
compiled XPath expression, and can return nodes, such as those of a document it has parsed.

## Asynchronous functions

A function may return a promise when the stylesheet is run with an asynchronous method, such as `transformAsync`:

```xml
<xsl:output method="text"/>

<xsl:function name="shop:review" as="xs:string" exemplar:external="yes">
  <xsl:param name="id" as="xs:string"/>
</xsl:function>

<xsl:template match="/">
  <xsl:value-of select="//book[@genre = 'fiction'] ! shop:review(@id)" separator="; "/>
</xsl:template>
```

```ts twoslash
declare function loadReview(id: string): Promise<string>;
// ---cut---
const reviews = await executable.transformAsync(doc, {
  externalFunctions: { 'Q{urn:example:shop}review': (id: string) => loadReview(id) },
});
```

The stylesheet needs no change. The run waits at each call until the promise settles, then continues, so calls are made
one after another and not in parallel. When a stylesheet needs many values, load them first and pass them as a
[parameter](/guide/xslt/parameters#pass-structured-data), or have one call return them all.

In the synchronous methods, a promise throws a `PromiseNotAwaitedError`. The same applies in places that cannot wait
even in an asynchronous run, where the error is an `XsltException` with the code `PROMISE_NOT_AWAITED`: any pattern,
such as that of `match` or `group-starting-with`; the `use` of an `xsl:key`; and an `xsl:accumulator`, which computes a
running value over a document.

## When a function throws

An exception, or a rejected promise, becomes an `XsltException` with the code `XTDE1420` and the message of the original
error, which is its `cause`. A stylesheet can catch it and carry on:

```xml
<xsl:output method="text"/>

<xsl:function name="shop:review" as="xs:string" exemplar:external="yes">
  <xsl:param name="id" as="xs:string"/>
</xsl:function>

<xsl:template match="/">
  <xsl:try select="shop:review('b1')">
    <xsl:catch errors="err:XTDE1420">No review ({$err:description})</xsl:catch>
  </xsl:try>
</xsl:template>
```

```ts twoslash
executable.transform(doc, {
  externalFunctions: {
    'Q{urn:example:shop}review': () => {
      throw new Error('Reviews are offline');
    },
  },
}); // 'No review (Reviews are offline)'
```

The prefix `err` is bound to `http://www.w3.org/2005/xqt-errors`. [Messages and
errors](/guide/xslt/messages#recover-from-an-error) covers `xsl:try`.

## What a stylesheet can reach

A stylesheet can call only the functions a run supplies, and only those it declares. It has no other access to
JavaScript: no globals, no `import`, and no methods on the objects it is passed.

The functions run with the application's own privileges, so treat their arguments as input. A function that runs a query
or reads a file for an untrusted stylesheet must validate what it is given.

## Next steps

- [Asynchronous transforms](/guide/xslt/async): the asynchronous methods in full.
- [Templates and functions as entry points](/guide/xslt/entry-points#call-a-function): the reverse, calling a stylesheet
  function from JavaScript.
- [Passing parameters](/guide/xslt/parameters): values known before the run starts.
