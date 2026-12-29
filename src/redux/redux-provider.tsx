"use client";

import { Provider } from "react-redux";
import { store } from "./index";
import { persistStore } from "redux-persist";

// The server renders without anything saved in the browser. Start from that same
// state while React takes over the page, then show the saved cart and reviews.
const serverState = store.getState();
persistStore(store);

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store} serverState={serverState}>
      {children}
    </Provider>
  );
}
