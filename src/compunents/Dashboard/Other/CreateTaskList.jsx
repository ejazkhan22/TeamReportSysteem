import React, { useState, useContext } from "react";
import { AuthContext } from "../../../contex/AuthProvider";
import toast from "react-hot-toast";

const CreateTaskList = () => {
  const [userdata, setUserdata] = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [assign, setAssign] = useState("");
  const [category, setCategory] = useState("");
  const [showEmployeeForm, setShowEmployeeForm] = useState(false);

  // 🔹 Task submission
  const submithandler = (e) => {
    e.preventDefault();

    const taskObj = {
      title,
      description,
      date,
      assign,
      category,
      newTask: true,
      active: false,
      completed: false,
      failed: false,
    };

    const data = userdata?.employeesData || [];
    const updatedData = data.map((emp) => {
      if (emp.firstName === assign) {
        if (!emp.tasks) emp.tasks = [];
        emp.tasks.push(taskObj);
        emp.taskNumber = emp.tasks.length;
      }
      return emp;
    });

    localStorage.setItem("employees", JSON.stringify(updatedData));
    setUserdata((prev) => ({ ...prev, employeesData: updatedData }));

    toast.success("✅ Task created successfully!");

    setTitle("");
    setDescription("");
    setDate("");
    setAssign("");
    setCategory("");
  };

  // 🔹 Create new employee function
  const handleCreateEmployee = (e) => {
    e.preventDefault();
    const firstName = e.target.firstName.value.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value.trim();

    if (!firstName || !email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    const newEmployee = {
      id: Date.now().toString(),
      firstName,
      email,
      password,
      taskNumber: 0,
      tasks: [],
    };

    const oldData = JSON.parse(localStorage.getItem("employees")) || [];
    oldData.push(newEmployee);
    localStorage.setItem("employees", JSON.stringify(oldData));

    setUserdata((prev) => ({
      ...prev,
      employeesData: oldData,
    }));

    toast.success("🎉 Employee added successfully!");
    e.target.reset();
    setShowEmployeeForm(false);
  };

  return (
    <div>
      <div className="mt-10 bg-gray-800 shadow-xl rounded-2xl p-8 border border-gray-700">
        <h2 className="text-3xl font-bold text-white mb-6">Create New Task</h2>

        {/* Task Form */}
        <form
          onSubmit={submithandler}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-white">Task Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
              placeholder="Enter task title"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-white">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows="3"
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white resize-none"
              placeholder="Enter task description"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-white">Date</label>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-white">
              Assign To (Employee Name)
            </label>
            <input
              value={assign}
              onChange={(e) => setAssign(e.target.value)}
              type="text"
              placeholder="Employee Name"
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-2 font-semibold text-white">Category</label>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              type="text"
              placeholder="Design, Dev, etc."
              className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white"
            />
          </div>

          <div className="mt-8 flex justify-end">
            <button className="bg-indigo-500 text-white px-6 py-2 rounded-lg shadow hover:bg-indigo-600 transition">
              + Create Task
            </button>
          </div>
        </form>

        {/* Toggle Employee Form */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setShowEmployeeForm(!showEmployeeForm)}
            className="bg-green-500 text-white px-8 py-3 rounded-lg shadow hover:bg-green-600 transition"
          >
            {showEmployeeForm ? "Close Employee Form" : "+ Create New Employee"}
          </button>
        </div>

        {/* Employee Form (Inline Modern UI) */}
        {showEmployeeForm && (
          <form
            onSubmit={handleCreateEmployee}
            className="mt-8 bg-gray-700 p-6 rounded-xl grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            <input
              name="firstName"
              type="text"
              placeholder="First Name"
              className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white"
            />
            <input
              name="email"
              type="email"
              placeholder="Email"
              className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white"
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              className="bg-gray-800 border border-gray-600 rounded-lg px-4 py-2 text-white"
            />
            <button
              type="submit"
              className="md:col-span-3 bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition"
            >
              Save Employee
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default CreateTaskList;
