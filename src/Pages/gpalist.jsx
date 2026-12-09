import { Fragment, useEffect, useState, useRef } from "react";
import { Menu, Transition } from "@headlessui/react";
import { Dialog } from "@headlessui/react";
import { HiCheckCircle } from "react-icons/hi2";
import { Axios } from "../utils/Axios/Index";
import { CSVLink } from "react-csv";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const FormModal = ({
  open,
  setOpen,
  batchcode,
  setbatchcode,
  date,
  setdate,
  sendForm,
  loading,
}) => {
  const handleMonthChange = (event) => {
    console.log(event.target.value);
    setdate(event.target.value);
  };

  const GetForm = () => {
    sendForm();
  };
  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={setOpen}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
        </Transition.Child>

        <div className="fixed inset-0 z-10 overflow-y-auto">
          <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              enterTo="opacity-100 translate-y-0 sm:scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 sm:scale-100"
              leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            >
              <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                <div>
                  <div className="mt-3 text-start sm:mt-5">
                    <Dialog.Title
                      as="h3"
                      className="text-lg font-medium leading-6 text-gray-900"
                    >
                      gpa Month
                    </Dialog.Title>
                    <div className="mt-2">
                      <div>
                        <label
                          htmlFor="batchcode"
                          className="block text-sm font-medium text-gray-700"
                        >
                          Batch Code
                        </label>
                        <div className="relative mt-1 rounded-md shadow-sm">
                          <input
                            value={batchcode}
                            onChange={(e) => setbatchcode(e.target.value)}
                            type="text"
                            name="Batch Code"
                            id="batchcode"
                            className="block w-full rounded-md border-red-300 pr-10 text-red-900 placeholder-red-300 focus:border-red-500 focus:outline-none focus:ring-red-500 sm:text-sm"
                            placeholder="EE462022"
                            aria-invalid="true"
                          />
                        </div>
                      </div>

                      <div className="mt-5">
                        <label
                          htmlFor="month"
                          className="block text-sm font-medium text-gray-700 "
                        >
                          Select Month
                        </label>
                        <div className="relative mt-1 rounded-md shadow-sm">
                          <input
                            value={date}
                            onChange={handleMonthChange}
                            type="month"
                            name="Month"
                            id="month"
                            className="block w-full rounded-md border-red-300 pr-10 text-red-900 placeholder-red-300 focus:border-red-500 focus:outline-none focus:ring-red-500 sm:text-sm"
                            placeholder="2-2024"
                            aria-invalid="true"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                  <button
                    disabled={loading}
                    type="button"
                    className="inline-flex w-full justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:col-start-2 sm:text-sm"
                    onClick={() => GetForm()}
                  >
                    {/* Submit */}
                    {loading ? "Loading" : "Submit"}
                  </button>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

const people = [
  {
    studentId: "1219461",
    studentName: "Faisal Rafique",
    semester: "CPISM",
    batch: "PR-201908E",
    days: "TTS",
    slot: "3 to 5",
    date: "12/25/2023",
    punctuality: "adsasd",
    courseCoverage: "asdasd",
    courseCoverageDetailIfNo: "asdasd",
    technicalSupport: "asdasd",
    clearingDoubt: "asdasd",
    examsAssignments: "asdasd",
    bookUtilization: "asdasdasd",
    studentAppraisalReports: "asdasdasd",
    computerUptime: "adasd",
    technicalSupportDetailIfNo: "asdasd",
    clearingDoubtDetailIfNo: "asdasdas",
    examsAssignmentsDetailIfNo: "dasdasdasd",
    studentAppraisalReportsDetailIfNo: "asdasdas",
    computerUptimeDetailIfNo: "dasdads",
  },
  // More people...
];

const Gpalist = () => {
  const [gpa, setgpa] = useState([]);
  //   const [singlegpa, setSinglegpa] = useState(null);
  const [open, setOpen] = useState(false);
  const [skip, setSkip] = useState(1);
  const [loading, setloading] = useState(false);
  const [batchcode, setbatchcode] = useState("");
  const [date, setdate] = useState("");

  const [formopen, setformopen] = useState(false);

  useEffect(() => {
    getgpa();
  }, [skip]);

  const getgpa = () => {
    setloading(true);

    Axios.post(
      `/Feedback/GetCalculated`,
      batchcode == "" || date == ""
        ? {}
        : {
            Batch: batchcode,
            Month: date,
          }
    )
      .then((res) => {
        const { result } = res.data;
        setgpa(result);
        // console.log(res.data.result);
        setloading(false);
        if (formopen) {
          setformopen(false);
        }
      })
      .catch((err) => {
        setloading(false);
      });
  };

  /* ----------------------------------- CSV ---------------------------------- */
  const gpaCSVFormat = [
    { label: "Center", key: "center" },
    { label: "Batch Code", key: "batchCode" },
    { label: "Total Students", key: "totalStudents" },
    { label: "Total Feedbacks", key: "totalStudentsInFeedback" },
    { label: "Portal Reference", key: "portalReference" },
    { label: "Faculty Name", key: "faculty" },
    { label: "Module", key: "module" },
    { label: "AVG Punctuality", key: "punctualityAvgGPA" },
    { label: "AVG Course Coverage", key: "courseCoverageAvgGPA" },
    { label: "AVG Technical Support", key: "technicalSupportAvgGPA" },
    { label: "AVG Clearing Doubts", key: "clearingDoubtAvgGPA" },
    { label: "AVG Exams & Assignments", key: "examsAssignmentsAvgGPA" },
    { label: "AVG Book Utilization", key: "bookUtilizationAvgGPA" },
    { label: "AVG Monthly SAR", key: "monthlySARAvgGPA" },
    { label: "AVG Computer uptime", key: "computerUptimeAvgGPA" },
    { label: "Total GPA", key: "gpa" },
  ];

  /* ----------------------------------- END ---------------------------------- */
  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-xl font-semibold text-gray-900">
              Faculty CGPA
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              A list of all the Faculty CGPA
            </p>
            {date == "" ? (
              <></>
            ) : (
              <>
                <p className="mt-2 text-sm text-gray-700">Filtered By</p>
                <div className="flex items-center">
                  <div className="inline-flex items-center rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 mt-2 mr-2">
                    <span className="">{batchcode}</span>
                  </div>
                  <div className="inline-flex items-center rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 mt-2 mr-2">
                    <span className="">{date}</span>
                  </div>
                  <p
                    onClick={() => {
                      setdate("");
                      setbatchcode("");
                      getgpa();
                    }}
                    type="button"
                    className="inline-flex items-center rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 mt-2 mr-2"
                  >
                    X
                  </p>
                </div>
              </>
            )}
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              type="button"
              onClick={() => {
                setformopen(true);
              }}
              className="inline-flex me-4 items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
            >
              Filter
            </button>

            {loading ? (
              <></>
            ) : (
              <CSVLink
                data={gpa}
                headers={gpaCSVFormat}
                className="inline-flex me-4 items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
              >
                Download
              </CSVLink>
            )}
            {/* <a
              href={"#"}
              download
              type="button"
              className="inline-flex  items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
            >
              Export gpas
            </a> */}
            {/* <CSVLink
              data={gpa}
              headers={gpaCSVFormat}
              className="inline-flex  items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
            >
              Export CGPA
            </CSVLink> */}
          </div>
        </div>
        <div className="mt-8 flex flex-col">
          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                <table className="min-w-full divide-y divide-gray-300">
                  <thead className="bg-gray-50">
                    <tr>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Center
                      </th>
                      <th
                        scope="col"
                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                      >
                        Faculty
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Batch Code
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Total Students
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Total Feedbacks
                      </th>

                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Punctualtiy
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Course Coverage
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Technical Support
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Clearing Doubts
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Exams & Assignment
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Book Utilization
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Monlthy SAR
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Computer Uptime
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        TOTAL GPA
                      </th>
                    </tr>
                  </thead>
                  {loading ? (
                    <div
                      role="status"
                      className="flex items-center justify-center"
                    >
                      <svg
                        aria-hidden="true"
                        class="inline w-8 h-8 text-gray-200 animate-spin dark:text-gray-600 fill-yellow-400"
                        viewBox="0 0 100 101"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                          fill="currentColor"
                        />
                        <path
                          d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                          fill="currentFill"
                        />
                      </svg>
                      <span class="sr-only">Loading...</span>
                    </div>
                  ) : (
                    <>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {gpa?.map((response, i) => (
                          <tr key={i}>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                              {response?.center}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.faculty}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.batchCode}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.totalStudents}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.totalStudentsInFeedback}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.punctualityAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.courseCoverageAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.technicalSupportAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.clearingDoubtAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.examsAssignmentsAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.bookUtilizationAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.monthlySARAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.computerUptimeAvgGPA.toFixed(2)}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {response?.gpa.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </>
                  )}
                </table>

                <div className="flex-1 flex justify-between sm:justify-end mx-5 my-5">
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
              </div>
            </div>
          </div>
        </div>
      </div>

      <FormModal
        open={formopen}
        setOpen={setformopen}
        batchcode={batchcode}
        setbatchcode={setbatchcode}
        setdate={setdate}
        date={date}
        sendForm={() => getgpa()}
        loading={loading}
      />
    </>
  );
};

export default Gpalist;
