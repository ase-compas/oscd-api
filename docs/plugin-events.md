# Plugin events

Plugins communicate user intent to OpenSCD core by dispatching [custom events](https://developer.mozilla.org/en-US/docs/Web/API/CustomEvent). The properties the host sets are documented in [Plugin attributes](plugin-attributes.md). CSS variables are documented in [Plugin themes](plugin-themes.md).

### `EditEventV2`

The **edit event** allows a plugin to describe the changes it wants to make to the current `doc`.

```typescript
export type EditDetailV2<E extends EditV2 = EditV2> = {
  edit: E;
  title?: string;
  squash?: boolean;
};

export type EditEventV2<E extends EditV2 = EditV2> = CustomEvent<
  EditDetailV2<E>
>;

export type EditEventOptions = {
  title?: string;
  squash?: boolean;
};

export function newEditEventV2<E extends EditV2>(
  edit: E,
  options: EditEventOptions,
): EditEventV2<E> {
  return new CustomEvent<E>('oscd-edit-v2', {
    composed: true,
    bubbles: true,
    detail: { ...options, edit },
  });
}

declare global {
  interface ElementEventMap {
    ['oscd-edit-v2']: EditEventV2;
  }
}
```

Its `title` property is a human-readable description of the edit.

The `squash` flag indicates whether the edit should be merged with the previous edit in the history.

#### `EditV2` type

The `EditDetailV2` defined above contains an `edit` of this type:

```typescript
export type EditV2 =
  | Insert
  | SetAttributes
  | SetTextContent
  | Remove
  | EditV2[];
```

This means that a single edit can either consist in a sequence of other edits or in one of the following atomic edit types:

> Intent to set or remove (if null) attributes on `element`.

```typescript
/** Record from attribute names to attribute values */
export type AttributesV2 = Partial<Record<string, string | null>>;

/** Record from namespace URIs to `Attributes` records */
export type AttributesNS = Partial<Record<string, AttributesV2>>;

/** Intent to set or remove (if `null`) `attributes`(-`NS`) on `element` */
export type SetAttributes = {
  element: Element;
  attributes?: AttributesV2;
  attributesNS?: AttributesNS;
};
```

> Intent to set the `textContent` of `element`.

```typescript
export type SetTextContent = {
  element: Element;
  textContent: string;
};
```

> Intent to `parent.insertBefore(node, reference)`

```typescript
export type Insert = {
  parent: Node;
  node: Node;
  reference: Node | null;
};
```

> Intent to remove a `node` from its `ownerDocument`.

```typescript
export type Remove = {
  node: Node;
};
```

### `OpenEvent`

The **open event** allows a plugin to add a document `doc` to the `docs` collection under the name `docName`.

```typescript
export type OpenDetail = {
  doc: XMLDocument;
  docName: string;
};

export type OpenEvent = CustomEvent<OpenDetail>;

export function newOpenEvent(doc: XMLDocument, docName: string): OpenEvent {
  return new CustomEvent<OpenDetail>('oscd-open', {
    bubbles: true,
    composed: true,
    detail: { doc, docName },
  });
}

declare global {
  interface ElementEventMap {
    ['oscd-open']: OpenEvent;
  }
}
```

### `ConfigurePluginEventV2`

The **configure plugin event** asks the host to add, replace, or remove one entry in [`plugins`](plugin-attributes.md#plugins). The event name is `oscd-configure-plugin-v2`.

This is the next version of the host event `oscd-configure-plugin`. That older event is not part of this package. It identified a plugin by display name plus kind, and its config object had a different shape. Version 2 identifies the plugin by tag name. The descriptor is the same `PluginDescriptor` as in `plugins`. `kind` sits on the descriptor, not beside it. `null` still means remove.

The host is the source of truth and may reject the request. A distribution that only shows or hides its own plugins ignores an add or remove of a tag name it does not know. Showing, hiding, or opening a plugin that is already registered is host UI state. It is not a field on the descriptor. There is no shared enabled flag. A host that needs one puts it in `extensions`.

```typescript
export type ConfigurePluginDetailV2 = {
  tagName: string;
  descriptor: PluginDescriptor | null;
};

export type ConfigurePluginEventV2 = CustomEvent<ConfigurePluginDetailV2>;

export function newConfigurePluginEventV2(
  tagName: string,
  descriptor: PluginDescriptor | null,
): ConfigurePluginEventV2 {
  return new CustomEvent<ConfigurePluginDetailV2>('oscd-configure-plugin-v2', {
    bubbles: true,
    composed: true,
    detail: { tagName, descriptor },
  });
}
```

Add a plugin, or replace the descriptor of a plugin that is already registered:

```typescript
this.dispatchEvent(
  newConfigurePluginEventV2('oscd-ied', {
    name: 'IED',
    kind: 'editor',
    src: 'https://example.test/oscd-ied.js',
    icon: 'data:image/svg+xml,...',
  }),
);
```

Remove that plugin:

```typescript
this.dispatchEvent(newConfigurePluginEventV2('oscd-ied', null));
```

Change the icon of a registered plugin by sending the full descriptor again. The host replaces the entry. It does not merge a partial descriptor.
