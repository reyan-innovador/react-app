import React from "react";
import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { CheckIcon, XIcon } from "@heroicons/react/outline";
import { Importer, ImporterField } from "react-csv-importer";
import "react-csv-importer/dist/index.css";
import ConvertDates from "../utils/ConvertDates";
import { Axios } from "../utils/Axios/Index";
import { getItem } from "../utils/Storage/Index";
import toast from "react-hot-toast";

const ImportAttendance = ({ open, setOpen, setData }) => {
  const { user } = getItem("user");
  return (
    <Transition.Root show={open} as={Fragment}>
      <Dialog
        as="div"
        className="fixed z-10 inset-0 overflow-y-auto"
        onClose={setOpen}
      >
        <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <Dialog.Overlay className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
          </Transition.Child>

          {/* This element is to trick the browser into centering the modal contents. */}
          <span
            className="hidden sm:inline-block sm:align-middle sm:h-screen"
            aria-hidden="true"
          >
            &#8203;
          </span>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
            enterTo="opacity-100 translate-y-0 sm:scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
            leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          >
            <div className="absolute inset-0 bg-white h-full w-full max-w-full overflow-hidden rounded-lg shadow-xl">
              <div className=" flex justify-end items-start pr-3 pt-3">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center p-3 border border-transparent rounded-full shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  <XIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 ml-5 mr-5">
                <Importer
                  defaultNoHeader={false}
                  restartable={false}
                  dataHandler={async (rows) => {
                    rows = rows
                      .filter((obj) => obj.date !== "")
                      .map((obj) => ({
                        ...obj,
                        date: ConvertDates(obj.date),
                        campusId: user.campusId,
                        instituteId: user.instituteId,
                      }));
                    await Axios.post("Attendance/AddRange", rows);
                  }}
                  onComplete={({ file, preview, fields, columnFields }) => {
                    // setData((prev) => [...prev, ...result]);
                    setOpen(false);
                  }}
                >
                  <ImporterField name="studentId" label="Student ID" />
                  <ImporterField name="studentName" label="Student Name" />
                  <ImporterField name="date" label="Date" />
                  <ImporterField name="batch" label="Batch" />
                  <ImporterField name="course" label="Course" />
                  <ImporterField name="semester" label="Semester" />
                  <ImporterField name="module" label="Module" />
                  <ImporterField name="session" label="Session" />
                  <ImporterField name="days" label="Days" />
                  <ImporterField name="slot" label="Slot" />
                  <ImporterField name="sro" label="SRO" />
                  <ImporterField name="faculty" label="Faculty" />
                  <ImporterField name="attendanceStatus" label="Status" />
                </Importer>
              </div>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default ImportAttendance;
