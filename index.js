// Loads the ConveyThis widget once, in the browser only.
// The widget reads its key from the <script> URL (?api_key=), so it must be a
// classic script tag pointing at the hosted file; it cannot be bundled.
export const DEFAULT_SRC = 'https://cdn.conveythis.com/javascript/conveythis.js';

let pending = null;

function findExistingScript() {
  const scripts = document.getElementsByTagName('script');
  for (let i = 0; i < scripts.length; i++) {
    if (/\/conveythis\.js(\?|#|$)/.test(scripts[i].src || '')) return scripts[i];
  }
  return null;
}

export function loadConveyThis(options) {
  const { apiKey, src = DEFAULT_SRC } = options || {};
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return Promise.resolve(false); // server render: nothing to do
  }
  if (typeof apiKey !== 'string' || !/^pub_[A-Za-z0-9]+$/.test(apiKey)) {
    return Promise.reject(new Error('ConveyThis: apiKey must be your public key (starts with "pub_"), from the ConveyThis dashboard.'));
  }
  if (pending) return pending;
  if (findExistingScript()) {
    pending = Promise.resolve(true); // snippet already on the page: keep one widget
    return pending;
  }
  pending = new Promise((resolve, reject) => {
    const url = new URL(src, window.location.href);
    url.searchParams.set('api_key', apiKey);
    const script = document.createElement('script');
    script.src = url.toString();
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => {
      pending = null;
      script.remove();
      reject(new Error('ConveyThis: could not load ' + url.origin + url.pathname));
    };
    document.head.appendChild(script);
  });
  return pending;
}

export default loadConveyThis;
