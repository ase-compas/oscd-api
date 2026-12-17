# How a plugin reads and updates its own configuration

A plugin keeps its own settings in [`extensions`](plugin-attributes.md#plugins), under a key that belongs to the plugin. Use a camelCase key such as `myPluginXyzNamespace`, so the plugin can read it with a dot.

The host may store its own values under a different key, for example menu placement under `oscd-shell`. The plugin does not write that key.

The host sets the initial value when it builds `plugins`:

```typescript
element.plugins = {
  'my-plugin-xyz': {
    name: 'My plugin',
    kind: 'editor',
    extensions: {
      myPluginXyzNamespace: { defaultVoltage: '110' },
    },
  },
};
```

## Read

The plugin's entry is keyed by its tag name. `this.localName` is that name.

```typescript
const mine = this.plugins[this.localName];
const settings = mine?.extensions?.myPluginXyzNamespace as
  | { defaultVoltage?: string }
  | undefined;

const voltage = settings?.defaultVoltage;
```

## Update

The plugin sends the whole descriptor again with [`oscd-configure-plugin-v2`](plugin-events.md#configureplugineventv2). The host replaces the entry. It does not merge a partial descriptor, and it may reject the request.

Copy the current entry, change only `myPluginXyzNamespace`, and leave every other key as it was.

```typescript
import { newConfigurePluginEventV2 } from '@openscd/oscd-api/utils.js';

const mine = this.plugins[this.localName];
if (mine === undefined) {
  return;
}

this.dispatchEvent(
  newConfigurePluginEventV2(this.localName, {
    ...mine,
    extensions: {
      ...mine.extensions,
      myPluginXyzNamespace: { defaultVoltage: '220' },
    },
  }),
);
```
