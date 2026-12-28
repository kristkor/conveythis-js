'use client';
import { useEffect } from 'react';
import { loadConveyThis } from './index.js';

// Renders nothing. Loads the widget after the app has mounted (after hydration
// in Next.js), and never removes it on unmount.
export function ConveyThis({ apiKey, src, onLoad, onError }) {
  useEffect(() => {
    let active = true;
    loadConveyThis({ apiKey, src }).then(
      (loaded) => { if (active && loaded && onLoad) onLoad(); },
      (error) => { if (onError) onError(error); else console.error(error); }
    );
    return () => { active = false; };
  }, [apiKey, src]);
  return null;
}

export default ConveyThis;
