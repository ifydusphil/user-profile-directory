import { useState } from "react";

export default function UserCard({ user }) {
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 transition-transform hover:scale-105">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white">
        {user.name}
      </h2>
      <p className="text-gray-700 dark:text-gray-300">Email: {user.email}</p>
      <p className="text-gray-700 dark:text-gray-300">
        Company: {user.company?.name}
      </p>
      <p className="text-gray-700 dark:text-gray-300">
        City: {user.address?.city}
      </p>

      {/* Extra info (hidden until expanded) */}
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${
          showMore ? "max-h-40 mt-2" : "max-h-0"
        }`}
      >
        <p className="text-gray-700 dark:text-gray-300">
          Phone: {user.phone}
        </p>
        <p className="text-gray-700 dark:text-gray-300">
          Website: {user.website}
        </p>
      </div>

      {/* Button always at bottom */}
      <button
        className="mt-3 px-3 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded"
        onClick={() => setShowMore(!showMore)}
      >
        {showMore ? "View Less" : "View More"}
      </button>
    </div>
  );
}

