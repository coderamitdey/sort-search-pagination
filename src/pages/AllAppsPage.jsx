import { DiVisualstudio } from "react-icons/di";
import AppCard from "../ui/AppCard";
import { useEffect, useState } from "react";

const AllAppsPage = () => {
  const [apps, setApps] = useState([]);
  const [totalApps, setTotalApps] = useState(0);
  const [totalPage, setTotalPage] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [sort, setSort] = useState("size");
  const [order, setOrder] = useState("");
  const [searchText, setSearchText] = useState("");

  const limit = 8;

  useEffect(() => {
    fetch(
      `http://localhost:5000/apps?limit=${limit}&skip=${
        currentPage * limit
      }&sort=${sort}&order=${order}&search=${searchText}`
    )
      .then((res) => res.json())
      .then((data) => {
        setApps(data.apps || []);
        setTotalApps(data.total || 0);
        setTotalPage(Math.ceil((data.total || 0) / limit));
      })
      .catch((err) => console.error(err));
  }, [currentPage, limit, order, sort, searchText]);

  // sorting
  const handleSelect = (e) => {
    console.log(e.target.value);

    const sortText = e.target.value;
    setSort(sortText.split("-")[0]);
    setOrder(sortText.split("-")[1]);
  };

  // search
  const handleSearch = (e) => {
    setSearchText(e.target.value);
  };

  return (
    <div>
      <title>All Apps | Hero Apps</title>

      {/* Header */}
      <div className="py-16">
        <h2 className="text-4xl font-bold text-center text-primary flex justify-center gap-3">
          Our All Applications
          <DiVisualstudio size={48} className="text-secondary" />
        </h2>
        <p className="text-center text-gray-400">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      {/* Count + Search */}
      <div className="w-11/12 mx-auto flex flex-col-reverse lg:flex-row gap-5 items-start justify-between lg:items-end mt-10">
        <h2 className="text-lg underline font-bold">
          ({totalApps}) Apps Found
        </h2>

        <input
          onChange={handleSearch}
          type="search"
          placeholder="Search Apps"
          className="input input-secondary max-w-[300px]"
        />

        <select onChange={handleSelect} className="select bg-white">
          <option disabled>Sort by</option>
          <option value="rating-desc">Ratings : High - Low</option>
          <option value="rating-asc">Ratings : Low - High</option>
          <option value="size-desc">Size : High - Low</option>
          <option value="size-asc">Size : Low - High</option>
        </select>
      </div>

      {/* Apps Grid */}
      <div className="w-11/12 mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 my-10 gap-5">
        {apps.length === 0 ? (
          <div className="col-span-full text-center py-10">
            <h2 className="text-4xl font-semibold opacity-60">No Apps Found</h2>
          </div>
        ) : (
          apps.map((app) => <AppCard key={app._id} app={app} />)
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-3 py-10 flex-wrap">
        {/* Prev */}
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 0))}
          className="btn"
          disabled={currentPage === 0}
        >
          Prev
        </button>

        {/* Page Numbers */}
        {[...Array(totalPage).keys()].map((i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i)}
            className={`btn ${currentPage === i ? "btn-primary" : ""}`}
          >
            {i + 1}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPage - 1))}
          className="btn"
          disabled={currentPage === totalPage - 1}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AllAppsPage;
