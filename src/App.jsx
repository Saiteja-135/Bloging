import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Navbar from "./compnents/Navbar";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/navbar" element={<Navbar />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default App;
// import { createBrowserRouter } from "react-router-dom";
// import Login from "../component/login/Login";
// import Register from "../component/register/Register";

// let routes=createBrowserRouter([
//       {
//         path:"/register",
//         element:<Register></Register>

//     },
//     {
//         path:"/",
//         element:<Login></Login>
//     }]);

// export default routes;