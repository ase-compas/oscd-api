# Plugin themes

OpenSCD core sets the CSS variables below on the plugin. Properties the host sets are documented in [Plugin attributes](plugin-attributes.md). Events are documented in [Plugin events](plugin-events.md). The palette, the rules for plugin authors, and the shape scale are documented in [How OpenSCD Theming Works](theming.md).

```css
* {
  --oscd-primary: var(--oscd-theme-primary, #2aa198);
  --oscd-secondary: var(--oscd-theme-secondary, #6c71c4);
  --oscd-error: var(--oscd-theme-error, #dc322f);

  --oscd-base03: var(--oscd-theme-base03, #002b36);
  --oscd-base02: var(--oscd-theme-base02, #073642);
  --oscd-base01: var(--oscd-theme-base01, #586e75);
  --oscd-base00: var(--oscd-theme-base00, #657b83);
  --oscd-base0: var(--oscd-theme-base0, #839496);
  --oscd-base1: var(--oscd-theme-base1, #93a1a1);
  --oscd-base2: var(--oscd-theme-base2, #eee8d5);
  --oscd-base3: var(--oscd-theme-base3, #fdf6e3);

  --oscd-shape: var(--oscd-theme-shape, 8px);

  --oscd-text-font: var(--oscd-theme-text-font, 'Roboto');
  --oscd-text-font-mono: var(--oscd-theme-text-font-mono, 'Roboto Mono');
  --oscd-icon-font: var(--oscd-theme-icon-font, 'Material Icons');
}
```

`--oscd-icon-font` is the font a host uses when a plugin descriptor stores a Material Icons ligature. An `icon` value that starts with `data:`, `http(s):`, or `/` is an image and does not use this font. See [Plugin attributes](plugin-attributes.md#plugins).
