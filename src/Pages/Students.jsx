import React, { useState, Fragment, useEffect, useRef } from "react";
import { Menu, Transition } from "@headlessui/react";
import { DotsVerticalIcon } from "@heroicons/react/solid";
import ImportStudents from "../components/importStudents";
import Loader from "../components/Loader";
import STUDENT_SAMPLE from "../assets/csvsamples/students.csv?url";
import { STUDENTS } from "../utils/apis/students";
import SearchList from "../components/SearchList";
import toast from "react-hot-toast";
import Modal from "../components/Modal";
import { getItem } from "../utils/Storage/Index";
import { Axios, baseURL } from "../utils/Axios/Index";
import { useNavigate } from "react-router-dom";

const Students = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [skip, setSkip] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [searchToggle, setSearchToggle] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [editedOBJ, setEditedOBJ] = useState(null);
  const cancelButtonRef = useRef(null);
  const navigate = useNavigate();
  

  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }

  const { user } = getItem("user");
  const fadbIns = getItem("fadbIns");

  const fetchData = (searchText) => {
    setLoader(true);
    (async () => {
      const data = await STUDENTS.getStudents(skip, 1000, null, {
        CampusId: user?.campusId ? user?.campusId : fadbIns?.id,
        StudentId: searchText,
        InstituteId: user?.instituteId
          ? user?.instituteId
          : fadbIns?.InstituteId,
      });
      setLoader(false);
      setData(data?.data);
      console.log(data?.data)
      setTotalRecords(data?.totalRecords);
    })();
  };

  useEffect(() => {
    fetchData("");
  }, [skip]);

  const handleStatus = (status, restPayload) => {
    setOpenModal(true);
    let a = Object.assign(restPayload, { status: status });
    setEditedOBJ(a);
  };

  const onApprove = () => {
    let res = STUDENTS.Update(editedOBJ);
    toast
      .promise(res, {
        loading: "Updating...",
        success: <b>Updated!</b>,
        error: <b>Could not update.</b>,
      })
      .then((res) => {
        fetchData();
        setOpenModal(false);
      });
  };

  const onCancel = () => {
    setOpenModal(false);
  };

  const [oepn1, setOpen1] = useState(false);
  const [studentIds, setStudentIds] = useState([]);

  const onApproveCredentails = () => {
    console.log(studentIds);

    let res = STUDENTS.SendPasswordResetEmail(studentIds);
    toast
      .promise(res, {
        loading: "Updating...",
        success: <b>Updated!</b>,
        error: <b>Could not update.</b>,
      })
      .then((res) => {
        setOpen1(false);
      })
      .catch((err) => {
        setOpen1(false);
      });
  };

  const onCancelCredentails = () => { };

  const handleSendCredentials = (id) => {
    setOpen1(true);
    setStudentIds([...studentIds, id]);



  };
  const [selectedStudents, setSelectedStudents] = useState([]);

  const handleCheckboxChange = (studentId) => {
    if (selectedStudents.includes(studentId)) {
      setSelectedStudents(selectedStudents.filter((id) => id !== studentId));
    } else {
      setSelectedStudents([...selectedStudents, studentId]);
    }
  };

  const handleCheckAll = () => {
    if (selectedStudents.length === data.length) {
      // If all students are already selected, uncheck all
      setSelectedStudents([]);
    } else {
      // Otherwise, check all students
      setSelectedStudents(data.map((student) => student.studentId));

    }
  };

  const handleSearch = () => {
    setSearchToggle(true);
    fetchData(searchText);
  };

  const handleClose = () => {
    setSearchToggle(false);
    fetchData("")
  };
  const [CSVloader, setCSVLoader] = useState(false);
  const handleCSV = () => {
    setCSVLoader(true);
    Axios.put('/Student/UpdatePasswordCsv', selectedStudents, {
      responseType: 'blob' // Ensure the response is handled as a Blob
    })
      .then((response) => {
        setCSVLoader(false);
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const a = document.createElement('a');
        a.href = url;
        a.download = 'data.csv'; // Filename for the downloaded CSV
        document.body.appendChild(a);
        a.click();
        a.remove();
      })
      .catch((error) => {
        setCSVLoader(false);
        console.error('Error downloading the CSV', error);
      });
  }


  const handleSync = () => {
    toast.promise(Axios.get(`/Student/SyncData?FalgCode=MSG`).then((res) => {
      console.log(res.data)
    }).catch((err) => {
      console.log(err)
    }), {
      loading: 'Loading',
      success: 'Data Synced',
      error: 'Error when syncing',
    });


  }


  const handleNavigate = (id) =>{
    navigate(`/details/${id}`);
  }


  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-xl font-semibold text-gray-900">Students</h1>
            <p className="mt-2 text-sm text-gray-700">
              A list of all the students
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
            <button
              type="button"
              onClick={handleSync}
              className="inline-flex me-4 items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
            >
              Sync
            </button>
            <button
              type="button"
              onClick={() => {
                setOpen(true);
              }}
              className="inline-flex me-4 items-center justify-center rounded-md border border-transparent bg-[#FCAF17] px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-[#FCAF17] focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2 sm:w-auto"
            >
              Import CSV
            </button>

            <a
              href={STUDENT_SAMPLE}
              download
              type="button"
              className="inline-flex  items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
            >
              Download Sample
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col">
          <SearchList
            setSearchText={setSearchText}
            handleSearch={handleSearch}
            searchText={searchText}
            setSearchToggle={setSearchToggle}
            searchToggle={searchToggle}
            handleClose={handleClose}
          />
          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              {loader ? (
                <div className="flex justify-center items-center">
                  <Loader isLoading={loader} color={"#FCAF17"} />
                </div>
              ) : (
                <>
                  <div className="relative overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                    {selectedStudents.length > 0 && (
                      <div className="absolute top-0 left-12 flex h-12 items-center space-x-3 bg-gray-50 sm:left-16">
                        <button
                          type="button"
                          onClick={handleCSV}

                          className="inline-flex z-10 items-center rounded border border-gray-300 bg-white px-2.5 py-1.5 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          {CSVloader ? "Please wait..." : "Download CSV"}

                        </button>
                      </div>
                    )}
                    {selectedStudents.length <= 0 && (
                      <div className="absolute top-0 left-12 flex h-12 items-center space-x-3 bg-gray-50 sm:left-16">
                        <th
                          scope="col"
                          className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6"
                        >
                          Student ID
                        </th>
                      </div>
                    )}
                    <table className="w-screen divide-y divide-gray-300">
                      <thead className="bg-gray-50 thead">
                        <tr>
                          <th
                            scope="col"
                            className="relative w-12 px-6 sm:w-16 sm:px-8"
                          >
                            <input
                              type="checkbox"
                              className="absolute left-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 sm:left-6"
                              onChange={handleCheckAll}
                              checked={selectedStudents.length == data?.length}
                            />
                          </th>
                          {/* <th
                            scope="col"
                            className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6"
                          >
                            Student ID
                          </th> */}
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Name
                          </th>
                          {/* <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Semester
                          </th> */}
                          {/* <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Module
                          </th> */}
                          {/* <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Days
                          </th> */}
                          {/* <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Slot
                          </th> */}
                          {/* <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Batch
                          </th> */}
                          {/* <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Faculty
                          </th> */}
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Email
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Father Phone
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Emergency Contact
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Area
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Address
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Status
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-center text-sm font-semibold text-gray-900"
                          >
                            Active
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white thead">
                        {data?.map((person) => (
                          <tr
                            key={person.studentId}
                            className={
                              selectedStudents.includes(person.studentId)
                                ? "bg-gray-50"
                                : undefined
                            }
                          >
                            <td className="relative w-12 sm:w-16 sm:px-8">
                              <input
                                type="checkbox"
                                className="absolute left-4 top-1/2 -mt-2 h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 sm:left-6"
                                onChange={() => handleCheckboxChange(person.studentId)}
                                checked={selectedStudents.includes(person.studentId)}
                              />
                              <span className="ml-16"> {person.studentId}</span>
                            </td>
                            {/* <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 text-center">
                              {person.studentId}
                            </td> */}
                            <td onClick={()=>handleNavigate(person?.studentId)} className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-indigo-500 cursor-pointer sm:pl-6 text-center">
                              {person.studentName}
                            </td>
                            {/* <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.semester}
                            </td> */}
                            {/* <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.module}
                            </td> */}
                            {/* <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.days}
                            </td> */}
                            {/* <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.slot}
                            </td> */}
                            {/* <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.faculty}
                            </td> */}
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.email ? person.email : '---'}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.fatherPhone ? person.fatherPhone : '---'}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.emergencyContact ? person.emergencyContact : '---'}
                            </td>

                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.area ? person.area : '---'}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.address ? person.address : '---'}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              {person.status == 1 && (
                                <span className="inline-flex rounded-full bg-green-100 px-2 text-xs font-semibold leading-5 text-green-800">
                                  Active
                                </span>
                              )}
                              {person.status == 2 && (
                                <span className="inline-flex rounded-full bg-yellow-100 px-2 text-xs font-semibold leading-5 text-yellow-800">
                                  Inactive
                                </span>
                              )}
                              {person.status == 3 && (
                                <span className="inline-flex rounded-full bg-red-100 px-2 text-xs font-semibold leading-5 text-red-800">
                                  Dropout
                                </span>
                              )}
                              {person.status == 4 && (
                                <span className="inline-flex rounded-full bg-blue-100 px-2 text-xs font-semibold leading-5 text-blue-800">
                                  Completed
                                </span>
                              )}
                            </td>

                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 text-center">
                              <Menu
                                as="div"
                                className="relative inline-block text-left"
                              >
                                <div>
                                  <Menu.Button className="bg-gray-100 rounded-full flex items-center text-gray-400 hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-indigo-500">
                                    <span className="sr-only">
                                      Open options
                                    </span>
                                    <DotsVerticalIcon
                                      className="h-5 w-5"
                                      aria-hidden="true"
                                    />
                                  </Menu.Button>
                                </div>

                                <Transition
                                  as={Fragment}
                                  enter="transition ease-out duration-100"
                                  enterFrom="transform opacity-0 scale-95"
                                  enterTo="transform opacity-100 scale-100"
                                  leave="transition ease-in duration-75"
                                  leaveFrom="transform opacity-100 scale-100"
                                  leaveTo="transform opacity-0 scale-95"
                                >
                                  <Menu.Items className="origin-top-right absolute z-50 right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                                    <div className="py-1">
                                      <Menu.Item>
                                        {({ active }) => (
                                          <Menu
                                            as="div"
                                            className="relative inline-block text-left w-full"
                                          >
                                            <div className="w-full">
                                              <Menu.Button className="inline-flex justify-start w-full text-gray-900   shadow-sm px-4 py-2 bg-white text-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 ">
                                                Status
                                              </Menu.Button>
                                            </div>

                                            <Transition
                                              as={Fragment}
                                              enter="transition ease-out duration-100"
                                              enterFrom="transform opacity-0 scale-95"
                                              enterTo="transform opacity-100 scale-100"
                                              leave="transition ease-in duration-75"
                                              leaveFrom="transform opacity-100 scale-100"
                                              leaveTo="transform opacity-0 scale-95"
                                            >
                                              <Menu.Items className="origin-top-right absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 divide-y divide-gray-100 focus:outline-none">
                                                <div className="py-1">
                                                  <Menu.Item>
                                                    {({ active }) => (
                                                      <a
                                                        onClick={() =>
                                                          handleStatus(
                                                            person.status == 1
                                                              ? 2
                                                              : 1,
                                                            person
                                                          )
                                                        }
                                                        className={classNames(
                                                          person.status == 2
                                                            ? "bg-gray-100 text-gray-900 cursor-pointer "
                                                            : "text-gray-700 cursor-pointer ",
                                                          "block px-4 py-2 text-sm hover:bg-gray-200"
                                                        )}
                                                      >
                                                        {person.status == 2
                                                          ? "Active"
                                                          : "Inactive"}
                                                      </a>
                                                    )}
                                                  </Menu.Item>
                                                  <Menu.Item>
                                                    {({ active }) => (
                                                      <a
                                                        onClick={() =>
                                                          handleStatus(
                                                            3,
                                                            person
                                                          )
                                                        }
                                                        className={classNames(
                                                          person.status == 3
                                                            ? "bg-gray-100 text-gray-900 cursor-pointer"
                                                            : "text-gray-700 cursor-pointer",
                                                          "block px-4 py-2 text-sm hover:bg-gray-200"
                                                        )}
                                                      >
                                                        Dropout
                                                      </a>
                                                    )}
                                                  </Menu.Item>
                                                  <Menu.Item>
                                                    {({ active }) => (
                                                      <a
                                                        onClick={() =>
                                                          handleStatus(
                                                            4,
                                                            person
                                                          )
                                                        }
                                                        className={classNames(
                                                          person.status == 4
                                                            ? "bg-gray-100 text-gray-900 cursor-pointer"
                                                            : "text-gray-700 cursor-pointer",
                                                          "block px-4 py-2 text-sm hover:bg-gray-200"
                                                        )}
                                                      >
                                                        Completed
                                                      </a>
                                                    )}
                                                  </Menu.Item>
                                                </div>
                                              </Menu.Items>
                                            </Transition>
                                          </Menu>
                                        )}
                                      </Menu.Item>
                                      <Menu.Item>
                                        {({ active }) => (
                                          <a
                                            onClick={() => {
                                              handleSendCredentials(person.id);

                                            }}
                                            className={classNames(
                                              active
                                                ? "bg-gray-100 text-gray-900 cursor-pointer"
                                                : "text-gray-700 cursor-pointer",
                                              "block px-4 py-2 text-sm cursor-pointer"
                                            )}
                                          >
                                            Send Credentials
                                          </a>
                                        )}
                                      </Menu.Item>
                                    </div>
                                  </Menu.Items>
                                </Transition>
                              </Menu>
                            </td>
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
                        <span className="font-medium">{totalRecords} </span>
                        Records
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

      <ImportStudents
        setOpen={setOpen}
        open={open}
        setData={setData}
        data={data}
      />

      <Modal
        open={openModal}
        setOpen={setOpenModal}
        onApprove={onApprove}
        onCancel={onCancel}
        title={
          editedOBJ?.status == 1
            ? `Are you sure you want to Inactive ${editedOBJ?.studentId}`
            : editedOBJ?.status == 2
              ? `Are you sure you want to Active ${editedOBJ?.studentId}`
              : editedOBJ?.status == 3
                ? `Are you sure you want to Dropout ${editedOBJ?.studentId}`
                : editedOBJ?.status == 4
                  ? `Are you sure you want to Mark as Completed ${editedOBJ?.studentId}`
                  : ""
        }
        description={
          editedOBJ?.status == 1
            ? `Student ID ${editedOBJ?.studentId} will not be able to access any of it's feature.`
            : editedOBJ?.status == 2
              ? `Student ID ${editedOBJ?.studentId} will be able to access of it's account's activity`
              : editedOBJ?.status == 3
                ? `Student ID ${editedOBJ?.studentId} marking as dropout will not be able to access any of it's feature.`
                : editedOBJ?.status == 4
                  ? `Student ID ${editedOBJ?.studentId} marking as completed will not be able to access any of it's feature.`
                  : ""
        }
        btnApproveText={"Yes"}
        btnCancelText={"No"}
      />

      <Modal
        open={oepn1}
        setOpen={setOpen1}
        onApprove={onApproveCredentails}
        onCancel={onCancelCredentails}
        title={"Are you sure you!"}
        description={"Are you sure you want to send reset credentials email?"}
        btnApproveText={"Yes"}
        btnCancelText={"No"}
      />
    </>
  );
};

export default Students;
