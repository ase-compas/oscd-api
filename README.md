[![Tests](https://github.com/openscd/oscd-api/actions/workflows/test.yml/badge.svg)](https://github.com/openscd/oscd-api/actions/workflows/test.yml) ![NPM Version](https://img.shields.io/npm/v/@openscd/oscd-api)

# OpenSCD API

This package defines a common set of APIs, types, and interfaces for use by [OpenSCD](https://openscd.org) distributions and plugins.  
It does **not** contain any business logic or implementation—only the shared contracts that enable interoperability between OpenSCD core, plugins, and distribution builders.

## Purpose

- **For Plugin Developers:**  
  Provides the types and event interfaces needed to build plugins that integrate seamlessly with OpenSCD core.  
  The plugin contract is documented in three pages: [attributes](docs/plugin-attributes.md), [events](docs/plugin-events.md), and [themes](docs/plugin-themes.md).

- **For Distribution Builders:**  
  Supplies the types and interfaces for the OpenSCD root element and other extension points.  
  _API documentation for the OpenSCD root element and constraints for `plugin.json` will be provided in future docs._

## Documentation

- [Plugin attributes](docs/plugin-attributes.md): properties the host sets, including the `plugins` map and its descriptor.
- [Plugin events](docs/plugin-events.md): `oscd-edit-v2`, `oscd-open`, and `oscd-configure-plugin-v2`.
- [Plugin themes](docs/plugin-themes.md): CSS variables the host sets on a plugin. The palette and shape scale are in [theming.md](docs/theming.md).
- [How To - Plugin configuration](docs/HowTo-PluginConfig.md): how a plugin reads and updates its own settings.

- _Additional documentation (e.g., for the OpenSCD root element and `plugin.json` constraints) will be added soon._

## License

[Apache-2.0](LICENSE)
