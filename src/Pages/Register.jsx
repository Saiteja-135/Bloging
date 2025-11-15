// import React, { useState, useRef } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import { registerUser } from '../store/authSlice';
// import toast from './../../node_modules/react-hot-toast/src/index';

// const Register = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const { isLoading, error: apiError } = useSelector((state) => state.auth);
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [showImageCrop, setShowImageCrop] = useState(false);
//   const [selectedImage, setSelectedImage] = useState(null);
//   const [croppedImage, setCroppedImage] = useState(null);
//   const [cropArea, setCropArea] = useState({ x: 0, y: 0, size: 200 });
//   const [isDragging, setIsDragging] = useState(false);
//   const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  
//   const fileInputRef = useRef(null);
//   const imageRef = useRef(null);
//   const canvasRef = useRef(null);

//   // SVG Icons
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

//   const UserIcon = () => (
//     <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//       <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
//     </svg>
//   );

//   const CameraIcon = () => (
//     <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
//       <path fillRule="evenodd" d="M4 5a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V7a2 2 0 00-2-2h-1.586a1 1 0 01-.707-.293l-1.121-1.121A2 2 0 0011.172 3H8.828a2 2 0 00-1.414.586L6.293 4.707A1 1 0 015.586 5H4zm6 9a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
//     </svg>
//   );

//   const ArrowLeftIcon = () => (
//     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//       <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
//     </svg>
//   );

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({ ...prev, [name]: value }));
//     if (errors[name]) {
//       setErrors(prev => ({ ...prev, [name]: '' }));
//     }
//   };

//   const validateEmail = (email) => {
//     const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return re.test(email);
//   };

//   const validatePassword = (password) => {
//     const minLength = password.length >= 8;
//     const hasUppercase = /[A-Z]/.test(password);
//     const hasLowercase = /[a-z]/.test(password);
//     const hasDigit = /\d/.test(password);
//     const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    
//     return minLength && hasUppercase && hasLowercase && hasDigit && hasSpecial;
//   };

//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.fullName.trim()) {
//       newErrors.fullName = 'All fields are required.';
//     }

//     if (!formData.email.trim()) {
//       newErrors.email = 'All fields are required.';
//     } else if (!validateEmail(formData.email)) {
//       newErrors.email = 'Enter a valid email address.';
//     }

//     if (!formData.password) {
//       newErrors.password = 'All fields are required.';
//     } else if (!validatePassword(formData.password)) {
//       newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, digit, and special character.';
//     }

//     if (!formData.confirmPassword) {
//       newErrors.confirmPassword = 'All fields are required.';
//     } else if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = 'Passwords do not match.';
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleImageSelect = (e) => {
//     const file = e.target.files[0];
//     if (file && file.type.startsWith('image/')) {
//       const reader = new FileReader();
//       reader.onload = (event) => {
//         setSelectedImage(event.target.result);
//         setShowImageCrop(true);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleMouseDown = (e) => {
//     setIsDragging(true);
//     setDragStart({ x: e.clientX - cropArea.x, y: e.clientY - cropArea.y });
//   };

//   const handleMouseMove = (e) => {
//     if (!isDragging || !imageRef.current) return;
    
//     const rect = imageRef.current.getBoundingClientRect();
//     let newX = e.clientX - dragStart.x;
//     let newY = e.clientY - dragStart.y;

//     newX = Math.max(0, Math.min(newX, rect.width - cropArea.size));
//     newY = Math.max(0, Math.min(newY, rect.height - cropArea.size));

//     setCropArea(prev => ({ ...prev, x: newX, y: newY }));
//   };

//   const handleMouseUp = () => {
//     setIsDragging(false);
//   };

//   const handleCropImage = () => {
//     if (!imageRef.current || !canvasRef.current) return;

//     const img = imageRef.current;
//     const canvas = canvasRef.current;
//     const ctx = canvas.getContext('2d');

//     const scaleX = img.naturalWidth / img.width;
//     const scaleY = img.naturalHeight / img.height;

//     canvas.width = 200;
//     canvas.height = 200;

//     ctx.drawImage(
//       img,
//       cropArea.x * scaleX,
//       cropArea.y * scaleY,
//       cropArea.size * scaleX,
//       cropArea.size * scaleY,
//       0,
//       0,
//       200,
//       200
//     );

//     setCroppedImage(canvas.toDataURL('image/jpeg'));
//     setShowImageCrop(false);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     if (!validateForm()) {
//       return;
//     }

//     const userData = {
//       fullName: formData.fullName,
//       email: formData.email,
//       password: formData.password,
//       profilePhoto: croppedImage,
//     };

//     // console.log('📝 Attempting registration with:', {
//     //   fullName: userData.fullName,
//     //   email: userData.email,
//     //   hasProfileImage: !!userData.profileImage
//     // });


//     console.log(userData);
    

//     const result = await dispatch(registerUser(userData));
    
//     if (registerUser.fulfilled.match(result)) {
//       // alert('Registration Successful! Redirecting to login...');
//       toast.success('Registration Successful! Redirecting to login...');
//       setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
//       setCroppedImage(null);
//       navigate('/login');
//     } else {
//       // alert(result.payload?.message || 'Registration failed. Please try again.');
//       toast.error(result.payload?.message || 'Registration failed. Please try again.');
//     }
//   };

//   if (showImageCrop) {
//     return (
//       <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
//         <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4">
//           <div className="flex justify-between items-center mb-4">
//             <h3 className="text-xl font-semibold">Crop Image</h3>
//             <button onClick={() => setShowImageCrop(false)} className="text-gray-500 hover:text-gray-700 text-2xl">
//               ✕
//             </button>
//           </div>
          
//           <div 
//             className="relative inline-block"
//             onMouseMove={handleMouseMove}
//             onMouseUp={handleMouseUp}
//             onMouseLeave={handleMouseUp}
//           >
//             <img
//               ref={imageRef}
//               src={selectedImage}
//               alt="Selected"
//               className="max-w-full max-h-96"
//               draggable={false}
//             />
//             <div
//               className="absolute border-4 border-white shadow-lg cursor-move"
//               style={{
//                 left: `${cropArea.x}px`,
//                 top: `${cropArea.y}px`,
//                 width: `${cropArea.size}px`,
//                 height: `${cropArea.size}px`,
//                 boxShadow: '0 0 0 9999px rgba(0,0,0,0.5)'
//               }}
//               onMouseDown={handleMouseDown}
//             >
//               <div className="absolute inset-0 grid grid-cols-3 grid-rows-3">
//                 {[...Array(9)].map((_, i) => (
//                   <div key={i} className="border border-white border-opacity-30"></div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <canvas ref={canvasRef} className="hidden"></canvas>

//           <div className="flex gap-3 mt-4">
//             <button
//               onClick={() => setShowImageCrop(false)}
//               className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={handleCropImage}
//               className="flex-1 px-4 py-2 bg-blue-800 text-white rounded-md hover:bg-blue-900"
//             >
//               Crop & Save
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-cyan-50 via-sky-100 to-teal-100 p-4">
//       <div className="flex bg-white rounded-3xl shadow-2xl overflow-hidden w-full max-w-6xl h-[90vh]">
//         <div className="w-1/2 flex flex-col justify-center p-12 bg-gradient-to-br from-cyan-100 to-sky-200">
//           <button 
//             onClick={() => navigate('/login')}
//             className="flex items-center gap-2 text-blue-800 mb-6 hover:underline"
//           >
//             <ArrowLeftIcon /> Back to Login
//           </button>

//           <h2 className="text-3xl font-bold mb-2">Create your account</h2>
          
//           {apiError && (
//             <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
//               {apiError}
//             </div>
//           )}

//           <div className="flex items-center gap-6 my-6">
//             <div className="relative">
//               <div 
//                 onClick={() => fileInputRef.current?.click()}
//                 className="w-32 h-32 rounded-full bg-sky-300 flex items-center justify-center cursor-pointer hover:bg-sky-400 transition overflow-hidden"
//               >
//                 {croppedImage ? (
//                   <img src={croppedImage} alt="Profile" className="w-full h-full object-cover" />
//                 ) : (
//                   <div className="text-white">
//                     <CameraIcon />
//                   </div>
//                 )}
//               </div>
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept="image/*"
//                 onChange={handleImageSelect}
//                 className="hidden"
//               />
//             </div>
//             <div>
//               <p className="text-white font-medium">Upload Photo</p>
//               <p className="text-sm text-sky-700">Click to upload</p>
//             </div>
//           </div>

//           <form className="space-y-4" onSubmit={handleSubmit}>
//             <div>
//               <div className="relative">
//                 <div className="absolute right-3 top-3 text-gray-400">
//                   <UserIcon />
//                 </div>
//                 <input
//                   type="text"
//                   name="fullName"
//                   placeholder="Enter name"
//                   value={formData.fullName}
//                   onChange={handleChange}
//                   className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>
//               {errors.fullName && <p className="text-red-600 text-sm mt-1">{errors.fullName}</p>}
//             </div>

//             <div>
//               <div className="relative">
//                 <div className="absolute right-3 top-3 text-gray-400">
//                   <EnvelopeIcon />
//                 </div>
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Email address"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   disabled={isLoading}
//                 />
//               </div>
//               {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
//             </div>

//             <div className="grid grid-cols-2 gap-3">
//               <div>
//                 <div className="relative">
//                   <div className="absolute right-3 top-3 text-gray-400">
//                     <LockIcon />
//                   </div>
//                   <input
//                     type="password"
//                     name="password"
//                     placeholder="Password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     disabled={isLoading}
//                   />
//                 </div>
//                 {errors.password && <p className="text-red-600 text-xs mt-1">{errors.password}</p>}
//               </div>

//               <div>
//                 <div className="relative">
//                   <div className="absolute right-3 top-3 text-gray-400">
//                     <LockIcon />
//                   </div>
//                   <input
//                     type="password"
//                     name="confirmPassword"
//                     placeholder="Confirm"
//                     value={formData.confirmPassword}
//                     onChange={handleChange}
//                     className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     disabled={isLoading}
//                   />
//                 </div>
//                 {errors.confirmPassword && <p className="text-red-600 text-xs mt-1">{errors.confirmPassword}</p>}
//               </div>
//             </div>

//             <p className="text-xs text-sky-700">
//               Use 8 or more characters with a mix of letters, number & symbol
//             </p>

//             <div className="flex items-center justify-between pt-4">
//               <button
//                 type="button"
//                 onClick={() => navigate('/login')}
//                 className="text-blue-800 font-medium hover:underline"
//                 disabled={isLoading}
//               >
//                 Sign in instead
//               </button>
//               <button
//                 type="submit"
//                 className="px-8 py-3 bg-blue-800 text-white rounded-lg font-medium hover:bg-blue-900 transition disabled:opacity-50 disabled:cursor-not-allowed"
//                 disabled={isLoading}
//               >
//                 {isLoading ? 'Registering...' : 'Register'}
//               </button>
//             </div>
//           </form>
//         </div>

//         <div className="w-1/2 bg-gradient-to-br from-teal-400 to-cyan-500 flex items-center justify-center p-8">
//           <div className="text-center">
//             <img
//               src="../assets/person.png"
//               alt="Registration"
//               className="w-full max-w-md mx-auto"
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Register;


import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../store/authSlice';
import Cropper from 'react-easy-crop';
import toast from 'react-hot-toast';
import person3 from '../assets/person3.png';

const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error: apiError } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [showErrors, setShowErrors] = useState(true);

  // Cropper state
  const [showCropper, setShowCropper] = useState(false);
  const [imageSrc, setImageSrc] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [croppedDataUrl, setCroppedDataUrl] = useState(null);

  const fileInputRef = useRef(null);

  // Icons: name and email use the same '@'
  const AtIcon = () => (
    <span className="w-5 h-5 inline-flex items-center justify-center text-gray-500">@</span>
  );
  const EyeIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/>
      <circle cx="12" cy="12" r="3" strokeWidth="2" />
    </svg>
  );
  const EyeSlashIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18M10.585 10.585A3 3 0 0112 9c1.657 0 3 1.343 3 3 0 .515-.13 1-.357 1.424M6.11 6.11C3.94 7.39 2.3 9.16 1 12c0 0 4 7 11 7 2.039 0 3.845-.5 5.39-1.29M13.414 13.414L21 21"/>
    </svg>
  );
  const ArrowLeftIcon = () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
      <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
    </svg>
  );

  // validators
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const isStrong = (p) => p.length >= 8 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /\d/.test(p) && /[!@#$%^&*(),.?":{}|<>]/.test(p);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    // live validation
    if (name === 'fullName') setErrors(prev => ({ ...prev, fullName: value.trim() ? '' : 'All fields are required.' }));
    if (name === 'email') setErrors(prev => ({ ...prev, email: !value.trim() ? 'All fields are required.' : (isEmail(value) ? '' : 'Enter a valid email address.') }));
    if (name === 'password') {
      setErrors(prev => ({ ...prev, password: !value ? 'All fields are required.' : (isStrong(value) ? '' : 'Password must be at least 8 characters with uppercase, lowercase, digit, and special character.') }));
      if (formData.confirmPassword) {
        setErrors(prev => ({ ...prev, confirmPassword: value === formData.confirmPassword ? '' : 'Passwords do not match.' }));
      }
    }
    if (name === 'confirmPassword') setErrors(prev => ({ ...prev, confirmPassword: value === formData.password ? '' : 'Passwords do not match.' }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'All fields are required.';
    if (!formData.email.trim()) newErrors.email = 'All fields are required.';
    else if (!isEmail(formData.email)) newErrors.email = 'Enter a valid email address.';
    if (!formData.password) newErrors.password = 'All fields are required.';
    else if (!isStrong(formData.password)) newErrors.password = 'Password must be at least 8 characters with uppercase, lowercase, digit, and special character.';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'All fields are required.';
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // image select
  const onSelectFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener('load', () => {
      setImageSrc(reader.result.toString());
      setShowCropper(true);
      setCrop({ x: 0, y: 0 });
      setZoom(1);
    });
    reader.readAsDataURL(file);
  };

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  // convert the cropped area to dataURL
  const getCroppedImageDataUrl = async (imageSrc, cropPixels) => {
    const image = await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.src = imageSrc;
    });

    const canvas = document.createElement('canvas');
    // make a square output and then show as circle
    const size = Math.max(cropPixels.width, cropPixels.height);
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    // Fill transparent background
    ctx.clearRect(0, 0, size, size);

    ctx.drawImage(
      image,
      cropPixels.x,
      cropPixels.y,
      cropPixels.width,
      cropPixels.height,
      0,
      0,
      size,
      size
    );

    return canvas.toDataURL('image/jpeg', 0.92);
  };

  const handleCropSave = async () => {
    if (!imageSrc || !croppedAreaPixels) return;
    const dataUrl = await getCroppedImageDataUrl(imageSrc, croppedAreaPixels);
    setCroppedDataUrl(dataUrl);
    setShowCropper(false);
  };

  const dataURLtoBlob = (dataUrl) => {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    const u8 = new Uint8Array(bstr.length);
    for (let i = 0; i < bstr.length; i++) u8[i] = bstr.charCodeAt(i);
    return new Blob([u8], { type: mime });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    // build data for thunk (backend expects: email, username, password, profilePhoto)
    let photoBlob = null;
    if (croppedDataUrl) {
      const blob = dataURLtoBlob(croppedDataUrl);
      photoBlob = new File([blob], 'profile.jpg', { type: blob.type });
    }

    const result = await dispatch(
      registerUser({
        email: formData.email,
        username: formData.fullName, // map fullName -> username (your backend requirement)
        password: formData.password,
        photoBlob
      })
    );

    if (registerUser.fulfilled.match(result)) {
      toast.success('Registration Successful! Redirecting to login...');
      setFormData({ fullName: '', email: '', password: '', confirmPassword: '' });
      setCroppedDataUrl(null);
      navigate('/login');
    } else {
      toast.error(result.payload?.message || 'Registration failed. Please try again.');
    }
  };

  // Cropper modal (round mask; drag + zoom)
  if (showCropper) {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 w-full max-w-2xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold">Adjust your photo</h3>
            <button onClick={() => setShowCropper(false)} className="text-gray-500 hover:text-gray-700 text-2xl">✕</button>
          </div>

          <div className="relative w-full h-[380px] bg-black/10 rounded-md overflow-hidden">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              cropShape="round"
              showGrid={true}
              aspect={1}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
              restrictPosition={true}
            />
          </div>

          <div className="mt-4">
            <input
              type="range"
              min={1}
              max={3}
              step={0.01}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full"
            />
          </div>

          <div className="flex gap-3 mt-4">
            <button onClick={() => setShowCropper(false)} className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100">Cancel</button>
            <button onClick={handleCropSave} className="flex-1 px-4 py-2 bg-blue-800 text-white rounded-md hover:bg-blue-900">Crop & Save</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-sky-100 to-sky-300 pt-6 p-4">
      <div className="flex  bg-sky-100  rounded-3xl shadow-2xl overflow-hidden w-full max-w-6xl h-[90vh]">
        <div className="w-1/2 flex flex-col justify-center p-12 bg-gradient-to-br from-cyan-1">
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 text-blue-800 mb-6 hover:underline"
          >
            <ArrowLeftIcon /> Back to Login
          </button>

          <h2 className="text-3xl font-bold mb-2">Create your account</h2>

          {apiError && showErrors && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded text-sm">
              {apiError}
            </div>
          )}

          {/* Avatar area — click to choose file; preview is perfectly circular */}
          <div className="flex items-center gap-6 my-6">
            <div className="relative">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="w-32 h-32 rounded-full bg-sky-300 flex items-center justify-center cursor-pointer hover:bg-sky-400 transition overflow-hidden"
              >
                {croppedDataUrl ? (
                  <img src={croppedDataUrl} alt="Profile" className="w-full h-full object-cover rounded-full" />
                ) : (
                  <div className="text-white text-2xl">+</div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={onSelectFile}
                className="hidden"
              />
            </div>
            <div>
              <p className="text-white font-medium">Upload Photo</p>
              <p className="text-sm text-sky-700">Click to upload, then adjust to fit the circle</p>
            </div>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Full Name with @ icon (same as email) */}
            <div>
              <div className="relative">
                <div className="absolute right-3 top-3 text-gray-400">
                  <AtIcon />
                </div>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isLoading}
                />
              </div>
              {errors.fullName && <p className="text-red-600 text-sm mt-1">{showErrors ? errors.fullName : ''}</p>}
            </div>

            {/* Email with @ icon */}
            <div>
              <div className="relative">
                <div className="absolute right-3 top-3 text-gray-400">
                  <AtIcon />
                </div>
                <input
                  type="email"
                  name="email"
                  placeholder="Email address"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  disabled={isLoading}
                />
              </div>
              {errors.email && <p className="text-red-600 text-sm mt-1">{showErrors ? errors.email : ''}</p>}
            </div>

            {/* Password / Confirm — eye on RIGHT (same position as previous lock) */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => { setShowPwd(v => !v); setShowErrors(v => !v); }}
                    className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
                    aria-label="Toggle password visibility and errors"
                    tabIndex={-1}
                  >
                    {showPwd ? <EyeSlashIcon /> : <EyeIcon />}
                  </button>

                  <input
                    type={showPwd ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                </div>
                {errors.password && <p className="text-red-600 text-xs mt-1">{showErrors ? errors.password : ''}</p>}
              </div>

              <div>
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => { setShowConfirmPwd(v => !v); setShowErrors(v => !v); }}
                    className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
                    aria-label="Toggle confirm password visibility and errors"
                    tabIndex={-1}
                  >
                    {showConfirmPwd ? <EyeSlashIcon /> : <EyeIcon />}
                  </button>

                  <input
                    type={showConfirmPwd ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full p-3 pr-10 rounded-lg border border-gray-300 bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    disabled={isLoading}
                  />
                </div>
                {errors.confirmPassword && <p className="text-red-600 text-xs mt-1">{showErrors ? errors.confirmPassword : ''}</p>}
              </div>
            </div>

            <p className="text-xs text-sky-700">
              Use 8 or more characters with a mix of letters, number & symbol
            </p>

            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-blue-800 font-medium hover:underline"
                disabled={isLoading}
              >
                Sign in instead
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-blue-800 text-white rounded-lg font-medium hover:bg-blue-900 transition disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isLoading}
              >
                {isLoading ? 'Registering...' : 'Register'}
              </button>
            </div>
          </form>
        </div>
<div className="w-full md:w-1/2 h-full p-0">
  <div className="w-full h-full min-h-[500px] bg-[#38d6c4] rounded-xl overflow-hidden">
    <img
      src={person3}
      alt="illustration"
      className="w-full h-full object-cover"
    />
  </div>
</div>


<h1>hi</h1>
      </div>
    </div>
  );
};

export default Register;
