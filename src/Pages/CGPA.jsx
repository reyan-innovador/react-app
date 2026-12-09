import { Fragment, useRef, useState, useEffect } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { Axios } from "../utils/Axios/Index";
import toast from "react-hot-toast";
import { getItem } from "../utils/Storage/Index";
import { use } from "react";
import axios from "axios";

export default function CGPA() {
  const [open, setOpen] = useState(false);
  const [ope2, setOpen2] = useState(false);

  const cancelButtonRef = useRef(null);
  const [date, setdate] = useState("");
  const [loading, setloading] = useState(false);
  const [loading2, setloading2] = useState(false);
  const [batchcode, setbatchcode] = useState("");
  const [gpadata, setgpadata] = useState(null);

  useEffect(() => {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1; // Adding 1 because getMonth() returns 0-indexed month
    const year = currentDate.getFullYear();
    setdate(`${month}-${year}`);
  }, []);

  const handleMonthChange = (event) => {
    console.log(event.target.value);
    setdate(event.target.value);
  };
  const GETCGPA = () => {
    setloading(true);
    const payload = {
      month: date,
      batch: batch,
    };
    console.log(payload);
    Axios.post("/Feedback/GETGPA", payload)
      .then((res) => {
        setgpadata(res.data);
        setOpen(false);
        setloading(false);
        setdate("");
        setbatch("all");
        setbatchcode("");
        console.log(res.data);
      })
      .catch((err) => {
        // setdate("");
        // setbatchcode("");
        setloading(false);
        // console.log(err?.response?.data?.message);
        toast.error(err?.response?.data?.message);
      });
  };

  const ExportCSV = () => {
    setloading2(true);
    const payload = {
      month: date,
      batch: batch,
    };
    console.log(payload);
    Axios.post("/Feedback/GetCsv", payload, { responseType: "blob" }) // Set responseType to 'blob' to handle binary data
      .then((response) => {
        // Create a Blob from the response data
        const blob = new Blob([response.data], { type: "text/csv" });

        // Create a temporary URL for the Blob
        const url = window.URL.createObjectURL(blob);

        // Create a link element and simulate a click to trigger the download
        const link = document.createElement("a");
        link.href = url;
        link.download = `${batchcode}.csv`; // Set the filename here
        document.body.appendChild(link);
        link.click();


        setbatch("all");
        setdate("");

        // Clean up by revoking the object URL
        window.URL.revokeObjectURL(url);

        setloading2(false);
        setOpen2(false);
        setbatchcode("");
        toast.success("CSV Exported Succesfully.");
      })
      .catch((error) => {
        console.error("Error downloading CSV:", error);
        setloading2(false);
        setOpen2(false);
        setbatchcode("");
        toast.error("Something went wrong...");
      });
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

  return (
    <div>
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-xl font-semibold text-gray-900">
            GPA Calculator
          </h1>
          
        </div>
        <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
          <button
            onClick={() => setOpen(true)}
            type="button"
            className="inline-flex items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 ocus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
          >
            Calculate
          </button>
          <button
            onClick={() => setOpen2(true)}
            type="button"
            className="inline-flex ml-5 items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 ocus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
          >
            Export Excel
          </button>
        </div>
      </div>

      {!gpadata ? (
        <>
          <h1 className="text-xl font-semibold text-gray-900 mt-52 text-center">
            No Record Found
          </h1></>
      ) : (
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="mt-8 flex flex-col">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="mt-8 flex flex-col"></div>
            </div>
            <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
              <div className="border-b border-gray-200 bg-white px-4 py-5 sm:px-6">
                <h1 className="text-lg font-extrabold leading-6 text-gray-900 text-center">
                  Faculty GPA Report
                </h1>
              </div>
              <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                  <dt className="truncate text-sm font-medium text-gray-500">
                    Faculty
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                    {gpadata?.result?.faculty}
                  </dd>
                </div>

                <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                  <dt className="truncate text-sm font-medium text-gray-500">
                    Subject
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                    {gpadata?.result?.module}
                  </dd>
                </div>

                <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                  <dt className="truncate text-sm font-medium text-gray-500">
                    Batch
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                    {gpadata?.result?.batch}
                  </dd>
                </div>
              </dl>
              <dl className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                  <dt className="truncate text-sm font-medium text-gray-500">
                    Month
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                    {gpadata?.result?.month}
                  </dd>
                </div>

                <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                  <dt className="truncate text-sm font-medium text-gray-500">
                    Total Students
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                    {gpadata?.result?.totalFeedbacks}
                  </dd>
                </div>

                <div className="overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:p-6">
                  <dt className="truncate text-sm font-medium text-gray-500">
                    Faculty CGPA
                  </dt>
                  <dd className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
                    {gpadata?.result?.facultyGPA}
                  </dd>
                </div>
              </dl>
              <div className="inline-block min-w-full py-2 align-middle">
                <div className="overflow-hidden shadow-sm ring-1 ring-black ring-opacity-5">
                  <table className="min-w-full divide-y divide-gray-300">
                    <thead className="bg-gray-50">
                      <tr>
                        <th
                          scope="col"
                          className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6 lg:pl-8"
                        ></th>
                        <th
                          scope="col"
                          className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6 lg:pl-8"
                        >
                          1 {"\n"} GP-4
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          2 {"\n"} GP-3
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          3 {"\n"} GP-2
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          4 {"\n"} GP-1
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          TOT {"\n"} GP
                        </th>
                        <th
                          scope="col"
                          className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                          AVE {"\n"} GP
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white">
                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Punctuality
                        </td>

                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.punctuality?.everyClass || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.punctuality?.mostOfTheClasses || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.punctuality?.rarely || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.punctuality?.never || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.punctuality?.totalGPA || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.punctuality?.averageGPA || 0}
                        </td>
                      </tr>
                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Course Coverage
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.courseCoverage?.yes || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          --
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          --
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.courseCoverage?.no || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.courseCoverage?.totalGPA || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.courseCoverage?.averageGPA || 0}
                        </td>
                      </tr>

                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Technical Support
                        </td>

                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.technicalSupport?.excellent || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.technicalSupport?.good || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.technicalSupport?.average || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.technicalSupport?.fair || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.technicalSupport?.totalGPA || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.technicalSupport?.averageGPA || 0}
                        </td>
                      </tr>

                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Clearing Doubts
                        </td>

                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.clearingDoubt?.excellent || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.clearingDoubt?.good || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.clearingDoubt?.average || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.clearingDoubt?.fair || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.clearingDoubt?.totalGPA || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.clearingDoubt?.averageGPA || 0}
                        </td>
                      </tr>

                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Exams & Assignment
                        </td>

                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.examsAssignments?.yes || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          --
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          --
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.examsAssignments?.no || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.examsAssignments?.totalGPA || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.examsAssignments?.averageGPA || 0}
                        </td>
                      </tr>
                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Book Utilizations
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.bookUtilization?.everyClass || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.bookUtilization?.mostOfTheClasses ||
                            0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.bookUtilization?.rarely || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.bookUtilization?.never || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.bookUtilization?.totalGPA || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.bookUtilization?.averageGPA || 0}
                        </td>
                      </tr>
                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Monthly SAR
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.studentAppraisalReports?.yes || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          --
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          --
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.studentAppraisalReports?.no || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.studentAppraisalReports?.totalGPA ||
                            0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.studentAppraisalReports
                            ?.averageGPA || 0}
                        </td>
                      </tr>
                      <tr>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          Computer Uptime
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.computerUptime?.noIssues || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.computerUptime
                            ?.reportedAndResolved || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.computerUptime?.delayedResolution ||
                            0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.computerUptime?.notResolved || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.computerUptime?.totalGPA || 0}
                        </td>
                        <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 lg:pl-8">
                          {gpadata?.result?.computerUptime?.averageGPA || 0}
                        </td>
                      </tr>
                    </tbody>
                    <div></div>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
                <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                  <div>
                    <div className="mt-3 text-start sm:mt-5">
                      <Dialog.Title
                        as="h3"
                        className="text-lg font-medium leading-6 text-gray-900"
                      >
                        Faculty GPA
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
                              setbatch(e.target.value);
                            }}
                            autoComplete="roleId-name"
                            className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                          >
                            {/* <option value={'all'}>All</option> */}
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
                            Month
                          </label>
                          <div className="relative mt-1 rounded-md shadow-sm">
                            <input
                              value={date}
                              onChange={handleMonthChange}
                              type="month"
                              name="Month"
                              id="month"
                              className="block w-full rounded-md   focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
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
                      onClick={() => GETCGPA()}
                    >
                      {loading ? "Loading" : "Calculate GPA"}
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>

      <Transition.Root show={ope2} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-10"
          initialFocus={cancelButtonRef}
          onClose={setOpen2}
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
                <Dialog.Panel className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
                  <div>
                    <div className="mt-3 text-start sm:mt-5">
                      <Dialog.Title
                        as="h3"
                        className="text-lg font-medium leading-6 text-gray-900"
                      >
                        Faculty GPA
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
                              setbatch(e.target.value);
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
                      </div>
                      <div className="mt-5">
                        <label
                          htmlFor="month"
                          className="block text-sm font-medium text-gray-700 "
                        >
                          Month
                        </label>
                        <div className="relative mt-1 rounded-md shadow-sm">
                          <input
                            value={date}
                            onChange={handleMonthChange}
                            type="month"
                            name="Month"
                            id="month"
                            className="block w-full rounded-md   focus:border-indigo-500 focus:outline-none focus:ring-indigo-500 sm:text-sm"
                            placeholder="2-2024"
                            aria-invalid="true"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-5 sm:mt-6 sm:grid sm:grid-flow-row-dense sm:grid-cols-2 sm:gap-3">
                    <button
                      disabled={loading2}
                      type="button"
                      className="inline-flex w-full justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:col-start-2 sm:text-sm"
                      onClick={() => ExportCSV()}
                    >
                      {loading2 ? "Loading" : "Export GPA"}
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition.Root>
    </div>
  );
}
