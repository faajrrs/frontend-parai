import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import './assets/css/index.css';

// Login
import Login from "./pages/login/Login";

// Role Pelanggan
import Beranda from "./pages/pelanggan/Beranda";
import Menu from "./pages/pelanggan/Menu";
import KeranjangPesanan from "./pages/pelanggan/KeranjangPesanan";
import RiwayatPesanan from "./pages/pelanggan/RiwayatPesanan";
import DetailPesanan from "./pages/pelanggan/DetailPesanan";

// Role Admin
import Dashboard from "./pages/admin/Dashboard";
import MonitoringPesanan from "./pages/admin/MonitoringPesanan";
import ManajemenKategori from "./pages/admin/ManajemenKategori";
import ManajemenItem from "./pages/admin/ManajemenItem";
import ManajemenLokasi from "./pages/admin/ManajemenLokasi";
import ManajemenPengguna from "./pages/admin/ManajemenPengguna";
import Laporan from "./pages/admin/Laporan";
import Pengaturan from "./pages/admin/Pengaturan";

// Role Kasir
import DaftarPesanan from "./pages/kasir/DaftarPesanan";
import RiwayatPesananKasir from "./pages/kasir/RiwayatPesananKasir";
import ManajemenPembayaran from "./pages/kasir/ManajemenPembayaran";
import Profile from "./pages/kasir/Profile";

// Protected Route Component (Versi Non-Login)
const ProtectedRoute = ({ children, requiredRole }) => {
  // Langsung izinkan akses tanpa memeriksa status login atau role
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Route untuk Login */}
        <Route path="/login" element={<Login />} />

        {/* Routes - Pelanggan (tidak perlu login) */}
        <Route
          path="/"
          element={
            <ProtectedRoute requiredRole="pelanggan">
              <Beranda />
            </ProtectedRoute>
          }
        />
        <Route
          path="/menu"
          element={
            <ProtectedRoute requiredRole="pelanggan">
              <Menu />
            </ProtectedRoute>
          }
        />
        <Route
          path="/keranjangpesanan"
          element={
            <ProtectedRoute requiredRole="pelanggan">
              <KeranjangPesanan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/riwayatpesanan"
          element={
            <ProtectedRoute requiredRole="pelanggan">
              <RiwayatPesanan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/detailpesanan"
          element={
            <ProtectedRoute requiredRole="pelanggan">
              <DetailPesanan />
            </ProtectedRoute>
          }
        />

        {/* Protected Routes - Admin */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute requiredRole="admin">
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/monitoringpesanan"
          element={
            <ProtectedRoute requiredRole="admin">
              <MonitoringPesanan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manajemenkategori"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManajemenKategori />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manajemenitem"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManajemenItem />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manajemenlokasi"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManajemenLokasi />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manajemenpengguna"
          element={
            <ProtectedRoute requiredRole="admin">
              <ManajemenPengguna />
            </ProtectedRoute>
          }
        />
        <Route
          path="/laporan"
          element={
            <ProtectedRoute requiredRole="admin">
              <Laporan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pengaturan"
          element={
            <ProtectedRoute requiredRole="admin">
              <Pengaturan />
            </ProtectedRoute>
          }
        />

        {/* Protected Routes - Kasir */}
        <Route
          path="/daftarpesanan"
          element={
            <ProtectedRoute requiredRole="kasir">
              <DaftarPesanan />
            </ProtectedRoute>
          }
        />
        <Route
          path="/riwayatpesanankasir"
          element={
            <ProtectedRoute requiredRole="kasir">
              <RiwayatPesananKasir />
            </ProtectedRoute>
          }
        />
        <Route
          path="/manajemenpembayaran"
          element={
            <ProtectedRoute requiredRole="kasir">
              <ManajemenPembayaran />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <ProtectedRoute requiredRole="kasir">
              <Profile />
            </ProtectedRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;