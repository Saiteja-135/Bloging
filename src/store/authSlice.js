// import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// const API_BASE_URL = 'http://192.168.0.86:5000';

// // ✅ REGISTER (multipart/form-data + photo Blob)
// export const registerUser = createAsyncThunk(
//   'auth/register',
//   async ({ email, username, password, photoBlob }, { rejectWithValue }) => {
//     try {
//       const formData = new FormData();
//       formData.append("email", email);
//       formData.append("username", username);
//       formData.append("password", password);
//       formData.append("profilePhoto", photoBlob); // ✅ Blob/File object

//       const response = await fetch(`${API_BASE_URL}/api/users/register`, {
//         method: 'POST',
//         body: formData,
//       });

//       const data = await response.json();
//       if (!response.ok) return rejectWithValue({ message: data.message || "Registration failed" });
//       return data;

//     } catch (error) {
//       return rejectWithValue({ message: error.message || "Network Error" });
//     }
//   }
// );

// // ✅ LOGIN (JSON)
// export const loginUser = createAsyncThunk(
//   'auth/login',
//   async (credentials, { rejectWithValue }) => {
//     try {
//       const response = await fetch(`${API_BASE_URL}/api/users/login`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(credentials),
//       });

//       const data = await response.json();
//       if (!response.ok) return rejectWithValue({ message: data.message || "Login failed" });
//       return data;

//     } catch (error) {
//       return rejectWithValue({ message: error.message || "Network Error" });
//     }
//   }
// );

// const authSlice = createSlice({
//   name: 'auth',
//   initialState: { user: null, isLoading: false, error: null, isAuthenticated: false },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       .addCase(registerUser.pending, (s)=>{s.isLoading=true})
//       .addCase(registerUser.fulfilled, (s)=>{s.isLoading=false})
//       .addCase(registerUser.rejected, (s,a)=>{s.isLoading=false;s.error=a.payload?.message})

//       .addCase(loginUser.pending, (s)=>{s.isLoading=true})
//       .addCase(loginUser.fulfilled, (s,a)=>{s.isLoading=false;s.user=a.payload;s.isAuthenticated=true})
//       .addCase(loginUser.rejected, (s,a)=>{s.isLoading=false;s.error=a.payload?.message});
//   },
// });

// export default authSlice.reducer;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE_URL = 'http://192.168.0.86:5000';

// REGISTER (multipart/form-data)
export const registerUser = createAsyncThunk(
  'auth/register',
  async ({ email, username, password, photoBlob }, { rejectWithValue }) => {
    try {
      const fd = new FormData();
      fd.append('email', email);
      fd.append('username', username);
      fd.append('password', password);
      if (photoBlob) fd.append('profilePhoto', photoBlob);

      const response = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: 'POST',
        body: fd,
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        return rejectWithValue({ message: data?.message || 'Registration failed' });
      }
      return data;
    } catch (error) {
      return rejectWithValue({ message: error.message || 'Network Error' });
    }
  }
);

// LOGIN (JSON)
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        return rejectWithValue({ message: data?.message || 'Login failed' });
      }
      return data;
    } catch (error) {
      return rejectWithValue({ message: error.message || 'Network Error' });
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null, isLoading: false, error: null, isAuthenticated: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (s)=>{ s.isLoading = true; s.error = null; })
      .addCase(registerUser.fulfilled, (s)=>{ s.isLoading = false; })
      .addCase(registerUser.rejected, (s,a)=>{ s.isLoading = false; s.error = a.payload?.message || 'Registration failed'; })

      .addCase(loginUser.pending, (s)=>{ s.isLoading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s,a)=>{ s.isLoading = false; s.user = a.payload; s.isAuthenticated = true; })
      .addCase(loginUser.rejected, (s,a)=>{ s.isLoading = false; s.error = a.payload?.message || 'Login failed'; });
  },
});

export default authSlice.reducer;
