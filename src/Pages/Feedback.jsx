import { Fragment, useEffect, useState, useRef } from "react";
import { Menu, Transition } from "@headlessui/react";
import { FEEDBACK } from "../utils/apis/Feedback";
import { Dialog } from "@headlessui/react";
import { HiCheckCircle } from "react-icons/hi2";
import { Axios } from "../utils/Axios/Index";
import { CSVLink } from "react-csv";
import { getItem } from "../utils/Storage/Index";
import axios from "axios";
import toast from "react-hot-toast";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const FeedbackModal = ({ open, setOpen, singleFeedback }) => {
  const cancelButtonRef = useRef(null);

  const stats = [
    { name: "Total Subscribers", stat: "71,897" },
    { name: "Avg. Open Rate", stat: "58.16%" },
    { name: "Avg. Click Rate", stat: "24.57%" },
  ];

  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-10"
        initialFocus={cancelButtonRef}
        onClose={setOpen}
      >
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
              <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all sm:my-8 min-w-fit max-w-full mx-52">
                <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                  <div className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-gray-200 shadow sm:grid sm:grid-cols-2 sm:gap-px sm:divide-y-0">
                    {/* CONTENT ONE */}

                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-1">
                        <h3 className="text-sm font-medium">
                          (Punctuality) Do classes start and end on time?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.punctuality}
                        </p>
                      </div>
                    </div>
                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-1">
                        <h3 className="text-sm font-medium">
                          (Course Coverage) For the chapters covered to date;
                          has the faculty covered all topics?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.courseCoverage.toLowerCase() == "no"
                            ? `No ${"\n"} ${singleFeedback?.courseCoverageDetailIfNo
                            }`
                            : singleFeedback?.courseCoverage}
                        </p>
                      </div>
                    </div>

                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-8">
                        <h3 className="text-sm font-medium">
                          (Technical Support) Does faculty guide you during your
                          lab exercise?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.technicalSupport.toLowerCase() ==
                            "fair"
                            ? `Fair ${"\n"} ${singleFeedback?.technicalSupportDetailIfNo
                            }`
                            : singleFeedback?.technicalSupport}
                        </p>
                      </div>
                    </div>

                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-8">
                        <h3 className="text-sm font-medium">
                          (Clearing doubt) Does the faculty teaches concepts
                          clearly and answers your questions to your
                          satisfaction?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.clearingDoubt.toLowerCase() == "fair"
                            ? `Fair, ${singleFeedback?.clearingDoubtDetailIfNo}`
                            : singleFeedback?.clearingDoubt}
                        </p>
                      </div>
                    </div>

                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-8">
                        <h3 className="text-sm font-medium">
                          (Exams & Assignments) Are exams & assignments taken on
                          a monthly basis and timely feedback & result provided?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.examsAssignments.toLowerCase() ==
                            "no"
                            ? `No ${"\n"} ${singleFeedback?.examsAssignmentsDetailIfNo
                            }`
                            : singleFeedback?.examsAssignments}
                        </p>
                      </div>
                    </div>

                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-8">
                        <h3 className="text-sm font-medium">
                          (Book Utilization) Are Books utilized during class?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.bookUtilization}
                        </p>
                      </div>
                    </div>

                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-8">
                        <h3 className="text-sm font-medium">
                          Student Appraisal Reports are delivered to you or your
                          guardian via SMS monthly?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.studentAppraisalReports.toLowerCase() ==
                            "no"
                            ? `No ${"\n"} ${singleFeedback?.studentAppraisalReportsDetailIfNo
                            }`
                            : singleFeedback?.studentAppraisalReports}
                        </p>
                      </div>
                    </div>

                    <div
                      className={
                        '"relative group bg-white p-6 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-5'
                      }
                    >
                      <div className="mt-8">
                        <h3 className="text-sm font-medium">
                          (Computer Uptime) Your complaints regarding Computer
                          System/Software are handled within a reasonable
                          timeframe?
                        </h3>
                        <p className="mt-2 text-sm text-gray-500 flex items-center">
                          {singleFeedback?.computerUptime.toLowerCase() ==
                            "not resolved"
                            ? `Not resolved ${"\n"}, ${singleFeedback?.computerUptimeDetailIfNo
                            }`
                            : singleFeedback?.computerUptime}
                        </p>
                      </div>
                    </div>
                    {/* CONTENT ONE */}
                  </div>
                </div>
                <div className="bg-gray-50 px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6">
                  {/* <button
                    type="button"
                    className="inline-flex w-full justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => setOpen(false)}
                  >
                    Deactivate
                  </button> */}
                  <button
                    type="button"
                    className="mt-3 inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-base font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                    onClick={() => setOpen(false)}
                    ref={cancelButtonRef}
                  >
                    Close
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

const FormModal = ({
  open,
  setOpen,
  batchcode,
  setbatchcode,
  date,
  setdate,
  sendForm,
  loading,
  isFilter,
}) => {
  const handleMonthChange = (event) => {
    console.log(event.target.value);
    setdate(event.target.value);
  };

  const GetForm = () => {
    sendForm();
  };

  const [batches, setbatches] = useState([]);
  const [batch, setbatch] = useState("all");
  const { user } = getItem("user");
  const fadbIns = getItem("fadbIns");

  const campusFlags = {
    "babcef62-c084-4556-e50f-08dcd1a40a5e": "MSG",
    "ad33c604-fdba-45fe-6871-08dcd1d68712": "SFC",
    "068891a2-1dee-4e0d-fb5b-08dcd4c4ada2": "JHT",
    "e3fe1886-98d9-4814-fb5c-08dcd4c4ada2": "MLR",
    "5c6ad511-b315-4be4-fb5d-08dcd4c4ada2": "HYD"
  }


  const getBacthes = () => {
    axios.get(`https://easyfee.osquare.solutions/getAllBatches/${campusFlags[user?.campusId]}`)
      .then((res) => {
        setbatches(res.data?.batches);

      })
      .catch((err) => {
        console.log(err);
      });
  }


  useEffect(() => {
    getBacthes();

  }, []);


  const handleExcel = () => {
    Axios.post(`/Feedback/GetStudentFeedBackCsv`, {
      Batch: batchcode,
      Month: date,
    })
      .then((res) => {
        const blob = new Blob([res.data], { type: "text/csv" });

        // Create a temporary URL for the Blob
        const url = window.URL.createObjectURL(blob);

        // Create a link element and simulate a click to trigger the download
        const link = document.createElement("a");
        link.href = url;
        link.download = `${batchcode}.csv`; // Set the filename here
        document.body.appendChild(link);
        link.click();


        

        // Clean up by revoking the object URL
        window.URL.revokeObjectURL(url);
        toast.success("CSV Exported Succesfully.");
      })
      .catch((err) => {
        console.log(err);
        toast.error(err?.response?.data);
      });
  }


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
                      Feedback Month
                    </Dialog.Title>
                    <div className="mt-2">
                      <div className="col-span-6 sm:col-span-2">
                        <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                          Batches
                        </label>
                        <select
                          id="roleId"
                          name="roleId"
                          onChange={(e) => {
                            console.log(e.target.value);
                            setbatchcode(e.target.value);
                          }}
                          autoComplete="roleId-name"
                          className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                        >
                          <option value={'all'}>All</option>
                          {
                            batches.map((e) => (
                              <option value={e.batch_name}>{e.batch_name}</option>
                            ))
                          }

                        </select>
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
                            className="block w-full rounded-md  focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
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
                    onClick={() => {
                      if (isFilter) {
                        GetForm();
                      } else {
                        handleExcel();
                      }
                    }}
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

const Feedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [singleFeedback, setSingleFeedback] = useState(null);
  const [open, setOpen] = useState(false);
  const [skip, setSkip] = useState(1);
  const [loading, setloading] = useState(false);
  const [batchcode, setbatchcode] = useState("all");
  const [date, setdate] = useState("");

  const [formopen, setformopen] = useState(false);
  const [isFilter, setisFilter] = useState(true);

  useEffect(() => {
    getFeedback();
  }, [skip]);

  const handleOpen = (payload) => {
    setSingleFeedback(payload);
    setOpen(true);
  };

  const getFeedback = () => {
    setloading(true);

    Axios.post(`/Feedback/Get`, {
      pageNumber: skip,
      pageSize: 10,
      filterParams: {
        Batch: batchcode || "",
        Month: date || "",
      },
    })
      .then((res) => {
        const { data } = res.data?.result;
        setFeedback(data);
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
  const FeedbackCSVFormat = [
    { label: "Student Id", key: "studentId" },
    { label: "Student Name", key: "studentName" },
    { label: "Semester", key: "semester" },
    { label: "Batch Code", key: "batch" },
    { label: "Days", key: "days" },
    { label: "Slot", key: "slot" },
    { label: "Date", key: "date" },
    { label: "Punctuality", key: "punctuality" },
    { label: "Course Coverage", key: "courseCoverage" },
    { label: "Course Coverage Reason", key: "courseCoverageDetailIfNo" },
    { label: "Technical Support", key: "technicalSupport" },
    { label: "Technical Support Reason", key: "technicalSupportDetailIfNo" },
    { label: "Clearing Doubts", key: "clearingDoubt" },
    { label: "Clearing Doubts Reason", key: "clearingDoubtDetailIfNo" },
    { label: "Exams & Assignments", key: "examsAssignments" },
    { label: "Exams & Assignments Reason", key: "examsAssignmentsDetailIfNo" },
    { label: "Books Utilization", key: "bookUtilization" },
    { label: "Monthly SAR", key: "studentAppraisalReports" },
    { label: "Monthly SAR Reason", key: "studentAppraisalReportsDetailIfNo" },
    { label: "Computer Uptime", key: "computerUptime" },
    { label: "Computer Uptime Reason", key: "computerUptimeDetailIfNo" },
  ];

  /* ----------------------------------- END ---------------------------------- */
  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-xl font-semibold text-gray-900">Feedbacks</h1>
            <p className="mt-2 text-sm text-gray-700">
              A list of all the Students Feedback
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              type="button"
              onClick={() => {
                setformopen(true);
                setisFilter(true);
              }}
              className="inline-flex me-4 items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
            >
              Filter
            </button>

            <button
              onClick={() => {
                setformopen(true);
                setisFilter(false);
              }}
              type="button"
              className="inline-flex  items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
            >
              Export Feedbacks
            </button>
            {/* <CSVLink
              data={feedback}
              headers={FeedbackCSVFormat}
              className="inline-flex  items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
            >
              Export Feedbacks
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
                        className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                      >
                        Student ID
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Student Name
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Semester
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Batch
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Days
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Slot
                      </th>
                      <th
                        scope="col"
                        className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                      >
                        Actions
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
                        {feedback?.map((person, i) => (
                          <tr key={i}>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                              {person.studentId}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {person.studentName}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {person.semester}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {person.batch}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {person.days}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {person.slot}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 space-x-5">
                              <button
                                type="button"
                                onClick={() => {
                                  handleOpen(person);
                                }}
                                className="inline-flex items-center rounded border border-transparent bg-indigo-100 px-2.5 py-1.5 text-xs font-medium text-indigo-700 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                              >
                                View
                              </button>

                              <CSVLink
                                data={[person]}
                                headers={FeedbackCSVFormat}
                                className="inline-flex items-center rounded border border-transparent bg-green-100 px-2.5 py-1.5 text-xs font-medium text-black-700 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                              >
                                Export
                              </CSVLink>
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

      <FeedbackModal
        open={open}
        setOpen={setOpen}
        singleFeedback={singleFeedback}
      />

      <FormModal
        open={formopen}
        setOpen={setformopen}
        batchcode={batchcode}
        isFilter={isFilter}
        setbatchcode={setbatchcode}
        setdate={setdate}
        date={date}
        sendForm={() => getFeedback()}
        loading={loading}
      />
    </>
  );
};

export default Feedback;
