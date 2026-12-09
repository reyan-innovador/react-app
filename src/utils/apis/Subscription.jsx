import { Axios } from "../Axios/Index";

export const SUBSCRIPTIONS = {
  getSubscription: async (pageNumber, pageSize, status, filterParams) => {
    try {
      const response = await Axios.post("/SubscriptionHistory/Get", {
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
