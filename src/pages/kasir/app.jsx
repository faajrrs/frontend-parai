// import React from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider, useAuth } from "./context/AuthContext";

// // Login
// import Login from "./pages/login/Login";

// // Role Pelanggan
// import Beranda from "./pages/pelanggan/Beranda";
// import Menu from "./pages/pelanggan/Menu";
// import KeranjangPesanan from "./pages/pelanggan/KeranjangPesanan";
// import RiwayatPesanan from "./pages/pelanggan/RiwayatPesanan";
// import DetailPesanan from "./pages/pelanggan/DetailPesanan";

// // Role Admin
// import Dashboard from "./pages/admin/Dashboard";

// // Role Kasir
// import DaftarPesanan from "./pages/kasir/DaftarPesanan";
// import RiwayatPesananKasir from "./pages/kasir/RiwayatPesananKasir";

// // Protected Route Component
// const ProtectedRoute = ({ children, requiredRole }) => {
//   const { user } = useAuth();

//   // Kalau role pelanggan → tidak perlu login
//   if (requiredRole === "pelanggan") {
//     return children;
//   }

//   // Kalau belum login → arahkan ke login
//   if (!user) {
//     return <Navigate to="/login" replace />;
//   }

//   // Kalau role tidak sesuai → unauthorized
//   if (requiredRole && user.role !== requiredRole) {
//     return (
//       <div>
//         Akses tidak sah. Anda tidak memiliki izin untuk melihat halaman ini.
//       </div>
//     );
//   }

//   return children;
// };

// function App() {
//   return (
//     <AuthProvider>
//       <Routes>
//         {/* Public Route untuk Login */}
//         <Route path="/login" element={<Login />} />

//         {/* Routes - Pelanggan (tidak perlu login) */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute requiredRole="pelanggan">
//               <Beranda />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/menu"
//           element={
//             <ProtectedRoute requiredRole="pelanggan">
//               <Menu />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/keranjangpesanan"
//           element={
//             <ProtectedRoute requiredRole="pelanggan">
//               <KeranjangPesanan />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/riwayatpesanan"
//           element={
//             <ProtectedRoute requiredRole="pelanggan">
//               <RiwayatPesanan />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/detailpesanan"
//           element={
//             <ProtectedRoute requiredRole="pelanggan">
//               <DetailPesanan />
//             </ProtectedRoute>
//           }
//         />

//         {/* Protected Routes - Admin */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute requiredRole="admin">
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />

//         {/* Protected Routes - Kasir */}
//         <Route
//           path="/daftarpesanan"
//           element={
//             <ProtectedRoute requiredRole="kasir">
//               <DaftarPesanan />
//             </ProtectedRoute>
//           }
//         />
//         <Route
//           path="/riwayatpesanankasir"
//           element={
//             <ProtectedRoute requiredRole="kasir">
//               <RiwayatPesananKasir />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </AuthProvider>
//   );
// }

// export default App;
