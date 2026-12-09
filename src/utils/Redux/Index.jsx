import { combineReducers } from "redux";
import {
  Loader,
  LoggedIn,
  Role,
  Token,
  User,
} from "./Reducers";

export const rootReducer = combineReducers({
  LoggedIn: LoggedIn,
  Role: Role,
  Token: Token,
  User: User,
  Loader: Loader,
});
