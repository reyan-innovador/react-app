import { Axios } from "../Axios/Index";

export const SUPPORT = {
  getSupport: async (pageNumber, pageSize, status, filterParams) => {
    try {
      const response = await Axios.post("Support/Get", {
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

  addSupport: async (payload) => {
    try {
      const response = await Axios.post("Support/Add", payload);
      return response;
    } catch (error) {
      return error;
    }
  },
};
