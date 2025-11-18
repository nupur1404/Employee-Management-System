import React from 'react';

const AllTask = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-md border border-gray-200 transition">

        {/* Container spacing between rows prevents overlaps */}
        <div className="flex flex-col space-y-4">
          {/* Row 1 */}
          <div className="flex items-start justify-between gap-4 py-4">
            {/* Left Section - allow shrink, prevent overflow */}
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-gray-800 truncate">Nupur</h2>
              <h3 className="text-md text-gray-600 mt-1 break-words">Make a UI Design — this is a longer description to test wrapping and ensure nothing overlaps the status badge.</h3>
            </div>

            {/* Status - fixed sized so it won't be overlapped */}
            <div className="flex-shrink-0">
              <span className="inline-block text-sm font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700 whitespace-nowrap">
                Completed
              </span>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex items-start justify-between gap-4 py-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-gray-800 truncate">Nupur</h2>
              <h3 className="text-md text-gray-600 mt-1 break-words">Make a UI Design</h3>
            </div>

            <div className="flex-shrink-0">
              <span className="inline-block text-sm font-semibold px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 whitespace-nowrap">
                In Progress
              </span>
            </div>
          </div>

          {/* Row 3 */}
          <div className="flex items-start justify-between gap-4 py-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-gray-800 truncate">Nupur</h2>
              <h3 className="text-md text-gray-600 mt-1 break-words">Make a UI Design</h3>
            </div>

            <div className="flex-shrink-0">
              <span className="inline-block text-sm font-semibold px-3 py-1 rounded-full bg-red-100 text-red-700 whitespace-nowrap">
                Pending
              </span>
            </div>
          </div>

          {/* Row 4 */}
          <div className="flex items-start justify-between gap-4 py-4">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-semibold text-gray-800 truncate">Nupur</h2>
              <h3 className="text-md text-gray-600 mt-1 break-words">Make a UI Design</h3>
            </div>

            <div className="flex-shrink-0">
              <span className="inline-block text-sm font-semibold px-3 py-1 rounded-full bg-blue-100 text-blue-700 whitespace-nowrap">
                Completed
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AllTask;