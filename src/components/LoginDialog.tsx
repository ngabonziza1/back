// // // // // // // src/components/LoginDialog.tsx  (only corrected code)
// // // // // // import { useState } from "react";
// // // // // // import axios from "axios";
// // // // // // import {
// // // // // //   Dialog,
// // // // // //   DialogContent,
// // // // // //   DialogDescription,
// // // // // //   DialogFooter,
// // // // // //   DialogHeader,
// // // // // //   DialogTitle,
// // // // // //   DialogTrigger,
// // // // // // } from "./ui/dialog";
// // // // // // import { Button } from "./ui/button";
// // // // // // import { Input } from "./ui/input";
// // // // // // import { Label } from "./ui/label";
// // // // // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // // // // // import { LogIn } from "lucide-react";

// // // // // // const API = "http://localhost:5000/api";

// // // // // // export function LoginDialog() {
// // // // // //   const [email, setEmail] = useState("");
// // // // // //   const [password, setPassword] = useState("");
// // // // // //   const [role, setRole] = useState("");
// // // // // //   const [open, setOpen] = useState(false);

// // // // // //   const handleLogin = async (e: React.FormEvent) => {
// // // // // //     e.preventDefault();
// // // // // //     if (!role) { alert("Please select your role!"); return; }
// // // // // //     try {
// // // // // //       const { data } = await axios.post(`${API}/auth/login`, { email, password });
// // // // // //       localStorage.setItem("token", data.token);
// // // // // //       setOpen(false);
// // // // // //     } catch (err: any) {
// // // // // //       alert(err.response?.data?.error || "Login failed");
// // // // // //     }
// // // // // //   };

// // // // // //   const roleDescriptions: Record<string, string> = {
// // // // // //     "academic-student": "Access your academic courses and learning materials.",
// // // // // //     "tvet-student": "Continue your technical training and workshop sessions.",
// // // // // //     "instructor": "Manage your courses and interact with your students.",
// // // // // //     "administrator": "Access administrative dashboard and management tools.",
// // // // // //   };

// // // // // //   return (
// // // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // // //       <DialogTrigger asChild>
// // // // // //         <Button variant="outline" className="gap-2">
// // // // // //           <LogIn className="w-4 h-4" />
// // // // // //           Login
// // // // // //         </Button>
// // // // // //       </DialogTrigger>
// // // // // //       <DialogContent className="sm:max-w-[425px] bg-white backdrop-blur-md">
// // // // // //         <DialogHeader>
// // // // // //           <DialogTitle>Welcome Back</DialogTitle>
// // // // // //           <DialogDescription>Login to your account to access all features and programs.</DialogDescription>
// // // // // //         </DialogHeader>
// // // // // //         <form onSubmit={handleLogin} className="space-y-4 mt-4">
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="login-email">Email</Label>
// // // // // //             <Input id="login-email" type="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
// // // // // //           </div>
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="login-password">Password</Label>
// // // // // //             <Input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
// // // // // //           </div>
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="login-role">Login as</Label>
// // // // // //             <Select value={role} onValueChange={setRole} required>
// // // // // //               <SelectTrigger id="login-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
// // // // // //               <SelectContent>
// // // // // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // // // // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // // // // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // // // // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // // // // //               </SelectContent>
// // // // // //             </Select>
// // // // // //             {role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[role]}</p>}
// // // // // //           </div>
// // // // // //           <div className="flex items-center justify-between">
// // // // // //             <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
// // // // // //           </div>
// // // // // //           <Button type="submit" className="w-full">Login</Button>
// // // // // //           <p className="text-center text-sm text-gray-600">
// // // // // //             Don't have an account?{" "}
// // // // // //             <button type="button" className="text-blue-600 hover:underline" onClick={() => setOpen(false)}>Register here</button>
// // // // // //           </p>
// // // // // //         </form>
// // // // // //       </DialogContent>
// // // // // //     </Dialog>
// // // // // //   );
// // // // // // }

// // // // // // src/components/LoginDialog.tsx
// // // // // import { useState } from "react";
// // // // // import { useNavigate } from "react-router-dom";  // Import useNavigate
// // // // // import axios from "axios";
// // // // // import {
// // // // //   Dialog,
// // // // //   DialogContent,
// // // // //   DialogDescription,
// // // // //   DialogFooter,
// // // // //   DialogHeader,
// // // // //   DialogTitle,
// // // // //   DialogTrigger,
// // // // // } from "./ui/dialog";
// // // // // import { Button } from "./ui/button";
// // // // // import { Input } from "./ui/input";
// // // // // import { Label } from "./ui/label";
// // // // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // // // // import { LogIn } from "lucide-react";

// // // // // const API = "http://localhost:5000/api";

// // // // // export function LoginDialog() {
// // // // //   const [email, setEmail] = useState("");
// // // // //   const [password, setPassword] = useState("");
// // // // //   const [role, setRole] = useState("");
// // // // //   const [open, setOpen] = useState(false);
// // // // //   const navigate = useNavigate();  // Initialize navigate

// // // // //   const handleLogin = async (e: React.FormEvent) => {
// // // // //     e.preventDefault();
// // // // //     if (!role) { alert("Please select your role!"); return; }
// // // // //     try {
// // // // //       const { data } = await axios.post(`${API}/auth/login`, { email, password });
// // // // //       localStorage.setItem("token", data.token);
// // // // //       setOpen(false);
// // // // //       navigate("/dashboard");  // Navigate to dashboard after login
// // // // //     } catch (err: any) {
// // // // //       alert(err.response?.data?.error || "Login failed");
// // // // //     }
// // // // //   };

// // // // //   const roleDescriptions: Record<string, string> = {
// // // // //     "academic-student": "Access your academic courses and learning materials.",
// // // // //     "tvet-student": "Continue your technical training and workshop sessions.",
// // // // //     "instructor": "Manage your courses and interact with your students.",
// // // // //     "administrator": "Access administrative dashboard and management tools.",
// // // // //   };

// // // // //   return (
// // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // //       <DialogTrigger asChild>
// // // // //         <Button variant="outline" className="gap-2">
// // // // //           <LogIn className="w-4 h-4" />
// // // // //           Login
// // // // //         </Button>
// // // // //       </DialogTrigger>
// // // // //       <DialogContent className="sm:max-w-[425px] bg-white backdrop-blur-md">
// // // // //         <DialogHeader>
// // // // //           <DialogTitle>Welcome Back</DialogTitle>
// // // // //           <DialogDescription>Login to your account to access all features and programs.</DialogDescription>
// // // // //         </DialogHeader>
// // // // //         <form onSubmit={handleLogin} className="space-y-4 mt-4">
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="login-email">Email</Label>
// // // // //             <Input id="login-email" type="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
// // // // //           </div>
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="login-password">Password</Label>
// // // // //             <Input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
// // // // //           </div>
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="login-role">Login as</Label>
// // // // //             <Select value={role} onValueChange={setRole} required>
// // // // //               <SelectTrigger id="login-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
// // // // //               <SelectContent>
// // // // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // // // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // // // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // // // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // // // //               </SelectContent>
// // // // //             </Select>
// // // // //             {role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[role]}</p>}
// // // // //           </div>
// // // // //           <div className="flex items-center justify-between">
// // // // //             <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
// // // // //           </div>
// // // // //           <Button type="submit" className="w-full">Login</Button>
// // // // //           <p className="text-center text-sm text-gray-600">
// // // // //             Don't have an account?{" "}
// // // // //             <button type="button" className="text-blue-600 hover:underline" onClick={() => setOpen(false)}>Register here</button>
// // // // //           </p>
// // // // //         </form>
// // // // //       </DialogContent>
// // // // //     </Dialog>
// // // // //   );
// // // // // }

// // // // // src/components/LoginDialog.tsx
// // // // import { useState } from "react";
// // // // import { useNavigate } from "react-router-dom";
// // // // import axios from "axios";
// // // // import {
// // // //   Dialog,
// // // //   DialogContent,
// // // //   DialogDescription,
// // // //   DialogFooter,
// // // //   DialogHeader,
// // // //   DialogTitle,
// // // //   DialogTrigger,
// // // // } from "./ui/dialog";
// // // // import { Button } from "./ui/button";
// // // // import { Input } from "./ui/input";
// // // // import { Label } from "./ui/label";
// // // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // // // import { LogIn } from "lucide-react";

// // // // const API = "http://localhost:5000/api";

// // // // export function LoginDialog() {
// // // //   const [email, setEmail] = useState("");
// // // //   const [password, setPassword] = useState("");
// // // //   const [role, setRole] = useState("");
// // // //   const [open, setOpen] = useState(false);
// // // //   const navigate = useNavigate();

// // // //   const handleLogin = async (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     if (!role) { alert("Please select your role!"); return; }
// // // //     try {
// // // //       const { data } = await axios.post(`${API}/auth/login`, { email, password, role });
// // // //       localStorage.setItem("token", data.token);
// // // //       setOpen(false);
      
// // // //       // Redirect based on role
// // // //       if (role === "academic-student" || role === "instructor" || role === "administrator") {
// // // //         navigate("/academic-dashboard");
// // // //       } else if (role === "tvet-student") {
// // // //         navigate("/tvet-dashboard");
// // // //       } else {
// // // //         navigate("/dashboard");
// // // //       }
// // // //     } catch (err: any) {
// // // //       alert(err.response?.data?.error || "Login failed");
// // // //     }
// // // //   };

// // // //   const roleDescriptions: Record<string, string> = {
// // // //     "academic-student": "Access your academic courses and learning materials.",
// // // //     "tvet-student": "Continue your technical training and workshop sessions.",
// // // //     "instructor": "Manage your courses and interact with your students.",
// // // //     "administrator": "Access administrative dashboard and management tools.",
// // // //   };

// // // //   return (
// // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // //       <DialogTrigger asChild>
// // // //         <Button variant="outline" className="gap-2">
// // // //           <LogIn className="w-4 h-4" />
// // // //           Login
// // // //         </Button>
// // // //       </DialogTrigger>
// // // //       <DialogContent className="sm:max-w-[425px] bg-white backdrop-blur-md">
// // // //         <DialogHeader>
// // // //           <DialogTitle>Welcome Back</DialogTitle>
// // // //           <DialogDescription>Login to your account to access all features and programs.</DialogDescription>
// // // //         </DialogHeader>
// // // //         <form onSubmit={handleLogin} className="space-y-4 mt-4">
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="login-email">Email</Label>
// // // //             <Input id="login-email" type="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
// // // //           </div>
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="login-password">Password</Label>
// // // //             <Input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
// // // //           </div>
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="login-role">Login as</Label>
// // // //             <Select value={role} onValueChange={setRole} required>
// // // //               <SelectTrigger id="login-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
// // // //               <SelectContent>
// // // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // // //               </SelectContent>
// // // //             </Select>
// // // //             {role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[role]}</p>}
// // // //           </div>
// // // //           <div className="flex items-center justify-between">
// // // //             <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
// // // //           </div>
// // // //           <Button type="submit" className="w-full">Login</Button>
// // // //           <p className="text-center text-sm text-gray-600">
// // // //             Don't have an account?{" "}
// // // //             <button type="button" className="text-blue-600 hover:underline" onClick={() => setOpen(false)}>Register here</button>
// // // //           </p>
// // // //         </form>
// // // //       </DialogContent>
// // // //     </Dialog>
// // // //   );
// // // // }

// // // // src/components/LoginDialog.tsx
// // // import { useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import axios from "axios";
// // // import {
// // //   Dialog,
// // //   DialogContent,
// // //   DialogDescription,
// // //   DialogFooter,
// // //   DialogHeader,
// // //   DialogTitle,
// // // } from "./ui/dialog"; // DialogTrigger is removed
// // // import { Button } from "./ui/button";
// // // import { Input } from "./ui/input";
// // // import { Label } from "./ui/label";
// // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // // import { LogIn } from "lucide-react";

// // // const API = "http://localhost:5000/api";

// // // // Add props for control
// // // interface LoginDialogProps {
// // //   open: boolean;
// // //   onClose: () => void;
// // //   onSwitchToRegister: () => void;
// // // }

// // // export function LoginDialog({ open, onClose, onSwitchToRegister }: LoginDialogProps) {
// // //   const [email, setEmail] = useState("");
// // //   const [password, setPassword] = useState("");
// // //   const [role, setRole] = useState("");
// // //   const navigate = useNavigate();

// // //   const handleLogin = async (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     if (!role) { alert("Please select your role!"); return; }
// // //     try {
// // //       const { data } = await axios.post(`${API}/auth/login`, { email, password, role });
// // //       localStorage.setItem("token", data.token);
// // //       onClose(); // Close the dialog on success
      
// // //       if (role === "academic-student" || role === "instructor" || role === "administrator") {
// // //         navigate("/academic-dashboard");
// // //       } else if (role === "tvet-student") {
// // //         navigate("/tvet-dashboard");
// // //       } else {
// // //         navigate("/dashboard");
// // //       }
// // //     } catch (err: any) {
// // //       alert(err.response?.data?.error || "Login failed");
// // //     }
// // //   };

// // //   const roleDescriptions: Record<string, string> = {
// // //     "academic-student": "Access your academic courses and learning materials.",
// // //     "tvet-student": "Continue your technical training and workshop sessions.",
// // //     "instructor": "Manage your courses and interact with your students.",
// // //     "administrator": "Access administrative dashboard and management tools.",
// // //   };

// // //   return (
// // //     <Dialog open={open} onOpenChange={onClose}>
// // //       {/* DialogTrigger is removed */}
// // //       <DialogContent className="sm:max-w-[425px] bg-white backdrop-blur-md">
// // //         <DialogHeader>
// // //           <DialogTitle>Welcome Back</DialogTitle>
// // //           <DialogDescription>Login to your account to access all features and programs.</DialogDescription>
// // //         </DialogHeader>
// // //         <form onSubmit={handleLogin} className="space-y-4 mt-4">
// // //           {/* ... form inputs remain the same ... */}
// // //           <div className="space-y-2">
// // //             <Label htmlFor="login-email">Email</Label>
// // //             <Input id="login-email" type="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
// // //           </div>
// // //           <div className="space-y-2">
// // //             <Label htmlFor="login-password">Password</Label>
// // //             <Input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
// // //           </div>
// // //           <div className="space-y-2">
// // //             <Label htmlFor="login-role">Login as</Label>
// // //             <Select value={role} onValueChange={setRole} required>
// // //               <SelectTrigger id="login-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
// // //               <SelectContent>
// // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // //               </SelectContent>
// // //             </Select>
// // //             {role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[role]}</p>}
// // //           </div>
// // //           <div className="flex items-center justify-between">
// // //             <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
// // //           </div>
// // //           <Button type="submit" className="w-full">Login</Button>
// // //           <p className="text-center text-sm text-gray-600">
// // //             Don't have an account?{" "}
// // //             {/* This button now calls the function from the parent */}
// // //             <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToRegister}>Register here</button>
// // //           </p>
// // //         </form>
// // //       </DialogContent>
// // //     </Dialog>
// // //   );
// // // }

// // // src/components/LoginDialog.tsx
// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import axios from "axios";
// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogDescription,
// //   DialogHeader,
// //   DialogTitle,
// // } from "./ui/dialog";
// // import { Button } from "./ui/button";
// // import { Input } from "./ui/input";
// // import { Label } from "./ui/label";
// // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // import { LogIn } from "lucide-react";

// // const API = "http://localhost:5000/api";

// // interface LoginDialogProps {
// //   open: boolean;
// //   onClose: () => void;
// //   onSwitchToRegister: () => void;
// // }

// // export function LoginDialog({ open, onClose, onSwitchToRegister }: LoginDialogProps) {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");
// //   const [role, setRole] = useState("");
// //   const navigate = useNavigate();

// //   const handleLogin = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (!role) { alert("Please select your role!"); return; }
// //     try {
// //       const { data } = await axios.post(`${API}/auth/login`, { email, password, role });
// //       localStorage.setItem("token", data.token);
// //       localStorage.setItem("userRole", role); // Store role for reference
// //       onClose();
      
// //       // Redirect based on role
// //       if (role === "academic-student" || role === "instructor" || role === "administrator") {
// //         navigate("/academic-dashboard");
// //       } else if (role === "tvet-student") {
// //         navigate("/tvet-dashboard");
// //       } else {
// //         navigate("/dashboard");
// //       }
// //     } catch (err: any) {
// //       alert(err.response?.data?.error || "Login failed");
// //     }
// //   };
// //   // In both LoginDialog.tsx and RegisterDialog.tsx

// // // ... inside handleLogin/handleRegister after successful login

// // onClose();

// // // Redirect based on role
// // if (role === "administrator") {
// //   navigate("/admin-dashboard"); // <-- NEW: Redirect admin here
// // } else if (role === "academic-student" || role === "instructor") {
// //   navigate("/academic-dashboard");
// // } else if (role === "tvet-student") {
// //   navigate("/tvet-dashboard");
// // } else {
// //   navigate("/dashboard");
// // }

// //   const roleDescriptions: Record<string, string> = {
// //     "academic-student": "Access your academic courses and learning materials.",
// //     "tvet-student": "Continue your technical training and workshop sessions.",
// //     "instructor": "Manage your courses and interact with your students.",
// //     "administrator": "Access administrative dashboard and management tools.",
// //   };

// //   return (
// //     <Dialog open={open} onOpenChange={onClose}>
// //       <DialogContent className="sm:max-w-[425px] bg-white backdrop-blur-md">
// //         <DialogHeader>
// //           <DialogTitle>Welcome Back</DialogTitle>
// //           <DialogDescription>Login to your account to access all features and programs.</DialogDescription>
// //         </DialogHeader>
// //         <form onSubmit={handleLogin} className="space-y-4 mt-4">
// //           <div className="space-y-2">
// //             <Label htmlFor="login-email">Email</Label>
// //             <Input id="login-email" type="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
// //           </div>
// //           <div className="space-y-2">
// //             <Label htmlFor="login-password">Password</Label>
// //             <Input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
// //           </div>
// //           <div className="space-y-2">
// //             <Label htmlFor="login-role">Login as</Label>
// //             <Select value={role} onValueChange={setRole} required>
// //               <SelectTrigger id="login-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// //                 <SelectItem value="administrator">Administrator</SelectItem>
// //               </SelectContent>
// //             </Select>
// //             {role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[role]}</p>}
// //           </div>
// //           <div className="flex items-center justify-between">
// //             <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
// //           </div>
// //           <Button type="submit" className="w-full">Login</Button>
// //           <p className="text-center text-sm text-gray-600">
// //             Don't have an account?{" "}
// //             <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToRegister}>Register here</button>
// //           </p>
// //         </form>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // }

// // src/components/LoginDialog.tsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogHeader,
//   DialogTitle,
// } from "./ui/dialog";
// import { Button } from "./ui/button";
// import { Input } from "./ui/input";
// import { Label } from "./ui/label";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// import { LogIn } from "lucide-react";

// const API = "http://localhost:5000/api";

// interface LoginDialogProps {
//   open: boolean;
//   onClose: () => void;
//   onSwitchToRegister: () => void;
// }

// export function LoginDialog({ open, onClose, onSwitchToRegister }: LoginDialogProps) {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [role, setRole] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!role) { alert("Please select your role!"); return; }
//     try {
//       const { data } = await axios.post(`${API}/auth/login`, { email, password, role });
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("userRole", role); // Store role for reference
//       onClose();
      
//       // CORRECTED: Redirect based on role
//       if (role === "administrator") {
//         navigate("/admin-dashboard"); // Admins go to Admin Dashboard
//       } else if (role === "academic-student" || role === "instructor") {
//         navigate("/academic-dashboard"); // Academic users go here
//       } else if (role === "tvet-student") {
//         navigate("/tvet-dashboard"); // TVET users go here
//       } else {
//         navigate("/dashboard"); // Fallback
//       }
//     } catch (err: any) {
//       alert(err.response?.data?.error || "Login failed");
//     }
//   };

//   const roleDescriptions: Record<string, string> = {
//     "academic-student": "Access your academic courses and learning materials.",
//     "tvet-student": "Continue your technical training and workshop sessions.",
//     "instructor": "Manage your courses and interact with your students.",
//     "administrator": "Access administrative dashboard and management tools.",
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="sm:max-w-[425px] bg-white backdrop-blur-md">
//         <DialogHeader>
//           <DialogTitle>Welcome Back</DialogTitle>
//           <DialogDescription>Login to your account to access all features and programs.</DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleLogin} className="space-y-4 mt-4">
//           <div className="space-y-2">
//             <Label htmlFor="login-email">Email</Label>
//             <Input id="login-email" type="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="login-password">Password</Label>
//             <Input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="login-role">Login as</Label>
//             <Select value={role} onValueChange={setRole} required>
//               <SelectTrigger id="login-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="academic-student">Academic Student</SelectItem>
//                 <SelectItem value="tvet-student">TVET Student</SelectItem>
//                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
//                 <SelectItem value="administrator">Administrator</SelectItem>
//               </SelectContent>
//             </Select>
//             {role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[role]}</p>}
//           </div>
//           <div className="flex items-center justify-between">
//             <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
//           </div>
//           <Button type="submit" className="w-full">Login</Button>
//           <p className="text-center text-sm text-gray-600">
//             Don't have an account?{" "}
//             <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToRegister}>Register here</button>
//           </p>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }

// src/components/LoginDialog.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
// REMOVE: import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { LogIn } from "lucide-react";
import { useAuth } from "../context/AuthContext"; // <-- IMPORT useAuth

// REMOVE: const API = "http://localhost:5000/api";

interface LoginDialogProps {
  open: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
}

export function LoginDialog({ open, onClose, onSwitchToRegister }: LoginDialogProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth(); // <-- GET THE LOGIN FUNCTION FROM CONTEXT

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!role) { alert("Please select your role!"); return; }
    try {
      // REMOVE: const { data } = await axios.post(`${API}/auth/login`, { email, password, role });
      // REMOVE: localStorage.setItem("token", data.token);
      // REMOVE: localStorage.setItem("userRole", role);

      // CORRECT: Use the login function from the AuthContext
      const success = await login(email, password, role);

      if (success) {
        onClose();
        // Redirect based on role
        if (role === "administrator") {
          navigate("/admin-dashboard");
        } else if (role === "academic-student" || role === "instructor") {
          navigate("/academic-dashboard");
        } else if (role === "tvet-student") {
          navigate("/tvet-dashboard");
        } else {
          navigate("/dashboard");
        }
      } else {
        alert("Login failed. Please check your credentials.");
      }
    } catch (err: any) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  const roleDescriptions: Record<string, string> = {
    "academic-student": "Access your academic courses and learning materials.",
    "tvet-student": "Continue your technical training and workshop sessions.",
    "instructor": "Manage your courses and interact with your students.",
    "administrator": "Access administrative dashboard and management tools.",
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] bg-white backdrop-blur-md">
        <DialogHeader>
          <DialogTitle>Welcome Back</DialogTitle>
          <DialogDescription>Login to your account to access all features and programs.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleLogin} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="login-email">Email</Label>
            <Input id="login-email" type="email" placeholder="your.email@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-password">Password</Label>
            <Input id="login-password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="login-role">Login as</Label>
            <Select value={role} onValueChange={setRole} required>
              <SelectTrigger id="login-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="academic-student">Academic Student</SelectItem>
                <SelectItem value="tvet-student">TVET Student</SelectItem>
                <SelectItem value="instructor">Instructor/Teacher</SelectItem>
                <SelectItem value="administrator">Administrator</SelectItem>
              </SelectContent>
            </Select>
            {role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[role]}</p>}
          </div>
          <div className="flex items-center justify-between">
            <a href="#" className="text-sm text-blue-600 hover:underline">Forgot password?</a>
          </div>
          <Button type="submit" className="w-full">Login</Button>
          <p className="text-center text-sm text-gray-600">
            Don't have an account?{" "}
            <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToRegister}>Register here</button>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}