import { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaRegEyeSlash, FaRegEye } from "react-icons/fa";
import { Link } from "react-router-dom";

const AdminRegisterPage = () => {
  const [isPassword, setIsPassword] = useState(false);
  const handelShowPassword = () => {
    setIsPassword(!isPassword);
  };
  return (
    <div className="min-h-screen flex items-center justify-center animate__animated animate__fadeIn bg-gradient-to-b from-blue-100 to-white">
      <div className="bg-white/80 backdrop-blur-xl shadow-xl rounded-3xl p-8 w-[90%] max-w-lg border border-gray-200">
      <div className="flex justify-center mb-4">
          <div className="bg-blue-600 p-3 rounded-full text-white">
            <FaLock className="w-6 h-6" />
          </div>
        </div>
        {/* Title */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-2 text-center">
          Register
        </h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Create your admin account to manage your dashboard.
        </p>

        <form className="space-y-2">
          {/* Organisation Email */}
          <div>
            <label className="block text-gray-700 text-sm mb-1 font-medium">
              Organisation Email <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
              <input
                type="email"
                placeholder="Official Email"
                className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* First & Last Name */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-gray-700 text-sm mb-1 font-medium">
                First Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1 font-medium">
                Last Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Mobile */}
          <div>
            <label className="block text-gray-700 text-sm mb-1 font-medium">
              Mobile <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-2">
              <select className="border border-gray-300 rounded-lg px-3 py-2.5 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option value="+91">+91</option>
              </select>
              <input
                type="tel"
                placeholder="Mobile Number"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Passwords */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-gray-700 text-sm mb-1 font-medium">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                <input
                  type="password"
                  placeholder="Password"
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span
                  onClick={handelShowPassword}
                  className="absolute right-3 top-3.5 text-sm text-gray-600 hover:underline"
                >
                  {isPassword ? (
                    <FaRegEyeSlash size={20} />
                  ) : (
                    <FaRegEye size={20} />
                  )}
                </span>
              </div>
            </div>
            <div>
              <label className="block text-gray-700 text-sm mb-1 font-medium">
                Confirm Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-black text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 mt-2 transition"
          >
            Register
          </button>

          {/* Login Link */}
          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link
              to="/admin/login"
              className="text-blue-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default AdminRegisterPage;
