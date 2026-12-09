import { encryptData, getEItem, token } from "../Storage/Index";

const loggedIn = encryptData(Boolean(token()));
const _token = getEItem("token") || null;
const role = getEItem("role") || null;
const user = getEItem("user") || null;
const loader = encryptData(false);

export const LoggedIn = (state = loggedIn, action) => {
  switch (action.type) {
    case "setLogin":
      return (state = action.payload);
    default:
      return state;
  }
};
export const Token = (state = _token, action) => {
  switch (action.type) {
    case "setToken":
      return (state = action.payload);
    default:
      return state;
  }
};
export const Role = (state = role, action) => {
  switch (action.type) {
    case "setRole":
      return (state = action.payload);
    default:
      return state;
  }
};

export const User = (state = user, action) => {
  switch (action.type) {
    case "setUser":
      return (state = action.payload);
    default:
      return state;
  }
};

export const Loader = (state = loader, action) => {
  switch (action.type) {
    case "setLoader":
      return (state = action.payload);
    default:
      return state;
  }
};
