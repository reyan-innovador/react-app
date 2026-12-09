import React, { useEffect, useState } from "react";
import ImportNoticeBoard from "../components/ImportNoticeBoard";
import NOTICEBOARD_SAMPLE from "../assets/csvsamples/noticeBoards.csv?url";
import Search from "../components/Search";
import Loader from "../components/Loader";
import { Axios } from "../utils/Axios/Index";
import { getItem } from "../utils/Storage/Index";
import { NOTICEBOARD } from "../utils/apis/noticeboard";

const NoticeBoard = () => {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [skip, setSkip] = useState(1);
  const { user } = getItem("user");
  const fadbIns = getItem("fadbIns");

  const fetchData = () => {
    (async () => {
      const data = await NOTICEBOARD.getNoticeBoard(skip, 10, null, {
        CampusId: user?.campusId ? user?.campusId : fadbIns?.id,
        InstituteId: user?.instituteId
          ? user?.instituteId
          : fadbIns?.InstituteId,
      });
      setLoader(false);
      setData(data?.data);
      setTotalRecords(data?.totalRecords);
    })();
  };

  useEffect(() => {
    fetchData();
  }, [skip]);

  return (
    <>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="sm:flex sm:items-center">
          <div className="sm:flex-auto">
            <h1 className="text-xl font-semibold text-gray-900">
              Notice Board
            </h1>
            <p className="mt-2 text-sm text-gray-700">
              A list of all the notice boards
            </p>
          </div>
          <div className="mt-4 sm:mt-0 sm:ml-16 sm:flex-none">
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
              href={NOTICEBOARD_SAMPLE}
              download
              type="button"
              className="inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#FCAF17] focus:ring-offset-2"
            >
              Download Sample
            </a>
          </div>
        </div>
        <div className="mt-8 flex flex-col">
          {/* <Search
            endpoint="NoticeBoard/Get"
            setData={setData}
            setLoader={setLoader}
          /> */}
          <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
            <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
              {loader ? (
                <div className="flex justify-center items-center">
                  <Loader isLoading={loader} color={"#FCAF17"} />
                </div>
              ) : (
                <>
                  <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                    <table className="min-w-full divide-y divide-gray-300">
                      <thead className="bg-gray-50">
                        <tr>
                          <th
                            scope="col"
                            className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                          >
                            Title
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                          >
                            Description
                          </th>
                          <th
                            scope="col"
                            className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                          >
                            Date
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {data.map((person) => (
                          <tr key={person.id}>
                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                              {person.title}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500 overflow-hidden max-w-xl">
                              {person.description}
                            </td>
                            <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                              {person.createdAt.split("T")[0]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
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
        </div>
      </div>
      <ImportNoticeBoard
        setOpen={setOpen}
        open={open}
        setData={setData}
        data={data}
      />
    </>
  );
};

export default NoticeBoard;
