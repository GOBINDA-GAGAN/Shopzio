import { Link } from "react-router-dom";
import "animate.css";
import { MdErrorOutline } from "react-icons/md";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 to-white animate__animated animate__fadeIn">
      <div className="bg-white shadow-lg rounded-2xl p-10 text-center max-w-md w-full">
        <MdErrorOutline className="text-6xl text-blue-500 mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-gray-800 mb-2">404</h1>
        <p className="text-gray-600 mb-6">Oops! The page you’re looking for doesn’t exist.</p>

        <Link
          to="/admin/dashboard"
          className="px-6 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all duration-300"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
