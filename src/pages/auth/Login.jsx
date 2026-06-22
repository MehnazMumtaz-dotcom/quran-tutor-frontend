// import { useState } from "react";
// import { useAuth } from "../auth"; // adjust path if needed

// export default function Login() {

//   const { login } = useAuth();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("admin");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     // simple validation (frontend only)
//     if (!email || !password) {
//       alert("Please fill all fields");
//       return;
//     }

//     login(email, password, role);
//   };

//   return (
//     <div className="h-screen flex items-center justify-center bg-[#f8f5f0]">

//       {/* CARD */}
//       <form
//         onSubmit={handleLogin}
//         className="w-full max-w-md bg-white border border-[#E6D3B3] rounded-2xl shadow-lg p-6"
//       >

//         {/* HEADER */}
//         <div className="text-center mb-6">
//           <h1 className="text-xl font-bold text-[#92400e]">
//             Online Quran Tutoring System
//           </h1>
//           <p className="text-xs text-gray-500 mt-1">
//             Secure Access Portal
//           </p>
//         </div>

//         {/* ROLE */}
//         <div className="mb-4">
//           <label className="text-sm text-gray-600">Login As</label>
//           <select
//             value={role}
//             onChange={(e) => setRole(e.target.value)}
//             className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C19A6B]"
//           >
//             <option value="superadmin">Super Admin</option>
//             <option value="admin">Admin Staff</option>
//             <option value="tutor">Tutor</option>
//             <option value="student">Student</option>
//           </select>
//         </div>

//         {/* EMAIL */}
//         <div className="mb-4">
//           <label className="text-sm text-gray-600">Email</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             placeholder="Enter email"
//             className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C19A6B]"
//           />
//         </div>

//         {/* PASSWORD */}
//         <div className="mb-5">
//           <label className="text-sm text-gray-600">Password</label>
//           <input
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             placeholder="Enter password"
//             className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#C19A6B]"
//           />
//         </div>

//         {/* BUTTON */}
//         <button
//           type="submit"
//           className="w-full bg-[#C19A6B] hover:bg-[#a87f55] text-white py-2 rounded-lg font-medium transition"
//         >
//           Login
//         </button>

//         {/* FOOTER SECURITY NOTE */}
//         <p className="text-[10px] text-center text-gray-400 mt-4">
//           All activities are monitored for security & compliance
//         </p>

//       </form>

//     </div>
//   );
// }