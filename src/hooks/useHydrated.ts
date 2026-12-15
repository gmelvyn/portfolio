/*

Je ne sais pas pourquoi j'ai fait ça, mais ça marche pas sinon

*/

import { useEffect, useState } from 'react';

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated;
}