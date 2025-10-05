import React, { useContext } from "react";
import { AuthContext } from "../../../contex/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

const AdminAllTask = () => {
  const [authData, setAuthData] = useContext(AuthContext);

  // ✅ Safe checks
  if (!authData || !authData.employeesData?.length) {
    return (
      <p className="text-center text-gray-400 mt-6">No employee data found.</p>
    );
  }

  // ✅ Delete all tasks for a specific employee
  const handleDeleteTasks = (employeeIndex) => {
    const updatedEmployees = [...authData.employeesData];
    updatedEmployees[employeeIndex].tasks = []; // remove all tasks
    updatedEmployees[employeeIndex].taskNumber = 0; // reset task count

    // Update state and local storage
    const updatedData = { ...authData, employeesData: updatedEmployees };
    setAuthData(updatedData);

    // ✅ Save entire structure back to localStorage
    localStorage.setItem("authData", JSON.stringify(updatedData));

    // ✅ Show confirmation toast
    toast.success(
      `All tasks deleted for ${updatedEmployees[employeeIndex].firstName}`
    );
  };

  return (
    <div
      className="bg-[#1c1c1c] p-6 mt-5 rounded-xl shadow-lg border border-gray-700"
      id="tasklist"
    >
      <Toaster position="top-center" reverseOrder={false} />

      {/* Header Row */}
      <div className="bg-red-600/80 mb-2 py-2 px-4 flex justify-between items-center rounded-lg shadow">
        <h2 className="w-1/6 font-bold text-white text-center">Employee</h2>
        <h3 className="w-1/6 font-bold text-white text-center">New Task</h3>
        <span className="w-1/6 font-bold text-white text-center">Active</span>
        <span className="w-1/6 font-bold text-white text-center">Completed</span>
        <span className="w-1/6 font-bold text-white text-center">Failed</span>
        <span className="w-1/6 font-bold text-white text-center">Action</span>
      </div>

      {/* Employee Rows */}
      <div>
        {authData.employeesData.map((e, i) => {
          const activeTasks = e.tasks?.filter((t) => t.active)?.length || 0;
          const completedTasks =
            e.tasks?.filter((t) => t.completed)?.length || 0;
          const failedTasks = e.tasks?.filter((t) => t.failed)?.length || 0;

          return (
            <div
              key={i}
              className="bg-red-600/60 text-xl hover:bg-red-500 transition mb-2 py-2 px-4 flex justify-between items-center rounded-lg shadow"
            >
              <h2 className="w-1/6 font-semibold text-white text-center">
                {e.firstName || "Unnamed"}
              </h2>
              <h3 className="w-1/6 text-white text-center">
                {e.taskNumber || 0}
              </h3>
              <span className="w-1/6 text-white text-center">{activeTasks}</span>
              <span className="w-1/6 text-white text-center">
                {completedTasks}
              </span>
              <span className="w-1/6 text-white text-center">{failedTasks}</span>

              {/* ✅ Delete Tasks Button */}
              <button
                onClick={() => handleDeleteTasks(i)}
                className="bg-red-800 hover:bg-red-900 text-white px-3 py-1 rounded-md text-sm transition"
              >
                Delete All Tasks
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AdminAllTask;
