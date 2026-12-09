import React, { useEffect, useState } from 'react'
import { useParams } from "react-router-dom";

import { Fragment } from 'react'
import { Menu, Popover, Transition } from '@headlessui/react'
import {
    ArrowNarrowLeftIcon,
    CheckIcon,
    HomeIcon,
    PaperClipIcon,
    QuestionMarkCircleIcon,
    SearchIcon,
    ThumbUpIcon,
    UserIcon,
} from '@heroicons/react/solid'
import { BellIcon, MenuIcon, XIcon } from '@heroicons/react/outline'
import { STUDENTS } from '../utils/apis/students';
import { NOTICEBOARD } from '../utils/apis/noticeboard';
import { NOTIFICATION } from '../utils/apis/notification';
import { ATTENDANCE } from '../utils/apis/attendance';

const user = {
    name: 'Whitney Francis',
    email: 'whitney@example.com',
    imageUrl:
        'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?ixlib=rb-=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=8&w=256&h=256&q=80',
}
const navigation = [
    { name: 'Dashboard', href: '#' },
    { name: 'Jobs', href: '#' },
    { name: 'Applicants', href: '#' },
    { name: 'Company', href: '#' },
]
const breadcrumbs = [
    { name: 'Jobs', href: '#', current: false },
    { name: 'Front End Developer', href: '#', current: false },
    { name: 'Applicants', href: '#', current: true },
]
const userNavigation = [
    { name: 'Your Profile', href: '#' },
    { name: 'Settings', href: '#' },
    { name: 'Sign out', href: '#' },
]
const attachments = [
    { name: 'resume_front_end_developer.pdf', href: '#' },
    { name: 'coverletter_front_end_developer.pdf', href: '#' },
]
const eventTypes = {
    applied: { icon: UserIcon, bgColorClass: 'bg-gray-400' },
    advanced: { icon: ThumbUpIcon, bgColorClass: 'bg-blue-500' },
    completed: { icon: CheckIcon, bgColorClass: 'bg-green-500' },
}
const timeline = [
    {
        id: 1,
        type: eventTypes.applied,
        content: 'Applied to',
        target: 'Front End Developer',
        date: 'Sep 20',
        datetime: '2020-09-20',
    },
    {
        id: 2,
        type: eventTypes.advanced,
        content: 'Advanced to phone screening by',
        target: 'Bethany Blake',
        date: 'Sep 22',
        datetime: '2020-09-22',
    },
    {
        id: 3,
        type: eventTypes.completed,
        content: 'Completed phone screening with',
        target: 'Martha Gardner',
        date: 'Sep 28',
        datetime: '2020-09-28',
    },
    {
        id: 4,
        type: eventTypes.advanced,
        content: 'Advanced to interview by',
        target: 'Bethany Blake',
        date: 'Sep 30',
        datetime: '2020-09-30',
    },
    {
        id: 5,
        type: eventTypes.completed,
        content: 'Completed interview with',
        target: 'Katherine Snyder',
        date: 'Oct 4',
        datetime: '2020-10-04',
    },
]
const comments = [
    {
        id: 1,
        name: 'Leslie Alexander',
        date: '4d ago',
        imageId: '1494790108377-be9c29b29330',
        body: 'Ducimus quas delectus ad maxime totam doloribus reiciendis ex. Tempore dolorem maiores. Similique voluptatibus tempore non ut.',
    },
    {
        id: 2,
        name: 'Michael Foster',
        date: '4d ago',
        imageId: '1519244703995-f4e0f30006d5',
        body: 'Et ut autem. Voluptatem eum dolores sint necessitatibus quos. Quis eum qui dolorem accusantium voluptas voluptatem ipsum. Quo facere iusto quia accusamus veniam id explicabo et aut.',
    },
    {
        id: 3,
        name: 'Dries Vincent',
        date: '4d ago',
        imageId: '1506794778202-cad84cf45f1d',
        body: 'Expedita consequatur sit ea voluptas quo ipsam recusandae. Ab sint et voluptatem repudiandae voluptatem et eveniet. Nihil quas consequatur autem. Perferendis rerum et.',
    },
]

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}



const StudentProfile = () => {
    const [loader, setLoader] = useState(true);
    const [data, setData] = useState(null);
    const [notifications, setNotifications] = useState([]);
    const { id } = useParams();
    const fetchData = () => {
        // setLoader(true);
        (async () => {
            const data = await STUDENTS.getStudents(1, 1, null, {
                StudentId: id,
            });
            setLoader(false);
            setData(data?.data[0]);
            console.log(data?.data[0])
            // setTotalRecords(data?.totalRecords);
        })();
    };

    const fetchNoticeBoard = () => {
        // setLoader(true);
        (async () => {
            const data = await NOTIFICATION.getNotification(1, 1000, null, {
                StudentId: id,
            });
            // setLoader(false);
            // setData(data?.data[0]);
            setNotifications(data?.data)
            // console.log(data?.data)
            // setTotalRecords(data?.totalRecords);
        })();
    };


    const [attendnace, setAttendance] = useState([]);

    const fetchAttendanceData = () => {
        (async () => {
            //   setBtnLoader(true);
            const data = await ATTENDANCE.getAttendance(1, 500, null, {
                StudentId: id,
            });

            //   setLoader(false);
            //   setBtnLoader(false);
            setAttendance(data?.data);
            //   setTotalRecords(data?.totalRecords);
        })();
    };

    const getCurrentYearMonths = () => {
        const currentYear = new Date().getFullYear();
        const months = [];

        for (let month = 0; month < 12; month++) {
            const firstDay = new Date(currentYear, month, 1);
            const lastDay = new Date(currentYear, month + 1, 0);
            const daysInMonth = lastDay.getDate();

            const monthObject = {
                name: new Intl.DateTimeFormat("en-US", { month: "long" }).format(
                    firstDay
                ),
                days: [],
            };

            for (let day = 1; day <= daysInMonth; day++) {
                const dateString = `${currentYear}-${(month + 1)
                    .toString()
                    .padStart(2, "0")}-${day.toString().padStart(2, "0")}`;


                monthObject.days.push({
                    date: dateString,
                    isCurrentMonth: true,
                });
            }

            months.push(monthObject);
        }

        return months;
    };



    const months = getCurrentYearMonths();

    attendnace.forEach((attendancex) => {
        const { date, attendanceStatus } = attendancex;
        const monthIndex = new Date(date).getMonth();

        months[monthIndex].days.forEach((day) => {
            if (day.date === date.substring(0, 10)) {
                day.attendanceStatus = attendanceStatus;
            }
        });
    });

    function classNames(...classes) {
        return classes.filter(Boolean).join(" ");
    }






    useEffect(() => {
        fetchData();
        fetchNoticeBoard();
        fetchAttendanceData();
    }, []);






    return (
        <div className="min-h-full">


            <main className="py-10">
                {/* Page header */}
                <div className="max-w-3xl mx-auto px-4 sm:px-6 md:flex md:items-center md:justify-between md:space-x-5 lg:max-w-7xl lg:px-8">
                    <div className="flex items-center space-x-5">
                        <div className="flex-shrink-0">
                            <div className="relative">
                                <img
                                    className="h-16 w-16 rounded-full"
                                    src="https://media.istockphoto.com/id/1337144146/vector/default-avatar-profile-icon-vector.jpg?s=612x612&w=0&k=20&c=BIbFwuv7FxTWvh5S3vB6bkT0Qv8Vn8N5Ffseq84ClGI="
                                    alt=""
                                />
                                <span className="absolute inset-0 shadow-inner rounded-full" aria-hidden="true" />
                            </div>
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{data?.studentName}</h1>
                            <p className="text-sm font-medium text-gray-500">
                                ID: {data?.studentId}
                            </p>
                        </div>
                    </div>
                    <div className="mt-6 flex flex-col-reverse justify-stretch space-y-4 space-y-reverse sm:flex-row-reverse sm:justify-end sm:space-x-reverse sm:space-y-0 sm:space-x-3 md:mt-0 md:flex-row md:space-x-3">
                        {/* <button
                            type="button"
                            className="inline-flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blue-500"
                        >
                            Disqualify
                        </button> */}
                        {/* <button
                            type="button"
                            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-100 focus:ring-blue-500"
                        >
                            Advance to offer
                        </button> */}
                    </div>
                </div>

                <div className="mt-8 max-w-3xl mx-auto grid grid-cols-1 gap-6 sm:px-6 lg:max-w-7xl lg:grid-flow-col-dense lg:grid-cols-2">
                    <div className="space-y-6 lg:col-start-1 lg:col-span-2">
                        {/* Description list*/}
                        <section aria-labelledby="applicant-information-title">
                            <div className="bg-white shadow sm:rounded-lg">
                                <div className="px-4 py-5 sm:px-6">
                                    <h2 id="applicant-information-title" className="text-lg leading-6 font-medium text-gray-900">
                                        Student Information
                                    </h2>
                                    {/* <p className="mt-1 max-w-2xl text-sm text-gray-500">Personal details and application.</p> */}
                                    <div>
                                        <span className="inline-flex mr-2 items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            BATCH: {data?.batch}
                                        </span>
                                        <span className="inline-flex mr-2 items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            SLOT: {data?.slot}
                                        </span>
                                        <span className="inline-flex mr-2 items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            DAYS: {data?.days}
                                        </span>
                                        <span className="inline-flex mr-2 items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                            FACULTY: {data?.faculty}
                                        </span>

                                    </div>
                                </div>
                                <div className="border-t border-gray-200 px-4 py-5 sm:px-6">
                                    <dl className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2">
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Campus</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{data?.campus}</dd>
                                        </div>
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Email address</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{data?.email}</dd>
                                        </div>
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Father Name</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{data?.fatherName}</dd>
                                        </div>
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Father Phone</dt>
                                            <dd className="mt-1 text-sm text-gray-900">{data?.fatherPhone}</dd>
                                        </div>
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Phone</dt>
                                            <dd className="mt-1 text-sm text-gray-900">
                                                {data?.phone}
                                            </dd>
                                        </div>
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Emergency Contact</dt>
                                            <dd className="mt-1 text-sm text-gray-900">
                                                {data?.emergencyContact}
                                            </dd>
                                        </div>
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Address</dt>
                                            <dd className="mt-1 text-sm text-gray-900">
                                                {data?.address}
                                            </dd>
                                        </div>
                                        <div className="sm:col-span-1">
                                            <dt className="text-sm font-medium text-gray-500">Area</dt>
                                            <dd className="mt-1 text-sm text-gray-900">
                                                {data?.area}
                                            </dd>
                                        </div>

                                    </dl>
                                </div>

                            </div>
                        </section>

                        {/* Comments*/}
                        <section aria-labelledby="notes-title">
                            <div className="bg-white shadow sm:rounded-lg sm:overflow-hidden">
                                <div className="divide-y divide-gray-200">
                                    <div className="px-4 py-5 sm:px-6">
                                        <h2 id="notes-title" className="text-lg font-medium text-gray-900">
                                            Attendance
                                        </h2>
                                    </div>
                                    <div className="px-4 py-6 sm:px-6">
                                        <div className="bg-white">
                                            <div className="mx-auto grid max-w-3xl grid-cols-1 gap-x-8 gap-y-16 px-4 py-16 sm:grid-cols-2 sm:px-6 xl:max-w-none xl:grid-cols-3 xl:px-8 2xl:grid-cols-4">
                                                {months.map((month) => (
                                                    <section key={month.name} className="text-center">
                                                        <h2 className="font-semibold text-gray-900">{month.name}</h2>
                                                        <div className="mt-6 grid grid-cols-7 text-xs leading-6 text-gray-500">
                                                            <div>M</div>
                                                            <div>T</div>
                                                            <div>W</div>
                                                            <div>T</div>
                                                            <div>F</div>
                                                            <div>S</div>
                                                            <div>S</div>
                                                        </div>
                                                        <div className="isolate mt-2 grid grid-cols-7 gap-px rounded-lg bg-gray-200 text-sm shadow ring-1 ring-gray-200">
                                                            {month.days.map((day, dayIdx) => (
                                                                <button
                                                                    key={day.date}
                                                                    type="button"
                                                                    className={classNames(
                                                                        day.isCurrentMonth
                                                                            ? "bg-gray-50 text-gray-900"
                                                                            : "bg-gray-50 text-gray-400",
                                                                        day.attendanceStatus?.toUpperCase() == "P" &&
                                                                        "bg-green-500 text-white", // Example: green background for 'P' (Present) status
                                                                        day.attendanceStatus?.toUpperCase() == "A" && "bg-red-500 text-white", // Example: red background for 'A' (Absent) status
                                                                        dayIdx === 0 && "rounded-tl-lg",
                                                                        dayIdx === 6 && "rounded-tr-lg",
                                                                        dayIdx === month.days.length - 7 && "rounded-bl-lg",
                                                                        dayIdx === month.days.length - 1 && "rounded-br-lg",
                                                                        "py-1.5 hover:bg-gray-900 focus:z-10 hover:text-white"
                                                                    )}
                                                                >
                                                                    <time
                                                                        dateTime={day.date}
                                                                        className={classNames(
                                                                            day.isToday &&
                                                                            "bg-indigo-600 font-semibold text-white",
                                                                            "mx-auto flex h-7 w-7 items-center justify-center rounded-full"
                                                                        )}
                                                                    >
                                                                        {day.date.split("-").pop().replace(/^0/, "")}
                                                                    </time>
                                                                </button>
                                                            ))}
                                                        </div>
                                                    </section>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </section>
                    </div>


                </div>
            </main>
        </div>
    )
}

export default StudentProfile