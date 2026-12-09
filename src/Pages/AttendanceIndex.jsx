import React, { useState } from "react";
import Attendance from "./Attendance";
import ATTENDANCE_SAMPLE from "../assets/csvsamples/attendance.csv?url";
import YearlyAttendance from "./YearlyAttendance";
import ImportAttendance from "../components/ImportAttendance";
import Attendancev2 from "./Attendancev2";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}
const AttendanceIndex = () => {
  const [currentTabIndex, setCurrentIndex] = useState(2);
  const [open, setOpen] = useState(false);
  const tabs = [
    // {
    //   name: "Monthly Attendance",
    //   status: 1,
    //   current: currentTabIndex == 1 ? true : false,
    // },
    {
      name: "Attendance",
      status: 2,
      current: currentTabIndex == 2 ? true : false,
    },
  ];

  const handleTab = (currentTab) => {
    setCurrentIndex(currentTab);
  };
  return (
    <>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-xl font-semibold text-gray-900">Attendance</h1>
          <p className="mt-2 text-sm text-gray-700">
            A list of all the attendance
          </p>
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button
            type="button"
            onClick={() => {
              setOpen(true);
            }}
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
          >
            Import CSV
          </button>
          <a
            href={ATTENDANCE_SAMPLE}
            download
            type="button"
            className=" ml-4 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
          >
            Download Sample
          </a>
        </div>
      </div>
      <div className="hidden sm:block mt-5">
        <nav
          className="isolate flex divide-x divide-gray-200 rounded-lg shadow"
          aria-label="Tabs"
        >
          {tabs.map((tab, tabIdx) => (
            <button
              key={tab.name}
              aria-current={tab.current ? "page" : undefined}
              onClick={() => {
                handleTab(tab.status);
              }}
              className={classNames(
                tab.current
                  ? "text-gray-900"
                  : "text-gray-500 hover:text-gray-700",
                tabIdx === 0 ? "rounded-l-lg" : "",
                tabIdx === tabs.length - 1 ? "rounded-r-lg" : "",
                "group relative min-w-0 flex-1 overflow-hidden bg-white py-4 px-6 text-sm font-medium text-center hover:bg-gray-50 focus:z-10"
              )}
            >
              <span>{tab.name}</span>
              <span
                aria-hidden="true"
                className={classNames(
                  tab.current ? "bg-yellow-500" : "bg-transparent",
                  "absolute inset-x-0 bottom-0 h-0.5"
                )}
              />
            </button>
          ))}
        </nav>
      </div>

      {currentTabIndex == 1 && <Attendance />}
      {currentTabIndex == 2 && <Attendancev2 />}

      <ImportAttendance setOpen={setOpen} open={open} />
    </>
  );
};

export default AttendanceIndex;
