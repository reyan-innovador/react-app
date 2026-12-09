import { Axios } from "../Axios/Index";

export const INSTITUTE = {
  getCampus: async (pageNumber, pageSize, status, filterParams) => {
    try {
      const response = await Axios.post("Campus/Get", {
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
