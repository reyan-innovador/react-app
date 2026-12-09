import { EncryptStorage } from "encrypt-storage";

export const Storage = new EncryptStorage("got-salary");

export const setItem = (key, value) => {
  Storage.setItem(key, value);
};

export const getItem = (key) => {
  return Storage.getItem(key);
};
export const getEItem = (key) => {
  return Storage.getItem(key, true);
};

export const clear = () => {
  return Storage.clear();
};

export const removeItem = (key) => {
  return Storage.removeItem(key);
};

export const token = () => {
  return Storage.getItem("token");
};

export const encryptData = (value) => {
  return Storage.encryptValue(value);
};
export const decryptData = (value) => {
  if (value) return Storage.decryptValue(value);
  else return null;
};
