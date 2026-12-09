import { useFormik } from 'formik'
import React, { useState, useEffect } from 'react'
import { Axios } from '../utils/Axios/Index';
import { HiMiniTrash } from "react-icons/hi2";
import Modal from '../components/Modal';


const Users = () => {
    const [institute, setInstitute] = useState([])
    const [campuses, setCampuses] = useState([])
    const [roles, setRoles] = useState([]);
    const [users, setUsers] = useState([]);
    const [open, setOpen] = useState(false);

    const getInstitue = () => {
        Axios.post('/Institute/Get', {
            pageNumber: 1,
            pageSize: 10,
        }).then((res) => {
            console.log(res);
            const { data } = res.data?.result;
            setInstitute(data);
            campusByInstitute(data[0]?.id);
            formik.setFieldValue('instituteId', data[0]?.id);
        }).catch((err) => {
            console.log(err);
        })
    }

    const campusByInstitute = (Id) => {
        Axios.post('/Campus/Get', {
            pageNumber: 1,
            pageSize: 10,
            filterParams: {
                InstituteId: Id,
            }
        }).then((res) => {
            console.log(res);
            const { data } = res.data?.result;
            setCampuses(data);
            formik.setFieldValue('campusId', data[0]?.id);
        }).catch((err) => {
            console.log(err);
        })

    }

    const Roles = () => {
        Axios.post('/Role/Get', {
            pageNumber: 1,
            pageSize: 10,

        }).then((res) => {
            console.log(res);
            const { data } = res.data?.result;
            setRoles(data)
            formik.setFieldValue('roleId', data[0]?.id);
        }).catch((err) => {
            console.log(err);
        })
    }

    const getUsers = () => {
        Axios.post('/User/Get', {
            pageNumber: 1,
            pageSize: 100,

        }).then((res) => {

            const { data } = res.data?.result;
            setUsers(data);
        }).catch((err) => {
            console.log(err);
        })
    }


    useEffect(() => {
        getInstitue();
        Roles();
        getUsers();
    }, []);

    const formik = useFormik({
        initialValues: {
            instituteId: null,
            campusId: null,
            name: "",
            contact: "",
            email: "",
            password: "",
            roleId: null
        },

        onSubmit: (values) => {
            Axios.post('/User/Add', values).then((res) => {
                console.log(res);
            }).catch((err) => {
                console.log(err);
            })
        }
    });

    const handleDelete = (id) => {
        setOpen(true);
    }


    const transactions = [
        {
            id: 'AAPS0L',
            company: 'Chase & Co.',
            share: 'CAC',
            commission: '+$4.37',
            price: '$3,509.00',
            quantity: '12.00',

        },
        // More transactions...
    ]



    return (
        <>
            <div className="hidden sm:block" aria-hidden="true">
                <div className="py-5">
                    <div className="border-t border-gray-200" />
                </div>
            </div>

            <div className="mt-10 sm:mt-0">
                <div className="md:grid md:grid-cols-1 md:gap-1">

                    <div className="mt-5 md:mt-0 md:col-span-1">
                        <form onSubmit={formik.handleSubmit}>
                            <div className="shadow overflow-hidden sm:rounded-md">
                                <div className="px-4 py-5 bg-white sm:p-6">
                                    <div className="grid grid-cols-6 gap-6">
                                        <div className="col-span-6 sm:col-span-2">
                                            <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                                                Institute
                                            </label>
                                            <select
                                                id="instituteId"
                                                name="instituteId"
                                                onChange={(e) => {
                                                    formik.setFieldValue('instituteId', e.target.value)
                                                    campusByInstitute(e.target.value)
                                                }}
                                                className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            >
                                                {
                                                    institute.map((e) => (
                                                        <option value={e.id}>{e.name}</option>
                                                    ))
                                                }

                                            </select>
                                        </div>
                                        <div className="col-span-6 sm:col-span-2">
                                            <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                                                Stations
                                            </label>
                                            <select
                                                id="campusId"
                                                name="campusId"
                                                onChange={formik.handleChange}
                                                autoComplete="campusId-name"
                                                className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            >
                                                {
                                                    campuses.map((e) => (
                                                        <option value={e.id}>{e.name}</option>
                                                    ))
                                                }
                                            </select>
                                        </div>
                                        <div className="col-span-6 sm:col-span-2">
                                            <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                                                Role
                                            </label>
                                            <select
                                                id="roleId"
                                                name="roleId"
                                                onChange={formik.handleChange}
                                                autoComplete="roleId-name"
                                                className="mt-1 block w-full py-2 px-3 border border-gray-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                            >
                                                {
                                                    roles.map((e) => (
                                                        <option value={e.id}>{e.name}</option>
                                                    ))
                                                }

                                            </select>
                                        </div>

                                        <div className="col-span-6 sm:col-span-3">
                                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                id="name"
                                                onChange={formik.handleChange}
                                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                            />
                                        </div>



                                        <div className="col-span-6 sm:col-span-3">
                                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                                Email
                                            </label>
                                            <input
                                                type="text"
                                                name="email"
                                                id="email"
                                                onChange={formik.handleChange}
                                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                            />
                                        </div>

                                        <div className="col-span-6 sm:col-span-4">
                                            <label htmlFor="contact" className="block text-sm font-medium text-gray-700">
                                                Contact
                                            </label>
                                            <input
                                                type="text"
                                                name="contact"
                                                id="contact"
                                                onChange={formik.handleChange}
                                                autoComplete="contact"
                                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                            />
                                        </div>



                                        <div className="col-span-6 sm:col-span-6 lg:col-span-1">
                                            <label htmlFor="city" className="block text-sm font-medium text-gray-700">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                name="password"
                                                id="password"
                                                onChange={formik.handleChange}
                                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                            />
                                        </div>

                                        {/* <div className="col-span-6 sm:col-span-3 lg:col-span-1">
                                            <label htmlFor="region" className="block text-sm font-medium text-gray-700">
                                                confirm password
                                            </label>
                                            <input
                                                type="text"
                                                name="region"
                                                id="region"
                                                autoComplete="address-level1"
                                                className="mt-1 focus:ring-indigo-500 focus:border-indigo-500 block w-full shadow-sm sm:text-sm border-gray-300 rounded-md"
                                            />
                                        </div> */}


                                    </div>
                                </div>
                                <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
                                    <button
                                        type="submit"
                                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                    >
                                        Save
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="hidden sm:block" aria-hidden="true">
                <div className="py-5">
                    <div className="border-t border-gray-200" />
                </div>
            </div>

            <div className="px-4 sm:px-6 lg:px-8">

                <div className="mt-8 flex flex-col">
                    <div className="-my-2 -mx-4 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full py-2 align-middle md:px-6 lg:px-8">
                            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                                <table className="min-w-full divide-y divide-gray-300">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th
                                                scope="col"
                                                className="whitespace-nowrap py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                                            >
                                                Full Name
                                            </th>
                                            <th
                                                scope="col"
                                                className="whitespace-nowrap px-2 py-3.5 text-left text-sm font-semibold text-gray-900"
                                            >
                                                Campus
                                            </th>
                                            <th
                                                scope="col"
                                                className="whitespace-nowrap px-2 py-3.5 text-left text-sm font-semibold text-gray-900"
                                            >
                                                Email
                                            </th>
                                            <th
                                                scope="col"
                                                className="whitespace-nowrap px-2 py-3.5 text-left text-sm font-semibold text-gray-900"
                                            >
                                                Institute
                                            </th>
                                            <th
                                                scope="col"
                                                className="whitespace-nowrap px-2 py-3.5 text-left text-sm font-semibold text-gray-900"
                                            >
                                                Status
                                            </th>


                                            <th scope="col" className="relative whitespace-nowrap py-3.5 pl-3 pr-4 sm:pr-6">
                                                <span className="sr-only">Edit</span>
                                            </th>
                                            <th scope="col" className="relative whitespace-nowrap py-3.5 pl-3 pr-4 sm:pr-6">
                                                <span className="sr-only">Edit</span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 bg-white">
                                        {users.map((user) => (
                                            <tr key={user.id}>
                                                <td className="whitespace-nowrap py-2 pl-4 pr-3 text-sm text-gray-500 sm:pl-6">
                                                    {user.name}
                                                </td>
                                                <td className="whitespace-nowrap px-2 py-2 text-sm font-medium text-gray-900">
                                                    {user.campus}
                                                </td>
                                                <td className="whitespace-nowrap px-2 py-2 text-sm text-gray-900">{user.email}</td>
                                                <td className="whitespace-nowrap px-2 py-2 text-sm text-gray-900">{user.institute}</td>
                                                <td className="whitespace-nowrap px-2 py-2 text-sm text-gray-900">{user.status === 0 ? 'Active' : 'Inactive'}</td>

                                                <td className="relative whitespace-nowrap py-2 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                                    <a href="#" className="text-indigo-600 hover:text-indigo-900">
                                                        Edit<span className="sr-only">, {user.id}</span>
                                                    </a>
                                                </td>
                                                <td className="relative whitespace-nowrap py-2 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                                    <a onClick={() => handleDelete(user.id)} className="text-red-600 hover:text-red-900">
                                                        <HiMiniTrash size={20} /><span className="sr-only">, {user.id}</span>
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

            <Modal title={'are you sure you want delete?'} setOpen={setOpen} open={open} btnApproveText={'YES'} btnCancelText={'No'} />
        </>
    )
}

export default Users