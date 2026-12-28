# conveythis

Add the [ConveyThis](https://www.conveythis.com/) website translator to a React, Next.js, Vue or plain JavaScript app in one line. Visitors get a language switcher, and your pages are translated into the languages you pick in the ConveyThis dashboard (210 languages available).

The package only loads the hosted ConveyThis widget. It has no dependencies and does nothing during server rendering.

## Before you start

1. Create a free account at [conveythis.com](https://www.conveythis.com/) and add your website's domain.
2. Copy your public key. It is in the installation code the dashboard gives you, after `api_key=`, and starts with `pub_`.

The free plan covers 10,000 words, 1 language and 1 website, with no credit card required.

## Install

```bash
npm install conveythis
```

## React

Put the component once, near the top of your app:

```jsx
import { ConveyThis } from 'conveythis/react';

export default function App() {
  return (
    <>
      <ConveyThis apiKey="pub_your_key" />
      {/* your app */}
    </>
  );
}
```

## Next.js (App Router)

Add it to `app/layout.jsx` (or `.tsx`). The component is already marked as a client component, so it works inside a server layout:

```jsx
import { ConveyThis } from 'conveythis/react';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ConveyThis apiKey="pub_your_key" />
        {children}
      </body>
    </html>
  );
}
```

The widget loads after hydration, so it does not cause hydration warnings.

## Vue 3

```js
import { createApp } from 'vue';
import { ConveyThisPlugin } from 'conveythis/vue';
import App from './App.vue';

createApp(App).use(ConveyThisPlugin, { apiKey: 'pub_your_key' }).mount('#app');
```

Or as a component: `import { ConveyThis } from 'conveythis/vue'` and `<ConveyThis api-key="pub_your_key" />`.

## Plain JavaScript

```js
import { loadConveyThis } from 'conveythis';

loadConveyThis({ apiKey: 'pub_your_key' });
```

## How it behaves

- Adds the widget script once. React Strict Mode or several components on a page still give one widget.
- If the ConveyThis snippet is already in your HTML, nothing is added.
- Pages opened through your router (React Router, Next.js links, Vue Router) are translated as they appear.
- `loadConveyThis` returns a promise: `true` when the widget is loaded, `false` on the server. It rejects if the key is not a `pub_` key or the script cannot load.
- React props: `apiKey`, optional `src`, `onLoad`, `onError`.

Tested with React 18 + React Router 6 (Vite, dev and production), Next.js 15 App Router with React 19 (dev and production) and Vue 3 + Vue Router 4 (Vite).

## Language switcher, translations and SEO

Switcher style, languages, glossary, edits and translated URLs are set in the [ConveyThis dashboard](https://app.conveythis.com/). See the [help center](https://www.conveythis.com/help) for guides.

## License

MIT
