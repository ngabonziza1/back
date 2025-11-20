// // src/components/Navigation.tsx
// import React from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Navigation = () => {
//   const location = useLocation();
//   const { user, logout, isAuthenticated } = useAuth();

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <Link to="/" className="text-xl font-bold text-gray-800">
//               Learning Portal
//             </Link>
//           </div>
//           <div className="flex items-center space-x-4">
//             <Link 
//               to="/" 
//               className={`px-3 py-2 rounded-md text-sm font-medium ${
//                 location.pathname === '/' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-100'
//               }`}
//             >
//               Home
//             </Link>
//             <Link 
//               to="/resources" 
//               className={`px-3 py-2 rounded-md text-sm font-medium ${
//                 location.pathname === '/resources' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-100'
//               }`}
//             >
//               Resources
//             </Link>
//             {isAuthenticated && (
//               <Link 
//                 to="/admin" 
//                 className={`px-3 py-2 rounded-md text-sm font-medium ${
//                   location.pathname === '/admin' ? 'bg-blue-500 text-white' : 'text-gray-700 hover:bg-gray-100'
//                 }`}
//               >
//                 Admin
//               </Link>
//             )}
//             {isAuthenticated ? (
//               <button 
//                 onClick={logout} 
//                 className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
//               >
//                 Logout
//               </button>
//             ) : (
//               <Link 
//                 to="/login" 
//                 className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100"
//               >
//                 Login
//               </Link>
//             )}
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navigation;