import { ErrorMessage, Field, Formik, useFormik } from "formik";
import React, { useState, useEffect, Fragment } from "react";
import * as Yup from "yup";
import axios from "axios";
import { useSelector, useDispatch } from "react-redux";
import {
  clear,
  decryptData,
  encryptData,
  getItem,
} from "../utils/Storage/Index";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Axios } from "../utils/Axios/Index";

import APTECHLOGO from "../assets/images/aptech-logo.png";

function StudentFeedback() {
  const [isLoading, setIsLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const { user } = getItem("user");
  const validationSchema = Yup.object().shape({
    punctuality: Yup.string().required("Please Select the valid value"),
    courseCoverage: Yup.string().required("Please Select the valid value"),
    technicalSupport: Yup.string().required("Please Select the valid value"),
    clearingDoubt: Yup.string().required("Please Select the valid value"),
    examsAssignments: Yup.string().required("Please Select the valid value"),
    bookUtilization: Yup.string().required("Please Select the valid value"),
    studentAppraisalReports: Yup.string().required(
      "Please Select the valid value"
    ),
    computerUptime: Yup.string().required("Please Select the valid value"),
    technicalSupportDetailIfNo: Yup.string().when("technicalSupport", {
      is: (value) => value == "Fair",
      then: (schema) => schema.required("Please specify the reason"),
      otherwise: (schema) => schema.optional(),
    }),
    clearingDoubtDetailIfNo: Yup.string().when("clearingDoubt", {
      is: (value) => value == "Fair",
      then: (schema) => schema.required("Please specify the reason"),
      otherwise: (schema) => schema.optional(),
    }),
    courseCoverageDetailIfNo: Yup.string().when("courseCoverage", {
      is: (value) => value == "No",
      then: (schema) => schema.required("Please specify the reason"),
      otherwise: (schema) => schema.optional(),
    }),
    examsAssignmentsDetailIfNo: Yup.string().when("examsAssignments", {
      is: (value) => value == "No",
      then: (schema) => schema.required("Please specify the reason"),
      otherwise: (schema) => schema.optional(),
    }),
    studentAppraisalReportsDetailIfNo: Yup.string().when(
      "studentAppraisalReports",
      {
        is: (value) => value == "No",
        then: (schema) => schema.required("Please specify the reason"),
        otherwise: (schema) => schema.optional(),
      }
    ),
    computerUptimeDetailIfNo: Yup.string().when("computerUptime", {
      is: (value) => value == "NotResolved",
      then: (schema) => schema.required("Please specify the reason"),
      otherwise: (schema) => schema.optional(),
    }),
  });
  const [isCompleted, setIsCompleted] = useState(false);

  const formik = useFormik({
    initialValues: {
      punctuality: "Every Class",
      courseCoverage: "Yes",
      courseCoverageDetailIfNo: "",
      technicalSupport: "Excellent",
      clearingDoubt: "Excellent",
      examsAssignments: "Yes",
      bookUtilization: "Every Class",
      studentAppraisalReports: "Yes",
      computerUptime: "NoIssues",
      technicalSupportDetailIfNo: "",
      clearingDoubtDetailIfNo: "",
      examsAssignmentsDetailIfNo: "",
      studentAppraisalReportsDetailIfNo: "",
      computerUptimeDetailIfNo: "",
      remarks: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      await checkFeedbackSubmission(values);
    },
  });

  const fields = {
    punctuality: [
      { id: "puncutality-1", title: "Every Class", value: "Every Class" },
      {
        id: "puncutality-2",
        title: "Most of the Classes",
        value: "Most of the Classes",
      },
      {
        id: "puncutality-3",
        title: "Rarely",
        value: "Rarely",
      },
      {
        id: "puncutality-4",
        title: "Never",
        value: "Never",
      },
    ],
    courseCoverage: [
      { id: "courseCoverage-1", title: "Yes", value: "Yes" },
      {
        id: "courseCoverage-2",
        title: "No",
        value: "No",
      },
    ],
    technicalSupport: [
      { id: "technicalsupport-1", title: "Excellent", value: "Excellent" },
      {
        id: "technicalsupport-2",
        title: "Good",
        value: "Good",
      },
      {
        id: "technicalsupport-3",
        title: "Average", 
        value: "Average",
      },
      {
        id: "technicalsupport-4",
        title: "Fair",
        value: "Fair",
      },
    ],
    clearingDoubt: [
      { id: "clearingDoubt-1", title: "Excellent", value: "Excellent" },
      {
        id: "clearingDoubt-2",
        title: "Good",
        value: "Good",
      },
      {
        id: "clearingDoubt-3",
        title: "Average",
        value: "Average",
      },
      {
        id: "clearingDoubt-4",
        title: "Fair",
        value: "Fair",
      },
    ],
    examsAssignments: [
      { id: "examsAssignments-1", title: "Yes", value: "Yes" },
      {
        id: "examsAssignments-2",
        title: "No",
        value: "No",
      },
    ],
    bookUtilization: [
      { id: "bookUtilization-1", title: "Every Class", value: "Every Class" },
      {
        id: "bookUtilization-2",
        title: "Most of  the classes",
        value: "Most of  the classes",
      },
      {
        id: "bookUtilization-3",
        title: "Rarely",
        value: "Rarely",
      },
      {
        id: "bookUtilization-4",
        title: "Never",
        value: "Never",
      },
    ],
    studentAppraisalReports: [
      { id:

"studentAppraisalReports-1", title: "Yes", value: "Yes" },
      {
        id: "studentAppraisalReports-2",
        title: "No",
        value: "No",
      },
    ],
    computerUptime: [
      {
        id: "computerUptime-1",
        title: "No Issues in Computer System/Software",
        value: "NoIssues",
      },
      {
        id: "computerUptime-2",
        title: "Issues reported & resolved in reasonable time",
        value: "ReportedAndResolved",
      },
      {
        id: "computerUptime-3",
        title: "Issue resolution is delayed",
        value: "DelayedResolution",
      },
      {
        id: "computerUptime-4",
        title: "Not resolved",
        value: "NotResolved",
      },
    ],
  };

  const GetMonthYear = () => {
    const currentDate = new Date();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const year = currentDate.getFullYear();
    return `${year}-${month}`;
  };

  const [count, setCount] = useState(5);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const Logout = () => {
    clear();
    dispatch({ type: "setLogin", payload: encryptData(false) });
    dispatch({ type: "setLoader", payload: encryptData(false) });
    dispatch({ type: "setUser", payload: null });
    dispatch({ type: "token", payload: null });
    dispatch({ type: "setRole", payload: null });
    dispatch({ type: "setEmployee", payload: null });
    dispatch({ type: "setEmpType", payload: null });
    navigate("/student-login");
  };

  const checkFeedbackSubmission = async (values) => {
    setIsLoading(true);
    try {
      const response = await Axios.post("/Feedback/Get", {
        filterParams: {
          StudentId: user?.studentId,
          Month: GetMonthYear(),
        },
      });
      console.log("Response from feedback submission check:", response.data);
      if (response.data?.result?.data && response.data?.result?.data?.length > 0) {
        setHasSubmitted(true);
        toast.error("Feedback already submitted for this month.");
        setIsLoading(false);
        return;
      }

      // If no feedback exists, proceed with submission
      SendData(values);
    } catch (error) {
      console.error("Error checking feedback submission:", error);
      toast.error("Error checking feedback status. Please try again.");
      setIsLoading(false);
    }
  };

  const SendData = (values) => {
    const UpdatedPayload = Object.assign(
      { month: GetMonthYear(), ...user },
      values
    );
    delete UpdatedPayload.id;

    Axios.post("/Feedback/Add", UpdatedPayload)
      .then((res) => {
        setIsCompleted(true);
        const timer = setInterval(() => {
          setCount((prevCount) => prevCount - 1);
        }, 1000);

        setTimeout(() => {
          clearInterval(timer);
          Logout();
        }, 5000);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error submitting feedback:", err);
        toast.error("Feedback submission failed. Please try again.");
        setIsLoading(false);
      });
  };

  if (isCompleted) {
    return (
      <div className="h-screen bg-white py-16 px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
        <div className="mx-auto max-w-max">
          <main className="sm:flex">
            <div className="sm:ml-6">
              <div className="sm:border-l sm:border-gray-200 sm:pl-6">
                <h1 className="text-4xl font-bold tracking-tight text-green-600 sm:text-5xl">
                  Submitted Successfully.
                </h1>
                <p className="mt-1 text-base text-gray-500">
                  You will be redirected to the login page in {count} seconds.
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (hasSubmitted) {
    return (
      <div className="h-screen bg-white py-16 px-6 sm:py-24 md:grid md:place-items-center lg:px-8">
        <div className="mx-auto max-w-max">
          <main className="sm:flex">
            <div className="sm:ml-6">
              <div className="sm:border-l sm:border-gray-200 sm:pl-6">
                <h1 className="text-4xl font-bold tracking-tight text-red-600 sm:text-5xl">
                  Feedback Already Submitted
                </h1>
                <p className="mt-1 text-base text-gray-500">
                  You have already submitted feedback for this month. You will be redirected to the login page in {count} seconds.
                </p>
              </div>
              <div className="mt-10 flex space-x-3 sm:border-l sm:border-transparent sm:pl-6">
                <button
                  onClick={Logout}
                  className="inline-flex items-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
                >
                  Go to Login
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="w-full h-14 bg-transparent flex justify-end items-center px-10">
        <button
          type="button"
          onClick={() => Logout()}
          className="inline-flex items-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
        >
          Logout
        </button>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-5 mb-5">
        <div className="mx-auto max-w-3xl">
          <form onSubmit={formik.handleSubmit}>
            <div className="overflow-hidden bg-white shadow sm:rounded-lg">
              <div className="px-4 py-5 sm:px-6">
                <div className="h-20 w-28">
                  <img src={APTECHLOGO} className="object-cover" alt="Aptech Logo" />
                </div>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  We take this opportunity to understand your views and
                  experience of undergoing our course at our Center. It will
                  definitely facilitate us to improve our services towards
                  further enhancements leading to betterment in your learning
                  experience.
                </p>
              </div>
              <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-4">
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">
                      Student ID
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {user?.studentId}
                    </dd>
                  </div>
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">
                      Student Name
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {user?.studentName}
                    </dd>
                  </div>
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">
                      Semester
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {user?.semester}
                    </dd>
                  </div>
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">
                      Module
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {user?.module}
                    </dd>
                  </div>
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">Days</dt>
                    <dd className="mt-1 text-sm text-gray-900">{user?.days}</dd>
                  </div>
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">Slot</dt>
                    <dd className="mt-1 text-sm text-gray-900">{user?.slot}</dd>
                  </div>
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">Batch</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {user?.batch}
                    </dd>
                  </div>
                  <div className="sm:col-span-1">
                    <dt className="text-sm font-medium text-gray-500">
                      Faculty
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {user?.faculty}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
            <div className="overflow-hidden bg-white shadow sm:rounded-lg mt-5 mb-5">
              <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg font-medium leading-6 text-gray-900">
                  Feedback Form
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                  Fill this form
                </p>
              </div>
              <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Punctuality
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    Do classes start and end on time.
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.punctuality.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "Every Class"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue("punctuality", e.target.value)
                            }
                            name="punctuality"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                </div>
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Course Coverage
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    For the chapters covered to date has the faculty covered all
                    topics?
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.courseCoverage.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "Yes"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue("courseCoverage", e.target.value)
                            }
                            name="courseCoverage"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                  {formik.values.courseCoverage === "No" && (
                    <div className="mt-4">
                      <label
                        htmlFor="courseCoverageDetailIfNo"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Specify Reason
                      </label>
                      <textarea
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.courseCoverageDetailIfNo}
                        name="courseCoverageDetailIfNo"
                        id="courseCoverageDetailIfNo"
                        placeholder="Specify Reason"
                        style={{ width: "100%" }}
                        className="block rounded-md border-gray-300 shadow-sm focus:border-[#FCAF17] focus:ring-[#FCAF17] sm:text-sm"
                      />
                      {formik.touched.courseCoverageDetailIfNo &&
                        formik.errors.courseCoverageDetailIfNo && (
                          <p className="text-red-400 font-semibold px-4 py-2 rounded w-56">
                            {formik.errors.courseCoverageDetailIfNo}
                          </p>
                        )}
                    </div>
                  )}
                </div>
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Technical Support
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    Does faculty guide you during your lab exercise?
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.technicalSupport.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "Excellent"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue("technicalSupport", e.target.value)
                            }
                            name="technicalSupport"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                  {formik.values.technicalSupport === "Fair" && (
                    <div className="mt-4">
                      <label
                        htmlFor="technicalSupportDetailIfNo"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Specify Reason
                      </label>
                      <textarea
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.technicalSupportDetailIfNo}
                        name="technicalSupportDetailIfNo"
                        id="technicalSupportDetailIfNo"
                        placeholder="Specify Reason"
                        style={{ width: "100%" }}
                        className="block rounded-md border-gray-300 shadow-sm focus:border-[#FCAF17] focus:ring-[#FCAF17] sm:text-sm"
                      />
                      {formik.touched.technicalSupportDetailIfNo &&
                        formik.errors.technicalSupportDetailIfNo && (
                          <p className="text-red-400 font-semibold px-4 py-2 rounded w-56">
                            {formik.errors.technicalSupportDetailIfNo}
                          </p>
                        )}
                    </div>
                  )}
                </div>
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Clearing Doubts
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    Does the faculty teach concepts clearly and answer your
                    questions to your satisfaction?
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.clearingDoubt.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "Excellent"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue("clearingDoubt", e.target.value)
                            }
                            name="clearingDoubt"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                  {formik.values.clearingDoubt === "Fair" && (
                    <div className="mt-4">
                      <label
                        htmlFor="clearingDoubtDetailIfNo"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Specify Reason
                      </label>
                      <textarea
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.clearingDoubtDetailIfNo}
                        name="clearingDoubtDetailIfNo"
                        id="clearingDoubtDetailIfNo"
                        placeholder="Specify Reason"
                        style={{ width: "100%" }}
                        className="block rounded-md border-gray-300 shadow-sm focus:border-[#FCAF17] focus:ring-[#FCAF17] sm:text-sm"
                      />
                      {formik.touched.clearingDoubtDetailIfNo &&
                        formik.errors.clearingDoubtDetailIfNo && (
                          <p className="text-red-400 font-semibold px-4 py-2 rounded w-56">
                            {formik.errors.clearingDoubtDetailIfNo}
                          </p>
                        )}
                    </div>
                  )}
                </div>
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Exams & Assignments
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    Are exams & assignments taken on a monthly basis and timely
                    feedback & result provided?
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.examsAssignments.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "Yes"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue("examsAssignments", e.target.value)
                            }
                            name="examsAssignments"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                  {formik.values.examsAssignments === "No" && (
                    <div className="mt-4">
                      <label
                        htmlFor="examsAssignmentsDetailIfNo"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Specify Reason
                      </label>
                      <textarea
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.examsAssignmentsDetailIfNo}
                        name="examsAssignmentsDetailIfNo"
                        id="examsAssignmentsDetailIfNo"
                        placeholder="Specify Reason"
                        style={{ width: "100%" }}
                        className="block rounded-md border-gray-300 shadow-sm focus:border-[#FCAF17] focus:ring-[#FCAF17] sm:text-sm"
                      />
                      {formik.touched.examsAssignmentsDetailIfNo &&
                        formik.errors.examsAssignmentsDetailIfNo && (
                          <p className="text-red-400 font-semibold px-4 py-2 rounded w-56">
                            {formik.errors.examsAssignmentsDetailIfNo}
                          </p>
                        )}
                    </div>
                  )}
                </div>
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Book Utilization
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    Are Books utilized during class?
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.bookUtilization.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "Every Class"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue("bookUtilization", e.target.value)
                            }
                            name="bookUtilization"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                </div>
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Student Appraisal
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    Student Appraisal Reports are delivered to you or your
                    guardian via SMS monthly?
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.studentAppraisalReports.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "Yes"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue(
                                "studentAppraisalReports",
                                e.target.value
                              )
                            }
                            name="studentAppraisalReports"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                  {formik.values.studentAppraisalReports === "No" && (
                    <div className="mt-4">
                      <label
                        htmlFor="studentAppraisalReportsDetailIfNo"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Specify Reason
                      </label>
                      <textarea
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.studentAppraisalReportsDetailIfNo}
                        name="studentAppraisalReportsDetailIfNo"
                        id="studentAppraisalReportsDetailIfNo"
                        placeholder="Specify Reason"
                        style={{ width: "100%" }}
                        className="block rounded-md border-gray-300 shadow-sm focus:border-[#FCAF17] focus:ring-[#FCAF17] sm:text-sm"
                      />
                      {formik.touched.studentAppraisalReportsDetailIfNo &&
                        formik.errors.studentAppraisalReportsDetailIfNo && (
                          <p className="text-red-400 font-semibold px-4 py-2 rounded w-56">
                            {formik.errors.studentAppraisalReportsDetailIfNo}
                          </p>
                        )}
                    </div>
                  )}
                </div>
                <div className="mb-10">
                  <label className="text-base font-medium text-gray-900">
                    Computer Uptime
                  </label>
                  <p className="text-sm leading-5 text-gray-500">
                    Your Complaints regarding Computer
                  </p>
                  <fieldset className="mt-4">
                    <div className="space-y-4 sm:flex sm:items-center sm:space-y-0 sm:space-x-10">
                      {fields.computerUptime.map((field) => (
                        <div key={field.id} className="flex items-center">
                          <input
                            defaultChecked={field.value === "NoIssues"}
                            id={field.id}
                            value={field.value}
                            onChange={(e) =>
                              formik.setFieldValue("computerUptime", e.target.value)
                            }
                            name="computerUptime"
                            type="radio"
                            className="h-4 w-4 border-gray-300 text-[#FCAF17] focus:ring-[#FCAF17]"
                          />
                          <label
                            htmlFor={field.id}
                            className="ml-3 block text-sm font-medium text-gray-700"
                          >
                            {field.title}
                          </label>
                        </div>
                      ))}
                    </div>
                  </fieldset>
                  {formik.values.computerUptime === "NotResolved" && (
                    <div className="mt-4">
                      <label
                        htmlFor="computerUptimeDetailIfNo"
                        className="block text-sm font-medium text-gray-700"
                      >
                        Specify Reason
                      </label>
                      <textarea
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        value={formik.values.computerUptimeDetailIfNo}
                        name="computerUptimeDetailIfNo"
                        id="computerUptimeDetailIfNo"
                        placeholder="Specify Reason"
                        style={{ width: "100%" }}
                        className="block rounded-md border-gray-300 shadow-sm focus:border-[#FCAF17] focus:ring-[#FCAF17] sm:text-sm"
                      />
                      {formik.touched.computerUptimeDetailIfNo &&
                        formik.errors.computerUptimeDetailIfNo && (
                          <p className="text-red-400 font-semibold px-4 py-2 rounded w-56">
                            {formik.errors.computerUptimeDetailIfNo}
                          </p>
                        )}
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <label
                    htmlFor="remarks"
                    className="block text-sm font-medium text-gray-700"
                  >
                    Remarks
                  </label>
                  <textarea
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.remarks}
                    name="remarks"
                    id="remarks"
                    placeholder="Remarks"
                    style={{ width: "100%" }}
                    className="block rounded-md border-gray-300 shadow-sm focus:border-[#FCAF17] focus:ring-[#FCAF17] sm:text-sm"
                  />
                </div>
                <div className="pt-5">
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:col-start-2 sm:text-sm"
                    >
                      {isLoading ? "Submitting" : "Submit"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default StudentFeedback;