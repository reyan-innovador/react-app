import React, { useEffect } from "react";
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
import { use } from "react";


const IMPQUATA = ({ open, setOpen, setData }) => {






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

    const leaveTypes = [
        {
            "name": "Casual Leave",
            "totalAllowed": 10,
            "mustApplyBefore": false,
            "applyWithin": 3,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 2,
            "status": 1,
            "id": "5a0af884-4c48-4be9-b31e-08dd3c64bff1",
            "createdBy": "6a2406a1-4486-4104-ce95-08dbd4b6e92b",
            "createdDate": "2025-01-24T02:49:17.113",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0946d9a3-57f8-4989-e335-08dd19d991da",
            "stationId": "43eadf23-a61a-45f1-f6c1-08dd19d663c4",
            "companyId": "2fb08c32-2740-45eb-687a-08dd19d67004"
        },
        {
            "name": "Medical Leave",
            "totalAllowed": 10,
            "mustApplyBefore": false,
            "applyWithin": 100,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 10,
            "status": 1,
            "id": "07684c64-bdc6-4ffc-b31f-08dd3c64bff1",
            "createdBy": "6a2406a1-4486-4104-ce95-08dbd4b6e92b",
            "createdDate": "2025-01-24T02:49:36.057",
            "updatedBy": "6a2406a1-4486-4104-ce95-08dbd4b6e92b",
            "updateDate": "2025-01-24T03:46:59.567",
            "active": "Y",
            "workspaceId": "0946d9a3-57f8-4989-e335-08dd19d991da",
            "stationId": "43eadf23-a61a-45f1-f6c1-08dd19d663c4",
            "companyId": "2fb08c32-2740-45eb-687a-08dd19d67004"
        },
        {
            "name": "Annual Leave",
            "totalAllowed": 7,
            "mustApplyBefore": true,
            "applyWithin": 7,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 10,
            "status": 1,
            "id": "05ecc78d-7b96-4ce8-b320-08dd3c64bff1",
            "createdBy": "6a2406a1-4486-4104-ce95-08dbd4b6e92b",
            "createdDate": "2025-01-24T02:50:15.56",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0946d9a3-57f8-4989-e335-08dd19d991da",
            "stationId": "43eadf23-a61a-45f1-f6c1-08dd19d663c4",
            "companyId": "2fb08c32-2740-45eb-687a-08dd19d67004"
        },
        {
            "name": "Saturday Off",
            "totalAllowed": 24,
            "mustApplyBefore": false,
            "applyWithin": 40,
            "requireAttachment": false,
            "approvalLevels": 1,
            "maxAllowedInMonth": 2,
            "status": 1,
            "id": "f3dbf276-5fc0-4157-b321-08dd3c64bff1",
            "createdBy": "6a2406a1-4486-4104-ce95-08dbd4b6e92b",
            "createdDate": "2025-01-24T02:51:03.123",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0946d9a3-57f8-4989-e335-08dd19d991da",
            "stationId": "43eadf23-a61a-45f1-f6c1-08dd19d663c4",
            "companyId": "2fb08c32-2740-45eb-687a-08dd19d67004"
        },
        {
            "name": "Casual",
            "totalAllowed": 8,
            "mustApplyBefore": true,
            "applyWithin": 0,
            "requireAttachment": false,
            "approvalLevels": 2,
            "maxAllowedInMonth": 8,
            "status": 1,
            "id": "3a216ed7-99a1-4c90-e1f3-08dd3ebfae3f",
            "createdBy": "501934f4-0f9c-45fd-d4d1-08dd3eb9082c",
            "createdDate": "2025-01-27T15:45:13.953",
            "updatedBy": "501934f4-0f9c-45fd-d4d1-08dd3eb9082c",
            "updateDate": "2025-02-04T16:10:16.457",
            "active": "Y",
            "workspaceId": "10f24e69-f534-4409-92e0-08dd3eb906a4",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Medical",
            "totalAllowed": 12,
            "mustApplyBefore": true,
            "applyWithin": 0,
            "requireAttachment": true,
            "approvalLevels": 1,
            "maxAllowedInMonth": 12,
            "status": 1,
            "id": "1230f69a-5141-4a23-e1f4-08dd3ebfae3f",
            "createdBy": "501934f4-0f9c-45fd-d4d1-08dd3eb9082c",
            "createdDate": "2025-01-27T15:45:42.917",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "10f24e69-f534-4409-92e0-08dd3eb906a4",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Demo",
            "totalAllowed": 7,
            "mustApplyBefore": false,
            "applyWithin": 1,
            "requireAttachment": false,
            "approvalLevels": 0,
            "maxAllowedInMonth": 4,
            "status": 1,
            "id": "33231d71-13e3-43df-495a-08dd41eecdfc",
            "createdBy": "501934f4-0f9c-45fd-d4d1-08dd3eb9082c",
            "createdDate": "2025-01-31T17:00:07.033",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "10f24e69-f534-4409-92e0-08dd3eb906a4",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Official Leaves",
            "totalAllowed": 20,
            "mustApplyBefore": true,
            "applyWithin": 30,
            "requireAttachment": false,
            "approvalLevels": 1,
            "maxAllowedInMonth": 10,
            "status": 1,
            "id": "0d6455d4-087d-4aa7-8487-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:50:59.003",
            "updatedBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "updateDate": "2025-02-12T17:52:22.3",
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Casual Leaves",
            "totalAllowed": 10,
            "mustApplyBefore": true,
            "applyWithin": 3,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 2,
            "status": 1,
            "id": "e6ce6825-0f97-4180-8488-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:51:23.16",
            "updatedBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "updateDate": "2025-02-12T17:52:18.26",
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Medical Leave (Unpaid unless Approved )",
            "totalAllowed": 10,
            "mustApplyBefore": true,
            "applyWithin": 16,
            "requireAttachment": true,
            "approvalLevels": 3,
            "maxAllowedInMonth": 10,
            "status": 1,
            "id": "d36e3721-f8c2-4140-8489-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:52:03.403",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Annual Leaves",
            "totalAllowed": 7,
            "mustApplyBefore": false,
            "applyWithin": 15,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 15,
            "status": 1,
            "id": "acc321bd-0266-4112-848a-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:52:49.14",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Special Leave",
            "totalAllowed": 3,
            "mustApplyBefore": true,
            "applyWithin": 30,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 3,
            "status": 1,
            "id": "bf5a41be-7802-4702-848b-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:53:14.48",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Saturday Off",
            "totalAllowed": 24,
            "mustApplyBefore": false,
            "applyWithin": 30,
            "requireAttachment": false,
            "approvalLevels": 1,
            "maxAllowedInMonth": 2,
            "status": 1,
            "id": "802dccdd-443f-4ec7-848c-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:53:34.96",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Official Visit",
            "totalAllowed": 40,
            "mustApplyBefore": false,
            "applyWithin": 40,
            "requireAttachment": false,
            "approvalLevels": 1,
            "maxAllowedInMonth": 15,
            "status": 1,
            "id": "0240e2c9-4dc5-4bd4-848d-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:54:03.013",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Compensation Leave",
            "totalAllowed": 12,
            "mustApplyBefore": true,
            "applyWithin": 30,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 5,
            "status": 1,
            "id": "471e5c94-6493-411a-848e-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:54:22.463",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Unpaid Leave",
            "totalAllowed": 20,
            "mustApplyBefore": false,
            "applyWithin": 3,
            "requireAttachment": false,
            "approvalLevels": 1,
            "maxAllowedInMonth": 20,
            "status": 1,
            "id": "88921a5f-8ef4-4aff-848f-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:54:50.217",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Work From Home - (Unpaid Unless Approved)",
            "totalAllowed": 20,
            "mustApplyBefore": false,
            "applyWithin": 30,
            "requireAttachment": false,
            "approvalLevels": 1,
            "maxAllowedInMonth": 20,
            "status": 1,
            "id": "9df09937-8d64-43d5-8490-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:55:13.767",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Casual Leave - NAVTTC Faculty",
            "totalAllowed": 24,
            "mustApplyBefore": false,
            "applyWithin": 10,
            "requireAttachment": false,
            "approvalLevels": 4,
            "maxAllowedInMonth": 2,
            "status": 1,
            "id": "be58287e-f312-4d4f-8491-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:55:36.09",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Casual Leave - Fixed Visiting",
            "totalAllowed": 12,
            "mustApplyBefore": true,
            "applyWithin": 30,
            "requireAttachment": false,
            "approvalLevels": 0,
            "maxAllowedInMonth": 1,
            "status": 1,
            "id": "35c5e589-27b4-494e-8492-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:56:07.527",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Official Umrah Leave",
            "totalAllowed": 14,
            "mustApplyBefore": true,
            "applyWithin": 60,
            "requireAttachment": true,
            "approvalLevels": 30,
            "maxAllowedInMonth": 14,
            "status": 1,
            "id": "df4203d1-2a7e-4d34-8493-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:56:34.973",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Haj Leave",
            "totalAllowed": 30,
            "mustApplyBefore": true,
            "applyWithin": 0,
            "requireAttachment": true,
            "approvalLevels": 3,
            "maxAllowedInMonth": 30,
            "status": 1,
            "id": "a6ca8581-49f1-4751-8494-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:57:07.637",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Maternity Leave",
            "totalAllowed": 30,
            "mustApplyBefore": false,
            "applyWithin": 7,
            "requireAttachment": true,
            "approvalLevels": 3,
            "maxAllowedInMonth": 30,
            "status": 1,
            "id": "91d19497-b5e8-4383-8495-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:57:37.13",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "MSG CL",
            "totalAllowed": 10,
            "mustApplyBefore": false,
            "applyWithin": 3,
            "requireAttachment": false,
            "approvalLevels": 4,
            "maxAllowedInMonth": 2,
            "status": 1,
            "id": "390a081e-ca48-49fe-8496-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:57:56.183",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Casual Leave - Navttc",
            "totalAllowed": 2,
            "mustApplyBefore": false,
            "applyWithin": 40,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 2,
            "status": 1,
            "id": "38835b82-c54b-43af-8497-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:58:15.427",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Birthday Leave",
            "totalAllowed": 1,
            "mustApplyBefore": false,
            "applyWithin": 3,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 3,
            "status": 1,
            "id": "27b95f4b-ced1-4ffb-8498-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:58:32.477",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Casual Leave - Office Boys",
            "totalAllowed": 10,
            "mustApplyBefore": false,
            "applyWithin": 3,
            "requireAttachment": false,
            "approvalLevels": 3,
            "maxAllowedInMonth": 1,
            "status": 1,
            "id": "4d60dd30-3e19-4e3d-8499-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:58:53.213",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        },
        {
            "name": "Umrah Leave ( Private )",
            "totalAllowed": 10,
            "mustApplyBefore": false,
            "applyWithin": 15,
            "requireAttachment": true,
            "approvalLevels": 3,
            "maxAllowedInMonth": 10,
            "status": 1,
            "id": "afd01e49-7041-4b58-849a-08dd4b63e60e",
            "createdBy": "61473956-6f76-4c3c-309d-08dd2931d664",
            "createdDate": "2025-02-12T17:59:11.543",
            "updatedBy": null,
            "updateDate": null,
            "active": "Y",
            "workspaceId": "0fc2afd5-537a-43ee-125d-08dd2931d578",
            "stationId": null,
            "companyId": null
        }
    ]












    const findClosestMatch = (arr, str) => {
        //match excat names
        const match = arr.find((item) => item.name == str);
        if (match) return match.id;
    };

    const findClosestCampus = (arr, str) => {
        //match excat names
        const match = arr.find((item) => item.username == str);
        if (match) return match.stationId;
    };

    const findClosestCompany = (arr, str) => {
        //match excat names
        const match = arr.find((item) => item.username == str);
        if (match) return match.companyId;
    };

    const findClosestWorkSpace = (arr, str) => {
        //match excat names
        const match = arr.find((item) => item.username == str);
        if (match) return match.workspaceId;
    };

    //fetch all users and store in useState
    const [users, setUsers] = useState([]);
    const [forCampus, setForCampus] = useState([]);
    useEffect(() => {
        Axios.get("https://api.osquare.solutions/api/LeaveType/GetAll",
            {
                headers: {
                    Authorization: `Bearer eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTUxMiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiNjE0NzM5NTYtNmY3Ni00YzNjLTMwOWQtMDhkZDI5MzFkNjY0IiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiZW1wbG95ZWUiLCJJZCI6ImMzZTNlNDY5LWI0NzgtNGE4Yi0zZGMzLTA4ZGQyOTMxZDYyNSIsIkVtYWlsIjoiaW5mb0BhcHRlY2gtZWR1Y2F0aW9uLmNvbS5wayIsIlVzZXJuYW1lIjoiIiwiV29ya3NwYWNlSWQiOiIwZmMyYWZkNS01MzdhLTQzZWUtMTI1ZC0wOGRkMjkzMWQ1NzgiLCJXb3Jrc3BhY2UiOiJDb2x1bWJpYSBJbmZvcm1hdGlvbiBUZWNobm9sb2dpZXMgUHZ0IEx0ZC4iLCJDb21wYW55SWQiOiIiLCJDb21wYW55IjoiIiwiU3RhdGlvbklkIjoiIiwiU3RhdGlvbiI6IiIsIkVtcGxveWVlSWQiOiI2MTQ3Mzk1Ni02Zjc2LTRjM2MtMzA5ZC0wOGRkMjkzMWQ2NjQiLCJFbXBSb2xlSWQiOiI0YzM0NmY1OC1mODkwLTQ0MTMtMDgwYy0wOGRkMjkzMWQ1YjQiLCJFbXBSb2xlIjoid29ya3NwYWNlLWFkbWluIiwiZXhwIjoxNzM5NDUzNzE2fQ.xa-vtNlVraFYjAOa9EBHX-qYCfMcw-JNRCKjKyj9PBQG5Qf0HeECjBFKakMR_yMzJma01JZQvOuWl40zWWKEBQ`
                }
            }
        ).then((res) => {
            setUsers(res.data);
            console.log(res.data);
        });
    }, []);


    useEffect(() => {
        Axios.get("https://api.osquare.solutions/api/User/GetAll",
            {
                headers: {
                    Authorization: `Bearer eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTUxMiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiNjE0NzM5NTYtNmY3Ni00YzNjLTMwOWQtMDhkZDI5MzFkNjY0IiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiZW1wbG95ZWUiLCJJZCI6ImMzZTNlNDY5LWI0NzgtNGE4Yi0zZGMzLTA4ZGQyOTMxZDYyNSIsIkVtYWlsIjoiaW5mb0BhcHRlY2gtZWR1Y2F0aW9uLmNvbS5wayIsIlVzZXJuYW1lIjoiIiwiV29ya3NwYWNlSWQiOiIwZmMyYWZkNS01MzdhLTQzZWUtMTI1ZC0wOGRkMjkzMWQ1NzgiLCJXb3Jrc3BhY2UiOiJDb2x1bWJpYSBJbmZvcm1hdGlvbiBUZWNobm9sb2dpZXMgUHZ0IEx0ZC4iLCJDb21wYW55SWQiOiIiLCJDb21wYW55IjoiIiwiU3RhdGlvbklkIjoiIiwiU3RhdGlvbiI6IiIsIkVtcGxveWVlSWQiOiI2MTQ3Mzk1Ni02Zjc2LTRjM2MtMzA5ZC0wOGRkMjkzMWQ2NjQiLCJFbXBSb2xlSWQiOiI0YzM0NmY1OC1mODkwLTQ0MTMtMDgwYy0wOGRkMjkzMWQ1YjQiLCJFbXBSb2xlIjoid29ya3NwYWNlLWFkbWluIiwiZXhwIjoxNzM5NDUzNzE2fQ.xa-vtNlVraFYjAOa9EBHX-qYCfMcw-JNRCKjKyj9PBQG5Qf0HeECjBFKakMR_yMzJma01JZQvOuWl40zWWKEBQ`
                }
            }
        ).then((res) => {
            setForCampus(res.data);
            // console.log(res.data,"forCampus");
        });
    }, []);


    const findUsername = (arr, str) => {
        //match excat names
        // console.log(arr);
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
                        workspaceId: findClosestWorkSpace(forCampus, obj.username),
                        stationId: findClosestCampus(forCampus, obj.username),
                        companyId: findClosestCompany(forCampus, obj.username),
                        username: obj.username,
                        year: obj.year,
                        leaveTypeId: findUsername(leaveTypes, obj.leaveTypeId),
                        totalAllowed: parseFloat(obj.totalAllowed),
                        totalUsed: parseFloat(obj.totalUsed),
                    }));




                    console.log(processedRows);



                    await axios.post("https://api.osquare.solutions/api/Quota/AddRange", processedRows, {
                        headers: {
                            Authorization: `Bearer eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTUxMiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiNjE0NzM5NTYtNmY3Ni00YzNjLTMwOWQtMDhkZDI5MzFkNjY0IiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiZW1wbG95ZWUiLCJJZCI6ImMzZTNlNDY5LWI0NzgtNGE4Yi0zZGMzLTA4ZGQyOTMxZDYyNSIsIkVtYWlsIjoiaW5mb0BhcHRlY2gtZWR1Y2F0aW9uLmNvbS5wayIsIlVzZXJuYW1lIjoiIiwiV29ya3NwYWNlSWQiOiIwZmMyYWZkNS01MzdhLTQzZWUtMTI1ZC0wOGRkMjkzMWQ1NzgiLCJXb3Jrc3BhY2UiOiJDb2x1bWJpYSBJbmZvcm1hdGlvbiBUZWNobm9sb2dpZXMgUHZ0IEx0ZC4iLCJDb21wYW55SWQiOiIiLCJDb21wYW55IjoiIiwiU3RhdGlvbklkIjoiIiwiU3RhdGlvbiI6IiIsIkVtcGxveWVlSWQiOiI2MTQ3Mzk1Ni02Zjc2LTRjM2MtMzA5ZC0wOGRkMjkzMWQ2NjQiLCJFbXBSb2xlSWQiOiI0YzM0NmY1OC1mODkwLTQ0MTMtMDgwYy0wOGRkMjkzMWQ1YjQiLCJFbXBSb2xlIjoid29ya3NwYWNlLWFkbWluIiwiZXhwIjoxNzM5NDUzNzE2fQ.xa-vtNlVraFYjAOa9EBHX-qYCfMcw-JNRCKjKyj9PBQG5Qf0HeECjBFKakMR_yMzJma01JZQvOuWl40zWWKEBQ`
                        }
                    });
                }}
                onComplete={({ file, preview, fields, columnFields }) => {
                    // setOpen(false);
                    console.log("HEY")
                }}
                restartable={false}
            >
                <ImporterField name="year" label="year" />
                <ImporterField name="username" label="username" />
                <ImporterField name="leaveTypeId" label="leaveTypeId" />
                <ImporterField name="totalAllowed" label="totalAllowed" />
                <ImporterField name="totalUsed" label="totalUsed" />



            </Importer>
        </div>
    );
}

export default IMPQUATA