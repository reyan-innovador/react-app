import React, { useState, useEffect } from 'react'
import { Axios } from '../utils/Axios/Index';

const Roles = () => {
    const [roles, setRoles] = useState([]);
    const [capturetext, setCaptureText] = useState("");
    const [loadingState, setLoadingState] = useState(false);
    const [roleId, setRoleId] = useState(null);
    const getData = () => {
        Axios.post('/Role/Get', {
            pageNumber: 1,
            pageSize: 10,
            status: 1
        }).then((res) => {
            const { data } = res.data?.result;
            setRoles(data);
        }).catch((err) => {
            console.log(err)
        })
    }

    useEffect(() => {
        getData();
    }, [])


    const handleAdd = () => {
        setLoadingState(true);
        if (roleId) {
            const payload = {
                id: roleId,
                name: capturetext
            }
            console.log(payload);
        } else {
            Axios.post('/Role/Add', {
                name: capturetext
            }).then((res) => {
                console.log(res);
                setLoadingState(false);
                getData();
                setCaptureText("");

            }).catch((err) => {
                console.log(err);
                setLoadingState(false);
            })
        }

    }


    const handleEditData = (role) => {
        setCaptureText(role.name);
        setRoleId(role.id);
    }
    return (
        <div className="px-4 sm:px-6 lg:px-8">
            <div className="sm:flex sm:items-center">
                <div className="sm:flex-auto">
                    <h1 className="text-xl font-semibold text-gray-900">Roles</h1>
                    <p className="mt-2 text-sm text-gray-700">
                        A list of all the roles
                    </p>
                </div>

            </div>
            <div className="mt-4 ">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                        Add Role
                    </label>
                    <div className="mt-1 flex rounded-md shadow-sm">
                        <div className="relative flex items-stretch flex-grow focus-within:z-10">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">

                            </div>
                            <input
                                onChange={(e) => setCaptureText(e.target.value)}
                                value={capturetext}
                                type="text"
                                name="roles"
                                id="roles"
                                className="focus:ring-indigo-500 focus:border-indigo-500 block w-full rounded-none rounded-l-md  sm:text-sm border-gray-300"
                                placeholder="campus admin"
                            />
                        </div>
                        <button
                            type="button"
                            onClick={handleAdd}
                            className="-ml-px relative inline-flex items-center space-x-2 px-4 py-2 border border-gray-300 text-sm font-medium rounded-r-md text-gray-700 bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                        >

                            <span>{loadingState ? 'Loading...' : 'Add'}</span>
                        </button>
                    </div>
                </div>

            </div>
            <div className="mt-8 flex flex-col">
                <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
                    <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                        <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                            <table className="min-w-full divide-y divide-gray-300">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
                                            Name
                                        </th>



                                        <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                            <span className="sr-only">Edit</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200 bg-white">
                                    {roles.map((role) => (
                                        <tr key={role.id}>
                                            <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                                                {role.name}
                                            </td>

                                            <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                                {/* <a onClick={() => handleEditData(role)} className="text-indigo-600 hover:text-indigo-900">
                                                    Edit<span className="sr-only">, {role.name}</span>
                                                </a> */}
                                                <a className="text-indigo-600 hover:text-indigo-900">
                                                    Edit<span className="sr-only">, {role.name}</span>
                                                </a>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Roles