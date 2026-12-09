import React from "react";
import * as yup from "yup";
import { useFormik } from "formik";
import { Axios } from "../utils/Axios/Index";
import Loader from "../components/Loader";
import { setItem, encryptData } from "../utils/Storage/Index";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import LOGIN_IMG from "../assets/images/loginimg.jpg";
import LOGO from "../assets/images/logo.png";
import APTECHLOGO from "../assets/images/aptech-logo.png";

const Login = () => {
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const validationSchema = yup.object({
    email: yup.string("enter email").required("email is required"),
    password: yup.string("enter password").required("password is required"),
  });
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: (values) => {
      setLoading(true);
      Axios.post("/User/login", values)
        .then((res) => {
          if (res.data.statusCode == 200) {
            const {
              id,
              email,
              token,
              roleId,
              campusId,
              instituteId,
              campus,
              institute,
            } = res.data?.result;
            setItem("token", { token: token });
            setItem("userId", { userId: id });
            setItem("role", { role: roleId });
            setItem("user", {
              user: {
                id,
                email,
                campusId,
                instituteId,
                campus,
                institute,
              },
            });

            dispatch({ type: "setLogin", payload: encryptData(true) });
            dispatch({
              type: "setToken",
              payload: encryptData({ token: token }),
            });
            dispatch({
              type: "setUser",
              payload: encryptData({
                id,
                email,
                campusId,
                instituteId,
              }),
            });
            dispatch({
              type: "setRole",
              payload: encryptData({ role: roleId }),
            });
            navigate("/");
            setLoading(false);
          }
        })
        .catch((err) => {
          console.log(err);
          setLoading(false);
        });
    },
  });
  return (
    <div className="min-h-screen flex">
      <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-sm lg:w-96">
          <div>
            <img className="h-12 w-auto" src={APTECHLOGO} alt="Workflow" />
            <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
              Sign in to your account
            </h2>
          </div>

          <div className="mt-8">
            <div className="mt-6">
              <form onSubmit={formik.handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700"
                  >
                    email
                  </label>
                  <div className="mt-1">
                    <input
                      type="text"
                      name="email"
                      id="email"
                      placeholder="email"
                      onChange={formik.handleChange("email")}
                      onBlur={formik.handleBlur("email")}
                      aria-invalid="true"
                      aria-describedby="email"
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#FCAF17] focus:border-[#FCAF17] sm:text-sm"
                    />
                  </div>
                  <p className="mt-2 text-sm text-red-600" id="customer_name">
                    {formik.touched.email && formik.errors.email}
                  </p>
                </div>

                <div className="space-y-1">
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
                      id="password"
                      placeholder="Password"
                      onChange={formik.handleChange("password")}
                      onBlur={formik.handleBlur("password")}
                      aria-invalid="true"
                      aria-describedby="password"
                      className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-[#FCAF17] focus:border-[#FCAF17] sm:text-sm"
                    />
                  </div>
                  <p className="mt-2 text-sm text-red-600" id="customer_name">
                    {formik.touched.password && formik.errors.password}
                  </p>
                </div>

                <div>
                  <button
                    type="submit"
                    className="w-full flex justify-center items-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#FCAF17] hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FCAF17]"
                  >
                    <Loader isLoading={loading} />
                    Sign in
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden lg:block relative w-0 flex-1">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          src={LOGIN_IMG}
          alt=""
        />
      </div>
    </div>
  );
};

export default Login;
