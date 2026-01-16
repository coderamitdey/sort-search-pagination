import { FiTrendingUp } from "react-icons/fi";
import { Link, useLoaderData } from "react-router";
import AppCard from "./AppCard";

const OurApps = () => {
  const data = useLoaderData();

  // ✅ correct destructuring
  const apps = Array.isArray(data?.apps) ? data.apps : [];

  return (
    <div>
      <div>
        <h2 className="text-4xl font-bold text-center text-primary flex justify-center gap-3">
          Trending Apps
          <FiTrendingUp size={48} className="text-secondary" />
        </h2>
        <p className="text-center text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="w-11/12 mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 my-10 gap-5">
        {apps.slice(0, 8).map((app) => (
          <AppCard key={app._id} app={app} />
        ))}
      </div>
    </div>
  );
};

export default OurApps;
