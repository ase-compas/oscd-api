import { EditV2 } from './editv2.js';
import { Transactor } from './Transactor.js';

/**
 * A [BCP 47](https://www.rfc-editor.org/info/bcp47) language tag, for example `en` or `de-AT`.
 *
 * TypeScript cannot validate that grammar, so this remains a string. Each
 * localized field falls back on its own: `de-AT`, then `de`, then the US
 * English value on the {@link PluginDescriptor}.
 */
export type Bcp47Tag = string;

/**
 * Localized `name` and `description` for one {@link Bcp47Tag}.
 *
 * These override the US English fields of the {@link PluginDescriptor}.
 * Strings for a plugin's own UI are not part of this contract. A distribution
 * passes those through {@link PluginDescriptor.extensions}.
 */
export interface PluginLocale {
  /** Localized plugin name. Overrides {@link PluginDescriptor.name}. */
  name?: string;

  /** Localized description. Overrides {@link PluginDescriptor.description}. */
  description?: string;
}

/**
 * How the host presents a plugin.
 *
 * `menu` is an action in a menu. `editor` is an editor surface. Those two
 * values are portable. Any other non-empty string is defined by that host
 * and is not portable. An empty string is not a kind.
 */
export type PluginKind = 'menu' | 'editor' | (string & {});

/**
 * One plugin, as passed to a plugin that reads {@link Plugin.plugins}.
 *
 * The map key is the tag name and is not repeated here. That key is the
 * plugin's identity. `src` only says where the host loads a plugin from, so
 * the same URL may appear on more than one entry.
 */
export interface PluginDescriptor {
  /** US English display name. */
  name: string;

  /**
   * URL the host loads this plugin from.
   *
   * Omit it when the distribution already includes the plugin through an npm
   * dependency. The host does not fetch a URL in that case. The tag name
   * remains the identity.
   */
  src?: string;

  /** US English description of what the plugin does. */
  description?: string;

  /**
   * Icon shown for the plugin.
   *
   * A Material Icons ligature, for example `edit`, an absolute image URI
   * (`data:` or `http(s):`), or a path that starts with `/`.
   *
   * A value with a `data:`, `http:`, or `https:` scheme is an image URI.
   * A value that starts with `/` is an image path on the host origin, for
   * example `/icons/edit.svg`. Any other value is a Material icon name.
   *
   * Omit it when the plugin has no icon. A host may draw a fallback icon,
   * but that fallback is not written back into this descriptor.
   */
  icon?: string;

  /** How the host presents the plugin. */
  kind: PluginKind;

  /**
   * Localized `name` and `description`, keyed by {@link Bcp47Tag}.
   *
   * A more specific tag overrides a broader one for each field on its own.
   * `de-AT` wins over `de`, and either wins over the US English field on
   * this descriptor. A missing field does not block the other field.
   */
  translations?: Record<Bcp47Tag, PluginLocale>;

  /**
   * Values outside the shared plugin API.
   *
   * Use one key per owner, for example `compas` or `oscd-shell`. The value
   * is whatever that owner stores, usually an object. Only that owner reads
   * it. The shared API does not interpret it, so concerns such as menu
   * placement stay here instead of becoming fields of their own.
   */
  extensions?: Record<string, unknown>;
}

/**
 * OpenSCD core communicates the data necessary for editing SCL documents by setting the
 * following [properties](https://developer.mozilla.org/en-US/docs/Glossary/Property/JavaScript) on
 * the plugin's [DOM Element](https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement)
 *
 * @property docs - A map of document names to their loaded XMLDocument instances.
 * @property doc - The XMLDocument currently being edited, if any.
 * @property docName - The name of the currently edited document, if any.
 * @property docVersion - changes value when the document is modified.
 * @property locale - The end user's selected locale.
 * @property plugins - The plugins the host has registered. Read the map. Do not change it.
 */
export interface Plugin {
  editor: Transactor<EditV2>;
  docs: Record<string, XMLDocument>;
  doc?: XMLDocument; // the document currently being edited
  docName?: string; // the current doc's name
  docVersion: unknown; // changes when the document is modified
  locale: string; // the end user's chosen locale

  /**
   * The plugins the host has registered. The key is the tag name and is the
   * plugin's identity. Write keys as slugs: lowercase letters, digits, and
   * `-` only, for example `oscd-ied`.
   *
   * This is the runtime value. It is not the distribution's plugin list,
   * which may describe a different set. The host replaces the map. A plugin
   * reads it and requests a change with `oscd-configure-plugin-v2`.
   */
  plugins: Readonly<Record<string, Readonly<PluginDescriptor>>>;
}
