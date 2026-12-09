import { Fragment, useEffect, useState } from "react";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/outline";
import { Menu, Transition } from "@headlessui/react";
import { getItem } from "../utils/Storage/Index";
import Loader from "../components/Loader";
import { ATTENDANCE } from "../utils/apis/attendance";

const Attendancev2 = () => {
  const { user } = getItem("user");
  const fadbIns = getItem("fadbIns");
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [skip, setSkip] = useState(1);
  const [studentId, setStudentId] = useState("");
  const [btnLoader, setBtnLoader] = useState(false);

  const fetchData = (studentId) => {
    (async () => {
      setBtnLoader(true);
      const data = await ATTENDANCE.getAttendance(skip, 500, null, {
        CampusId: user?.campusId ? user?.campusId : fadbIns?.id,
        InstituteId: user?.instituteId
          ? user?.instituteId
          : fadbIns?.InstituteId,
        StudentId: studentId,
      });

      setLoader(false);
      setBtnLoader(false);
      setData(data?.data);
      setTotalRecords(data?.totalRecords);
    })();
  };

  const getCurrentYearMonths = () => {
    const currentYear = new Date().getFullYear();
    const months = [];

    for (let month = 0; month < 12; month++) {
      const firstDay = new Date(currentYear, month, 1);
      const lastDay = new Date(currentYear, month + 1, 0);
      const daysInMonth = lastDay.getDate();

      const monthObject = {
        name: new Intl.DateTimeFormat("en-US", { month: "long" }).format(
          firstDay
        ),
        days: [],
      };

      for (let day = 1; day <= daysInMonth; day++) {
        const dateString = `${currentYear}-${(month + 1)
          .toString()
          .padStart(2, "0")}-${day.toString().padStart(2, "0")}`;

            
        monthObject.days.push({
          date: dateString,
          isCurrentMonth: true,
        });
      }

      months.push(monthObject);
    }

    return months;
  };

  const months = getCurrentYearMonths();

  data.forEach((attendance) => {
    const { date, attendanceStatus } = attendance;
    const monthIndex = new Date(date).getMonth();

    months[monthIndex].days.forEach((day) => {
      if (day.date === date.substring(0, 10)) {
        day.attendanceStatus = attendanceStatus;
      }
    });
  });

  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }

  const fetchAttendance = () => {
    fetchData(studentId);
    //console.log(studentId)
  };
  return (
    <div>
      <header className="flex items-center justify-between border-b border-gray-200 py-4 px-6">
        <div className="flex  items-center">
          <div className="mt-1">
            <input
              type="text"
              name="stduentId"
              id="studentId"
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Enter Student ID"
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
          </div>
          <div>
            <button
              type="button"
              onClick={() => {
                fetchAttendance();
              }}
              className="ml-5 inline-flex items-center rounded-md border border-transparent bg-[#FCAF17] px-3 py-2 text-sm font-medium leading-4 text-white hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
            >
              <Loader isLoading={btnLoader} />
              Search
            </button>
          </div>
        </div>
      </header>

      {loader ? (
        <></>
      ) : (
        <div className="bg-white">
          <div className="mx-auto grid max-w-3xl grid-cols-1 gap-x-8 gap-y-16 px-4 py-16 sm:grid-cols-2 sm:px-6 xl:max-w-none xl:grid-cols-3 xl:px-8 2xl:grid-cols-4">
            {months.map((month) => (
              <section key={month.name} className="text-center">
                <h2 className="font-semibold text-gray-900">{month.name}</h2>
                <div className="mt-6 grid grid-cols-7 text-xs leading-6 text-gray-500">
                  <div>M</div>
                  <div>T</div>
                  <div>W</div>
                  <div>T</div>
                  <div>F</div>
                  <div>S</div>
                  <div>S</div>
                </div>
                <div className="isolate mt-2 grid grid-cols-7 gap-px rounded-lg bg-gray-200 text-sm shadow ring-1 ring-gray-200">
                  {month.days.map((day, dayIdx) => (
                    <button
                      key={day.date}
                      type="button"
                      className={classNames(
                        day.isCurrentMonth
                          ? "bg-gray-50 text-gray-900"
                          : "bg-gray-50 text-gray-400",
                        day.attendanceStatus?.toUpperCase() == "P" &&
                          "bg-green-500 text-white", // Example: green background for 'P' (Present) status
                        day.attendanceStatus?.toUpperCase() == "A" && "bg-red-500 text-white", // Example: red background for 'A' (Absent) status
                        dayIdx === 0 && "rounded-tl-lg",
                        dayIdx === 6 && "rounded-tr-lg",
                        dayIdx === month.days.length - 7 && "rounded-bl-lg",
                        dayIdx === month.days.length - 1 && "rounded-br-lg",
                        "py-1.5 hover:bg-gray-900 focus:z-10 hover:text-white"
                      )}
                    >
                      <time
                        dateTime={day.date}
                        className={classNames(
                          day.isToday &&
                            "bg-indigo-600 font-semibold text-white",
                          "mx-auto flex h-7 w-7 items-center justify-center rounded-full"
                        )}
                      >
                        {day.date.split("-").pop().replace(/^0/, "")}
                      </time>
                    </button>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Attendancev2;
