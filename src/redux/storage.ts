import createWebStorage from "redux-persist/lib/storage/createWebStorage";

// There is no localStorage while pages render on the server.
const noopStorage = {
  getItem: () => Promise.resolve(null),
  setItem: (_key: string, value: string) => Promise.resolve(value),
  removeItem: () => Promise.resolve(),
};

const storage =
  typeof window === "undefined" ? noopStorage : createWebStorage("local");

export default storage;
