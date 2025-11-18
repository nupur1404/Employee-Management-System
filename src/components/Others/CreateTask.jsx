import React from 'react'

const CreateTask = () => {
  return (
    <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          ✨ Create New Task
        </h2>

        <form className="space-y-6">

          {/* Task Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Task Title</label>
            <input
              type="text"
              placeholder="Enter task title"
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Task Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Task Description</label>
            <textarea
              placeholder="Enter task description"
              className="border border-gray-300 p-3 w-full rounded-lg h-32 resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Date */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Date</label>
            <input
              type="date"
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Assign To */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Assign To</label>
            <input
              type="text"
              placeholder="Enter assignee name"
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-gray-700 font-medium mb-2">Category</label>
            <input
              type="text"
              placeholder="Enter task category"
              className="border border-gray-300 p-3 w-full rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-3 rounded-lg text-lg font-medium hover:bg-blue-700 transition"
          >
            Create Task
          </button>
        </form>
      </div>
  )
}

export default CreateTask
