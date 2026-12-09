import React, { useState, useEffect } from "react";

import Loader from "../components/Loader";

import { getItem } from "../utils/Storage/Index";
import { SUBSCRIPTIONS } from "../utils/apis/Subscription";



const Subscriptions = () => {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState([]);
    const [loader, setLoader] = useState(true);
    const [totalRecords, setTotalRecords] = useState(0);
    const [skip, setSkip] = useState(1);
    const { user } = getItem("user");
    const fadbIns = getItem("fadbIns");

    const fetchData = () => {
        (async () => {
            const data = await SUBSCRIPTIONS.getSubscription(skip, 10, null, {
                //   CampusId: user?.campusId ? user?.campusId : fadbIns?.id,
                //   InstituteId: user?.instituteId
                //     ? user?.instituteId
                //     : fadbIns?.InstituteId,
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
        <div>
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="sm:flex sm:items-center">
                    <div className="sm:flex-auto">
                        <h1 className="text-xl font-semibold text-gray-900">
                            Subscriptions
                        </h1>
                        <p className="mt-2 text-sm text-gray-700">
                            A list of all the subscriptions
                        </p>
                    </div>

                </div>
                <div className="mt-8 flex flex-col">

                    <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                            {loader ? (
                                <div className="flex justify-center items-center">
                                    <Loader isLoading={loader} color={"#FCAF17"} />
                                </div>
                            ) : (
                                <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                                    <table className="min-w-full divide-y divide-gray-300">
                                        <thead className="bg-gray-50">
                                            <tr>
                                                <th
                                                    scope="col"
                                                    className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                                                >
                                                    STD ID
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    Email
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    Code
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    Status
                                                </th>





                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    Start Date
                                                </th>

                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    End Date
                                                </th>


                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    Issuer
                                                </th>
                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    Amount
                                                </th>

                                                <th
                                                    scope="col"
                                                    className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                                                >
                                                    Currency
                                                </th>









                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-200 bg-white">
                                            {data.map((person, i) => (
                                                <tr key={i}>
                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                        {person.studentId}
                                                    </td>
                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {person.email_address}
                                                    </td>
                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {person.err_code}
                                                    </td>
                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {
                                                            person.err_code == '000' && (
                                                                <span className="bg-green-100 text-green-600 mr-1  py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block">
                                                                    {person.err_msg}
                                                                </span>
                                                            )
                                                        }

                                                        {
                                                            person.err_code != '000' && (
                                                                <span className="bg-red-100 text-red-600 mr-1  py-0.5 px-2.5 rounded-full text-xs font-medium md:inline-block">
                                                                    {person.err_msg}
                                                                </span>
                                                            )
                                                        }


                                                    </td>


                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {person.order_date?.split('T')[0]}
                                                    </td>
                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {person.endDate?.split('T')[0]}
                                                    </td>

                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {person.issuer_name}
                                                    </td>
                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {person.transaction_amount}
                                                    </td>
                                                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                        {person.transaction_currency}
                                                    </td>




                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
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

        </div>
    )
}

export default Subscriptions