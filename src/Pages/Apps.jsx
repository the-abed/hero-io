import React, { useState } from "react";
import useApps from "../Hooks/useApps";
import AppsCard from "../Components/AppsCard";
import LoaderSpinner from "../Components/LoaderSpinner";
import { CiSearch } from "react-icons/ci";
import AppError from "../Components/AppError";
import { Link } from "react-router";

const Apps = () => {
  const [appsRaw, loading] = useApps();
  const apps = Array.isArray(appsRaw) ? appsRaw : [];
  const [search, setSearch] = useState("");
  const [searching, setSearching] = useState(false);
  const trim = search.trim().toLowerCase();
  const searchApps = trim
    ? apps.filter(
        (app) =>
          typeof app.title === "string" &&
          app.title.toLowerCase().includes(trim)
      )
    : apps;

  React.useEffect(() => {
    if (search !== "") {
      setSearching(true);
      const timer = setTimeout(() => {
        setSearching(false);
      }, 500); //
      return () => clearTimeout(timer);
    } else {
      setSearching(false);
    }
  }, [search]);

  return (
    <div className="p-4">
      <div>
        <h1 className="text-3xl font-bold text-center mt-6 ">
          Our All Applications
        </h1>
        <p className="text-gray-500 text-center my-4">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>
      <div className="max-w-[1400px] mx-auto flex justify-between items-center mb-4 ">
        <h2 className="text-xl md:text-2xl font-semibold">
          ({apps.length})Apps Found
        </h2>
        <label className="input w-28 md:w-fit lg:w-fit">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="search"
            name=""
            id=""
            placeholder="🔍 Search"
          />
        </label>
      </div>
      {loading || searching ? (
        <div>
          <LoaderSpinner />
        </div>
      ) : searchApps.length <= 0 ? (
        <div className="max-w-[1400px] mx-auto my-5">
          <AppError onGoBack={() => setSearch("")} />
        </div>
      ) : (
        <div className="max-w-[1400px] grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mx-auto my-5">
          {searchApps.map((app) => (
            <AppsCard key={app.id} app={app} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Apps;
