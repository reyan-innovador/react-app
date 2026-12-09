import { Fragment, useEffect, useState } from "react";
import { Menu, Transition } from "@headlessui/react";
import Search from "../components/Search";
import { COMPLAINS } from "../utils/apis/complains";
import ConvertDates from "../utils/ConvertDates";
import Loader from "../components/Loader";
import { getItem } from "../utils/Storage/Index";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Complains = () => {
  const [data, setData] = useState([]);
  const [loader, setLoader] = useState(true);
  const [currentTabIndex, setCurrentIndex] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [skip, setSkip] = useState(1);
  const { user } = getItem("user");
  const fadbIns = getItem("fadbIns");
  useEffect(() => {
    (async () => {
      const data = await COMPLAINS.getComplains(skip, 10, currentTabIndex,{
        CampusId: user?.campusId ? user?.campusId : fadbIns?.id,
      });
      setLoader(false);
      setData(data?.data);
      setTotalRecords(data?.totalRecords);
    })();
  }, [currentTabIndex, skip]);

  const tabs = [
    {
      name: "Complains",
      status: 1,
      current: currentTabIndex == 1 ? true : false,
    },
    {
      name: "Queries",
      status: 2,
      current: currentTabIndex == 2 ? true : false,
    },
    {
      name: "Suggestions",
      status: 3,
      current: currentTabIndex == 3 ? true : false,
    },
  ];

  const handleTab = (currentTab) => {
    setCurrentIndex(currentTab);
    setLoader(true);
    setSkip(1);
  };

 

  return (
    <>
      <div className="hidden sm:block">
        <nav
          className="isolate flex divide-x divide-gray-200 rounded-lg shadow"
          aria-label="Tabs"
        >
          {tabs.map((tab, tabIdx) => (
            <button
              key={tab.name}
              aria-current={tab.current ? "page" : undefined}
              onClick={() => {
                handleTab(tab.status);
              }}
              className={classNames(
                tab.current
                  ? "text-gray-900"
                  : "text-gray-500 hover:text-gray-700",
                tabIdx === 0 ? "rounded-l-lg" : "",
                tabIdx === tabs.length - 1 ? "rounded-r-lg" : "",
                "group relative min-w-0 flex-1 overflow-hidden bg-white py-4 px-6 text-sm font-medium text-center hover:bg-gray-50 focus:z-10"
              )}
            >
              <span>{tab.name}</span>
              <span
                aria-hidden="true"
                className={classNames(
                  tab.current ? "bg-yellow-500" : "bg-transparent",
                  "absolute inset-x-0 bottom-0 h-0.5"
                )}
              />
            </button>
          ))}
        </nav>
      </div>

      {loader ? (
        <>
          <div className="flex justify-center items-center h-96">
            <Loader isLoading={loader} color={"#000"} />
          </div>
        </>
      ) : (
        <>
          {data.length ? (
            <>
              {data.map((e, i) => (
                <div className="bg-white px-4 py-5 sm:px-6 mt-5" key={i}>
                  <div className="flex space-x-3">
                    <div className="flex-shrink-0">
                      {/* <img
                    className="h-10 w-10 rounded-full"
                    src="https://images.unsplash.com/photo-1550525811-e5869dd03032?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt=""
                  /> */}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        <a className="hover:underline font-bold">
                          {e?.studentName}
                        </a>
                      </p>

                      <span className="bg-indigo-100 text-indigo-600 mr-1  py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block">
                        {e.semester}
                      </span>
                      <span className="bg-indigo-100 text-indigo-600 mr-1  py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block">
                        {e.batch}
                      </span>

                      <span className="bg-indigo-100 text-indigo-600 mr-1  py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block">
                        {e.days}
                      </span>

                      <span className="bg-indigo-100 text-indigo-600 mr-1  py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block">
                        {e.slot}
                      </span>

                      <p className="text-sm text-gray-500 mt-1">
                        <a className="hover:underline">
                          {e.createdAt?.split("T")[0]}
                        </a>
                      </p>

                      <p>{e.correspondece}</p>
                    </div>
                  </div>
                </div>
              ))}
            </>
          ) : (
            <>
              <div className="flex justify-center items-center  h-screen">
                <h1>No Records Found!</h1>
              </div>
            </>
          )}

          <nav
            className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6"
            aria-label="Pagination"
          >
            <div className="hidden sm:block">
              <p className="text-sm text-gray-700">
                <span className="font-medium">{totalRecords}</span> results
              </p>
            </div>
            <div className="flex flex-1 justify-between sm:justify-end">
              <button
                onClick={() => {
                  setSkip(skip - 1);
                }}
                disabled={skip == 1}
                className="relative inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Previous
              </button>
              <button
                onClick={() => {
                  setSkip(skip + 1);
                }}
                className="relative ml-3 inline-flex items-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </nav>
        </>
      )}
    </>
  );
};

export default Complains;
