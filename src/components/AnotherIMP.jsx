// import React, { useState } from "react";
// import Papa from "papaparse"; // For parsing CSV files
// import axios from "axios";

// const CsvUploader = () => {
//   const [data, setData] = useState([]);
//   const [processedData, setProcessedData] = useState([]);

//   const processStudentData = (parsedData) => {
//     const result = [];

//     parsedData.forEach((row) => {
//       const [StudentId, Name, Campus, Class, Section, Qurtile, ClassPosition, comment1, comment2] = row;



//       const subjectData = {
//         studentsId: StudentId,
//         campusId: Campus,
//         classId: Class,
//         sectionId: Section,
//         comment2: comment2,
//         comment1: comment1,
//         classPosition: ClassPosition,
//         quartile: Qurtile,
//         academicSessionId: 'a637fefb-9b74-4ed5-00ba-08dca4c6f983',
//         gradebookId: "409D01EF-74FD-4E1D-BBEF-08DAC3D1ACAE",
//         term: "term1",
//       };

//       result.push(subjectData);
//       setProcessedData(result);

//       // Only push if there are valid marks

//     });

//     return result;
//   };

//   let token = 'eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTUxMiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiYjA1NWE1NTQtMjA0NC00NzAxLTk4MjgtMDhkYmIyZGI1MGEzIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiYWRtaW4iLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9hbm9ueW1vdXMiOiIiLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9hdXRob3JpemF0aW9uZGVjaXNpb24iOiIiLCJleHAiOjE3MzgxNTE5MDd9.E0ArCJQj2Oy8AQzOvElUmfa_3LnUy3adGITIVFtsTXiZOEkyxrZyGhKjxfuPc7tJeDq7pIwvk_SwouNAC04jpA'
//   const handleFileAPI = () => {
//     console.log(processedData, "WORK");
//     //now hit api in loop and it should be hit after every response of previous api
//     processedData.map((data) => {
//       axios.post('https://bvhs-backend.ischool.pk/api/GradebookComment/Addss', data, {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       })
//         .then((response) => {
//           console.log(response);
//         })
//         .catch((error) => {
//           console.log(error);
//         });
//     });

//   }


//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];

//     if (file) {
//       Papa.parse(file, {
//         header: false, // Disable header rows detection
//         skipEmptyLines: true,
//         complete: (results) => {
//           // Skip the first two header rows
//           const rowData = results.data.slice(2); // Remove the first two rows
//           const processedData = processStudentData(rowData);
//           setData(processedData);
//           console.log(processedData)
//         }
//       });
//     }
//   };

//   return (
//     <div className="csv-uploader">
//       <h1>CSV Uploader</h1>
//       <input type="file" accept=".csv" onChange={handleFileUpload} />
//       <h2>Uploaded Data</h2>
//       <button onClick={() => handleFileAPI()}>Upload</button>
//       <pre>{JSON.stringify(data, null, 2)}</pre>
//     </div>
//   );
// };

// export default CsvUploader;



import React, { useState } from "react";
import Papa from "papaparse"; // For parsing CSV files
import axios from "axios";

const CsvUploader = () => {
  const [data, setData] = useState([]);
  const [processedData, setProcessedData] = useState([]);

  const processStudentData = (parsedData) => {
    const result = [];

    // Handle multi-row headers
    const firstHeaderRow = parsedData[0]; // First row
    const secondHeaderRow = parsedData[1]; // Second row

    // Combine the two header rows into a single meaningful header row
    const headers = firstHeaderRow.map((header, index) => {
      if (secondHeaderRow[index] && secondHeaderRow[index] !== "") {
        return secondHeaderRow[index]; // Use the second row if it has a value
      }
      return header; // Otherwise, use the first row
    });

    // The remaining rows are the actual data (skip the first two rows)
    const studentData = parsedData.slice(2);

    // Define a mapping of subjects to their subjectIds (you can fetch this dynamically if needed)
    const subjectIdMap = {
      Computer: "CD07E586-FCF4-4585-6E82-08DCBAB780F8",
      English: "5989A8A8-D890-4179-ACD9-8ECB723B5A6B",
      PakHistory: "18FDCBC2-166E-4FE3-AF19-9D86EBE8A8F6",
      EnglishLanguage: "5CBB6EA5-C44B-4FC1-BDA8-DB9434ADEAEF",
      Islamiyat: "B68E99C5-6EA4-41EA-A5ED-7310F5448F5F",
      Maths: "4C1A10A7-2338-4671-9D7D-9B516A643DD4",
      Physics: "58A8CC9F-98A3-45BD-922A-8D58C592F804",
      PakGeography: "90711057-1FF6-40A4-AB8C-A00AE434637F",
      Urdu: "2B61963B-7C0E-43B6-983F-B6E1182A58F3",
      Chemistry: "5172761F-FEFD-4A4B-A4B4-CB4A9D7F7EC4",
      Biology: "4EA9D07D-A732-43D4-B13C-8ED461AA101C",
      
    };



    // CD07E586-FCF4-4585-6E82-08DCBAB780F8	Computer Science--
    // B68E99C5-6EA4-41EA-A5ED-7310F5448F5F	Islamiyat--
    // 58A8CC9F-98A3-45BD-922A-8D58C592F804	Physics (Class IX Venus)--
    // 5989A8A8-D890-4179-ACD9-8ECB723B5A6B	English Literature --
    // 4EA9D07D-A732-43D4-B13C-8ED461AA101C	Biology--
    // 4C1A10A7-2338-4671-9D7D-9B516A643DD4	Maths--
    // 18FDCBC2-166E-4FE3-AF19-9D86EBE8A8F6	Pak.History--
    // 90711057-1FF6-40A4-AB8C-A00AE434637F	Pak. Geography--
    // 2B61963B-7C0E-43B6-983F-B6E1182A58F3	Urdu (Class IX Venus)--
    // 5172761F-FEFD-4A4B-A4B4-CB4A9D7F7EC4	Chemistry--
    // 5CBB6EA5-C44B-4FC1-BDA8-DB9434ADEAEF	English Language 

    // Find all subjects by detecting prefixes in headers
    const subjects = new Set();
    headers.forEach((header) => {
      if (header && header.includes("_")) {
        const subject = header.split("_")[0]; // e.g., Art_TermMarks -> Art
        if (subject && subjectIdMap[subject]) { // Only include subjects that have a subjectId
          subjects.add(subject);
        }
      }
    });

    // Process each student row
    studentData.forEach((row) => {
      // Common student fields
      const admissionNo = row[headers.indexOf("AdmissionNo")];
      const firstName = row[headers.indexOf("Name")]?.split(" ")[0] || "";
      const lastName = row[headers.indexOf("Name")]?.split(" ").slice(1).join(" ") || "(Demo)";
      const classId = row[headers.indexOf("Class")];
      const section = row[headers.indexOf("Section")];
      const comment1 = row[headers.indexOf("Comment1")];
      const comment2 = row[headers.indexOf("Comment2")];
      const quartile = row[headers.indexOf("Qurtile")];
      const classPosition = row[headers.indexOf("ClassPosition")];
      const YearAverage = row[headers.indexOf("YearAverage")];

      // Process each subject for this student
      subjects.forEach((subject) => {
        const subjectData = {
          term: 'term1',
          academicSessionId: 'a637fefb-9b74-4ed5-00ba-08dca4c6f983',
          termMarks: row[headers.indexOf(`${subject}_TermMarks`)] || "0",
          teachersRemarks: row[headers.indexOf(`${subject}_SubjectComments`)] || "",
          midTermExam: row[headers.indexOf(`${subject}_MidTermMarks`)] || "0",
          studentsId: admissionNo,
          firstName: firstName,
          lastName: lastName,
          attributeAndEffort: row[headers.indexOf(`${subject}_AttitudeAndEffort`)] || "",
          classId: classId, // Static as per your example
          sectionId: section, // Static
          campusId: "e73410d8-c608-4337-c91c-08db2a90f468", // Static
          subjectId: subjectIdMap[subject] || "", // Dynamically assign subjectId
          termMarksTotal: row[headers.indexOf(`${subject}_TermMarksTotal`)] || "0",
          midTermExamTotal: row[headers.indexOf(`${subject}_MidTermMarksTotal`)] || "0",
          gradeBookId: "409d01ef-74fd-4e1d-bbef-08dac3d1acae",
          tw1: 0,
          tw1Total:0,
          tw1Month: 0,
          tw2: 0,
        };
        result.push(subjectData);
      });
    });

    setProcessedData(result);
    return result;
  };

  const token =
    "eyJhbGciOiJodHRwOi8vd3d3LnczLm9yZy8yMDAxLzA0L3htbGRzaWctbW9yZSNobWFjLXNoYTUxMiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoiYjA1NWE1NTQtMjA0NC00NzAxLTk4MjgtMDhkYmIyZGI1MGEzIiwiaHR0cDovL3NjaGVtYXMubWljcm9zb2Z0LmNvbS93cy8yMDA4LzA2L2lkZW50aXR5L2NsYWltcy9yb2xlIjoiYWRtaW4iLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9hbm9ueW1vdXMiOiIiLCJudHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9hdXRob3JpemF0aW9uZGVjaXNpb24iOiIiLCJleHAiOjE3MzgxNTE5MDd9.E0ArCJQj2Oy8AQzOvElUmfa_3LnUy3adGITIVFtsTXiZOEkyxrZyGhKjxfuPc7tJeDq7pIwvk_SwouNAC04jpA";

  const handleFileAPI = async () => {
    for (const student of processedData) {
      try {
        const response = await axios.post(
          "https://bvhs-backend.ischool.pk/api/GradebookComment/Addss",
          student,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        console.log("Success:", response.data);
      } catch (error) {
        console.error("Error:", error);
      }
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      Papa.parse(file, {
        header: false, // Treat the CSV as raw data
        skipEmptyLines: true,
        complete: (results) => {
          const rowData = results.data;
          const processedData = processStudentData(rowData);
          setData(processedData);
          console.log(processedData);
        },
      });
    }
  };

  return (
    <div className="csv-uploader">
      <h1>CSV Uploader</h1>
      <input type="file" accept=".csv" onChange={handleFileUpload} />
      <h2>Uploaded Data</h2>
      <button onClick={handleFileAPI}>Upload</button>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default CsvUploader;