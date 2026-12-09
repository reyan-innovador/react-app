import React, { useEffect, useState } from "react";
import LOGO from "../assets/images/logo.png";
import { useFormik } from "formik";
import * as Yup from "yup";
import Loader from "../components/Loader";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { STUDENTS } from "../utils/apis/students";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const ForgetPassword = () => {
  const location = useLocation();
  const [obj, setObj] = useState(null);
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const token = searchParams.get("token");
    console.log(token);
    const decoded = jwtDecode(token);
    const { Id } = decoded;
    setObj({
      token: token,
      Id: Id,
    });
  }, []);

  const [isLoading, setIsLoading] = useState(false);
  const [isChanged, setIsChanged] = useState(false);
  const formik = useFormik({
    initialValues: {
      id: obj?.Id,
      token: obj?.token,
      password: "",
      confirmPassword: "",
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm Password is required"),
    }),
    onSubmit: async (values) => {
      setIsLoading(true);
      // Handle user registration logic here
      STUDENTS.ResetPassword(values)
        .then((res) => {
          setIsLoading(false);
          setIsChanged(true);
        })
        .catch((err) => {
          console.log(err);
        });
    },
  });
  return (
    <div className="flex min-h-full flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <img className="mx-auto h-12 w-auto" src={LOGO} alt="Your Company" />
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
          Change Your Password.
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          {isChanged ? (
            <>
              <div>
                <h1 className="text-center text-1xl font-semibold text-green-600">
                  Password Has been Changed.
                </h1>
              </div>
            </>
          ) : (
            <form className="space-y-6" onSubmit={formik.handleSubmit}>
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <div className="mt-1">
                  <input
                    type="password"
                    name="password"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.password}
                    className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                  />
                  {formik.touched.password && formik.errors.password && (
                    <small className="text-red-500">
                      {formik.errors.password}
                    </small>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700"
                >
                  Confirm Password
                </label>
                <div className="mt-1">
                  <input
                    type="password"
                    name="confirmPassword"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.confirmPassword}
                    className="block w-full appearance-none rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                  />
                  {formik.touched.confirmPassword &&
                    formik.errors.confirmPassword && (
                      <small className="text-red-500">
                        {formik.errors.confirmPassword}
                      </small>
                    )}
                </div>
              </div>
              <div>
                <button
                  type="submit"
                  disabled={!formik.isValid}
                  className={classNames(
                    !formik.isValid
                      ? "flex w-full justify-center rounded-md border border-transparent bg-gray-300 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2"
                      : "flex w-full justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  )}
                >
                  <Loader isLoading={isLoading} />
                  Sign in
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ForgetPassword;
