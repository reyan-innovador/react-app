import { Axios } from "../Axios/Index";

export const FEEDBACK = {
  getFeedback: async (pageNumber, pageSize, filterParams) => {
    await Axios.post(`/Feedback/Get`, {
      pageNumber,
      pageSize,
      filterParams,
    })
      .then((res) => {
        const { data } = res.data?.result;
        return data;
      })
      .catch((err) => {
        return err;
      });
  },
};

export const CGPA = {
  getCGPA: async (pageNumber, pageSize, filterParams) => {
    await Axios.post(`/Feedback/GETGPA`, {})
      .then((res) => {
        const { data } = res.data?.result;
        console.log(data);
        return data;
      })
      .catch((err) => {
        return err;
      });
  },
};
