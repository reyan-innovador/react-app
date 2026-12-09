import { Axios } from "../Axios/Index";

export const ATTENDANCE = {
  getAttendance: async (pageNumber, pageSize, status, filterParams,month) => {
    try {
      const response = await Axios.post("Attendance/Get", {
        pageNumber,
        pageSize,
        status,
        filterParams,
        month
      });

      const data = response.data?.result;
      return data;
    } catch (error) {
      return error;
    }
  },

 
};
