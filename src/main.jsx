import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App";
import { createStore } from "redux";
import { rootReducer } from "./utils/Redux/Index";
import { Provider } from "react-redux";
import { Toaster } from 'react-hot-toast';
const store = createStore(
  rootReducer
  // window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <HashRouter>
      <App />
      <Toaster />
    </HashRouter>
  </Provider>
);
