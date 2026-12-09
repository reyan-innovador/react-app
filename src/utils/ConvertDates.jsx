import moment from "moment";
import React from "react";
const ConvertDates = (dateString) => {
  const formats = [
    "YYYY-MM-DD",
    "M/D/YYYY",
    "MM/DD/YYYY",
    "YYYYMMDD",
    "MM-DD-YYYY",
    "M-D-YYYY",
    "DD-MM-YYYY",
    "DD/MM/YYYY",
  ];

  for (const format of formats) {
    const parsedDate = moment.utc(dateString, format, true);

    if (parsedDate.isValid()) {
      // If parsing is successful, return the date in "YYYY-MM-DD" format
      const formattedDate = parsedDate.format("YYYY-MM-DD");

      // Return the ISO string of the formatted date
      return moment.utc(formattedDate).toISOString().replace(/[zZ]/g, "");
    }
  }

  throw new Error(`Unable to parse the date string: ${dateString}`);
};

export default ConvertDates;
