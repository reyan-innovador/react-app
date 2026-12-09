import { Axios } from "../Axios/Index";

export const COMPLAINS = {
  getComplains: async (pageNumber, pageSize, status, filterParams) => {
    try {
      const response = await Axios.post('/Correspondence/Get', {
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
