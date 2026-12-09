import React, { useEffect } from "react";
import Loader from "./Loader";
import { FaCircleXmark } from "react-icons/fa6";

const SearchList = ({
  setSearchText,
  handleSearch,
  searchText,
  searchToggle,
  handleClose,
}) => {
  return (
    <div className="mb-5">
      <div className="mt-1 flex rounded-md shadow-sm">
        <div className="relative flex flex-grow items-stretch focus-within:z-10">
          <input
            type="text"
            name="search"
            id="search"
            value={searchText}
            placeholder="e.g 1219461"
            onChange={(e) => {
              setSearchText(e.target.value);
            }}
            className="block w-full rounded-none rounded-l-md border-gray-300    sm:text-sm"
          />
        </div>
        <button
          type="button"
          onClick={handleSearch}
          className="relative -ml-px inline-flex items-center space-x-2 border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700   "
        >
          <span>Search</span>
        </button>
        {searchToggle ? (
          <button
            type="button"
            onClick={handleClose}
            className="relative -ml-px inline-flex items-center space-x-2 rounded-r-md border border-gray-300 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-700    "
          >
            <FaCircleXmark
              className="h-5 w-5 text-gray-400"
              aria-hidden="true"
            />
          </button>
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default SearchList;
