
'use client'

import { useState, useEffect } from 'react'
import { Provider } from 'react-redux'
import { makeStore, AppStore } from './store'
import { fetchCart } from './slices/cartSlice'

 function StoreProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [store] = useState<AppStore>(() => makeStore());

  useEffect(() => {
    store.dispatch(fetchCart());
  }, [store]);

  return <Provider store={store}>{children}</Provider>
}

export { StoreProvider }