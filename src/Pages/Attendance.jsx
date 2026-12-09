import { Fragment, useEffect, useState } from "react";
import { Listbox, Transition } from "@headlessui/react";
import { CheckIcon, SelectorIcon } from "@heroicons/react/solid";
import ImportAttendance from "../components/ImportAttendance";
import { Axios } from "../utils/Axios/Index";
import Loader from "../components/Loader";
import ATTENDANCE_SAMPLE from "../assets/csvsamples/attendance.csv?url";
import Search from "../components/Search";
import { ATTENDANCE } from "../utils/apis/attendance";
import { getItem } from "../utils/Storage/Index";
import moment from "moment";

const Attendance = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [skip, setSkip] = useState(1);
  const [month, setMonth] = useState("");
  const [studentId, setStudentId] = useState("");
  const [btnLoader,setBtnLoader] = useState(false)

  const { user } = getItem("user");
  const fadbIns = getItem("fadbIns");

  const stats = [
    { name: "Presents", stat: "10" },
    { name: "Absents", stat: "3" },
    { name: "Leaves", stat: "1" },
  ];

  const fetchData = (studentId, month) => {
    setBtnLoader(true);
    (async () => {
      const data = await ATTENDANCE.getAttendance(
        skip,
        50,
        null,
        {
          CampusId: user?.campusId ? user?.campusId : fadbIns?.id,
          InstituteId: user?.instituteId
            ? user?.instituteId
            : fadbIns?.InstituteId,
          StudentId: studentId,
        },
        month
      );
      setLoader(false);
      setBtnLoader(false);
      setData(data?.data);
      setTotalRecords(data?.totalRecords);
    })();
  };

  const groupedData = data.reduce((acc, data) => {
    const { studentId, ...rest } = data;
    if (!acc[studentId]) {
      acc[studentId] = { studentId, data: [rest] };
    } else {
      acc[studentId].data.push(rest);
    }
    return acc;
  }, {});

  const uniqueDays = Array.from(
    new Set(data.map((data) => moment(data.date).format("DD-MM-YYYY")))
  );

  // Create dynamic columns based on unique days
  const columns = ["Student ID", "Student Name", ...uniqueDays];

  // Function to get attendance status for a specific day
  const getAttendanceStatus = (studentId, day) => {
    const formattedDay = moment(day, "DD-MM-YYYY").format("YYYY-MM-DD");
    const attendanceRecord = data.find(
      (d) =>
        d.studentId === studentId &&
        moment(d.date).format("YYYY-MM-DD") === formattedDay
    );

    return attendanceRecord ? attendanceRecord.attendanceStatus : "N/A";
  };

  const handleSearch = () => {
    // Create a Date object using the input value
    const dateObject = new Date(month);

    const isoString = dateObject.toISOString();

    fetchData(studentId, isoString);
  };

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mt-8 flex flex-col">
          <div className="flex  items-center">
            <div className="mt-1 mr-5">
              <input
                type="month"
                name="month"
                id="month"
                onChange={(e) => setMonth(e.target.value)}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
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
                onClick={handleSearch}
                className="ml-5 inline-flex items-center rounded-md border border-transparent bg-[#FCAF17] px-3 py-2 text-sm font-medium leading-4 text-white hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
              >
               <Loader isLoading={btnLoader} /> Search
              </button>
            </div>
          </div>

          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              {loader ? (
                <div className="flex justify-center items-center">
                  <h1>Search Attendance With Student ID</h1>
                </div>
              ) : (
                <>
                  {/* <div className="mb-4">
                    <h3 className="text-lg font-medium leading-6 text-gray-900"></h3>
                    <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                      {stats.map((item) => (
                        <div
                          key={item.name}
                          className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6"
                        >
                          <dt className="truncate text-sm font-medium text-gray-500">
                            {item.name}
                          </dt>
                          <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                            {item.stat}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div> */}
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg mt-5">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50 thead">
                        <tr>
                          {columns.map((column) => (
                            <th
                              scope="col"
                              className="py-3.5  text-center text-sm font-semibold text-gray-900 "
                              key={column}
                            >
                              {column}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {Object.values(groupedData).map((data) => (
                          <tr key={data.studentId}>
                            <td className="whitespace-nowrap  py-4 text-sm text-gray-500 text-center">
                              {data.studentId}
                            </td>
                            <td className="whitespace-nowrap  py-4 text-sm text-gray-500 text-center">
                              {data.data[0].studentName}
                            </td>
                            {uniqueDays.map((day) => (
                              <td
                                className="whitespace-nowrap py-4 text-sm text-gray-500 text-center"
                                key={`${data.studentId}-${day}`}
                              >
                                {getAttendanceStatus(data.studentId, day)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <nav
                    className="bg-white px-4 mt-5 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 h-24 ring-black ring-opacity-5 md:rounded-lg"
                    aria-label="Pagination"
                  >
                    <div className="hidden sm:block">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">{totalRecords}</span>
                        results
                      </p>
                    </div>
                    <div className="flex-1 flex justify-between sm:justify-end">
                      <button
                        onClick={() => {
                          setSkip(skip - 1);
                        }}
                        disabled={skip == 1}
                        className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        Previous
                      </button>
                      <button
                        onClick={() => {
                          setSkip(skip + 1);
                        }}
                        className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
                      >
                        Next
                      </button>
                    </div>
                  </nav>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      <ImportAttendance
        setOpen={setOpen}
        open={open}
        setData={setData}
        data={data}
      />
    </>
  );
};

export default Attendance;
