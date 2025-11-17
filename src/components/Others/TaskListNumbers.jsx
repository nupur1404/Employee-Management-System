import React from 'react';

const TaskListNumbers = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
      
      <div className="h-40 bg-red-400 rounded-xl flex flex-col items-center justify-center text-white shadow-md hover:shadow-lg transition">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-lg font-medium mt-2">New Task</h3>
      </div>

      <div className="h-40 bg-blue-400 rounded-xl flex flex-col items-center justify-center text-white shadow-md hover:shadow-lg transition">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-lg font-medium mt-2">Completed</h3>
      </div>

      <div className="h-40 bg-green-400 rounded-xl flex flex-col items-center justify-center text-white shadow-md hover:shadow-lg transition">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-lg font-medium mt-2">Pending</h3>
      </div>

      <div className="h-40 bg-yellow-400 rounded-xl flex flex-col items-center justify-center text-white shadow-md hover:shadow-lg transition">
        <h2 className="text-4xl font-bold">0</h2>
        <h3 className="text-lg font-medium mt-2">In Progress</h3>
      </div>

    </div>
  );
};

export default TaskListNumbers;