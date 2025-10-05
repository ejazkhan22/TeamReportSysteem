import React, { createContext, useEffect, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/LocalStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null); // start as null to detect loading state

  useEffect(() => {
    // ✅ 1. Check if data already exists in localStorage
    let { employeesData, adminData, tasks } = getLocalStorage();

    // ✅ 2. If not found, initialize data
    if (!employeesData?.length && !adminData?.length) {
      setLocalStorage(); // this creates default data in localStorage
      ({ employeesData, adminData, tasks } = getLocalStorage());
    }

    // ✅ 3. Finally set state
    setUserData({ employeesData, adminData, tasks });
  }, []);

  // ✅ Optional loading state
  if (!userData) {
    return <p className="text-white text-center mt-10">Loading...</p>;
  }

  return (
    <AuthContext.Provider value={[userData, setUserData]}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;




// import React, { createContext, useEffect, useState } from 'react'
// import { getLocalStorage } from '../utils/LocalStorage'

// export const AuthContext = createContext()

// const AuthProvider = ({children}) => {
//   const [userData, setUserData] = useState([]);

//   useEffect(() => {
//     const { employeesData, adminData } = getLocalStorage();
//     setUserData({ employeesData, adminData });
//   }, []);

//   return (
//     <AuthContext.Provider value={userData}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export default AuthProvider
