import React from "react";
import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { CheckIcon, XIcon } from "@heroicons/react/outline";
import { Importer, ImporterField } from "react-csv-importer";
import "react-csv-importer/dist/index.css";
import ConvertDates from "../utils/ConvertDates";
import { getItem } from "../utils/Storage/Index";
import { Axios } from "../utils/Axios/Index";
import toast from "react-hot-toast";

const ImportExams = ({ open, setOpen, setData, status }) => {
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
                      .filter((obj) => obj.bcDate !== "" && obj.examDate !== "") // Change 'date' to the property you want to check
                      .map((obj) => ({
                        ...obj,
                        bcDate: ConvertDates(obj.bcDate),
                        examDate: ConvertDates(obj.examDate),
                        campusId: user.campusId,
                        instituteId: user.instituteId,
                        status: status,
                      }));

                    await Axios.post("Progress/AddRange", rows);
                  }}
                  onComplete={({ file, preview, fields, columnFields }) => {
                    //setData((prev) => [...prev, ...result]);
                    setOpen(false);
                  }}
                >
                  <ImporterField name="studentId" label="Enrollment No" />
                  <ImporterField name="bcNo" label="BC No." />
                  <ImporterField name="bcDate" label="BC Date" />
                  <ImporterField name="studentName" label="Student Name" />
                  <ImporterField name="courseFamily" label="Course Family" />
                  <ImporterField name="courseName" label="Course Name" />
                  <ImporterField name="semesterName" label="Semester Name" />
                  <ImporterField name="examType" label="Exam Type" />
                  <ImporterField name="examName" label="Exam Name" />
                  <ImporterField name="examCode" label="Exam Code" />
                  <ImporterField name="examDate" label="Exam Date" />
                  <ImporterField name="totalMarks" label="Total Marks" />
                  <ImporterField name="marksObtained" label="Marks Obtained" />
                </Importer>
              </div>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition.Root>
  );
};

export default ImportExams;
