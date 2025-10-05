import React, { useContext, useEffect, useState } from "react";
import Login from "./compunents/Auth/Login";
import EmployesDashboard from "./compunents/Dashboard/EmployesDashboard";
import AdminDashboard from "./compunents/Dashboard/AdminDashboard";
import { AuthContext } from "./contex/AuthProvider";
import toast, { Toaster } from "react-hot-toast";

const App = () => {
  const [user, setUser] = useState(null);
  const [logginuserdata, setLogginuserdata] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUser(userData.role);
      setLogginuserdata(userData.data);
    }
  }, []);

  // ✅ Get auth data from context
  const [authData] = useContext(AuthContext);

  console.log(authData?.adminData?.[0]);
  console.log(authData?.employeesData);

  // ✅ Handle login
  const handelLogin = (email, password) => {
    console.log("Auth Data in handelLogin:", authData);

    // Wait until context is loaded
    if (!authData || !authData.adminData || !authData.employeesData) {
      toast.loading("Loading data... Please wait!");
      setTimeout(() => toast.dismiss(), 1000);
      return;
    }

    // ✅ Check Admin login
    const admin = authData.adminData.find(
      (e) => e.email === email && e.password === password
    );

    if (admin) {
      setUser("admin");
      setLogginuserdata(admin);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "admin", data: admin })
      );
      toast.success(`Welcome back, ${admin.firstName}! 👋`);
      return;
    }

    // ✅ Check Employee login
    const employee = authData.employeesData.find(
      (e) => e.email === email && e.password === password
    );

    if (employee) {
      setUser("employee");
      setLogginuserdata(employee);
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ role: "employee", data: employee })
      );
      toast.success(`Welcome ${employee.firstName}! 🎉`);
      return;
    }

    // ❌ If no match
    toast.error("Invalid email or password!");
  };

  // ✅ Show loading if context still empty
  if (!authData || !authData.adminData?.length) {
    return <p className="text-center mt-10 text-gray-400">Loading data...</p>;
  }

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />

      {!user ? (
        <Login handelLogin={handelLogin} />
      ) : user === "admin" && logginuserdata ? (
        <AdminDashboard changeuser={setUser} data={logginuserdata} />
      ) : user === "employee" && logginuserdata ? (
        <EmployesDashboard changeuser={setUser} data={logginuserdata} />
      ) : (
        <p className="text-center mt-10 text-gray-400">Loading user...</p>
      )}
    </>
  );
};

export default App;
