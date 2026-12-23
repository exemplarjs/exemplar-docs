# Modules and packages

A stylesheet can be split across files. `xsl:include` and `xsl:import` combine _modules_ into one stylesheet, and
`xsl:use-package` uses a library that is compiled separately. Modules are found through a resolver, as every external
resource is in exemplar.

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:import href="common.xsl"/>
  <xsl:output method="html"/>

  <xsl:template match="/">
    <ul><xsl:apply-templates select="//book"/></ul>
  </xsl:template>
</xsl:stylesheet>
```

```ts twoslash
import { readFileSync } from 'node:fs';
import { fileResolver } from '@exemplarjs/xml/resolvers/file';
import { XsltCompiler } from '@exemplarjs/xslt';

const compiler = new XsltCompiler({ resources: { uriResolver: fileResolver({ root: '/site' }) } });

const executable = compiler.compile({
  bytes: readFileSync('/site/books.xsl'),
  systemId: 'file:///site/books.xsl',
});
```

Two things are needed to read `common.xsl`: a `uriResolver` that may read it, and the `systemId` of the stylesheet that
names it.

## Give the stylesheet a URI

A relative `href` is resolved against the URI of the module it is written in. For the principal module, that is the
`systemId` of the source passed to `compile`; for the others, it is the one the resolver reports.

The `systemId` also:

- names the module in [error messages](/guide/xslt/messages#read-an-error);
- is the base for relative URIs in `doc()` and [the other functions that read resources](/guide/xslt/documents).

A stylesheet compiled from a bare string or bytes has no URI, so `fileResolver` and `fetchResolver` cannot resolve its
relative references.

## Supply the modules

The resolvers are those the rest of exemplar uses: `fileResolver` reads files below its `root`, and `fetchResolver`
reads over HTTP.

`fetchResolver` returns promises, so it needs `compileAsync`:

```ts twoslash
import { fetchResolver } from '@exemplarjs/xml/resolvers';
import { XsltCompiler } from '@exemplarjs/xslt';
// ---cut---
const compiler = new XsltCompiler({ resources: { uriResolver: fetchResolver() } });

const response = await fetch('https://example.org/xsl/books.xsl');
const executable = await compiler.compileAsync({
  bytes: new Uint8Array(await response.arrayBuffer()),
  systemId: response.url,
});
```

Any object with a `resolve(href, base)` method is a resolver. It receives the `href` as written and the URI of the
module it is in. This one serves modules from a bundle built into an application:

```ts twoslash
import type { URIResolver } from '@exemplarjs/xml';
import { XsltCompiler } from '@exemplarjs/xslt';

const modules: Record<string, string> = {
  'app:/xsl/common.xsl': `
    <xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
      <xsl:template match="book"><li>{title}</li></xsl:template>
    </xsl:stylesheet>`,
};

const uriResolver: URIResolver = {
  resolve(href, base) {
    const systemId = new URL(href, base).href;
    const text = modules[systemId];
    return text === undefined ? undefined : { text, systemId };
  },
};

const compiler = new XsltCompiler({ resources: { uriResolver } });
const executable = compiler.compile({ text: stylesheet, systemId: 'app:/xsl/books.xsl' });

console.log(executable.transform(doc));
```

```text
<ul>
  <li>Dune</li>
  <li>Emma</li>
  <li>Cosmos</li>
</ul>
```

The resolver of a [run](/guide/xslt/documents) differs in one respect: it receives an absolute URI, already resolved, and
no `base`. `new URL(href, base)` handles both, so one resolver can serve the compiler and the run.

[Resolvers and access](/guide/external/resolvers) describes resolvers in full.

### When a module cannot be read

An import or include that cannot be read raises `XTSE0165`, at the element that names the module. The message gives the
reason:

| The message ends                                                                                       | What to do                                                              |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| `the compiler has no uriResolver`                                                                      | Pass `XsltCompiler` a `resources.uriResolver`                           |
| `the uriResolver supplies nothing for it, and it has no base URI; give the systemId of the stylesheet` | Pass the stylesheet as a source with a `systemId`                       |
| `the uriResolver supplies nothing for it, and its base URI main.xsl is not absolute`                   | Give the `systemId` in full, such as `file:///site/main.xsl`            |
| `the uriResolver supplies nothing at file:///site/common.xsl`                                          | Check the `href`, and what the resolver has at that address             |
| The message of another error, such as `403 Forbidden`                                                  | See the `cause` of the exception, which is the error the resolver threw |

## Choose between include and import

`xsl:include` inserts another module's declarations as if they were written in its place. Two modules that declare the
same named template or variable are then in conflict, which is an error.

`xsl:import` gives the imported declarations lower _precedence_: where both modules have a rule for a node, or a
component of the same name, the importing module's is used. This is how a stylesheet adapts a general one. The rule that
was overridden is still available, through `xsl:next-match`:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:import href="common.xsl"/>

  <!-- Writes the book as common.xsl does, then adds a line of its own. -->
  <xsl:template match="book[@genre = 'science']">
    <xsl:next-match/>
    <li>More science books</li>
  </xsl:template>
</xsl:stylesheet>
```

## Share a library as a package

With modules, every declaration in a library is visible to the stylesheet that imports it. A _package_ states which of
its components others may use, and has a name and a version:

```xml
<xsl:package name="urn:example:money" package-version="1.2" version="3.0"
    xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:xs="http://www.w3.org/2001/XMLSchema"
    xmlns:money="urn:example:money">
  <xsl:function name="money:format" visibility="public" as="xs:string">
    <xsl:param name="amount"/>
    <xsl:sequence select="$money:symbol || format-number($amount, '0.00')"/>
  </xsl:function>

  <xsl:variable name="money:symbol" visibility="public" select="'£'"/>
</xsl:package>
```

A component is private unless its `visibility` is `public`, `final` (public, but not overridable) or `abstract` (to be
supplied by the user of the package). `xsl:expose` sets the visibility of several components at once, in place of the
attribute on each.

`compilePackage` compiles the package, and the `packages` option makes it available to the stylesheets of another
compiler:

```ts twoslash
declare const packageText: string;
// ---cut---
import { XsltCompiler } from '@exemplarjs/xslt';

const money = new XsltCompiler().compilePackage(packageText);
money.name; // 'urn:example:money'
money.version; // '1.2'

const compiler = new XsltCompiler({ packages: [money] });
```

A stylesheet names the package it uses, with the range of versions it accepts:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:money="urn:example:money">
  <xsl:use-package name="urn:example:money" package-version="1.*"/>
  <xsl:output method="text"/>

  <xsl:template match="/">{money:format(sum(//price))}</xsl:template>
</xsl:stylesheet>
```

```ts twoslash
import type { XsltCompiler } from '@exemplarjs/xslt';
declare const compiler: XsltCompiler;
// ---cut---
compiler.compile(stylesheet).transform(doc); // '£35.50'
```

When several packages in the list have that name, the newest version in the range is used. Packages are always supplied
this way: a `uriResolver` is not asked for them. A package that uses other packages needs them in the `packages` of the
compiler that compiles it.

### Override part of a package

`xsl:override` replaces a public component for one stylesheet, including where the package itself uses it:

```xml
<xsl:stylesheet version="3.0" expand-text="yes" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
    xmlns:money="urn:example:money">
  <xsl:use-package name="urn:example:money" package-version="1.*">
    <xsl:override>
      <xsl:variable name="money:symbol" select="'€'"/>
    </xsl:override>
  </xsl:use-package>
  <xsl:output method="text"/>

  <xsl:template match="/">{money:format(sum(//price))}</xsl:template>
</xsl:stylesheet>
```

```ts twoslash
import type { XsltCompiler } from '@exemplarjs/xslt';
declare const compiler: XsltCompiler;
// ---cut---
compiler.compile(stylesheet).transform(doc); // '€35.50'
```

## Next steps

- [Reading and writing several documents](/guide/xslt/documents): the resolver a run needs for `doc()`.
- [Resolvers and access](/guide/external/resolvers): the bundled resolvers, and how to write one.
- [Passing parameters](/guide/xslt/parameters#set-a-value-at-compile-time): static parameters, which the modules
  included after them can read too.
