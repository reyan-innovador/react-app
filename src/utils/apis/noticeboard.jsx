import { Axios } from "../Axios/Index";

export const NOTICEBOARD = {
  getNoticeBoard: async (pageNumber, pageSize, status, filterParams) => {
    try {
      const response = await Axios.post("NoticeBoard/Get", {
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
