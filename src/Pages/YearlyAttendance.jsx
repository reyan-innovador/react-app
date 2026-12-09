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

const YearlyAttendance = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [skip, setSkip] = useState(1);
  const [studentId, setStudentId] = useState("");
  const [btnLoader, setBtnLoader] = useState(false);

  const { user } = getItem("user");
  const fadbIns = getItem("fadbIns");

  const stats = [
    { name: "Presents", stat: "10" },
    { name: "Absents", stat: "3" },
    { name: "Leaves", stat: "1" },
  ];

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

  const [monthlyCounts, setMonthlyCounts] = useState({});
  useEffect(() => {
    // Group data by month and calculate counts
    const groupedData = data.reduce((acc, record) => {
      const month = moment(record.date).format("MMMM YYYY");

      if (!acc[month]) {
        acc[month] = { P: 0, A: 0, L: 0 };
      }

      acc[month][record.attendanceStatus] += 1;

      return acc;
    }, {});

    // Fill in missing months with counts as 0,0,0
    const allMonths = Array.from(
      new Set([
        ...Object.keys(groupedData),
        ...moment.months().map((m) => `${m} ${moment().year()}`),
      ])
    );

    const countsWithZero = allMonths.reduce((acc, month) => {
      acc[month] = groupedData[month] || { P: 0, A: 0, L: 0 };
      return acc;
    }, {});

    // Sort months based on their index
    const sortedMonthlyCounts = Object.keys(countsWithZero)
      .sort((a, b) => moment().month(a) - moment().month(b))
      .reduce((acc, key) => {
        acc[key] = countsWithZero[key];
        return acc;
      }, {});

    setMonthlyCounts(sortedMonthlyCounts);
  }, [data]);

  const fetchAttendance = () => {
    fetchData(studentId);
    //console.log(studentId)
  };

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="mt-8 flex flex-col">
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

          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              {loader ? (
                <div className="flex justify-center items-center">
                  <h1>Search Attendance With Student ID</h1>
                </div>
              ) : (
                <>
                  {data.length > 0 ? (
                    <>
                      <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg mt-5">
                        <table className="min-w-full divide-y divide-gray-300">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="py-3.5 text-sm font-semibold text-gray-900">
                                MONTHS
                              </th>
                              <th className="py-3.5  text-center text-sm font-semibold text-gray-900 ">
                                PRESENTS
                              </th>
                              <th className="py-3.5  text-center text-sm font-semibold text-gray-900 ">
                                ABSENTS
                              </th>
                              <th className="py-3.5  text-center text-sm font-semibold text-gray-900 ">
                                LEAVES
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200 bg-white">
                            {Object.entries(monthlyCounts).map(
                              ([month, counts]) => (
                                <tr key={month}>
                                  <td className="whitespace-nowrap  py-4 text-sm text-gray-500 pl-5">
                                    {month}
                                  </td>
                                  <td className="whitespace-nowrap  py-4 text-sm text-gray-500 text-center">
                                    <span className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
                                      {counts.P}
                                    </span>
                                  </td>
                                  <td className="whitespace-nowrap  py-4 text-sm text-gray-500 text-center">
                                    <span className="inline-flex rounded-full bg-red-100 px-2 text-xs font-semibold leading-5 text-red-800">
                                      {counts.A}
                                    </span>
                                  </td>
                                  <td className="whitespace-nowrap  py-4 text-sm text-gray-500 text-center">
                                    <span className="inline-flex rounded-full bg-yellow-100 px-2 text-xs font-semibold leading-5 text-yellow-800">
                                      {counts.L}
                                    </span>
                                  </td>
                                </tr>
                              )
                            )}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex justify-center items-center">
                        <h1>No Record Found!</h1>
                      </div>
                    </>
                  )}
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

export default YearlyAttendance;
