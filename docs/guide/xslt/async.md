# Asynchronous transforms

`transform` runs to completion on the calling thread and can use only what is available synchronously. Each method that
compiles or runs a stylesheet also has a counterpart ending in `Async`, which returns a promise. Use it in two cases:

- something the stylesheet needs arrives asynchronously, such as a document fetched over the network;
- the transform is long, and other work on the event loop must not wait for it.

```ts twoslash
import { fetchResolver } from '@exemplarjs/xml/resolvers';

const html = await executable.transformAsync(doc, {
  resources: { uriResolver: fetchResolver() },
});
```

| Synchronous                                             | Asynchronous                                                           |
| ------------------------------------------------------- | ---------------------------------------------------------------------- |
| `compile`, `compilePackage`                             | `compileAsync`, `compilePackageAsync`                                  |
| `transform`, `transformToDocument`, `transformToWriter` | `transformAsync`, `transformToDocumentAsync`, `transformToWriterAsync` |
| `applyTemplates`, `callTemplate`, `callFunction`        | `applyTemplatesAsync`, `callTemplateAsync`, `callFunctionAsync`        |

Each takes the same arguments as its synchronous counterpart, and the result of the promise is what that method returns.

## Wait for resources and functions

Four things may answer with a promise:

| What                                                                                    | Needs                        |
| --------------------------------------------------------------------------------------- | ---------------------------- |
| The resolvers in the compiler's `resources`, for [modules](/guide/xslt/modules)         | `compileAsync`               |
| The resolvers in a run's `resources`, for [`doc()` and the like](/guide/xslt/documents) | `transformAsync` and its kin |
| An [external function](/guide/xslt/javascript#asynchronous-functions)                   | `transformAsync` and its kin |
| The [`resultDocumentHandler`](/guide/xslt/documents#write-several-documents)            | `transformAsync` and its kin |

`compileAsync` also accepts a stream as the stylesheet, such as `response.body`.

The two steps are independent: a stylesheet compiled with `compileAsync` can be run with `transform` if nothing in the
run has to wait.

::: warning
A promise in a synchronous method throws a `PromiseNotAwaitedError`, a subclass of `TypeError` exported by
`@exemplarjs/xslt`. The asynchronous methods work with synchronous and asynchronous resolvers alike.
:::

## Keep the event loop free

A long synchronous transform blocks everything else on its thread: other requests on a server, input and rendering on a
page. The asynchronous methods yield to the event loop every 50 milliseconds, then resume. `yieldInterval` changes the
interval:

```ts twoslash
// On a page, yield often enough for smooth scrolling.
await executable.transformAsync(doc, { yieldInterval: 10 });

// In a command-line tool, never yield.
await executable.transformAsync(doc, { yieldInterval: 0 });
```

The interval is approximate. Yielding happens between instructions, so one long XPath expression runs to its end first.

Yielding shares one thread; it does not use another. To keep a thread free of transforms altogether, or to run several
in parallel, use worker threads. Compile the stylesheet inside each worker, because an `XsltExecutable` cannot be sent
between threads.

## Run several transforms at once

An executable can have any number of runs in progress. Each has its own parameters, variables and documents:

```ts twoslash
import { fetchResolver } from '@exemplarjs/xml/resolvers';
// ---cut---
const resources = { uriResolver: fetchResolver() };

const [fiction, science] = await Promise.all([
  executable.transformAsync(doc, { resources, parameters: { genre: 'fiction' } }),
  executable.transformAsync(doc, { resources, parameters: { genre: 'science' } }),
]);
```

## Load documents in parallel

Within a single run, documents are read and functions called one at a time, in the order the stylesheet reaches them.
The exception is documents that patterns and keys name by a fixed URI, which are read together before the run starts.

When the documents a stylesheet reads are known in advance, load them together and pass them in `resources.documents`:

```ts twoslash
import { XdmDocumentBuilder } from '@exemplarjs/xdm';

const builder = new XdmDocumentBuilder();
const uris = ['https://example.org/prices.xml', 'https://example.org/stock.xml'];

const documents = new Map(
  await Promise.all(
    uris.map(async (uri) => {
      const response = await fetch(uri);
      const bytes = new Uint8Array(await response.arrayBuffer());
      return [uri, builder.parse({ bytes, systemId: uri })] as const;
    })
  )
);

executable.transform(doc, { resources: { documents } });
```

`doc('https://example.org/prices.xml')` then returns the tree already loaded, and the run itself can be synchronous.

## Next steps

- [Reading and writing several documents](/guide/xslt/documents): the `resources` of a run.
- [Calling JavaScript functions](/guide/xslt/javascript): functions that return promises.
- [Resolvers and access](/guide/external/resolvers): `fetchResolver` and resolvers of your own.
