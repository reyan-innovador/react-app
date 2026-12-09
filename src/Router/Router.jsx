import React, { useState, useEffect } from "react";
import Main from "../Dashboard";
import NoticeBoard from "../Pages/NoticeBoard";
import Students from "../Pages/Students";
import Notifications from "../Pages/Notifications";
import Semester from "../Pages/Semester";
import Attendance from "../Pages/Attendance";
import Projects from "../Pages/Projects";
import Assignments from "../Pages/Assignments";
import Modular from "../Pages/Modular";
import EndExam from "../Pages/EndExam";
import Login from "../Pages/Login";
import { Route, Routes, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { decryptData } from "../utils/Storage/Index";
import Home from "../Pages/Home";
import Complains from "../Pages/Complains";
import Feedback from "../Pages/Feedback";
import Support from "../Pages/Support";
import ForgetPassword from "../Pages/ForgetPassword";
import FourOFour from "../Pages/404";
import YearlyAttendance from "../Pages/YearlyAttendance";
import AttendanceIndex from "../Pages/AttendanceIndex";
import CGPA from "../Pages/CGPA";
import StudentFeedback from "../Pages/StudentFeedback";
import StudentLogin from "../Pages/StudentLogin";
import Gpalist from "../Pages/gpalist";
import Roles from "../Pages/Roles";
import Users from "../Pages/Users";
import Subscriptions from "../Pages/Subscriptions";
import StudentProfile from "../Pages/StudentProfile";
import ImportEMP from "../components/ImportEMP";
import AnotherIMP from "../components/AnotherIMP";
import IMPQUATA from "../components/IMPQUATA";

const Router = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const auth = useSelector((e) => e.LoggedIn);
  const role = decryptData(useSelector((e) => e.Role));

  useEffect(() => {
    setLoggedIn(decryptData(auth));
    // console.log(role.role);
    setLoaded(true);
  }, [auth]);

  return loaded ? (
    <>
      <Routes>
        {loggedIn ? (
          <>
            {role?.role === "student" ? (
              <>
                <Route path="student-feedback" element={<StudentFeedback />} />
                <Route path="*" element={<Navigate to="/student-feedback" />} />
              </>
            ) : (
              <>
                <Route path="/" element={<Main />}>
                  {/* <Route path="/" element={<Home />} /> */}
                  <Route path="/students" element={<Students />} />
                  <Route path="attendance" element={<AttendanceIndex />}  />
                  <Route path="notice-board" element={<NoticeBoard />} />
                  <Route path="notifications" element={<Notifications />} />
                  <Route path="projects" element={<Projects />} />
                  <Route path="practical" element={<Assignments />} />
                  <Route path="modular" element={<Modular />} />
                  <Route path="exam" element={<EndExam />} />
                  <Route path="complains" element={<Complains />} />
                  <Route path="feedback" element={<Feedback />} />
                  <Route path="cgpa" element={<CGPA />} />
                  <Route path="support" element={<Support />} />
                  <Route path="studentfeedback" element={<StudentFeedback />} />
                  <Route path="gpalist" element={<Gpalist />} />
                  <Route path="roles" element={<Roles />} />
                  <Route path="users" element={<Users />} />
                  <Route path="subscription" element={<Subscriptions />} />
                  <Route path="/details/:id" element={<StudentProfile />} />
                </Route>
                {/* <Route path="*" element={<Navigate to="/student-login" />} /> */}
              </>
            )}
          </>
        ) : (
          <>

           <Route path="/student-feedback" element={<Navigate to="/student-feedback" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/not-found" element={<FourOFour />} />
             <Route path="/change-password/*" element={<ForgetPassword />} /> 
            {/* <Route path="*" element={<Navigate to="/login" />} /> */}
          </>
        )}
      </Routes>
    </>
  ) : (
    <></>
  );
};

export default Router;
