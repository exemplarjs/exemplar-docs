# Messages and errors

A run can produce more than its result: messages the stylesheet writes, warnings from the processor, and the error that
ends it. A listener receives them all.

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="text"/>

  <xsl:template match="book">
    <xsl:message>Writing {title}</xsl:message>
    <xsl:text>{title}. </xsl:text>
  </xsl:template>

  <xsl:template match="text()"/>
</xsl:stylesheet>
```

```ts twoslash
import type { TransformListener } from '@exemplarjs/xslt';

const listener: TransformListener = {
  message: ({ text }) => console.log('message:', text),
  warning: (warning) => console.log('warning:', warning.message),
  error: (error) => console.log('error:', error.message),
};

executable.transform(doc, { listener }); // 'Dune. Emma. Cosmos. '
// message: Writing Dune
// message: Writing Emma
// message: Writing Cosmos
```

The examples use the catalog from [Getting started](/guide/xslt/).

## Listen to a run

`listener` is an option of every method that runs a stylesheet, and of the compiler, for the error that ends a
compilation. Every callback is optional, and one that is absent discards what it would have received.

| Callback  | Receives                       | Called                                                                    |
| --------- | ------------------------------ | ------------------------------------------------------------------------- |
| `message` | An `XsltMessage`               | For each `xsl:message`                                                    |
| `trace`   | A `TraceMessage`               | For each call of `trace()` in an expression                               |
| `warning` | An `XsltException`, not thrown | When the run continues past a problem                                     |
| `error`   | An `XsltException`             | Once, for the error that ends the run or compilation, before it is thrown |

Without a `listener`, the console stands in: messages and traces go to `console.log`, warnings to `console.warn` and the
error to `console.error`. An empty listener, `listener: {}`, silences them. The error is thrown in every case, so code
that catches and logs it should pass a listener, or it is reported twice.

An `XsltMessage` has the message as `text`, its nodes as `content`, whether it ends the run as `terminate`, and its
`errorCode`.

### What is a warning

A warning reports something that XSLT permits but that may be a mistake:

- an error in a `match` pattern, such as a cast that fails: the pattern does not match, and the run continues;
- results of `xsl:result-document` that are dropped because the run has no
  [handler](/guide/xslt/documents#write-several-documents);
- names in `parameters` that the stylesheet [does not declare](/guide/xslt/parameters#declare-a-type-and-a-default);
- a node matched by several rules, or by none, in a mode declared with `warning-on-multiple-match="yes"` or
  `warning-on-no-match="yes"`.

The same warning from the same place in the stylesheet is reported once for each run.

## Read an error

An error in a stylesheet, at compile time or during a run, is an `XsltException`. The one exception is a stylesheet or
module that is not well-formed XML: it throws an [`XMLError`](/guide/errors), which the listener does not receive.

This stylesheet converts a title to a date:

```xml
<xsl:stylesheet version="3.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema">
  <xsl:template match="/">
    <published>
      <xsl:value-of select="xs:date(//book[1]/title)"/>
    </published>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
import { XsltCompiler, XsltException } from '@exemplarjs/xslt';

const executable = new XsltCompiler().compile({ text: stylesheet, systemId: 'file:///site/books.xsl' });

try {
  executable.transform(doc, { listener: {} });
} catch (error) {
  if (!(error instanceof XsltException)) throw error;
  console.log(error.code, error.description);
  console.log(error.location, error.attribute);
}
// FORG0001 "Dune" is not a valid xs:date
// { line: 5, column: 7, offset: 177, systemId: 'file:///site/books.xsl' } select
```

| Property        | What it holds                                                                            |
| --------------- | ---------------------------------------------------------------------------------------- |
| `code`          | The standard error code; a code of the stylesheet's own is written `Q{namespace}name`    |
| `description`   | A description of the error                                                               |
| `location`      | The line, column, offset and `systemId` in the stylesheet, when known                    |
| `attribute`     | The attribute the error is in, when it is in one                                         |
| `valuePosition` | The line and column within that attribute's value or the text value template, when known |
| `value`         | The value passed to `error()`, or the content of a terminating `xsl:message`             |
| `cause`         | The underlying error, such as what a [JavaScript function](/guide/xslt/javascript) threw |
| `message`       | The code, the description and the location combined                                      |

`XsltException` extends [`XPathException`](/guide/xpath/#handle-errors), so a handler for the latter catches both.
[Error codes](/reference/error-codes#xslt) lists the common codes.

An incorrect call to the API is not an `XsltException`. Passing a string where a document is expected, for example,
throws an [`InvalidArgumentError`](/guide/errors#errors-in-your-own-code).

## Stop a run from the stylesheet

`xsl:message` with `terminate="yes"` ends the run with an error. Give it an `error-code` so that the caller can
distinguish it:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:shop="urn:example:shop">
  <xsl:template match="book[not(isbn)]">
    <xsl:message terminate="yes" error-code="shop:no-isbn">{title} has no ISBN</xsl:message>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
import { XsltException } from '@exemplarjs/xslt';

try {
  executable.transform(doc, { listener: {} });
} catch (error) {
  if (error instanceof XsltException && error.code === 'Q{urn:example:shop}no-isbn') {
    console.log(error.description);
  }
}
// Dune has no ISBN
```

Without an `error-code`, the code is `XTMM9000`. Inside an expression, the function `error()` ends the run in the same
way, with the code `FOER0000` unless it is given one.

## Check assumptions with assertions

`xsl:assert` states a condition that should always hold. Assertions are compiled in only when the compiler's
`enableAssertions` option is on, so they can stay in the stylesheet:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="text"/>

  <xsl:template match="/">
    <xsl:assert test="every $book in //book satisfies $book/isbn">Every book needs an ISBN</xsl:assert>
    <xsl:text>{count(//book)} books</xsl:text>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
import { XsltCompiler } from '@exemplarjs/xslt';

new XsltCompiler().compile(stylesheet).transform(doc); // '3 books'

const checked = new XsltCompiler({ enableAssertions: true }).compile(stylesheet);
checked.transform(doc);
// XsltException: XTMM9001: Every book needs an ISBN at line 5, column 5
```

## Recover from an error

`xsl:try` catches an error and produces something else in place of the failed content. Inside `xsl:catch`, `$err:code`,
`$err:description` and other variables describe the error; the prefix `err` is bound to
`http://www.w3.org/2005/xqt-errors`:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:err="http://www.w3.org/2005/xqt-errors">
  <xsl:output method="text"/>

  <xsl:template match="/">
    <xsl:try>
      <xsl:value-of select="xs:date(//book[1]/title)"/>
      <xsl:catch errors="err:FORG0001">unknown ({$err:description})</xsl:catch>
    </xsl:try>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
executable.transform(doc); // 'unknown ("Dune" is not a valid xs:date)'
```

`errors` selects the codes to catch; without it, every error of the stylesheet is caught.

## Recursion that is too deep

A template or function that calls itself uses the JavaScript call stack. When the stack is full, the run ends with an
`XsltException` whose code is `STACK_OVERFLOW`, located at the call that exceeded it. `xsl:try` does not catch it.

The usual cause is recursion that never ends. Recursion that is correct but very deep, such as a template that calls
itself once for each of a hundred thousand lines, is better written with
[`xsl:iterate`](/guide/xslt/stylesheets#branch-and-loop), which uses no stack.

## Next steps

- [Error codes](/reference/error-codes#xslt): the codes most often met.
- [Errors and locations](/guide/errors): errors in the documents themselves.
- [XSLT options](/reference/xslt-options): the options this page uses.
