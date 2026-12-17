import { PluginDescriptor } from './Plugin.js';

/**
 * Request to add, replace, or remove one plugin.
 *
 * The host owns the plugin collection and may reject the request. On accept
 * it replaces `Plugin.plugins`. `descriptor` is the same shape as a value in
 * that map. `null` removes the plugin with this tag name.
 *
 * The older host event `oscd-configure-plugin` identified a plugin by display
 * name plus kind and carried a different config object. This event identifies
 * the plugin by tag name only. `kind` lives on the descriptor.
 */
export type ConfigurePluginDetailV2 = {
  /** Tag name. Same key as in {@link Plugin.plugins}. */
  tagName: string;

  /** Descriptor to add or replace. `null` removes the plugin. */
  descriptor: PluginDescriptor | null;
};

/** A plugin's request that the host add, replace, or remove one plugin. */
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

declare global {
  interface ElementEventMap {
    ['oscd-configure-plugin-v2']: ConfigurePluginEventV2;
  }
}
