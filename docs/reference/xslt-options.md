# XSLT options

The options that control compiling and running a stylesheet, with their types and defaults.

Compiler options are passed to the `XsltCompiler` constructor and apply to every stylesheet compiled with it. Transform
options are passed to each run.

```ts twoslash
import { XsltCompiler } from '@exemplarjs/xslt';

const executable = new XsltCompiler({ enableAssertions: true }).compile(stylesheet);
const html = executable.transform(doc, { parameters: { title: 'New arrivals' } });
```

## Compiler options

| Option             | Type                      | Default               | What it does                                                                                                                                                                                                                |
| ------------------ | ------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `resources`        | `ResourceOptions`         | `{}`                  | The [resources](#resources-and-dates) read while compiling: its `uriResolver` supplies the modules named by `xsl:import` and `xsl:include`, and its `builder` parses them; static expressions read documents through it too |
| `converters`       | `Converters`              | `{}`                  | How atomic values convert to and from JavaScript, by type name, as [in XPath](/guide/xpath/variables#customize-the-conversion): for parameters, function arguments and external functions                                   |
| `staticParameters` | `Record<string, unknown>` | `{}`                  | The values of parameters declared with `static="yes"`, converted to their declared types                                                                                                                                    |
| `packages`         | `XsltPackage[]`           | `[]`                  | The packages that `xsl:use-package` can name; of several versions of one package, the newest that the stylesheet accepts is used                                                                                            |
| `enableAssertions` | `boolean`                 | `false`               | Checks `xsl:assert`                                                                                                                                                                                                         |
| `listener`         | `TransformListener`       | writes to the console | Receives the warnings of a compilation, and the error that ends it, before it is thrown                                                                                                                                     |

See [Modules and packages](/guide/xslt/modules), [Set a value at compile
time](/guide/xslt/parameters#set-a-value-at-compile-time) and [Check assumptions with
assertions](/guide/xslt/messages#check-assumptions-with-assertions).

## Transform options

The last argument of `transform`, `transformToDocument`, `transformToWriter`, `applyTemplates`, `callTemplate`,
`callFunction` and their `Async` versions. Some options have no meaning for some methods, which throw an
`InvalidArgumentError` when given them:

| Method                             | Type                     | Options not accepted                                                                                        |
| ---------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `transform`, `transformToDocument` | `TransformOptions`       | None                                                                                                        |
| `transformToWriter`                | `WriterTransformOptions` | `serialization`                                                                                             |
| `applyTemplates`, `callTemplate`   | `TemplateRunOptions`     | `initialTemplate`, `initialMatchSelection`, `serialization`                                                 |
| `callFunction`                     | `RunOptions`             | Those, `initialMode`, `templateParameters`, `tunnelParameters`, `baseOutputURI` and `resultDocumentHandler` |

### Input

| Option              | Type                       | Default             | What it does                                                                                                |
| ------------------- | -------------------------- | ------------------- | ----------------------------------------------------------------------------------------------------------- |
| `parameters`        | `Record<string, unknown>`  | `{}`                | The values of the stylesheet's parameters                                                                   |
| `globalContextItem` | `XdmItem`                  | the source document | The context item of global variables and parameters                                                         |
| `externalFunctions` | `Record<string, Function>` | `{}`                | The JavaScript functions behind those declared with `exemplar:external="yes"`, keyed by `Q{uri}local`       |
| `resources`         | `ResourceOptions`          | `{}`                | The [resources](#resources-and-dates) that `doc()`, `document()`, `unparsed-text()` and `collection()` read |
| `temporal`          | `TemporalOptions`          | the machine's clock | The [current date and the timezone](#resources-and-dates)                                                   |

A parameter is named by its local name, or by `Q{uri}local` when it is in a namespace.

See [Passing parameters](/guide/xslt/parameters), [Calling JavaScript functions](/guide/xslt/javascript) and [Reading
and writing several documents](/guide/xslt/documents).

### Where the run starts

| Option                  | Type                      | Default                       | What it does                                                               |
| ----------------------- | ------------------------- | ----------------------------- | -------------------------------------------------------------------------- |
| `initialMode`           | `string`                  | the stylesheet's default mode | The mode in which templates are first applied                              |
| `initialTemplate`       | `string`                  | none                          | Calls this named template instead of applying templates to the source      |
| `initialMatchSelection` | `Iterable<XdmItem>`       | the source document           | The items to which templates are first applied; not with `initialTemplate` |
| `templateParameters`    | `Record<string, unknown>` | `{}`                          | The parameters of the first template                                       |
| `tunnelParameters`      | `Record<string, unknown>` | `{}`                          | The tunnel parameters passed to the first template and those it applies    |

See [Templates and functions as entry points](/guide/xslt/entry-points).

### Output and messages

| Option                  | Type                                  | Default               | What it does                                                                                                                                                 |
| ----------------------- | ------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `serialization`         | `SerializationOptions`                | the stylesheet's      | Overrides the settings of `xsl:output`; see [Serialization options](#serialization-options)                                                                  |
| `resultDocumentHandler` | `(result: ResultDocument) => unknown` | none                  | Receives each result of `xsl:result-document`, after the run; without it they are dropped, with a warning. The `Async` methods wait for a promise it returns |
| `baseOutputURI`         | `string`                              | none                  | The URI against which the `href` of `xsl:result-document` is resolved; without it, `href` stays as written                                                   |
| `listener`              | `TransformListener`                   | writes to the console | Receives [messages, traces, warnings and the error that ends the run](#listener-methods)                                                                     |
| `yieldInterval`         | `number`                              | `50`                  | How many milliseconds an asynchronous run works before it lets the event loop run; `0` never yields                                                          |

See [Getting the result](/guide/xslt/results), [Messages and errors](/guide/xslt/messages) and [Asynchronous
transforms](/guide/xslt/async#keep-the-event-loop-free).

### Resources and dates

The fields of `resources` and `temporal` are those XPath's evaluation methods take.

| Field                          | Type                   | Default                    | What it does                                                                                      |
| ------------------------------ | ---------------------- | -------------------------- | ------------------------------------------------------------------------------------------------- |
| `resources.uriResolver`        | `URIResolver`          | none                       | Supplies documents and text by absolute URI                                                       |
| `resources.documents`          | `Map<string, XdmNode>` | none                       | Documents already parsed, keyed by absolute URI; consulted before the resolver                    |
| `resources.collectionResolver` | `CollectionResolver`   | none                       | Supplies the members of a collection                                                              |
| `resources.builder`            | `XdmDocumentBuilder`   | a new `XdmDocumentBuilder` | Parses the documents read                                                                         |
| `temporal.currentDateTime`     | `Date`                 | when the run starts        | The value of `current-dateTime()`                                                                 |
| `temporal.implicitTimezone`    | `number` or `string`   | the machine's timezone     | The timezone of dates and times without one: minutes east of UTC, or an offset such as `'+01:00'` |

See [Reading documents and collections](/guide/xpath/resources) and [Dates, times and durations](/guide/xpath/dates).

## Serialization options

The properties of `serialization`. They apply to the principal result as `transform` and `transformAsync` write it. A
property left out keeps the value in the stylesheet's `xsl:output`; the defaults below apply when that has none either.

```ts twoslash
executable.transform(doc, { serialization: { method: 'xml', omitXMLDeclaration: true, indent: true } });
```

### Format and layout

| Option                | Type                                                             | Default                                                        | What it does                                              |
| --------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------- |
| `method`              | `'xml'`, `'html'`, `'xhtml'`, `'text'`, `'json'` or `'adaptive'` | `'html'` or `'xhtml'` for an `html` root element, else `'xml'` | The output format                                         |
| `indent`              | `boolean`                                                        | `true` for HTML and XHTML, else `false`                        | Indents the output                                        |
| `suppressIndentation` | `string[]`                                                       | `[]`                                                           | Elements whose content is not indented                    |
| `itemSeparator`       | `string`                                                         | none                                                           | The text between the items of the result                  |
| `buildTree`           | `boolean`                                                        | `false` for JSON and adaptive output, else `true`              | Builds the result into a document before it is serialized |

### The XML declaration and DOCTYPE

| Option               | Type                  | Default   | What it does                                                                               |
| -------------------- | --------------------- | --------- | ------------------------------------------------------------------------------------------ |
| `omitXMLDeclaration` | `boolean`             | `false`   | Omits the XML declaration of XML and XHTML output                                          |
| `version`            | `string`              | `'1.0'`   | The XML version                                                                            |
| `encoding`           | `string`              | `'UTF-8'` | The encoding named in the output; characters it cannot represent are written as references |
| `standalone`         | `boolean` or `'omit'` | `'omit'`  | The `standalone` value in the XML declaration                                              |
| `doctypeSystem`      | `string`              | none      | The system identifier of the DOCTYPE                                                       |
| `doctypePublic`      | `string`              | none      | The public identifier of the DOCTYPE                                                       |
| `byteOrderMark`      | `boolean`             | `false`   | Starts the output with a byte-order mark                                                   |
| `undeclarePrefixes`  | `boolean`             | `false`   | Undeclares the prefixes an element does not inherit; requires `version: '1.1'`             |

### HTML and XHTML

| Option                | Type      | Default       | What it does                                                          |
| --------------------- | --------- | ------------- | --------------------------------------------------------------------- |
| `htmlVersion`         | `number`  | `5`           | The version of HTML                                                   |
| `includeContentType`  | `boolean` | `true`        | Adds a `meta` element with the media type and encoding to `head`      |
| `mediaType`           | `string`  | `'text/html'` | The media type named in that `meta` element                           |
| `escapeURIAttributes` | `boolean` | `true`        | Percent-encodes non-ASCII characters in URI attributes such as `href` |

### Text

| Option                 | Type                                             | Default  | What it does                                                               |
| ---------------------- | ------------------------------------------------ | -------- | -------------------------------------------------------------------------- |
| `cdataSectionElements` | `string[]`                                       | `[]`     | Elements whose text is written as CDATA sections                           |
| `characterMap`         | `Record<string, string>`                         | `{}`     | Maps single characters to replacement strings, which are written unescaped |
| `normalizationForm`    | `'NFC'`, `'NFD'`, `'NFKC'`, `'NFKD'` or `'none'` | `'none'` | Normalizes text and attribute values                                       |

### JSON

| Option                 | Type                                     | Default | What it does                                            |
| ---------------------- | ---------------------------------------- | ------- | ------------------------------------------------------- |
| `allowDuplicateNames`  | `boolean`                                | `false` | Allows two keys of a map to be written as the same name |
| `jsonNodeOutputMethod` | `'xml'`, `'html'`, `'xhtml'` or `'text'` | `'xml'` | The format of the string written for a node             |

`cdataSectionElements` and `suppressIndentation` identify an element by local name when it is in no namespace, and as
`Q{uri}local` otherwise. The elements are added to those the stylesheet lists. `characterMap` applies after the
stylesheet's own character maps.

See [Change the serialization for one run](/guide/xslt/results#change-the-serialization-for-one-run).

## Listener methods

A `TransformListener` has four optional methods. An empty object, `{}`, discards everything.

| Method             | Receives                                                                                   | Without a listener |
| ------------------ | ------------------------------------------------------------------------------------------ | ------------------ |
| `message(message)` | Each `xsl:message`, as an `XsltMessage`                                                    | `console.log`      |
| `trace(message)`   | Each call of `trace()` in an expression, as a `TraceMessage`                               | `console.log`      |
| `warning(warning)` | Each warning, as an `XsltException`                                                        | `console.warn`     |
| `error(error)`     | The error that ends the compilation or the run, as an `XsltException`, before it is thrown | `console.error`    |

An `XsltMessage` has:

| Property    | Type       | What it holds                                                             |
| ----------- | ---------- | ------------------------------------------------------------------------- |
| `text`      | `string`   | The message as text                                                       |
| `content`   | `XdmValue` | The nodes and values of the message                                       |
| `terminate` | `boolean`  | Whether the message ends the run                                          |
| `errorCode` | `string`   | The message's `error-code`, as `Q{uri}local`; `XTMM9000` when it has none |

A `TraceMessage` has the `value` passed to `trace()`, an `XdmValue`, and its `label`, or `undefined` when it has none.

See [Messages and errors](/guide/xslt/messages).

## Result documents

The `ResultDocument` passed to `resultDocumentHandler`:

| Member        | Type       | What it holds                                                       |
| ------------- | ---------- | ------------------------------------------------------------------- |
| `uri`         | `string`   | The `href` of the result, resolved against `baseOutputURI` if given |
| `value`       | `XdmValue` | The document, or the items when its output format builds no tree    |
| `serialize()` | `string`   | The result, serialized with its own output settings                 |

See [Write several documents](/guide/xslt/documents#write-several-documents).
