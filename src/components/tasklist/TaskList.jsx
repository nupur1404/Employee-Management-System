import React from 'react';

const TaskList = () => {
  return (
    <div className="bg-gray-50 p-8 mt-10 bg-red-300">
      <div className="min-h-screen max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6">

        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          📋 Task List
        </h2>

        {/* Cards Wrapper */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Task Card */}
          <div className="bg-blue-100 border border-blue-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

            {/* Priority + Date */}
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-red-600 bg-red-200 px-2 py-1 rounded-lg">
                High
              </span>

              <span className="text-sm text-gray-700 font-medium">
                Nov 17, 2028
              </span>
            </div>

            {/* Task Title */}
            <h2 className="text-md font-semibold text-blue-900 leading-snug">
              Complete UI design for dashboard
            </h2>

            {/* Task Description */}
            <p className="text-sm text-gray-600 mt-2">
              Description of the task
            </p>

            {/* Button */}
            <button className="mt-4 w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
              Mark as Done
            </button>
          </div>

          {/* Task Card - 2 */}
          <div className="bg-blue-100 border border-blue-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-red-600 bg-red-200 px-2 py-1 rounded-lg">
                High
              </span>
              <span className="text-sm text-gray-700 font-medium">
                Nov 17, 2025
              </span>
            </div>

            <h2 className="text-md font-semibold text-blue-900 leading-snug">
              Complete UI design for dashboard
            </h2>

            <p className="text-sm text-gray-600 mt-2">
              Description of the task
            </p>

            <button className="mt-4 w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
              Mark as Done
            </button>
          </div>

          {/* Task Card - 3 */}
          <div className="bg-blue-100 border border-blue-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-red-600 bg-red-200 px-2 py-1 rounded-lg">
                High
              </span>
              <span className="text-sm text-gray-700 font-medium">
                Nov 17, 2028
              </span>
            </div>

            <h2 className="text-md font-semibold text-blue-900 leading-snug">
              Complete UI design for dashboard
            </h2>

            <p className="text-sm text-gray-600 mt-2">
              Description of the task
            </p>

            <button className="mt-4 w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
              Mark as Done
            </button>
          </div>

          {/* Task Card - 4 */}
          <div className="bg-blue-100 border border-blue-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-red-600 bg-red-200 px-2 py-1 rounded-lg">
                High
              </span>
              <span className="text-sm text-gray-700 font-medium">
                Nov 17, 2028
              </span>
            </div>

            <h2 className="text-md font-semibold text-blue-900 leading-snug">
              Complete UI design for dashboard
            </h2>

            <p className="text-sm text-gray-600 mt-2">
              Description of the task
            </p>

            <button className="mt-4 w-full bg-blue-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition">
              Mark as Done
            </button>
          </div>

          

        </div>
      </div>
    </div>
  );
};

export default TaskList;