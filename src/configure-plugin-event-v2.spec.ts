import { expect } from '@open-wc/testing';

import { newConfigurePluginEventV2 } from './configure-plugin-event-v2.js';

describe('newConfigurePluginEventV2', () => {
  const descriptor = { name: 'IED', kind: 'editor' as const };

  it('requests an add or replace', () => {
    const event = newConfigurePluginEventV2('oscd-ied', descriptor);

    expect(event.type).to.equal('oscd-configure-plugin-v2');
    expect(event.bubbles).to.equal(true);
    expect(event.composed).to.equal(true);
    expect(event.detail).to.deep.equal({
      tagName: 'oscd-ied',
      descriptor,
    });
  });

  it('requests a removal when the descriptor is null', () => {
    const event = newConfigurePluginEventV2('oscd-ied', null);

    expect(event.detail.tagName).to.equal('oscd-ied');
    expect(event.detail.descriptor).to.equal(null);
  });
});
