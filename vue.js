import { loadConveyThis } from './index.js';

function load(options) {
  loadConveyThis(options).catch((error) => console.error(error));
}

// app.use(ConveyThisPlugin, { apiKey: 'pub_...' }): loads after app.mount().
export const ConveyThisPlugin = {
  install(app, options) {
    if (typeof window === 'undefined') return;
    const mount = app.mount;
    app.mount = function (...args) {
      const result = mount.apply(this, args);
      load(options);
      return result;
    };
  },
};

// <ConveyThis api-key="pub_..." />: loads when the component is mounted.
export const ConveyThis = {
  name: 'ConveyThis',
  props: { apiKey: { type: String, required: true }, src: { type: String, default: undefined } },
  mounted() {
    load({ apiKey: this.apiKey, src: this.src });
  },
  render() {
    return null;
  },
};

export default ConveyThisPlugin;
