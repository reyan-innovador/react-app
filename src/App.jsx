import React, { useEffect } from "react";
import { Importer, ImporterField } from "react-csv-importer";
import "react-csv-importer/dist/index.css";
import { Route, Routes, useNavigate } from "react-router-dom";

import { useDispatch, useSelector } from "react-redux";
import Router from "./Router/Router";
import { clear, decryptData, encryptData, getItem } from "./utils/Storage/Index";
import { Axios } from "./utils/Axios/Index";

export default function App() {
  const auth = decryptData(useSelector((e) => e.LoggedIn));
  const token = decryptData(useSelector((e) => e.Token));

  const [myInter, setMyInter] = React.useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (auth) {
      const myIntere = Axios.interceptors.request.use(
        async (config) => {
          config.headers = {
            ...config.headers,
            Authorization: `Bearer ${token?.token}`,
          };
          return config;
        },
        (err) => Promise.reject(err)
      );
      setMyInter(myIntere);
    }
  }, [auth]);
  Axios.interceptors.response.use(
    (response) => {
      return response;
    },
    async (error) => {
      // skipAuthRedirect: the student feedback login, where a 401 just means a wrong password.
      if (error?.response?.status === 401 && !error.config?.skipAuthRedirect) {
        const wasStudent = getItem("role")?.role === "student";
        Axios.interceptors.request.eject(myInter);
        clear();
        dispatch({ type: "setLogin", payload: encryptData(false) });
        dispatch({ type: "setLoader", payload: encryptData(false) });
        dispatch({ type: "setUser", payload: null });
        dispatch({ type: "setRole", payload: null });
        dispatch({ type: "setToken", payload: null });
        navigate(wasStudent ? "/student-login" : "/login");
      }

      return Promise.reject(error);
    }
  );
  return <Router />;
}

{
  /* <Importer
defaultNoHeader={false}
restartable={false}
onComplete={({ file, preview, fields, columnFields }) => {
  let data = preview.columns;
  const result = [];

  for (let i = 0; i < data[0].values.length; i++) {
    const name = data[0].values[i];
    const email = data[2].values[i];
    const classVal = data[1].values[i];
    const date = data[3].values[i];
    const phone = data[4].values[i];

    if (name !== "" && email !== "" && classVal !== "" && date !== "") {
      result.push({
        name: name.toLowerCase(),
        email,
        class: parseInt(classVal),
        date: date,
        phone: phone,
      });
    }
  }
  setpeople((prev) => [...prev, ...result]);
  setopen(false);
  // console.log(result, "SSS");
}}
>
<ImporterField name="name" label="Name" />
<ImporterField name="class" label="class" />
<ImporterField name="email" label="Email" />
<ImporterField name="date" label="Date" />
<ImporterField name="phone" label="Phone" />
</Importer> */
}
