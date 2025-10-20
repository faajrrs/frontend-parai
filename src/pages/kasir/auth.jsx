// // Versi 1
// import React, { createContext, useContext, useState, useEffect } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   // Load user dari localStorage ketika app pertama kali jalan
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//   }, []);

//   // Login: simpan user ke state + localStorage
//   const login = (userData) => {
//     setUser(userData);
//     localStorage.setItem("user", JSON.stringify(userData));
//   };

//   // Logout: hapus user dari state + localStorage
//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);









// // Versi 2
// // src/context/AuthContext.js
// import React, { createContext, useContext, useState, useEffect } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);

//   // Load user dari localStorage ketika app pertama kali jalan
//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       const userData = JSON.parse(storedUser);
//       const currentTime = new Date().getTime();

//       // Periksa apakah sesi login sudah habis (24 jam = 86400000 milidetik)
//       if (currentTime - userData.loginTime > 86400000) {
//         // Jika sudah lebih dari 24 jam, logout pengguna
//         localStorage.removeItem("user");
//         setUser(null);
//       } else {
//         // Jika belum, set user ke state
//         setUser(userData);
//       }
//     }
//   }, []);

//   // Login: simpan user ke state + localStorage dengan timestamp
//   const login = (userData) => {
//     // Tambahkan waktu login ke objek pengguna
//     const userWithLoginTime = {
//       ...userData,
//       loginTime: new Date().getTime(),
//     };
//     setUser(userWithLoginTime);
//     localStorage.setItem("user", JSON.stringify(userWithLoginTime));
//   };

//   // Logout: hapus user dari state + localStorage
//   const logout = () => {
//     setUser(null);
//     localStorage.removeItem("user");
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);