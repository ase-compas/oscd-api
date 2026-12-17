# Plugin attributes

The host passes these properties into a plugin. Events are documented in [Plugin events](plugin-events.md). CSS variables are documented in [Plugin themes](plugin-themes.md).

## Overview

**OpenSCD** is a plugin-based editor for editing XML files in the IEC 61850-6 "SCL" dialect directly in the browser.

**OpenSCD core** is the central supervisory component which coordinates the work of all the plugins, allowing them to work together in editing the same SCL document.

An **OpenSCD plugin** is a [custom element](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_custom_elements#implementing_a_custom_element) that has been registered in the global [`customElements`](https://developer.mozilla.org/en-US/docs/Web/API/Window/customElements) registry under some tag name. OpenSCD core renders an element with that tag name into the app. The component may optionally provide a `run()` method for OpenSCD core to call in order to trigger an action.

## Properties the host sets

OpenSCD core sets the following [properties](https://developer.mozilla.org/en-US/docs/Glossary/Property/JavaScript) on the plugin's [DOM Element](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement):

```typescript
export default class MyPlugin extends HTMLElement {
  editor: Transactor<EditV2>;
  docs: Record<string, XMLDocument> = {}; // all loaded documents
  doc?: XMLDocument; // the document currently being edited
  docName?: string; // the current doc's name
  docVersion: unknown; // changes value when the document is modified.
  locale: string = 'en'; // the end user's chosen locale
  plugins: Readonly<Record<string, Readonly<PluginDescriptor>>>;
}
```

### `editor`

`editor` provides a reference to the central editor class used for modifying SCL documents. For more details on the Transactor<EditV2> (Defaults to XMLEditor). For more on the XMLEditor checkout the [documentation](https://github.com/OMICRONEnergyOSS/oscd-editor).

A plugin describes a document change with an [edit event](plugin-events.md#editeventv2). It does not have to call `editor.commit` itself.

### `docs`

`docs` is set to an object mapping `string` keys (document names) to `XMLDocument` values.

### `docName`

The name of the `XMLDocument` currently being edited.

### `doc`

The `XMLDocument` currently being edited.

### `docVersion`

A value which changes with edits to the current document.

### `locale`

Selected language (IETF language tag).

### `plugins`

The host sets `plugins` to the plugins it has currently registered. The key is the custom-element tag name, and that key is the plugin's identity. Most plugins never read the map. A plugin that needs its own configuration reads its own entry. A plugin such as a plugin hub reads the whole map.

The map is the host's data. A plugin does not add, remove, or edit entries. It asks for a change with [`ConfigurePluginEventV2`](plugin-events.md#configureplugineventv2), and the host replaces the map if it accepts the request. The property itself stays writable so the host can replace the map. The readonly map type stops a plugin from writing entries through the `Plugin` interface.

`plugins` is the runtime set. It can differ from the list in a distribution's own configuration file.

```typescript
plugins: Readonly<Record<string, Readonly<PluginDescriptor>>>;
```

#### Descriptor

| Field | Required | Meaning |
| --- | --- | --- |
| `name` | yes | US English display name. |
| `kind` | yes | `menu` or `editor`. Any other non-empty string is defined by that host and is not portable. |
| `src` | no | URL the host loads the plugin from. Omit it when the plugin is already bundled. |
| `description` | no | US English description. |
| `icon` | no | Material Icons ligature, an absolute image URI (`data:` or `http(s):`), or a path that starts with `/`. |
| `translations` | no | BCP 47 tag to `{ name?, description? }`. |
| `extensions` | no | Values outside this API, keyed by owner. |

`kind` is not a closed list. TypeScript still offers `menu` and `editor`. A host may use another value, for example `background`, without other hosts having to support it. Do not send the retired value `validator`.

Each translation field falls back on its own. For `name`, the host looks at `de-AT`, then `de`, then the US English `name`. A missing `description` in `de-AT` does not hide a `description` from `de`.

`icon` is a Material Icons ligature, an absolute image URI, or a path that starts with `/`.

- A ligature such as `edit` is the simple form. Use it when this distribution configures the plugin and ships that icon font. The distribution knows which icons are installed.
- A value that starts with `data:`, `http:`, or `https:` is an image URI. Use this when the same descriptor is loaded in more than one distribution, for example by a plugin hub. Prefer `data:`: it needs no base URL and no further request. `https:` is the form for a hosted image file.
- A value that starts with `/`, for example `/icons/edit.svg`, is an image file on the host that serves the page. The host resolves it against its own origin.
- A path such as `./icon.svg` is none of these forms.

If the host draws a fallback icon, it does not write that fallback back into the descriptor.

`extensions` is an open object. The shared API does not read it. Use one key per owner so two distributions do not overwrite each other. Only that owner reads the value. Menu placement is this kind of value: it is host layout, so it stays under the host's key.

```json
{
  "name": "IED",
  "kind": "editor",
  "icon": "edit",
  "extensions": {
    "compas": { "origin": "hub" },
    "oscd-shell": { "position": "top" }
  }
}
```

A plugin hub that registers a plugin for several distributions sends an image URI instead of a ligature:

```json
{
  "name": "IED",
  "kind": "editor",
  "src": "https://example.test/oscd-ied.js",
  "icon": "data:image/svg+xml,..."
}
```

Passing configuration to the IED plugin, including a plugin that was bundled and has no `src`:

```typescript
element.plugins = {
  'oscd-ied': {
    name: 'IED',
    kind: 'editor',
    icon: 'edit',
    extensions: {
      compas: { defaultVoltage: '110' },
    },
  },
};
```

Reading the registered set from a plugin hub:

```typescript
for (const [tagName, plugin] of Object.entries(this.plugins)) {
  console.log(tagName, plugin.kind, plugin.name);
}
```
