import { FaEnvelope, FaLock, FaFacebook, FaApple } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link } from "react-router-dom";
import { FaRegEyeSlash } from "react-icons/fa";
import { FaRegEye } from "react-icons/fa";
import { useState } from "react";

const AdminLoginPage = () => {
  const [isPassword, setIsPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const handelShowPassword = () => {
    setIsPassword(!isPassword);
  };
  const handleChange = (e) => {
  const { name, value } = e.target;
  setFormData({
    ...formData,
    [name]: value.trim(),
  });
};

  const handelFromSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-100 to-white">

      <div className="bg-white/70 backdrop-blur-xl shadow-xl rounded-3xl p-8 w-[90%] max-w-md border border-white/40">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-blue-600 p-3 rounded-full text-white">
            <FaLock className="w-6 h-6" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Sign in with email
        </h2>
        <p className="text-center text-gray-500 text-sm mt-1 mb-6">
          Make a new doc to bring your words, data, and teams together — for
          free.
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handelFromSubmit}>
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              onChange={handleChange}
              value={formData.email}
              required
              type="email"
              name="email"
              placeholder="Email"
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              onChange={handleChange}
              value={formData.password}
              type="password"
              name="password"
              placeholder="Password"
              className="w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span
              onClick={handelShowPassword}
              className="absolute right-3 top-4 text-sm text-gray-600 hover:underline"
            >
              {isPassword ? (
                <FaRegEyeSlash size={20} />
              ) : (
                <FaRegEye size={20} />
              )}
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition"
          >
            Get Started
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <hr className="flex-1 border-gray-300" />
          <span className="mx-2 text-sm text-gray-500">Or sign in with</span>
          <hr className="flex-1 border-gray-300" />
        </div>

        {/* Social Login Buttons */}
        <div className="flex justify-center gap-4">
          <button className="p-3 rounded-xl border hover:bg-gray-100 transition">
            <FcGoogle className="text-red-500 w-5 h-5" />
          </button>
          <button className="p-3 rounded-xl border hover:bg-gray-100 transition">
            <FaFacebook className="text-blue-600 w-5 h-5" />
          </button>
          <button className="p-3 rounded-xl border hover:bg-gray-100 transition">
            <FaApple className="text-gray-800 w-5 h-5" />
          </button>
        </div>

        {/* Signup link */}
        <p className="text-center text-sm text-gray-600 mt-6">
          Don't have an account?{" "}
          <Link
            to="/admin/register"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AdminLoginPage;
