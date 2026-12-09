import React from "react";
import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { CheckIcon, XIcon } from "@heroicons/react/outline";
import { Importer, ImporterField } from "react-csv-importer";
import "react-csv-importer/dist/index.css";
import moment from "moment";
import ConvertDates from "../utils/ConvertDates";
import toast from "react-hot-toast";
import { Axios } from "../utils/Axios/Index";
import { getItem } from "../utils/Storage/Index";
import axios from "axios";

const ImportEMP = ({ open, setOpen, setData }) => {

    //   const removeDuplicates = (arr, prop) => {
    //     const uniqueMap = new Map();
    //     arr.forEach((obj) => {
    //       uniqueMap.set(obj[prop], obj);
    //     });

    //     return Array.from(uniqueMap.values());
    //   };


    const designations = [
        { name: "Faculty Member", id: "18062631-dd56-4399-2900-08dd2be17b7a" },
        { name: "IT Support Executive", id: "f1e6a259-4880-42d2-2901-08dd2be17b7a" },
        { name: "Janitor", id: "ddbc8ba4-14de-4fdf-2902-08dd2be17b7a" },
        { name: "Senior Faculty Member", id: "87c0a7da-37ed-4339-2903-08dd2be17b7a" },
        { name: "Associate Faculty", id: "c1f226aa-3f45-4800-2904-08dd2be17b7a" },
        { name: "Visiting Faculty", id: "becfe914-e158-4347-2905-08dd2be17b7a" },
        { name: "Teaching Associate", id: "a92fc97a-7bfb-4102-2906-08dd2be17b7a" },
        { name: "Lead Conversion Coordinator", id: "47eef135-dceb-4e14-2907-08dd2be17b7a" },
        { name: "Receptionist", id: "ac5e5f7d-81ef-4cf0-2908-08dd2be17b7a" },
        { name: "Student Relationship Officer", id: "b88c88a5-b375-4db8-2909-08dd2be17b7a" },
        { name: "Teaching Assistant", id: "05f79925-346b-417e-290a-08dd2be17b7a" },
        { name: "Accounts Assistant", id: "e4ce386b-00ee-425f-290b-08dd2be17b7a" },
        { name: "Guard", id: "16e9f921-2269-41ce-290c-08dd2be17b7a" },
        { name: "Deputy Center Academic Head", id: "876e1841-fdda-4b9c-290d-08dd2be17b7a" },
        { name: "English Language Trainer", id: "e81dbe39-669d-43c6-290e-08dd2be17b7a" },
        { name: "Career Counselor", id: "a806e18d-8051-4e00-290f-08dd2be17b7a" },
        { name: "Marketing Coordinator", id: "9f890aba-97ee-49fc-2910-08dd2be17b7a" },
        { name: "Office Boy", id: "b65c4082-7c65-4b27-2911-08dd2be17b7a" },
        { name: "Director", id: "3f2c8e0a-9753-4427-2912-08dd2be17b7a" },
        { name: "Teaching Inten", id: "731aa45a-2456-4955-2913-08dd2be17b7a" },
        { name: "Rider", id: "22f00ee6-73d9-42f7-2914-08dd2be17b7a" },
        { name: "Coordinator", id: "829f9f42-e6ff-42b7-2915-08dd2be17b7a" },
        { name: "Admission Officer", id: "dc9a4e6d-d9c2-4364-2916-08dd2be17b7a" },
        { name: "A/C Technician", id: "9eab0db0-3f3c-4e4e-2917-08dd2be17b7a" },
        { name: "Senior Manager Accounts", id: "519937d5-c513-4499-2918-08dd2be17b7a" },
        { name: "Manager Marketing", id: "cf3f657e-d23f-45a7-2919-08dd2be17b7a" },
        { name: "Manager Accounts", id: "ccdf05f0-318f-48ed-291a-08dd2be17b7a" },
        { name: "Manager Audit and Compliance", id: "3e7b81fe-a88c-4ff0-291b-08dd2be17b7a" },
        { name: "Senior Manager Academics and Student Care", id: "b1720229-dc66-4924-291c-08dd2be17b7a" },
        { name: "Students Relationship Manager", id: "649dd2fd-2d74-4232-291d-08dd2be17b7a" },
        { name: "Center Academic Head", id: "5baa24f4-21ea-4b90-291e-08dd2be17b7a" },
        { name: "Student Advisor", id: "b0c43fa3-c26c-42ed-291f-08dd2be17b7a" },
        { name: "Manager Recruitment and Employee Relationship", id: "548e90fb-a8b5-4204-2920-08dd2be17b7a" },
        { name: "Admissions Manager", id: "b60eba03-42d6-4034-2921-08dd2be17b7a" },
        { name: "Career Service Executive", id: "4bf0a6e0-9f9c-473b-2922-08dd2be17b7a" },
        { name: "Manager HR", id: "d8a1279a-04ae-4ae8-2923-08dd2be17b7a" },
        { name: "Graphic Designer", id: "3c3b0a02-5691-41ed-2924-08dd2be17b7a" },
        { name: "Welcome Executive", id: "1f6bfcd6-ba57-4278-2925-08dd2be17b7a" },
        { name: "Managing Director", id: "6eae7659-249a-42b1-2926-08dd2be17b7a" },
        { name: "Collection Officer", id: "37328db4-12bc-4cd9-2927-08dd2be17b7a" },
        { name: "Examination Officer", id: "4ae4d446-e26d-4822-2928-08dd2be17b7a" },
        { name: "Payroll Manager", id: "6c98bdb5-6586-4dc4-2929-08dd2be17b7a" },
        { name: "Marketing Executive", id: "6f2e02e9-684c-4b8c-292a-08dd2be17b7a" },
        { name: "Admin Assistant", id: "cd703902-c3de-441d-292b-08dd2be17b7a" },
        { name: "Head of HR", id: "4f27a20a-4def-4edc-292c-08dd2be17b7a" },
        { name: "Electrician", id: "8dc0a1a8-62a4-483e-292d-08dd2be17b7a" },
        { name: "Senior Accounts Officer", id: "87cbdbe8-c814-475a-292e-08dd2be17b7a" },
        { name: "Manager Industry Liaison & Placement", id: "f0b6350c-736e-4bc6-292f-08dd2be17b7a" },
        { name: "Examination Coordinator", id: "854bad39-f52a-41e1-2930-08dd2be17b7a" },
        { name: "Assistant Electrician", id: "eff63539-c8c1-42cf-2931-08dd2be17b7a" },
        { name: "Manager Special Projects and Alliances", id: "a085192f-1703-4e99-2932-08dd2be17b7a" },
        { name: "Admin Officer", id: "7f27ff16-6b62-4854-2933-08dd2be17b7a" },
        { name: "Center Manager", id: "f45c403c-a098-4f35-2934-08dd2be17b7a" },
        { name: "Manager Internal Business Development", id: "16f59ffb-5627-4c71-2935-08dd2be17b7a" },
        { name: "Center Accountant", id: "f6cd001c-088e-499a-2936-08dd2be17b7a" },
        { name: "Driver", id: "5ebe425c-f1d8-4a3b-2937-08dd2be17b7a" },
        { name: "Manager Network and System Support", id: "3f606425-10e2-4a3e-2938-08dd2be17b7a" },
        { name: "HR Executive", id: "f29dad5a-df16-45dd-2939-08dd2be17b7a" },
        { name: "Fixed Visiting Faculty", id: "db1c58d5-17aa-446c-293a-08dd2be17b7a" },
        { name: "Country Academic Head", id: "5cf1faec-d6ef-466f-293b-08dd2be17b7a" },
        { name: "Senior Manager Business Development and Marketing", id: "f9d886e5-e748-4e2f-293c-08dd2be17b7a" },
        { name: "Manager HR & Admin", id: "84b5c6ca-727a-4dac-293d-08dd2be17b7a" },
        { name: "Assistant Manager Examination", id: "a0b105a9-1bd6-4d7a-293e-08dd2be17b7a" },
        { name: "General Manager", id: "e2decc72-f695-48dd-293f-08dd2be17b7a" },
        { name: "Secretary/PA", id: "41cfe736-b26e-4e52-2940-08dd2be17b7a" },
        { name: "Manager Business Development", id: "86b04fe9-3924-4a68-2941-08dd2be17b7a" },
        { name: "Center Head", id: "f6182a35-f7ae-4ff8-2942-08dd2be17b7a" },
        { name: "Intern", id: "96b41bc5-54e1-4a65-2943-08dd2be17b7a" },
        { name: "Accounts Information System Executive", id: "8c33eab5-eaae-46a5-2944-08dd2be17b7a" }
    ];



    const roles = [
        { name: "Employee", id: "5fbc9021-00bf-4b11-503c-08dd2be09c20" },
        { name: "Accounts", id: "563f3845-02fd-424f-503d-08dd2be09c20" },
        { name: "Finance/Accounts Head", id: "0d87ef7e-83b1-4b53-503e-08dd2be09c20" },
        { name: "Manager Accounts", id: "21ac30b5-8d91-4a7a-503f-08dd2be09c20" },
        { name: "Center Academic Head", id: "9693a4b6-e52c-432e-5040-08dd2be09c20" },
        { name: "Employee Relationship Manager", id: "fc920662-28a5-4951-5041-08dd2be09c20" },
        { name: "HR Manager", id: "81e904f7-f953-4d63-5042-08dd2be09c20" },
        { name: "Payroll Manager", id: "c040e18b-eb58-45c2-5043-08dd2be09c20" },
        { name: "HR Head", id: "6103a9e5-7f97-4a98-5044-08dd2be09c20" },
        { name: "Department Head", id: "a45e203f-38c8-4014-5045-08dd2be09c20" },
        { name: "HR Executive", id: "5eb3692b-1263-412b-5046-08dd2be09c20" },
        { name: "Station Manager", id: "30bcab12-581e-4357-5047-08dd2be09c20" },
        { name: "HR & Administration Manager (M)", id: "050af823-f284-4b09-5048-08dd2be09c20" }
    ];


    const departments = [
        { name: "Academics", id: "c0580657-5e84-4c36-0671-08dd2be21870" },
        { name: "IT/Networking", id: "f250de33-6939-4525-0672-08dd2be21870" },
        { name: "General Administration", id: "3f78c73e-e64b-468f-0673-08dd2be21870" },
        { name: "Sales & Marketing", id: "b5bec033-25cd-481c-0674-08dd2be21870" },
        { name: "Student Affairs", id: "61fea182-3bee-4305-0675-08dd2be21870" },
        { name: "Accounts", id: "58057108-505c-4eda-0676-08dd2be21870" },
        { name: "Management", id: "aec79697-89ab-4745-0677-08dd2be21870" },
        { name: "NAVTTC", id: "2ded6f42-11ea-47f2-0678-08dd2be21870" },
        { name: "Admission", id: "b37be3ff-0b0c-4100-0679-08dd2be21870" },
        { name: "Human Resource", id: "f8db342b-f578-4b96-067a-08dd2be21870" },
        { name: "Career Services", id: "2aabe690-8aaf-467c-067b-08dd2be21870" },
        { name: "Examinations", id: "50032813-ac9d-42b4-067c-08dd2be21870" },
        { name: "Business Management", id: "64a45e14-2d29-4d48-067d-08dd2be21870" }
    ];


    const stations = [
        { name: "Metro Star Gate, Karachi", id: "0fd16b45-b778-470f-7385-08dd2a56b295" },
        { name: "Shahra-e-faisal Center", id: "4d81ce0d-98ae-48d9-7386-08dd2a56b295" },
        { name: "Malir Center", id: "8c2246de-b532-4df4-8449-08dd2c924e44" },
        { name: "BOARD MEMBERS", id: "7afe2dbb-d5bf-40c1-844a-08dd2c924e44" },
        { name: "Franchise Support Office", id: "694a602d-1bcc-4141-844b-08dd2c924e44" },
        { name: "MD Office", id: "7dbe134e-26b0-4e29-28d9-08dd2c93c964" }
    ];


    const companies = [
        { name: "Columbia Information Technologies Pvt Ltd.", id: "0207b375-428e-47f1-44ae-08dd2be3d96b" },
        { name: "CESS - Computer Education Support Services", id: "7d4dba92-dd18-400e-44af-08dd2be3d96b" }
    ];


    const shifts = [
        { name: "8:45AM TO 5:00PM", id: "283e95ef-8ea1-4ee9-44ae-08dd2bf5b9aa" },
        { name: "( 8:30 AM to 5:00 PM ) - R", id: "6580c52d-78d5-4919-44af-08dd2bf5b9aa" },
        { name: "8 to 6", id: "f5add6e7-8658-48ce-44b0-08dd2bf5b9aa" },
        { name: "12:45 TO 9", id: "071e2761-0316-4b66-44b1-08dd2bf5b9aa" },
        { name: "( 08:45 AM to 05:00 PM )", id: "283e95ef-8ea1-4ee9-44ae-08dd2bf5b9aa" },
        { name: "7 to 9 MWF", id: "ae45f359-114f-4b62-44b2-08dd2bf5b9aa" },
        { name: "(11:00 AM - 07:00 PM)", id: "70aaf46d-1ade-439c-44b3-08dd2bf5b9aa" },
        { name: "1:15 TO 9:30", id: "e07cae1c-7ed2-4d49-44b4-08dd2bf5b9aa" },
        { name: "(12:45 PM to 9:00 PM)", id: "071e2761-0316-4b66-44b1-08dd2bf5b9aa" },
        { name: "(10:45 AM to 7:00 PM )", id: "8224540d-b1d5-4c53-44b5-08dd2bf5b9aa" },
        { name: "8:45 AM TO 1:00 PM", id: "5115fc83-d9db-45be-44b6-08dd2bf5b9aa" },
        { name: "(12:45 PM to 09:00 PM)", id: "071e2761-0316-4b66-44b1-08dd2bf5b9aa" },
        { name: "(09:00 AM to 09:00 PM)", id: "044a8e20-6f4e-4d9e-44b7-08dd2bf5b9aa" },
        { name: "(5:00 PM to 9:00 PM)", id: "2561b383-eb8e-48fd-44b8-08dd2bf5b9aa" },
        { name: "(09:00 AM to 05:00 PM)", id: "998aa54d-7168-4c5a-d994-08dd293a2429" },
        { name: "9:15 TO 5:30", id: "5368fb46-f985-44e2-44b9-08dd2bf5b9aa" },
        { name: "( 8:00 AM to 5:00 PM )", id: "967e3da7-4477-4196-44ba-08dd2bf5b9aa" },
        { name: "Afternoon ( 1 to 9)", id: "e628967d-766c-4274-44bb-08dd2bf5b9aa" },
        { name: "9:45 to 6:00", id: "8a5f278e-b884-485c-44bc-08dd2bf5b9aa" },
        { name: "(8:30 AM to 5:30 PM)", id: "6580c52d-78d5-4919-44af-08dd2bf5b9aa" },
        { name: "MTW 8:45-5:00 /TFS 12:45-9:00", id: "283e95ef-8ea1-4ee9-44ae-08dd2bf5b9aa" },
        { name: "10:45 TO 7:00", id: "8224540d-b1d5-4c53-44b5-08dd2bf5b9aa" },
        { name: "(11:45 AM to 08:00 PM)", id: "a735380b-7ffe-4b8b-44be-08dd2bf5b9aa" },
        { name: "(9:00 AM to 5:30 PM)", id: "99212c3a-d8b0-4123-44bf-08dd2bf5b9aa" },
        { name: "(08:45 AM - 05:00 PM)", id: "8224540d-b1d5-4c53-44b5-08dd2bf5b9aa" },
        { name: "4:45PM TO 9:00PM", id: "82e753bb-285d-4d80-44c0-08dd2bf5b9aa" },
        { name: "(2:45 PM - 9:00 PM)", id: "09ff0b5b-589d-48ac-44c1-08dd2bf5b9aa" },
        { name: "01:00 PM to 09:00 PM", id: "e628967d-766c-4274-44bb-08dd2bf5b9aa" },
        { name: "8:45 To 9:00", id: "10bb6958-de83-4a43-44c2-08dd2bf5b9aa" },
        { name: "(08:30 AM to 06:00 PM)", id: "2d00ba1b-9b40-44c4-44c3-08dd2bf5b9aa" },
        { name: "(09:00 AM to 06:00 PM)", id: "01505655-b9b3-441e-44c4-08dd2bf5b9aa" },
        { name: "08:00 to 06:00", id: "f5add6e7-8658-48ce-44b0-08dd2bf5b9aa" },
        { name: "6:45pm to 9:00", id: "2d3973be-fa82-4e9d-44c5-08dd2bf5b9aa" },
        { name: "(01:45 PM - 09:00 PM)", id: "491fee15-2e4b-4ac8-44c6-08dd2bf5b9aa" },
        { name: "(10:00 AM to 6:00 PM)", id: "37c9ae03-cab4-4fcc-44c7-08dd2bf5b9aa" },
        { name: "8:30 to 06:00", id: "2d00ba1b-9b40-44c4-44c3-08dd2bf5b9aa" },
        { name: "(08:30 AM to 05:00 PM)", id: "6580c52d-78d5-4919-44af-08dd2bf5b9aa" },
        { name: "Electrician Adnan", id: "044a8e20-6f4e-4d9e-44b7-08dd2bf5b9aa" },
        { name: "08:30 to 04:30", id: "f4525089-25ff-4e63-44c8-08dd2bf5b9aa" },
        { name: "(07:00 PM to 09:00PM)", id: "ae45f359-114f-4b62-44b2-08dd2bf5b9aa" },
        { name: "9:00 am to 5:30 pm", id: "e8ece7f5-f5ce-479f-44c9-08dd2bf5b9aa" },
        { name: "(07:00 PM to 09:00 PM)", id: "ae45f359-114f-4b62-44b2-08dd2bf5b9aa" },
        { name: "12 to 8", id: "d5e2c6fb-51f9-42f7-44ca-08dd2bf5b9aa" },
        { name: "1:30 to 09:30", id: "4579219a-2790-4b36-44cb-08dd2bf5b9aa" },
        { name: "8:30 To 4:30", id: "f4525089-25ff-4e63-44c8-08dd2bf5b9aa" },
        { name: "8:00 To 5:00", id: "bf1d82b2-8cbf-4e86-44cc-08dd2bf5b9aa" },
        { name: "(12:00 PM to 09:00 PM)", id: "e25ca901-e297-4fb0-44cd-08dd2bf5b9aa" }
    ];


    const grades = [
        { name: "FG1", id: "d1ecb55a-999e-49b0-b0f1-08dd2be902d8" },
        { name: "G4", id: "69be3d46-4628-4136-b0f2-08dd2be902d8" },
        { name: "NA", id: "e3131701-e5ff-43b9-b0f3-08dd2be902d8" },
        { name: "FG2", id: "824d7f3c-942d-4d81-b0f4-08dd2be902d8" },
        { name: "TA3", id: "ddeb5423-050d-4585-b0f5-08dd2be902d8" },
        { name: "VF", id: "ee902b14-2e09-4053-b0f6-08dd2be902d8" },
        { name: "TA2", id: "67b1e787-5e81-47e1-b0f7-08dd2be902d8" },
        { name: "G5", id: "8fb07acc-5b64-4df8-b0f8-08dd2be902d8" },
        { name: "TA1", id: "9b64f2ea-038c-4bb5-b0f9-08dd2be902d8" },
        { name: "C1", id: "e6433ec7-d416-4797-b0fa-08dd2be902d8" },
        { name: "C5", id: "26c129b4-9286-4c7f-b0fb-08dd2be902d8" },
        { name: "FG3", id: "4ed1c525-2af7-4b98-b0fc-08dd2be902d8" },
        { name: "G1", id: "b1964de7-19f9-4d03-b0fd-08dd2be902d8" },
        { name: "G2", id: "75f7af64-3aae-44fd-b0fe-08dd2be902d8" },
        { name: "EMG1", id: "fda08ecb-079f-4fe8-b0ff-08dd2be902d8" },
        { name: "G3", id: "0bb46f1b-de4b-4e12-b100-08dd2be902d8" },
        { name: "G7", id: "c0791b90-6fdb-4898-b101-08dd2be902d8" },
        { name: "MG3", id: "83622b8b-7822-4595-b102-08dd2be902d8" }
    ];


    const employeeTypes = [
        { name: "Regular", id: "23df47a4-254e-4297-702f-08dd2be89c70" },
        { name: "Daily wages", id: "19bb2518-4cff-43ea-7030-08dd2be89c70" },
        { name: "Confirmed", id: "40a2d546-7894-4379-7031-08dd2be89c70" },
        { name: "Visiting", id: "1c80191e-c83d-4dc7-7032-08dd2be89c70" },
        { name: "Probation", id: "05a02740-7de5-4d44-7033-08dd2be89c70" },
        { name: "Internee", id: "c6cbf049-dbd4-4a2c-7034-08dd2be89c70" }
    ];


    const country = [
        { name: "Pakistan", id: "f491e4e9-cc0c-44fd-1d61-08dd2a5650f1" },
    ]

    const cities = [
        { name: "Karachi", id: "698eeb70-59af-404d-fa8f-08dd2a5657e9" },
    ]


    const categories = [
        { id: "7C91B6F4-C9B2-4B62-9609-08DD2931D111", name: "Recovery" },
        { id: "D0C08AB4-5067-4374-94CA-08DD2931D112", name: "Organization Management" },
        { id: "ABEF0D76-CF9F-47A9-8E5B-08DD2931D334", name: "Centre Management" },
        { id: "2E3D0A0B-EAF9-496E-9517-08DD2931D334", name: "Sales" },
        { id: "2F062F09-5D60-4BAF-8DE9-08DD2931D345", name: "Over Time Staff" },
        { id: "BDCFA9D5-E233-4525-AABF-08DD2931D432", name: "FSO Accounts & Admin" },
        { id: "D725AE68-7CB0-4455-B4C5-08DD2931D432", name: "NAVTTC" },
        { id: "F40ECDE4-7F2E-4011-A88E-08DD2931D444", name: "Coordinator" },
        { id: "CC546B08-DF0E-4B18-BFFB-08DD2931D542", name: "Admin" },
        { id: "11A5B053-CF92-47D0-B3AE-08DD2931D550", name: "Rider" },
        { id: "BDA0E240-8C1C-4F5F-97AB-08DD2931D555", name: "Manager" },
        { id: "74267D29-4079-44A5-B283-08DD2931D555", name: "Driver" },
        { id: "8C877ED8-5292-4875-B287-08DD2931D666", name: "Visiting" },
        { id: "9F49A0DB-73AC-4F3D-9B4B-08DD2931D676", name: "Marketing" },
        { id: "4BBD9DB8-CD55-4384-9335-08DD2931D775", name: "Trainer" },
        { id: "04E0AC55-374E-42F6-8E9F-08DD2931D777", name: "Admission" },
        { id: "63552D1E-2E9E-41C9-B548-08DD2931D876", name: "Academic Coordinator" },
        { id: "493D6633-F688-44B3-A80F-08DD2931D877", name: "Centre Accounts" },
        { id: "5E420AF4-7B5D-4606-9617-08DD2931D878", name: "HR" },
        { id: "BDA6B5A4-9BB0-497E-9A74-08DD2931D987", name: "Networking" },
        { id: "4625371E-B9DB-4744-94A6-08DD2931D988", name: "FSO Business" },
        { id: "1F67B445-2516-4850-9AE5-08DD2931D999", name: "Janitorial" },
        { id: "C506A240-BC67-4ECF-B8A5-08DD2931D999", name: "FSO Academics" },
        { id: "EBC54948-86BF-43ED-F10B-08DD2C996021", name: "Teaching" }
    ];






    const findClosestMatch = (arr, str) => {
        //match excat names
        const match = arr.find((item) => item.name == str);
        if (match) return match.id;
    };








    return (
        <div className="mt-5 ml-5 mr-5">
            <Importer
                defaultNoHeader={false}
                //false chunkSize={1000}
                //false progressBar={true}
                chunkSize={1000}
                dataHandler={async (rows) => {
                    // const uniqueRows = removeDuplicates(rows, "studentId");
                    // const processedRows = uniqueRows.map((obj) => ({
                    //   ...obj,
                    //   campusId: user.campusId,
                    //   instituteId: user.instituteId,
                    //   // password: "msg@123",
                    //   dob: null,
                    //   status: 1,
                    // }));
                    // console.log(processedRows);
                    // console.log(rows);






                    const workspaceId = "0fc2afd5-537a-43ee-125d-08dd2931d578";
                    const stationId = (station) => findClosestMatch(stations, station);
                    const companyId = (company) => findClosestMatch(companies, company);

                    const processedRows = rows.map((obj) => ({
                        workspaceId,
                        stationId: stationId(obj.Station),
                        companyId: companyId(obj.Company),
                        name: obj.Name,
                        email: obj.Email,
                        phone: obj.Phone,
                        password: obj.UserName,
                        UserName: obj.UserName,
                        roleId: "3f6da1ed-21ca-42f4-6f1e-08db8a88a893",
                        employee: {
                            workspaceId,
                            stationId: stationId(obj.Station),
                            companyId: companyId(obj.Company),
                            firstName: obj.Name?.split(" ")[0] || "",
                            lastName: obj.Name?.split(" ")[1] || "",
                            email: obj.Email,
                            machineId: obj.EmployeeCode,
                            contact: obj.Phone,
                            dataVisibility: 1,
                            cost: 0,
                            workType: 'fulltime',
                            empRoleId: findClosestMatch(roles, obj.Role),
                            shiftId: findClosestMatch(shifts, obj.EmployeeWorkShifts),
                            reportsToId: null,
                            designationId: findClosestMatch(designations, obj.Designation),
                            departmentId: findClosestMatch(departments, obj.Department),
                            type: obj.EmployeeType,
                            empStations: [{
                                workspaceId,
                                stationId: stationId(obj.Station),
                                companyId: companyId(obj.Company),
                            }],
                            employeeBankInformation: [{
                                workspaceId,
                                stationId: stationId(obj.Station),
                                companyId: companyId(obj.Company),
                                bankName: obj.Bank,
                                bankBranch: obj.BankBranch,
                                bankAccountNumber: obj.BankAccountNumber,
                                bankAccountTitle: obj.BankAccountTitle,
                            }],
                            employeeDocuments: [
                                {
                                    workspaceId,
                                    stationId: stationId(obj.Station),
                                    companyId: companyId(obj.Company),
                                    fileName: `cnic_${obj.UserName}.jpg`,
                                    filePath: `/Files/EmployeeDocuments/cnic_${obj.UserName}.jpg`,
                                    type: "img",
                                    documentType: "img",
                                    status: "string",
                                },
                                {
                                    workspaceId,
                                    stationId: stationId(obj.Station),
                                    companyId: companyId(obj.Company),
                                    fileName: `health_${obj.UserName}.jpg`,
                                    filePath: `/Files/EmployeeDocuments/health_${obj.UserName}.jpg`,
                                    type: "img",
                                    documentType: "img",
                                    status: "string",
                                },
                                {
                                    workspaceId,
                                    stationId: stationId(obj.Station),
                                    companyId: companyId(obj.Company),
                                    fileName: `empcard_${obj.UserName}.jpg`,
                                    filePath: `/Files/EmployeeDocuments/empcard_${obj.UserName}.jpg`,
                                    type: "img",
                                    documentType: "img",
                                    status: "string",
                                }
                            ],
                            employeeEmergencyContact: [{
                                workspaceId,
                                stationId: stationId(obj.Station),
                                companyId: companyId(obj.Company),
                                contactPerson1: obj.EmergencyContactPerson,
                                relationship1: obj.EmergencyContactRelationship,
                                contactNUmber1: obj.EmergencyContactNumber,
                                contactPerson2: obj.EmergencyContactPerson2,
                                relationship2: obj.EmergencyContactRelationship2,
                                contactNUmber2: obj.EmergencyContactNumber2,
                            }],
                            employeementInformation: [{
                                workspaceId,
                                stationId: stationId(obj.Station),
                                companyId: companyId(obj.Company),
                                company: obj.Company,
                                enployeeCode: obj.EmployeeCode,
                                station: obj.Station,
                                department: obj.Department,
                                yearsInService: 0,
                                confirmationDate: obj.ConfirmationDate,
                                dateOfJoining: obj.JoiningDate,
                                probabtionExpixryDate: obj.ProbationExpiryDate,
                                referenceChannel: obj.ReferenceChannel,
                                lastOrganizationServed: obj.LastOrganizationServed,
                                designationAtTimeOfJoining: obj.DesignationAtTimeOfJoining,
                                employeeTypeId: findClosestMatch(employeeTypes, obj.EmployeeType),
                                employeeGradesId: findClosestMatch(grades, obj.Grade),
                                employeeCategoriesId: findClosestMatch(categories, obj.EmployeeCategory),
                            }],
                            employeeOfficialContact: [{
                                workspaceId,
                                stationId: stationId(obj.Station),
                                companyId: companyId(obj.Company),
                                officialEmail: obj.OfficialEmail,
                                officialPhone: obj.OfficePhone,
                                officialMobileNumber: obj.OfficialMobileNo,
                                creditLimit: 0,
                            }],
                            employeePersonalContactInformation: [{
                                workspaceId,
                                stationId: stationId(obj.Station),
                                companyId: companyId(obj.Company),
                                phoneNumber: obj.Phone,
                                mobileNumber1: obj.MobileNumber,
                                mobileNumber2: obj.MobileNumber2,
                                whatsappNumber: obj.WhatsAppNo,
                                emailAddress: obj.Email,
                                presentAddress: obj.PresentAddress,
                                country: findClosestMatch(country, obj.Country),
                                city: findClosestMatch(cities, obj.City),
                                permanentAddress: obj.PermanentAddress,
                            }],
                            employeePersonalInformation: [{
                                workspaceId,
                                stationId: stationId(obj.Station),
                                companyId: companyId(obj.Company),
                                fatherName: obj.FatherName,
                                cnic: obj.CNIC,
                                gender: obj.Gender,
                                address: obj.PresentAddress,
                                dob: obj.DateOfBirth,
                                cnicExpiry: obj.CNICExpiryDate,
                                matiralStatus: obj.MaritalStatus,
                                nationality: obj.National,
                                religion: obj.Religion,
                                bloodGroup: obj.BloodGroup,
                                lastQualification: obj.LastQualification,
                                passportNUmber: obj.PassportNumber,
                                drivingLIcenseNumber: obj.DrivingLicenseNumber,
                            }],
                        },
                    }));




                    console.log(processedRows);



                    await axios.post("https://api.osquare.live/api/User/Import", processedRows, {
                        headers: {
                            Authorization: `Bearer eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTUxMiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiNjE0NzM5NTYtNmY3Ni00YzNjLTMwOWQtMDhkZDI5MzFkNjY0IiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiZW1wbG95ZWUiLCJJZCI6ImMzZTNlNDY5LWI0NzgtNGE4Yi0zZGMzLTA4ZGQyOTMxZDYyNSIsIkVtYWlsIjoiaW5mb0BhcHRlY2gtZWR1Y2F0aW9uLmNvbS5wayIsIldvcmtzcGFjZUlkIjoiMGZjMmFmZDUtNTM3YS00M2VlLTEyNWQtMDhkZDI5MzFkNTc4IiwiV29ya3NwYWNlIjoiQ29sdW1iaWEgSW5mb3JtYXRpb24gVGVjaG5vbG9naWVzIFB2dCBMdGQuIiwiQ29tcGFueUlkIjoiIiwiQ29tcGFueSI6IiIsIlN0YXRpb25JZCI6IiIsIlN0YXRpb24iOiIiLCJFbXBsb3llZUlkIjoiNjE0NzM5NTYtNmY3Ni00YzNjLTMwOWQtMDhkZDI5MzFkNjY0IiwiRW1wUm9sZUlkIjoiNGMzNDZmNTgtZjg5MC00NDEzLTA4MGMtMDhkZDI5MzFkNWI0IiwiRW1wUm9sZSI6IndvcmtzcGFjZS1hZG1pbiIsImV4cCI6MTczNjA2NTQ3N30.GYsH0tPCKUvmmttMdnZRHqe-5draTcnS8GaCYVNZrLPxvYDWuUFomqT1Dy9DsT6-FlMAV1hSAVXMOoy1wbgN4w`
                        }
                    });
                }}
                onComplete={({ file, preview, fields, columnFields }) => {
                    // setOpen(false);
                    console.log("HEY")
                }}
                restartable={false}
            >
                <ImporterField name="EmployeeCode" label="EmployeeCode" />
                <ImporterField name="UserName" label="UserName" />
                <ImporterField name="Name" label="Name" />
                <ImporterField name="FatherName" label="FatherName" />
                <ImporterField name="Email" label="Email" />
                <ImporterField name="Gender" label="Gender" />
                <ImporterField name="IsActive" label="IsActive" />
                <ImporterField name="Phone" label="Phone" />
                <ImporterField name="OfficePhone" label="OfficePhone" />
                <ImporterField name="MobileNumber" label="MobileNumber" />
                <ImporterField name="MobileNumber2" label="MobileNumber2" />
                <ImporterField name="WhatsAppNo" label="WhatsAppNo" />
                <ImporterField name="OfficialMobileNo" label="OfficialMobileNo" />
                <ImporterField name="OfficialEmail" label="OfficialEmail" />
                <ImporterField name="Company" label="Company" />
                <ImporterField name="Station" label="Station" />
                <ImporterField name="Department" label="Department" />
                <ImporterField name="Designation" label="Designation" />
                <ImporterField name="EmployeeCategory" label="EmployeeCategory" />
                <ImporterField name="EmployeeType" label="EmployeeType" />
                <ImporterField name="EmployeeWorkShifts" label="EmployeeWorkShifts" />
                <ImporterField name="ReportTo" label="ReportTo" />
                <ImporterField name="Role" label="Role" />
                <ImporterField name="Country" label="Country" />
                <ImporterField name="City" label="City" />
                <ImporterField name="PresentAddress" label="PresentAddress" />
                <ImporterField name="PermanentAddress" label="PermanentAddress" />
                <ImporterField name="CNIC" label="CNIC" />
                <ImporterField name="CNICExpiryDate" label="CNICExpiryDate" />
                <ImporterField name="DateOfBirth" label="DateOfBirth" />
                <ImporterField name="Nationality" label="Nationality" />
                <ImporterField name="BloodGroup" label="BloodGroup" />
                <ImporterField name="MaritalStatus" label="MaritalStatus" />
                <ImporterField name="Religion" label="Religion" />
                <ImporterField name="PassportNumber" label="PassportNumber" />
                <ImporterField name="DrivingLicenseNumber" label="DrivingLicenseNumber" />
                <ImporterField name="EmergencyContactPerson" label="EmergencyContactPerson" />
                <ImporterField name="EmergencyContactRelationship" label="EmergencyContactRelationship" />
                <ImporterField name="EmergencyContactNumber" label="EmergencyContactNumber" />
                <ImporterField name="EmergencyContactPerson2" label="EmergencyContactPerson2" />
                <ImporterField name="EmergencyContactRelationship2" label="EmergencyContactRelationship2" />
                <ImporterField name="EmergencyContactNumber2" label="EmergencyContactNumber2" />
                <ImporterField name="Salary" label="Salary" />
                <ImporterField name="BasicSalary" label="BasicSalary" />
                <ImporterField name="HouseAllowance" label="HouseAllowance" />
                <ImporterField name="ConveyanceAllowance" label="ConveyanceAllowance" />
                <ImporterField name="LateAllowedInMinute" label="LateAllowedInMinute" />
                <ImporterField name="OverTimeAllowed" label="OverTimeAllowed" />
                <ImporterField name="LateDeduction" label="LateDeduction" />
                <ImporterField name="AttendanceAllowance" label="AttendanceAllowance" />
                <ImporterField name="FixedAllowance" label="FixedAllowance" />
                <ImporterField name="Grade" label="Grade" />
                <ImporterField name="CreditLimit" label="CreditLimit" />
                <ImporterField name="Bank" label="Bank" />
                <ImporterField name="BankBranch" label="BankBranch" />
                <ImporterField name="BankAccountNumber" label="BankAccountNumber" />
                <ImporterField name="BankAccountTitle" label="BankAccountTitle" />
                <ImporterField name="ConfirmationDate" label="ConfirmationDate" />

                <ImporterField name="JoiningDate" label="JoiningDate" />
                <ImporterField name="ProbationExpiryDate" label="ProbationExpiryDate" />
                <ImporterField name="ExitDate" label="ExitDate" />
                <ImporterField name="ReferenceChannel" label="ReferenceChannel" />
                <ImporterField name="LastOrganizationServed" label="LastOrganizationServed" />
                <ImporterField name="DesignationAtTimeOfJoining" label="DesignationAtTimeOfJoining" />
                <ImporterField name="LastQualification" label="LastQualification" />


            </Importer>
        </div>
    );
};

export default ImportEMP;
