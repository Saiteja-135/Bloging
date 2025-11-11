// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from 'react-redux';
// import { loginUser } from '../store/authSlice';
// import person from "../assets/person2.png";
// import toast from 'react-hot-toast';

// const Login = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isLoading, error } = useSelector((state) => state.auth);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   // eye + error toggle
//   const [showPwd, setShowPwd] = useState(false);
//   const [showErrors, setShowErrors] = useState(true);

//   const EnvelopeIcon = () => (
//     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//       <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
//       <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
//     </svg>
//   );
//   const LockIcon = () => (
//     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//       <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
//     </svg>
//   );
//   const EyeIcon = () => (
//     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/>
//       <circle cx="12" cy="12" r="3" strokeWidth="2" />
//     </svg>
//   );
//   const EyeSlashIcon = () => (
//     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//       <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.585 10.585A3 3 0 0112 9c1.657 0 3 1.343 3 3 0 .515-.13 1-.357 1.424M6.11 6.11C3.94 7.39 2.3 9.16 1 12c0 0 4 7 11 7 2.039 0 3.845-.5 5.39-1.29M13.414 13.414L21 21"/>
//     </svg>
//   );

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     const credentials = { email: email.trim(), password };
//     const result = await dispatch(loginUser(credentials));
//     if (loginUser.fulfilled.match(result)) {
//       toast.success('Login Successful!');
//       navigate("/navbar");
//     } else {
//       if (showErrors) toast.error(result.payload?.message || 'Invalid credentials. Please try again.');
//     }
//   };

//   return (
//     <div className="flex items-center justify-center w-screen h-screen bg-gradient-to-br from-sky-100 to-sky-300 pt-20 sm:pt-16">
//       <div className="flex bg-sky-100 rounded-2xl shadow-lg overflow-hidden w-[90%] max-w-5xl h-auto sm:h-[80vh] flex-col sm:flex-row">
//         <div className="w-full sm:w-1/2 flex flex-col justify-center p-8">
//           <h2 className="text-2xl font-semibold mb-6">Welcome Back</h2>
//           <div className="mb-1"><h3>please enter your details</h3></div>

//           {error && showErrors && (
//             <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
//               {error}
//             </div>
//           )}

//           <form className="space-y-4" onSubmit={handleLogin}>
//             <div className="relative">
//               <div className="absolute right-3 top-3 text-gray-400">
//                 <EnvelopeIcon />
//               </div>
//               <input
//                 type="email"
//                 placeholder="Email address"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full p-3 pr-10 rounded-md border"
//                 required
//                 disabled={isLoading}
//               />
//             </div>

//             <div className="relative">
//               {/* lock icon RHS as-is */}
//               <div className="absolute right-3 top-3 text-gray-400">
//                 <LockIcon />
//               </div>

//               {/* eye button LHS toggles password + error visibility */}
//               <button
//                 type="button"
//                 onClick={() => { setShowPwd(v => !v); setShowErrors(v => !v); }}
//                 className="absolute left-3 top-2.5 text-gray-500 hover:text-gray-700"
//                 aria-label="Toggle password visibility and errors"
//                 tabIndex={-1}
//               >
//                 {showPwd ? <EyeSlashIcon /> : <EyeIcon />}
//               </button>

//               <input
//                 type={showPwd ? "text" : "password"}
//                 placeholder="Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full p-3 pl-10 pr-10 rounded-md border"
//                 required
//                 disabled={isLoading}
//               />
//             </div>

//             <button 
//               type="submit" 
//               className="w-full bg-blue-800 text-white py-3 rounded-md hover:bg-blue-900 disabled:opacity-50 disabled:cursor-not-allowed"
//               disabled={isLoading}
//             >
//               {isLoading ? 'Logging in...' : 'Login'}
//             </button>
//           </form>

//           <p className="text-blue-800 text-sm mt-3 cursor-pointer hover:underline text-center sm:text-left" onClick={() => navigate("/register")}>
//             Don't have an account? Register
//           </p>
//         </div>

//         <div className="hidden sm:block sm:w-1/2 bg-gradient-to-br from-sky-200 to-sky-400">
//           <img src={person} alt="login" className="w-full h-full object-cover" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/authSlice";
import person from "../assets/person2.png";
import toast from "react-hot-toast";
import { FaEnvelope, FaEye, FaEyeSlash } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      if (!emailValid) {
        toast.error("Please enter a valid email address");
        return;
      }
      if (!password) {
        toast.error("Password is required");
        return;
      }
      
      const result = await dispatch(loginUser({ email: email.trim(), password }));
      if (result.meta.requestStatus === 'fulfilled') {
        toast.success("Login Successful!");
        navigate("/navbar");  // Navigate to navbar after successful login
      } else {
        toast.error(result.payload?.message || "Invalid credentials. Please try again.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-center w-screen h-screen bg-gradient-to-br from-sky-100 to-sky-300 pt-6">
      <div className="flex bg-sky-100 rounded-2xl shadow-lg overflow-hidden w-[90%] max-w-5xl h-auto lg:h-[80vh] flex-col lg:flex-row">

        {/* FORM SIDE */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center p-8">
          <h2 className="text-2xl font-semibold mb-1">Welcome Back</h2>
          <p className="mb-6 text-gray-600">Please enter your details</p>

          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
              {error}
            </div>
          )}

          <form className="space-y-4" onSubmit={handleLogin}>
            {/* Email */}
            <div className="relative">
              <FaEnvelope className="absolute right-3 top-3 text-gray-400" />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 pr-10 rounded-md border focus:ring-2 focus:ring-blue-500 transition"
                required
              />
              {!emailValid && email.length > 0 && (
                <p className="text-red-600 text-xs mt-1">Enter a valid email.</p>
              )}
            </div>

            {/* Password */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
              >
                {showPwd ? <FaEyeSlash /> : <FaEye />}
              </button>

              <input
                type={showPwd ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pr-10 rounded-md border focus:ring-2 focus:ring-blue-500 transition"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-800 text-white py-3 rounded-md hover:bg-blue-900 transition disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p
            className="text-blue-800 text-sm mt-3 cursor-pointer hover:underline text-center lg:text-left"
            onClick={() => navigate("/register")}
          >
            Don't have an account? Register
          </p>
        </div>

        {/* IMAGE SIDE (Hidden on mobile) */}
        <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-sky-200 to-sky-400">
          <img src={person} alt="login" className="w-full h-full object-cover" />
        </div>

      </div>
    </div>
  );
};

export default Login;
