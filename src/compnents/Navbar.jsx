import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation(); 

  return (
    <nav className="w-full bg-sky-500 text-white py-3 px-6 flex justify-between items-center shadow-md fixed top-0 left-0 z-50">
      <Link to="/" className="text-2xl font-bold tracking-wide hover:text-white">
        MyBlog
      </Link>

      <div className="space-x-6">
        <Link
          to="/login"
          className={`hover:text-sky-100 transition-colors ${
            location.pathname === "/login" ? "font-semibold underline" : ""
          }`}
        >
          Login
        </Link>
        <Link
          to="/register"
          className={`hover:text-sky-100 transition-colors ${
            location.pathname === "/register" ? "font-semibold underline" : ""
          }`}
        >
          Register
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;


// import React from "react";
// import { Link, useLocation } from "react-router-dom";

// const Navbar = () => {
//   const location = useLocation();

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-sky-500 text-white py-3 px-6 flex justify-between items-center shadow-md z-50">
//       <h1 className="text-2xl font-bold tracking-wide">MyBlog</h1>

//       <div className="space-x-6 text-lg hidden sm:flex">
//         <Link
//           to="/login"
//           className={`hover:underline ${
//             location.pathname === "/login" ? "font-semibold underline" : ""
//           }`}
//         >
//           Login
//         </Link>
//         <Link
//           to="/register"
//           className={`hover:underline ${
//             location.pathname === "/register" ? "font-semibold underline" : ""
//           }`}
//         >
//           Register
//         </Link>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
