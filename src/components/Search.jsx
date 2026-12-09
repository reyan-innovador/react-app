import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import { Axios } from "../utils/Axios/Index";
import { COMPLAINS } from "../utils/apis/complains";


const Search = ({ endpoint, setData, setLoader }) => {
  
  const [searchText, setSearchText] = useState("");
  const getStudents = (studentId) => {
    
    Axios.post(endpoint, {
      pageNumber: 1,
      pageSize: 10,
      status: 0,
      filterParams: {
        StudentId: studentId,
      },
    })
      .then((res) => {
        const { data, totalRecords } = res.data?.result;
        setData(data);
        setLoader(false);
      })
      .catch((err) => {
        console.log(err);
        setLoader(false);
      });
  };

  useEffect(() => {
    const delay = 1000;

    // Check if searchText is a non-empty string before initiating debounce
    if (searchText !== "") {
      const debounce = setTimeout(() => {
        getStudents(searchText);
      }, delay);

      // Cleanup function to clear the timeout if searchText changes before the delay has elapsed
      return () => {
        clearTimeout(debounce);
      };
    } else {
      getStudents("");
      setLoader(true)
    }
    // If searchText is not a string or empty, no action is taken
  }, [searchText]);

  return (
    <div className="mb-5">
      <label
        htmlFor="search"
        className="block text-sm font-medium text-gray-700"
      >
        Search
      </label>
      <div className="mt-1 relative flex items-center">
        <input
          type="text"
          name="search"
          id="search"
          onChange={(e) => {
            setSearchText(e.target.value);
          }}
          className="shadow-sm focus:ring-[#FCAF17] focus:border-[#FCAF17] block w-full pr-12 sm:text-sm border-gray-300 rounded-md"
        />
        <div className="absolute inset-y-0 right-0 flex py-1.5 pr-1.5 justify-center items-center">
          <Loader isLoading={false} color={"#FCAF17"} />
        </div>
      </div>
    </div>
  );
};

export default Search;
