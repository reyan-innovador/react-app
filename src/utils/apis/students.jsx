import { Axios } from "../Axios/Index";
import axios from "axios";

export const STUDENTS = {
  getStudents: async (pageNumber, pageSize, status, filterParams) => {
    try {
      const response = await Axios.post("Student/Get", {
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

  Update: (payload) => {
    try {
      let res = Axios.put("Student/Update", payload);
      return res;
    } catch (error) {
      return error;
    }
  },

  SendPasswordResetEmail: (payload) => {
    try {
      let res = Axios.post("Student/SendPasswordResetEmail", payload);
      return res;
    } catch (error) {
      console.log(error);
    }
  },

  ResetPassword: async (payload) => {
    try {
      let config = {
        headers: {
          Authorization: "Bearer " + payload.token,
        },
      };
      let res = await Axios.post("Student/ResetPassword", payload, config);
      return res;
    } catch (error) {
      return error;
    }
  },
};
