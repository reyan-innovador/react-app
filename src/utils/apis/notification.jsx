import { Axios } from "../Axios/Index";

export const NOTIFICATION = {
  getNotification: async (pageNumber, pageSize, status, filterParams) => {
    try {
      const response = await Axios.post("Notification/Get", {
        pageNumber,
        pageSize,
        status,
        filterParams,
      });

      const data = response.data?.result;
      return data;
    } catch (error) {
      return error;
    }
  },

 
};
