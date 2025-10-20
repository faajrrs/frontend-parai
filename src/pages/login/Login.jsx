import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Eye, EyeOff, User } from "lucide-react";
import Logo from "../../assets/img/logo.png";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Silakan masukkan email dan kata sandi terlebih dahulu.");
      return;
    }

    // Tentukan role berdasarkan email
    let role = "pelanggan"; // default
    if (email.includes("admin")) {
      role = "admin";
    } else if (email.includes("kasir")) {
      role = "kasir";
    }

    // Simpan user dengan role
    login({ email, role });

    // Redirect sesuai role
    if (role === "admin") {
      navigate("/dashboard");
    } else if (role === "kasir") {
      navigate("/daftarpesanan");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7FA] flex items-center justify-center font-sans p-4">
      <div className="bg-white drop-shadow-xl rounded-2xl w-[450px] max-w-base overflow-hidden p-8 lg:w-[400px]">
        <div className="flex flex-col items-center justify-center">
          <div className="mb-[20px] flex items-center justify-center border">
            <img
              src={Logo}
              alt="Parai Beach Resorts Telengria logo"
              className="mx-auto w-40 lg:w-[107.88px]"
              loading="lazy"
            />
          </div>
          <h1 className="text-4xl font-bold text-[#292929] mb-2 lg:text-3xl">
            LOGIN
          </h1>
          <p className="text-[#656565] mb-[31px] text-center lg:text-xs">
            Masuk ke akun Anda untuk melanjutkan
          </p>

          {error && (
            <div className="bg-[#ffdddd] border border-[##ff5757] text-[#ff0000] px-3 py-2 rounded mb-4 w-full lg:text-xs">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="w-full">
            <div className="mb-[21px]">
              <label className="block text-[#292929] text-base font-bold mb-2 lg:text-sm">
                Email Pengguna
              </label>
              <input
                className="shadow-md appearance-none border rounded-lg w-full py-3 px-4 text-[#292929] leading-tight focus:outline-none focus:ring-2 focus:ring-[#88c7ff] lg:text-sm lg:h-13"
                type="email"
                placeholder="Masukkan Email Pengguna"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="mb-[35px] relative">
              <label className="block text-[#292929] text-base font-bold mb-2 lg:text-sm">
                Kata Sandi
              </label>
              <input
                className="shadow-md appearance-none border rounded-lg w-full py-3 px-4 text-[#292929] leading-tight focus:outline-none focus:ring-2 focus:ring-[#88c7ff] lg:text-sm lg:h-13"
                type={showPassword ? "text" : "password"}
                placeholder="Masukkan Kata Sandi"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-6 top-12 transform text-[#b0b0b0] hover:text-[#6d6d6d] transition duration-150 focus:outline-none lg:top-11"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" />
                ) : (
                  <Eye className="w-5 h-5" />
                )}
              </button>
            </div>

            <button
              className="bg-[#0F60FF] hover:bg-[#0D50DF] text-white text-xl font-bold py-3 lg:h-15 rounded-lg focus:outline-none w-full transform transition duration-200 hover:scale-105 lg:text-lg"
              type="submit"
            >
              Masuk
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
