import { Fragment, useEffect, useState } from "react";
import { Dialog, Menu, Transition } from "@headlessui/react";
import { MenuAlt2Icon, XIcon } from "@heroicons/react/outline";
import {
  HiOutlineUserCircle,
  HiOutlinePencilSquare,
  HiMiniDocumentText,
  HiOutlineDocumentText,
  HiBars3BottomLeft,
} from "react-icons/hi2";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { Listbox } from "@headlessui/react";
import { CheckIcon, SelectorIcon } from "@heroicons/react/solid";
import APTECHLOGO from "./assets/images/aptech-logo-2.png";

import { useDispatch } from "react-redux";
import { clear, encryptData, getItem, setItem } from "./utils/Storage/Index";
import LOGO from "./assets/images/logo.png";
import { INSTITUTE } from "./utils/apis/Institute";
import { HiOutlinePaperAirplane } from "react-icons/hi2";
import { HiOutlineTableCells } from "react-icons/hi2";
import {
  HiOutlineClipboard,
  HiOutlineComputerDesktop,
  HiOutlineDocument,
  HiOutlineCodeBracket,
  HiOutlineBell,
  HiOutlineBookmark,
  HiOutlinePhone,
  HiOutlineScale,
  HiCheckCircle
} from "react-icons/hi2";

export default function Main() {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [campus, setCampus] = useState([]);
  const fadbIns = getItem("fadbIns");
  const { user } = getItem("user");

  const navigation = [
    {
      name: "Students",
      href: "/students",
      icon: HiOutlineUserCircle,
      current: location.pathname === "/students" ? true : false,
    },

    {
      name: "Attendance",
      href: "/attendance",
      icon: HiOutlinePencilSquare,
      current: location.pathname === "/attendance" ? true : false,
    },
    {
      name: "Notice Boards",
      href: "/notice-board",
      icon: HiOutlineBookmark,
      current: location.pathname === "/notice-board" ? true : false,
    },
    {
      name: "Notifications",
      href: "/notifications",
      icon: HiOutlineBell,
      current: location.pathname === "/notifications" ? true : false,
    },

    {
      name: "Projects",
      href: "/projects",
      icon: HiOutlineDocument,
      current: location.pathname === "/projects" ? true : false,
    },
    {
      name: "Practical",
      href: "/practical",
      icon: HiOutlineCodeBracket,
      current: location.pathname === "/practical" ? true : false,
    },
    {
      name: "Modular",
      href: "/modular",
      icon: HiOutlineComputerDesktop,
      current: location.pathname === "/modular" ? true : false,
    },
    {
      name: "Exam",
      href: "/exam",
      icon: HiOutlineClipboard,
      current: location.pathname === "/exam" ? true : false,
    },
    {
      name: "Complains",
      href: "/complains",
      icon: HiOutlineTableCells,
      current: location.pathname === "/complains" ? true : false,
    },
   
    {
      name: "Support",
      href: "/support",
      icon: HiOutlinePhone,
      current: location.pathname === "/support" ? true : false,
    },
    {
      name: "Feedbacks",
      href: "/feedback",
      icon: HiOutlineDocumentText,
      current: location.pathname === "/feedback" ? true : false,
    },
    {
      name: "GPA Calculator",
      href: "/cgpa",
      icon: HiOutlineScale,
      current: location.pathname === "/cgpa" ? true : false,
    },
    // {
    //   name: "GPA List",
    //   href: "/gpalist",
    //   icon: HiBars3BottomLeft,
    //   current: location.pathname === "/gpalist" ? true : false,
    // },
    // {
    //   name: "Roles",
    //   href: "/roles",
    //   icon: HiOutlineScale,
    //   current: location.pathname === "/roles" ? true : false,
    // },
    // {
    //   name: "Users",
    //   href: "/users",
    //   icon: HiOutlineScale,
    //   current: location.pathname === "/users" ? true : false,
    // },
    // {
    //   name: "Subscription",
    //   href: "/subscription",
    //   icon: HiCheckCircle,
    //   current: location.pathname === "/subscription" ? true : false,
    // },

    // {
    //   name: "Days",
    //   href: "/days",
    //   icon: HiMiniSun,
    //   current: location.pathname === "/days" ? true : false,
    // },
    // {
    //   name: "Slots",
    //   href: "/slots",
    //   icon: HiClock,
    //   current: location.pathname === "/slots" ? true : false,
    // },
    // {
    //   name: "Books",
    //   href: "/books",
    //   icon: HiMiniBookOpen,
    //   current: location.pathname === "/books" ? true : false,
    // },
    // {
    //   name: "Faculties",
    //   href: "/faculty",
    //   icon: HiAcademicCap,
    //   current: location.pathname === "/faculty" ? true : false,
    // },
    // {
    //   name: "SRO",
    //   href: "/sro",
    //   icon: HiMiniUserGroup,
    //   current: location.pathname === "/sro" ? true : false,
    // },
    // {
    //   name: "Stations",
    //   href: "/stations",
    //   icon: HiHomeModern,
    //   current: location.pathname === "/stations" ? true : false,
    // },
  ];
  const userNavigation = [{ name: "Sign out", href: "#" }];
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const Logout = () => {
    clear();
    dispatch({ type: "setLogin", payload: encryptData(false) });
    dispatch({ type: "setLoader", payload: encryptData(false) });
    dispatch({ type: "setUser", payload: null });
    dispatch({ type: "token", payload: null });
    dispatch({ type: "setRole", payload: null });
    dispatch({ type: "setEmployee", payload: null });
    dispatch({ type: "setEmpType", payload: null });
    navigate("/login");
  };

  function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
  }
  const [selected, setSelected] = useState(null);

  const fetchData = () => {
    (async () => {
      const data = await INSTITUTE.getCampus();
      setCampus(data?.data);
      if (fadbIns?.id) {
        setSelected(fadbIns);
      } else {
        setSelected(data?.data[0]);
      }
      setItem("fadbIns", data?.data[0]);
    })();
  };

  useEffect(() => {
    if (user?.campusId) {
      setSelected({ id: user?.campusId, name: user?.campus });
    } else {
      fetchData();
    }
  }, []);

  const handleCampus = (event) => {
    setSelected(event);
    setItem("fadbIns", event);
    console.log(event);
    window.location.reload();
  };

  //#FCAF17

  return (
    <>
      <div>
        <Transition.Root show={sidebarOpen} as={Fragment}>
          <Dialog
            as="div"
            className="fixed inset-0 flex z-40 md:hidden"
            onClose={setSidebarOpen}
          >
            <Transition.Child
              as={Fragment}
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0"
            >
              <Dialog.Overlay className="fixed inset-0 bg-gray-600 bg-opacity-75" />
            </Transition.Child>
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <div className="relative flex-1 flex flex-col max-w-xs w-full pt-5 pb-4 bg-white">
                <Transition.Child
                  as={Fragment}
                  enter="ease-in-out duration-300"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                  leave="ease-in-out duration-300"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <div className="absolute top-0 right-0 -mr-12 pt-2">
                    <button
                      type="button"
                      className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                      onClick={() => setSidebarOpen(false)}
                    >
                      <span className="sr-only">Close sidebar</span>
                      <XIcon
                        className="h-6 w-6 text-white"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </Transition.Child>
                <div className="flex-shrink-0 flex items-center px-4">
                  <img className="h-8 w-auto" src={APTECHLOGO} alt="Workflow" />
                </div>
                <div className="mt-5 flex-1 h-0 overflow-y-auto">
                  <nav className="px-2 space-y-1">
                    {navigation?.map((item) => (
                      <Link
                        key={item.name}
                        to={item.href}
                        className={classNames(
                          item.current
                            ? "bg-[#FCAF17] text-white"
                            : "text-sky-100 hover:bg-[#FCAF17]",
                          "group flex items-center px-2 py-2 text-base font-medium rounded-md "
                        )}
                      >
                        <item.icon
                          className="mr-4 flex-shrink-0 h-6 w-6 text-white"
                          aria-hidden="true"
                        />
                        {item.name}
                      </Link>
                    ))}
                  </nav>
                </div>
              </div>
            </Transition.Child>
            <div className="flex-shrink-0 w-14" aria-hidden="true">
              {/* Dummy element to force sidebar to shrink to fit close icon */}
            </div>
          </Dialog>
        </Transition.Root>

        {/* Static sidebar for desktop */}
        <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
          {/* Sidebar component, swap this element with another sidebar if you like */}
          <div className="flex flex-col flex-grow pt-5 bg-white overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <img className="h-20 w-auto" src={APTECHLOGO} alt="Workflow" />
            </div>
            <div className="mt-5 flex-1 flex flex-col">
              <nav className="flex-1 px-2 pb-4 space-y-1">
                {navigation?.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={classNames(
                      item.current
                        ? "bg-[#FCAF17] text-white"
                        : "text-slate-700 hover:bg-[#fdd380] hover:text-slate-700 ",
                      "group flex items-center px-2 py-2 text-sm font-semibold rounded-md"
                    )}
                  >
                    <item.icon
                      className={classNames(
                        item.current
                          ? "mr-3 flex-shrink-0 h-6 w-6 text-white"
                          : "mr-3 flex-shrink-0 h-6 w-6 text-slate-700"
                      )}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
        <div className="md:pl-64 flex flex-col flex-1">
          <div className="sticky top-0 z-10 flex-shrink-0 flex h-16 bg-white shadow">
            <button
              type="button"
              className="px-4 border-r border-gray-200 text-gray-500 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#FCAF17] md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Open sidebar</span>
              <MenuAlt2Icon className="h-6 w-6" aria-hidden="true" />
            </button>
            <div className="flex-1 px-4 flex justify-between">
              <div className="flex-1 flex justify-center items-center">
                <Listbox
                  value={selected?.id}
                  onChange={(e) => {
                    handleCampus(e);
                  }}
                >
                  {({ open }) => (
                    <>
                      <div className="mt-1 relative w-60">
                        <Listbox.Button className="relative w-full bg-white border border-gray-300 rounded-md shadow-sm pl-3 pr-10 py-2 text-left cursor-default focus:outline-none focus:ring-1 focus:ring-[#FCAF17] focus:border-[#FCAF17] sm:text-sm">
                          <div className="flex items-center">
                            <span
                              aria-label={
                                selected?.status !== 0 ? "Online" : "Offline"
                              }
                              className={classNames(
                                selected ? "bg-green-400" : "bg-gray-200",
                                "flex-shrink-0 inline-block h-2 w-2 rounded-full"
                              )}
                            />
                            <span className="ml-3 block truncate">
                              {selected?.name}
                            </span>
                          </div>
                          <span className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                            <SelectorIcon
                              className="h-5 w-5 text-gray-400"
                              aria-hidden="true"
                            />
                          </span>
                        </Listbox.Button>

                        <Transition
                          show={open}
                          as={Fragment}
                          leave="transition ease-in duration-100"
                          leaveFrom="opacity-100"
                          leaveTo="opacity-0"
                        >
                          <Listbox.Options className="absolute z-10 mt-1 w-full bg-white shadow-lg max-h-60 rounded-md py-1 text-base ring-1 ring-black ring-opacity-5 overflow-auto focus:outline-none sm:text-sm">
                            {campus?.map((person) => (
                              <Listbox.Option
                                key={person.id}
                                className={({ active }) =>
                                  classNames(
                                    active
                                      ? "text-white bg-[#FCAF17]"
                                      : "text-gray-900",
                                    "cursor-default select-none relative py-2 pl-3 pr-9"
                                  )
                                }
                                value={person}
                              >
                                {({ selected, active }) => (
                                  <>
                                    <div className="flex items-center">
                                      <span
                                        className={classNames(
                                          selected?.id
                                            ? "bg-green-400"
                                            : "bg-gray-200",
                                          "flex-shrink-0 inline-block h-2 w-2 rounded-full"
                                        )}
                                        aria-hidden="true"
                                      />
                                      <span
                                        className={classNames(
                                          selected?.id
                                            ? "font-semibold"
                                            : "font-normal",
                                          "ml-3 block truncate"
                                        )}
                                      >
                                        {person.name}
                                        <span className="sr-only">
                                          {" "}
                                          is{" "}
                                          {person.online ? "online" : "offline"}
                                        </span>
                                      </span>
                                    </div>

                                    {selected?.id ? (
                                      <span
                                        className={classNames(
                                          active ? "text-white" : "text-[#000]",
                                          "absolute inset-y-0 right-0 flex items-center pr-4"
                                        )}
                                      >
                                        <CheckIcon
                                          className="h-5 w-5"
                                          aria-hidden="true"
                                        />
                                      </span>
                                    ) : null}
                                  </>
                                )}
                              </Listbox.Option>
                            ))}
                          </Listbox.Options>
                        </Transition>
                      </div>
                    </>
                  )}
                </Listbox>
              </div>
              <div className="ml-4 flex items-center md:ml-6">
                {/* Profile dropdown */}
                <Menu as="div" className="ml-3 relative">
                  <div>
                    <Menu.Button className="max-w-xs ring-2 ring-[#FCAF17] ring-offset-2 bg-white flex items-center text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#FCAF17]">
                      <span className="sr-only">Open user menu</span>
                      <img
                        className="h-8 w-8 rounded-full"
                        src="data:image/png;base64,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"
                        alt=""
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
                    <Menu.Items className="origin-top-right absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 bg-white ring-1 ring-black ring-opacity-5 focus:outline-none">
                      {userNavigation?.map((item) => (
                        <Menu.Item key={item.name}>
                          {({ active }) => (
                            <button
                              onClick={Logout}
                              className={classNames(
                                active ? "bg-gray-100 w-full" : "",
                                "block px-4 py-2 text-sm text-gray-700 text-start w-full"
                              )}
                            >
                              {item.name}
                            </button>
                          )}
                        </Menu.Item>
                      ))}
                    </Menu.Items>
                  </Transition>
                </Menu>
              </div>
            </div>
          </div>

          <main>
            <div className="py-6">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
                {/* Replace with your content */}
                <Outlet />
                {/* /End replace */}
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
