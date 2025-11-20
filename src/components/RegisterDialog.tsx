// // // // // // // // // src/components/RegisterDialog.tsx  (only corrected code)
// // // // // // // import { useState } from "react";
// // // // // // // import axios from "axios";
// // // // // // // import {
// // // // // // //   Dialog,
// // // // // // //   DialogContent,
// // // // // // //   DialogDescription,
// // // // // // //   DialogFooter,
// // // // // // //   DialogHeader,
// // // // // // //   DialogTitle,
// // // // // // //   DialogTrigger,
// // // // // // // } from "./ui/dialog";
// // // // // // // import { Button } from "./ui/button";
// // // // // // // import { Input } from "./ui/input";
// // // // // // // import { Label } from "./ui/label";
// // // // // // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // // // // // // import { UserPlus } from "lucide-react";

// // // // // // // const API = "http://localhost:5000/api";

// // // // // // // export function RegisterDialog() {
// // // // // // //   const [formData, setFormData] = useState({
// // // // // // //     fullName: "",
// // // // // // //     email: "",
// // // // // // //     password: "",
// // // // // // //     confirmPassword: "",
// // // // // // //     role: "",
// // // // // // //   });
// // // // // // //   const [open, setOpen] = useState(false);

// // // // // // //   const handleRegister = async (e: React.FormEvent) => {
// // // // // // //     e.preventDefault();
// // // // // // //     if (formData.password !== formData.confirmPassword) { alert("Passwords do not match!"); return; }
// // // // // // //     if (!formData.role) { alert("Please select a role!"); return; }
// // // // // // //     try {
// // // // // // //       await axios.post(`${API}/auth/register`, {
// // // // // // //         name: formData.fullName,
// // // // // // //         email: formData.email,
// // // // // // //         password: formData.password,
// // // // // // //         role: formData.role === "academic-student" || formData.role === "tvet-student" ? "student" : formData.role,
// // // // // // //         level: formData.role === "tvet-student" ? "TVET" : "P1",
// // // // // // //       });
// // // // // // //       alert("✅ Registered – you can log in now");
// // // // // // //       setOpen(false);
// // // // // // //     } catch (err: any) {
// // // // // // //       alert(err.response?.data?.error || "Registration failed");
// // // // // // //     }
// // // // // // //   };

// // // // // // //   const handleChange = (field: string, value: string) => setFormData(prev => ({ ...prev, [field]: value }));

// // // // // // //   const roleDescriptions: Record<string, string> = {
// // // // // // //     "academic-student": "Access academic courses, educational resources, and career preparation programs.",
// // // // // // //     "tvet-student": "Enroll in technical and vocational training programs with hands-on workshops and certifications.",
// // // // // // //     instructor: "Teach courses, create learning materials, and mentor students in your field of expertise.",
// // // // // // //     administrator: "Manage institutional operations, oversee programs, and handle administrative tasks.",
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // // // //       <DialogTrigger asChild>
// // // // // // //         <Button className="gap-2">
// // // // // // //           <UserPlus className="w-4 h-4" />
// // // // // // //           Register
// // // // // // //         </Button>
// // // // // // //       </DialogTrigger>
// // // // // // //       <DialogContent className="sm:max-w-[500px] max-h-[90vh] bg-white overflow-y-auto">
// // // // // // //         <DialogHeader>
// // // // // // //           <DialogTitle>Create an Account</DialogTitle>
// // // // // // //           <DialogDescription>Join us today and start your educational journey.</DialogDescription>
// // // // // // //         </DialogHeader>
// // // // // // //         <form onSubmit={handleRegister} className="space-y-4 mt-4">
// // // // // // //           <div className="space-y-2">
// // // // // // //             <Label htmlFor="register-name">Full Name</Label>
// // // // // // //             <Input id="register-name" type="text" placeholder="Enter your full name ..." value={formData.fullName} onChange={(e) => handleChange("fullName", e.target.value)} required />
// // // // // // //           </div>
// // // // // // //           <div className="space-y-2">
// // // // // // //             <Label htmlFor="register-email">Email</Label>
// // // // // // //             <Input id="register-email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} required />
// // // // // // //           </div>
// // // // // // //           <div className="space-y-2">
// // // // // // //             <Label htmlFor="register-role">I am a...</Label>
// // // // // // //             <Select value={formData.role} onValueChange={(value) => handleChange("role", value)} required>
// // // // // // //               <SelectTrigger id="register-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
// // // // // // //               <SelectContent>
// // // // // // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // // // // // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // // // // // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // // // // // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // // // // // //               </SelectContent>
// // // // // // //             </Select>
// // // // // // //             {formData.role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[formData.role]}</p>}
// // // // // // //           </div>
// // // // // // //           <div className="space-y-2">
// // // // // // //             <Label htmlFor="register-password">Password</Label>
// // // // // // //             <Input id="register-password" type="password" placeholder="Create a password" value={formData.password} onChange={(e) => handleChange("password", e.target.value)} required />
// // // // // // //           </div>
// // // // // // //           <div className="space-y-2">
// // // // // // //             <Label htmlFor="register-confirm-password">Confirm Password</Label>
// // // // // // //             <Input id="register-confirm-password" type="password" placeholder="Confirm your password" value={formData.confirmPassword} onChange={(e) => handleChange("confirmPassword", e.target.value)} required />
// // // // // // //           </div>
// // // // // // //           <Button type="submit" className="w-full">Create Account</Button>
// // // // // // //           <p className="text-center text-sm text-gray-600">
// // // // // // //             Already have an account?{" "}
// // // // // // //             <button type="button" className="text-blue-600 hover:underline" onClick={() => setOpen(false)}>Login here</button>
// // // // // // //           </p>
// // // // // // //         </form>
// // // // // // //       </DialogContent>
// // // // // // //     </Dialog>
// // // // // // //   );
// // // // // // // }

// // // // // // // src/components/RegisterDialog.tsx
// // // // // // import { useState } from "react";
// // // // // // import { useNavigate } from "react-router-dom";          // ← 1.  router hook
// // // // // // import axios from "axios";
// // // // // // import {
// // // // // //   Dialog,
// // // // // //   DialogContent,
// // // // // //   DialogDescription,
// // // // // //   DialogFooter,
// // // // // //   DialogHeader,
// // // // // //   DialogTitle,
// // // // // //   DialogTrigger,
// // // // // // } from "../components/ui/dialog";
// // // // // // import { Button } from "../components/ui/button";
// // // // // // import { Input } from "../components/ui/input";
// // // // // // import { Label } from "../components/ui/label";
// // // // // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
// // // // // // import { UserPlus } from "lucide-react";

// // // // // // const API = "http://localhost:5000/api";

// // // // // // export function RegisterDialog() {
// // // // // //   const [formData, setFormData] = useState({
// // // // // //     fullName: "",
// // // // // //     email: "",
// // // // // //     password: "",
// // // // // //     confirmPassword: "",
// // // // // //     role: "",
// // // // // //   });
// // // // // //   const [open, setOpen] = useState(false);
// // // // // //   const navigate = useNavigate();                       // ← 2.  navigate hook

// // // // // //   const handleRegister = async (e: React.FormEvent) => {
// // // // // //     e.preventDefault();
// // // // // //     if (formData.password !== formData.confirmPassword) {
// // // // // //       alert("Passwords do not match!");
// // // // // //       return;
// // // // // //     }
// // // // // //     if (!formData.role) {
// // // // // //       alert("Please select a role!");
// // // // // //       return;
// // // // // //     }

// // // // // //     try {
// // // // // //       // 3.  register
// // // // // //       await axios.post(`${API}/auth/register`, {
// // // // // //         name: formData.fullName,
// // // // // //         email: formData.email,
// // // // // //         password: formData.password,
// // // // // //         role: formData.role === "academic-student" || formData.role === "tvet-student" ? "student" : formData.role,
// // // // // //         level: formData.role === "tvet-student" ? "TVET" : "P1",
// // // // // //       });

// // // // // //       // 4.  auto-login
// // // // // //       const { data } = await axios.post(`${API}/auth/login`, {
// // // // // //         email: formData.email,
// // // // // //         password: formData.password,
// // // // // //       });

// // // // // //       // 5.  store token + redirect
// // // // // //       localStorage.setItem("token", data.token);
// // // // // //       setOpen(false);
// // // // // //       navigate("/dashboard");                           // ← 6.  go to dashboard
// // // // // //     } catch (err: any) {
// // // // // //       alert(err.response?.data?.error || "Registration failed");
// // // // // //     }
// // // // // //   };

// // // // // //   const handleChange = (field: string, value: string) =>
// // // // // //     setFormData((prev) => ({ ...prev, [field]: value }));

// // // // // //   const roleDescriptions: Record<string, string> = {
// // // // // //     "academic-student": "Access academic courses, educational resources, and career preparation programs.",
// // // // // //     "tvet-student": "Enroll in technical and vocational training programs with hands-on workshops and certifications.",
// // // // // //     instructor: "Teach courses, create learning materials, and mentor students in your field of expertise.",
// // // // // //     administrator: "Manage institutional operations, oversee programs, and handle administrative tasks.",
// // // // // //   };

// // // // // //   return (
// // // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // // //       <DialogTrigger asChild>
// // // // // //         <Button className="gap-2">
// // // // // //           <UserPlus className="w-4 h-4" />
// // // // // //           Register
// // // // // //         </Button>
// // // // // //       </DialogTrigger>
// // // // // //       <DialogContent className="sm:max-w-[500px] max-h-[90vh] bg-white overflow-y-auto">
// // // // // //         <DialogHeader>
// // // // // //           <DialogTitle>Create an Account</DialogTitle>
// // // // // //           <DialogDescription>Join us today and start your educational journey.</DialogDescription>
// // // // // //         </DialogHeader>
// // // // // //         <form onSubmit={handleRegister} className="space-y-4 mt-4">
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="register-name">Full Name</Label>
// // // // // //             <Input
// // // // // //               id="register-name"
// // // // // //               type="text"
// // // // // //               placeholder="Enter your full name ..."
// // // // // //               value={formData.fullName}
// // // // // //               onChange={(e) => handleChange("fullName", e.target.value)}
// // // // // //               required
// // // // // //             />
// // // // // //           </div>
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="register-email">Email</Label>
// // // // // //             <Input
// // // // // //               id="register-email"
// // // // // //               type="email"
// // // // // //               placeholder="your.email@example.com"
// // // // // //               value={formData.email}
// // // // // //               onChange={(e) => handleChange("email", e.target.value)}
// // // // // //               required
// // // // // //             />
// // // // // //           </div>
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="register-role">I am a...</Label>
// // // // // //             <Select value={formData.role} onValueChange={(value) => handleChange("role", value)} required>
// // // // // //               <SelectTrigger id="register-role">
// // // // // //                 <SelectValue placeholder="Select your role" />
// // // // // //               </SelectTrigger>
// // // // // //               <SelectContent>
// // // // // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // // // // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // // // // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // // // // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // // // // //               </SelectContent>
// // // // // //             </Select>
// // // // // //             {formData.role && (
// // // // // //               <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[formData.role]}</p>
// // // // // //             )}
// // // // // //           </div>
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="register-password">Password</Label>
// // // // // //             <Input
// // // // // //               id="register-password"
// // // // // //               type="password"
// // // // // //               placeholder="Create a password"
// // // // // //               value={formData.password}
// // // // // //               onChange={(e) => handleChange("password", e.target.value)}
// // // // // //               required
// // // // // //             />
// // // // // //           </div>
// // // // // //           <div className="space-y-2">
// // // // // //             <Label htmlFor="register-confirm-password">Confirm Password</Label>
// // // // // //             <Input
// // // // // //               id="register-confirm-password"
// // // // // //               type="password"
// // // // // //               placeholder="Confirm your password"
// // // // // //               value={formData.confirmPassword}
// // // // // //               onChange={(e) => handleChange("confirmPassword", e.target.value)}
// // // // // //               required
// // // // // //             />
// // // // // //           </div>
// // // // // //           <Button type="submit" className="w-full">
// // // // // //             Create Account
// // // // // //           </Button>
// // // // // //           <p className="text-center text-sm text-gray-600">
// // // // // //             Already have an account?{" "}
// // // // // //             <button
// // // // // //               type="button"
// // // // // //               className="text-blue-600 hover:underline"
// // // // // //               onClick={() => setOpen(false)}
// // // // // //             >
// // // // // //               Login here
// // // // // //             </button>
// // // // // //           </p>
// // // // // //         </form>
// // // // // //       </DialogContent>
// // // // // //     </Dialog>
// // // // // //   );
// // // // // // }

// // // // // // src/components/RegisterDialog.tsx
// // // // // import { useState } from "react";
// // // // // import { useNavigate } from "react-router-dom";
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
// // // // // import { UserPlus } from "lucide-react";

// // // // // const API = "http://localhost:5000/api";

// // // // // export function RegisterDialog() {
// // // // //   const [formData, setFormData] = useState({
// // // // //     fullName: "",
// // // // //     email: "",
// // // // //     password: "",
// // // // //     confirmPassword: "",
// // // // //     role: "",
// // // // //   });
// // // // //   const [open, setOpen] = useState(false);
// // // // //   const navigate = useNavigate();

// // // // //   const handleRegister = async (e: React.FormEvent) => {
// // // // //     e.preventDefault();
// // // // //     if (formData.password !== formData.confirmPassword) {
// // // // //       alert("Passwords do not match!");
// // // // //       return;
// // // // //     }
// // // // //     if (!formData.role) {
// // // // //       alert("Please select a role!");
// // // // //       return;
// // // // //     }

// // // // //     try {
// // // // //       // Register
// // // // //       await axios.post(`${API}/auth/register`, {
// // // // //         name: formData.fullName,
// // // // //         email: formData.email,
// // // // //         password: formData.password,
// // // // //         role: formData.role === "academic-student" || formData.role === "tvet-student" ? "student" : formData.role,
// // // // //         level: formData.role === "tvet-student" ? "TVET" : "P1",
// // // // //       });

// // // // //       // Auto-login
// // // // //       const { data } = await axios.post(`${API}/auth/login`, {
// // // // //         email: formData.email,
// // // // //         password: formData.password,
// // // // //         role: formData.role,
// // // // //       });

// // // // //       // Store token + redirect based on role
// // // // //       localStorage.setItem("token", data.token);
// // // // //       setOpen(false);
      
// // // // //       if (formData.role === "academic-student" || formData.role === "instructor" || formData.role === "administrator") {
// // // // //         navigate("/academic-dashboard");
// // // // //       } else if (formData.role === "tvet-student") {
// // // // //         navigate("/tvet-dashboard");
// // // // //       } else {
// // // // //         navigate("/dashboard");
// // // // //       }
// // // // //     } catch (err: any) {
// // // // //       alert(err.response?.data?.error || "Registration failed");
// // // // //     }
// // // // //   };

// // // // //   const handleChange = (field: string, value: string) =>
// // // // //     setFormData((prev) => ({ ...prev, [field]: value }));

// // // // //   const roleDescriptions: Record<string, string> = {
// // // // //     "academic-student": "Access academic courses, educational resources, and career preparation programs.",
// // // // //     "tvet-student": "Enroll in technical and vocational training programs with hands-on workshops and certifications.",
// // // // //     instructor: "Teach courses, create learning materials, and mentor students in your field of expertise.",
// // // // //     administrator: "Manage institutional operations, oversee programs, and handle administrative tasks.",
// // // // //   };

// // // // //   return (
// // // // //     <Dialog open={open} onOpenChange={setOpen}>
// // // // //       <DialogTrigger asChild>
// // // // //         <Button className="gap-2">
// // // // //           <UserPlus className="w-4 h-4" />
// // // // //           Register
// // // // //         </Button>
// // // // //       </DialogTrigger>
// // // // //       <DialogContent className="sm:max-w-[500px] max-h-[90vh] bg-white overflow-y-auto">
// // // // //         <DialogHeader>
// // // // //           <DialogTitle>Create an Account</DialogTitle>
// // // // //           <DialogDescription>Join us today and start your educational journey.</DialogDescription>
// // // // //         </DialogHeader>
// // // // //         <form onSubmit={handleRegister} className="space-y-4 mt-4">
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="register-name">Full Name</Label>
// // // // //             <Input
// // // // //               id="register-name"
// // // // //               type="text"
// // // // //               placeholder="Enter your full name ..."
// // // // //               value={formData.fullName}
// // // // //               onChange={(e) => handleChange("fullName", e.target.value)}
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="register-email">Email</Label>
// // // // //             <Input
// // // // //               id="register-email"
// // // // //               type="email"
// // // // //               placeholder="your.email@example.com"
// // // // //               value={formData.email}
// // // // //               onChange={(e) => handleChange("email", e.target.value)}
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="register-role">I am a...</Label>
// // // // //             <Select value={formData.role} onValueChange={(value) => handleChange("role", value)} required>
// // // // //               <SelectTrigger id="register-role">
// // // // //                 <SelectValue placeholder="Select your role" />
// // // // //               </SelectTrigger>
// // // // //               <SelectContent>
// // // // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // // // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // // // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // // // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // // // //               </SelectContent>
// // // // //             </Select>
// // // // //             {formData.role && (
// // // // //               <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[formData.role]}</p>
// // // // //             )}
// // // // //           </div>
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="register-password">Password</Label>
// // // // //             <Input
// // // // //               id="register-password"
// // // // //               type="password"
// // // // //               placeholder="Create a password"
// // // // //               value={formData.password}
// // // // //               onChange={(e) => handleChange("password", e.target.value)}
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="space-y-2">
// // // // //             <Label htmlFor="register-confirm-password">Confirm Password</Label>
// // // // //             <Input
// // // // //               id="register-confirm-password"
// // // // //               type="password"
// // // // //               placeholder="Confirm your password"
// // // // //               value={formData.confirmPassword}
// // // // //               onChange={(e) => handleChange("confirmPassword", e.target.value)}
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <Button type="submit" className="w-full">
// // // // //             Create Account
// // // // //           </Button>
// // // // //           <p className="text-center text-sm text-gray-600">
// // // // //             Already have an account?{" "}
// // // // //             <button
// // // // //               type="button"
// // // // //               className="text-blue-600 hover:underline"
// // // // //               onClick={() => setOpen(false)}
// // // // //             >
// // // // //               Login here
// // // // //             </button>
// // // // //           </p>
// // // // //         </form>
// // // // //       </DialogContent>
// // // // //     </Dialog>
// // // // //   );
// // // // // }

// // // // // src/components/RegisterDialog.tsx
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
// // // // } from "./ui/dialog"; // DialogTrigger is removed
// // // // import { Button } from "./ui/button";
// // // // import { Input } from "./ui/input";
// // // // import { Label } from "./ui/label";
// // // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // // // import { UserPlus } from "lucide-react";

// // // // const API = "http://localhost:5000/api";

// // // // // Add props for control
// // // // interface RegisterDialogProps {
// // // //   open: boolean;
// // // //   onClose: () => void;
// // // //   onSwitchToLogin: () => void;
// // // // }

// // // // export function RegisterDialog({ open, onClose, onSwitchToLogin }: RegisterDialogProps) {
// // // //   const [formData, setFormData] = useState({
// // // //     fullName: "",
// // // //     email: "",
// // // //     password: "",
// // // //     confirmPassword: "",
// // // //     role: "",
// // // //   });
// // // //   const navigate = useNavigate();

// // // //   const handleRegister = async (e: React.FormEvent) => {
// // // //     e.preventDefault();
// // // //     if (formData.password !== formData.confirmPassword) {
// // // //       alert("Passwords do not match!");
// // // //       return;
// // // //     }
// // // //     if (!formData.role) {
// // // //       alert("Please select a role!");
// // // //       return;
// // // //     }

// // // //     try {
// // // //       await axios.post(`${API}/auth/register`, {
// // // //         name: formData.fullName,
// // // //         email: formData.email,
// // // //         password: formData.password,
// // // //         role: formData.role === "academic-student" || formData.role === "tvet-student" ? "student" : formData.role,
// // // //         level: formData.role === "tvet-student" ? "TVET" : "P1",
// // // //       });

// // // //       const { data } = await axios.post(`${API}/auth/login`, {
// // // //         email: formData.email,
// // // //         password: formData.password,
// // // //         role: formData.role,
// // // //       });

// // // //       localStorage.setItem("token", data.token);
// // // //       onClose(); // Close dialog on success

// // // //       if (formData.role === "academic-student" || formData.role === "instructor" || formData.role === "administrator") {
// // // //         navigate("/academic-dashboard");
// // // //       } else if (formData.role === "tvet-student") {
// // // //         navigate("/tvet-dashboard");
// // // //       } else {
// // // //         navigate("/dashboard");
// // // //       }
// // // //     } catch (err: any) {
// // // //       alert(err.response?.data?.error || "Registration failed");
// // // //     }
// // // //   };

// // // //   const handleChange = (field: string, value: string) =>
// // // //     setFormData((prev) => ({ ...prev, [field]: value }));

// // // //   const roleDescriptions: Record<string, string> = {
// // // //     "academic-student": "Access academic courses, educational resources, and career preparation programs.",
// // // //     "tvet-student": "Enroll in technical and vocational training programs with hands-on workshops and certifications.",
// // // //     instructor: "Teach courses, create learning materials, and mentor students in your field of expertise.",
// // // //     administrator: "Manage institutional operations, oversee programs, and handle administrative tasks.",
// // // //   };

// // // //   return (
// // // //     <Dialog open={open} onOpenChange={onClose}>
// // // //       {/* DialogTrigger is removed */}
// // // //       <DialogContent className="sm:max-w-[500px] max-h-[90vh] bg-white overflow-y-auto">
// // // //         <DialogHeader>
// // // //           <DialogTitle>Create an Account</DialogTitle>
// // // //           <DialogDescription>Join us today and start your educational journey.</DialogDescription>
// // // //         </DialogHeader>
// // // //         <form onSubmit={handleRegister} className="space-y-4 mt-4">
// // // //           {/* ... form inputs remain the same ... */}
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="register-name">Full Name</Label>
// // // //             <Input id="register-name" type="text" placeholder="Enter your full name ..." value={formData.fullName} onChange={(e) => handleChange("fullName", e.target.value)} required />
// // // //           </div>
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="register-email">Email</Label>
// // // //             <Input id="register-email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} required />
// // // //           </div>
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="register-role">I am a...</Label>
// // // //             <Select value={formData.role} onValueChange={(value) => handleChange("role", value)} required>
// // // //               <SelectTrigger id="register-role"><SelectValue placeholder="Select your role" /></SelectTrigger>
// // // //               <SelectContent>
// // // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // // //               </SelectContent>
// // // //             </Select>
// // // //             {formData.role && <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[formData.role]}</p>}
// // // //           </div>
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="register-password">Password</Label>
// // // //             <Input id="register-password" type="password" placeholder="Create a password" value={formData.password} onChange={(e) => handleChange("password", e.target.value)} required />
// // // //           </div>
// // // //           <div className="space-y-2">
// // // //             <Label htmlFor="register-confirm-password">Confirm Password</Label>
// // // //             <Input id="register-confirm-password" type="password" placeholder="Confirm your password" value={formData.confirmPassword} onChange={(e) => handleChange("confirmPassword", e.target.value)} required />
// // // //           </div>
// // // //           <Button type="submit" className="w-full">Create Account</Button>
// // // //           <p className="text-center text-sm text-gray-600">
// // // //             Already have an account?{" "}
// // // //             {/* This button now calls the function from the parent */}
// // // //             <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToLogin}>Login here</button>
// // // //           </p>
// // // //         </form>
// // // //       </DialogContent>
// // // //     </Dialog>
// // // //   );
// // // // }

// // // // src/components/RegisterDialog.tsx
// // // import { useState } from "react";
// // // import { useNavigate } from "react-router-dom";
// // // import axios from "axios";
// // // import {
// // //   Dialog,
// // //   DialogContent,
// // //   DialogDescription,
// // //   DialogHeader,
// // //   DialogTitle,
// // // } from "./ui/dialog";
// // // import { Button } from "./ui/button";
// // // import { Input } from "./ui/input";
// // // import { Label } from "./ui/label";
// // // import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
// // // import { UserPlus } from "lucide-react";

// // // const API = "http://localhost:5000/api";

// // // interface RegisterDialogProps {
// // //   open: boolean;
// // //   onClose: () => void;
// // //   onSwitchToLogin: () => void;
// // // }

// // // export function RegisterDialog({ open, onClose, onSwitchToLogin }: RegisterDialogProps) {
// // //   const [formData, setFormData] = useState({
// // //     fullName: "",
// // //     email: "",
// // //     password: "",
// // //     confirmPassword: "",
// // //     role: "",
// // //   });
// // //   const navigate = useNavigate();

// // //   const handleRegister = async (e: React.FormEvent) => {
// // //     e.preventDefault();
// // //     if (formData.password !== formData.confirmPassword) {
// // //       alert("Passwords do not match!");
// // //       return;
// // //     }
// // //     if (!formData.role) {
// // //       alert("Please select a role!");
// // //       return;
// // //     }

// // //     try {
// // //       // Register
// // //       await axios.post(`${API}/auth/register`, {
// // //         name: formData.fullName,
// // //         email: formData.email,
// // //         password: formData.password,
// // //         role: formData.role === "academic-student" || formData.role === "tvet-student" ? "student" : formData.role,
// // //         level: formData.role === "tvet-student" ? "TVET" : "P1",
// // //       });

// // //       // Auto-login
// // //       const { data } = await axios.post(`${API}/auth/login`, {
// // //         email: formData.email,
// // //         password: formData.password,
// // //         role: formData.role,
// // //       });

// // //       // Store token + redirect based on role
// // //       localStorage.setItem("token", data.token);
// // //       localStorage.setItem("userRole", formData.role); // Store role for reference
// // //       onClose();

// // //       if (formData.role === "academic-student" || formData.role === "instructor" || formData.role === "administrator") {
// // //         navigate("/academic-dashboard");
// // //       } else if (formData.role === "tvet-student") {
// // //         navigate("/tvet-dashboard");
// // //       } else {
// // //         navigate("/dashboard");
// // //       }
// // //     } catch (err: any) {
// // //       alert(err.response?.data?.error || "Registration failed");
// // //     }
// // //   };

// // //   const handleChange = (field: string, value: string) =>
// // //     setFormData((prev) => ({ ...prev, [field]: value }));

// // //   const roleDescriptions: Record<string, string> = {
// // //     "academic-student": "Access academic courses, educational resources, and career preparation programs.",
// // //     "tvet-student": "Enroll in technical and vocational training programs with hands-on workshops and certifications.",
// // //     instructor: "Teach courses, create learning materials, and mentor students in your field of expertise.",
// // //     administrator: "Manage institutional operations, oversee programs, and handle administrative tasks.",
// // //   };

// // //   // In both LoginDialog.tsx and RegisterDialog.tsx

// // // // ... inside handleLogin/handleRegister after successful login

// // // onClose();

// // // // Redirect based on role
// // // if (role === "administrator") {
// // //   navigate("/admin-dashboard"); // <-- NEW: Redirect admin here
// // // } else if (role === "academic-student" || role === "instructor") {
// // //   navigate("/academic-dashboard");
// // // } else if (role === "tvet-student") {
// // //   navigate("/tvet-dashboard");
// // // } else {
// // //   navigate("/dashboard");
// // // }

// // //   return (
// // //     <Dialog open={open} onOpenChange={onClose}>
// // //       <DialogContent className="sm:max-w-[500px] max-h-[90vh] bg-white overflow-y-auto">
// // //         <DialogHeader>
// // //           <DialogTitle>Create an Account</DialogTitle>
// // //           <DialogDescription>Join us today and start your educational journey.</DialogDescription>
// // //         </DialogHeader>
// // //         <form onSubmit={handleRegister} className="space-y-4 mt-4">
// // //           <div className="space-y-2">
// // //             <Label htmlFor="register-name">Full Name</Label>
// // //             <Input id="register-name" type="text" placeholder="Enter your full name ..." value={formData.fullName} onChange={(e) => handleChange("fullName", e.target.value)} required />
// // //           </div>
// // //           <div className="space-y-2">
// // //             <Label htmlFor="register-email">Email</Label>
// // //             <Input id="register-email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} required />
// // //           </div>
// // //           <div className="space-y-2">
// // //             <Label htmlFor="register-role">I am a...</Label>
// // //             <Select value={formData.role} onValueChange={(value) => handleChange("role", value)} required>
// // //               <SelectTrigger id="register-role">
// // //                 <SelectValue placeholder="Select your role" />
// // //               </SelectTrigger>
// // //               <SelectContent>
// // //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// // //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// // //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// // //                 <SelectItem value="administrator">Administrator</SelectItem>
// // //               </SelectContent>
// // //             </Select>
// // //             {formData.role && (
// // //               <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[formData.role]}</p>
// // //             )}
// // //           </div>
// // //           <div className="space-y-2">
// // //             <Label htmlFor="register-password">Password</Label>
// // //             <Input id="register-password" type="password" placeholder="Create a password" value={formData.password} onChange={(e) => handleChange("password", e.target.value)} required />
// // //           </div>
// // //           <div className="space-y-2">
// // //             <Label htmlFor="register-confirm-password">Confirm Password</Label>
// // //             <Input id="register-confirm-password" type="password" placeholder="Confirm your password" value={formData.confirmPassword} onChange={(e) => handleChange("confirmPassword", e.target.value)} required />
// // //           </div>
// // //           <Button type="submit" className="w-full">Create Account</Button>
// // //           <p className="text-center text-sm text-gray-600">
// // //             Already have an account?{" "}
// // //             <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToLogin}>Login here</button>
// // //           </p>
// // //         </form>
// // //       </DialogContent>
// // //     </Dialog>
// // //   );
// // // }

// // // src/components/RegisterDialog.tsx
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
// // import { UserPlus } from "lucide-react";

// // const API = "http://localhost:5000/api";

// // interface RegisterDialogProps {
// //   open: boolean;
// //   onClose: () => void;
// //   onSwitchToLogin: () => void;
// // }

// // export function RegisterDialog({ open, onClose, onSwitchToLogin }: RegisterDialogProps) {
// //   const [formData, setFormData] = useState({
// //     fullName: "",
// //     email: "",
// //     password: "",
// //     confirmPassword: "",
// //     role: "",
// //   });
// //   const navigate = useNavigate();

// //   const handleRegister = async (e: React.FormEvent) => {
// //     e.preventDefault();
// //     if (formData.password !== formData.confirmPassword) {
// //       alert("Passwords do not match!");
// //       return;
// //     }
// //     if (!formData.role) {
// //       alert("Please select a role!");
// //       return;
// //     }

// //     try {
// //       // Register
// //       await axios.post(`${API}/auth/register`, {
// //         name: formData.fullName,
// //         email: formData.email,
// //         password: formData.password,
// //         role: formData.role === "academic-student" || formData.role === "tvet-student" ? "student" : formData.role,
// //         level: formData.role === "tvet-student" ? "TVET" : "P1",
// //       });

// //       // Auto-login
// //       const { data } = await axios.post(`${API}/auth/login`, {
// //         email: formData.email,
// //         password: formData.password,
// //         role: formData.role,
// //       });

// //       // Store token + redirect based on role
// //       localStorage.setItem("token", data.token);
// //       localStorage.setItem("userRole", formData.role); // Store role for reference
// //       onClose();

// //       // CORRECTED: Redirect based on role
// //       if (formData.role === "administrator") {
// //         navigate("/admin-dashboard"); // Admins go to the Admin Dashboard
// //       } else if (formData.role === "academic-student" || formData.role === "instructor") {
// //         navigate("/academic-dashboard"); // Academic users go here
// //       } else if (formData.role === "tvet-student") {
// //         navigate("/tvet-dashboard"); // TVET users go here
// //       } else {
// //         navigate("/dashboard"); // Fallback
// //       }
// //     } catch (err: any) {
// //       alert(err.response?.data?.error || "Registration failed");
// //     }
// //   };

// //   const handleChange = (field: string, value: string) =>
// //     setFormData((prev) => ({ ...prev, [field]: value }));

// //   const roleDescriptions: Record<string, string> = {
// //     "academic-student": "Access academic courses, educational resources, and career preparation programs.",
// //     "tvet-student": "Enroll in technical and vocational training programs with hands-on workshops and certifications.",
// //     instructor: "Teach courses, create learning materials, and mentor students in your field of expertise.",
// //     administrator: "Manage institutional operations, oversee programs, and handle administrative tasks.",
// //   };

// //   return (
// //     <Dialog open={open} onOpenChange={onClose}>
// //       <DialogContent className="sm:max-w-[500px] max-h-[90vh] bg-white overflow-y-auto">
// //         <DialogHeader>
// //           <DialogTitle>Create an Account</DialogTitle>
// //           <DialogDescription>Join us today and start your educational journey.</DialogDescription>
// //         </DialogHeader>
// //         <form onSubmit={handleRegister} className="space-y-4 mt-4">
// //           <div className="space-y-2">
// //             <Label htmlFor="register-name">Full Name</Label>
// //             <Input id="register-name" type="text" placeholder="Enter your full name ..." value={formData.fullName} onChange={(e) => handleChange("fullName", e.target.value)} required />
// //           </div>
// //           <div className="space-y-2">
// //             <Label htmlFor="register-email">Email</Label>
// //             <Input id="register-email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} required />
// //           </div>
// //           <div className="space-y-2">
// //             <Label htmlFor="register-role">I am a...</Label>
// //             <Select value={formData.role} onValueChange={(value) => handleChange("role", value)} required>
// //               <SelectTrigger id="register-role">
// //                 <SelectValue placeholder="Select your role" />
// //               </SelectTrigger>
// //               <SelectContent>
// //                 <SelectItem value="academic-student">Academic Student</SelectItem>
// //                 <SelectItem value="tvet-student">TVET Student</SelectItem>
// //                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
// //                 <SelectItem value="administrator">Administrator</SelectItem>
// //               </SelectContent>
// //             </Select>
// //             {formData.role && (
// //               <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[formData.role]}</p>
// //             )}
// //           </div>
// //           <div className="space-y-2">
// //             <Label htmlFor="register-password">Password</Label>
// //             <Input id="register-password" type="password" placeholder="Create a password" value={formData.password} onChange={(e) => handleChange("password", e.target.value)} required />
// //           </div>
// //           <div className="space-y-2">
// //             <Label htmlFor="register-confirm-password">Confirm Password</Label>
// //             <Input id="register-confirm-password" type="password" placeholder="Confirm your password" value={formData.confirmPassword} onChange={(e) => handleChange("confirmPassword", e.target.value)} required />
// //           </div>
// //           <Button type="submit" className="w-full">Create Account</Button>
// //           <p className="text-center text-sm text-gray-600">
// //             Already have an account?{" "}
// //             <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToLogin}>Login here</button>
// //           </p>
// //         </form>
// //       </DialogContent>
// //     </Dialog>
// //   );
// // }

// // src/components/RegisterDialog.tsx
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// // REMOVE: import axios from "axios";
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
// import { UserPlus } from "lucide-react";
// import { useAuth } from "../context/AuthContext"; // <-- IMPORT useAuth

// // REMOVE: const API = "http://localhost:5000/api";

// interface RegisterDialogProps {
//   open: boolean;
//   onClose: () => void;
//   onSwitchToLogin: () => void;
// }

// export function RegisterDialog({ open, onClose, onSwitchToLogin }: RegisterDialogProps) {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//     role: "",
//   });
//   const navigate = useNavigate();
//   const { login } = useAuth(); // <-- GET THE LOGIN FUNCTION FROM CONTEXT

//   const handleRegister = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }
//     if (!formData.role) {
//       alert("Please select a role!");
//       return;
//     }

//     try {
//       // In a real app, you'd make an API call here to register
//       // For now, we'll just log the user in directly
//       // REMOVE: await axios.post(`${API}/auth/register`, { ... });
//       // REMOVE: const { data } = await axios.post(`${API}/auth/login`, { ... });
//       // REMOVE: localStorage.setItem("token", data.token);
//       // REMOVE: localStorage.setItem("userRole", formData.role);

//       // CORRECT: Use the login function from the AuthContext
//       const success = await login(formData.email, formData.password, formData.role);

//       if (success) {
//         onClose();
//         // Redirect based on role
//         if (formData.role === "administrator") {
//           navigate("/admin-dashboard");
//         } else if (formData.role === "academic-student" || formData.role === "instructor") {
//           navigate("/academic-dashboard");
//         } else if (formData.role === "tvet-student") {
//           navigate("/tvet-dashboard");
//         } else {
//           navigate("/dashboard");
//         }
//       } else {
//         alert("Registration failed. Please try again.");
//       }
//     } catch (err: any) {
//       alert(err.response?.data?.error || "Registration failed");
//     }
//   };

//   const handleChange = (field: string, value: string) =>
//     setFormData((prev) => ({ ...prev, [field]: value }));

//   const roleDescriptions: Record<string, string> = {
//     "academic-student": "Access academic courses, educational resources, and career preparation programs.",
//     "tvet-student": "Enroll in technical and vocational training programs with hands-on workshops and certifications.",
//     instructor: "Teach courses, create learning materials, and mentor students in your field of expertise.",
//     administrator: "Manage institutional operations, oversee programs, and handle administrative tasks.",
//   };

//   return (
//     <Dialog open={open} onOpenChange={onClose}>
//       <DialogContent className="sm:max-w-[500px] max-h-[90vh] bg-white overflow-y-auto">
//         <DialogHeader>
//           <DialogTitle>Create an Account</DialogTitle>
//           <DialogDescription>Join us today and start your educational journey.</DialogDescription>
//         </DialogHeader>
//         <form onSubmit={handleRegister} className="space-y-4 mt-4">
//           {/* ... all the form inputs remain the same ... */}
//           <div className="space-y-2">
//             <Label htmlFor="register-name">Full Name</Label>
//             <Input id="register-name" type="text" placeholder="Enter your full name ..." value={formData.fullName} onChange={(e) => handleChange("fullName", e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="register-email">Email</Label>
//             <Input id="register-email" type="email" placeholder="your.email@example.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="register-role">I am a...</Label>
//             <Select value={formData.role} onValueChange={(value) => handleChange("role", value)} required>
//               <SelectTrigger id="register-role">
//                 <SelectValue placeholder="Select your role" />
//               </SelectTrigger>
//               <SelectContent>
//                 <SelectItem value="academic-student">Academic Student</SelectItem>
//                 <SelectItem value="tvet-student">TVET Student</SelectItem>
//                 <SelectItem value="instructor">Instructor/Teacher</SelectItem>
//                 <SelectItem value="administrator">Administrator</SelectItem>
//               </SelectContent>
//             </Select>
//             {formData.role && (
//               <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-md">{roleDescriptions[formData.role]}</p>
//             )}
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="register-password">Password</Label>
//             <Input id="register-password" type="password" placeholder="Create a password" value={formData.password} onChange={(e) => handleChange("password", e.target.value)} required />
//           </div>
//           <div className="space-y-2">
//             <Label htmlFor="register-confirm-password">Confirm Password</Label>
//             <Input id="register-confirm-password" type="password" placeholder="Confirm your password" value={formData.confirmPassword} onChange={(e) => handleChange("confirmPassword", e.target.value)} required />
//           </div>
//           <Button type="submit" className="w-full">Create Account</Button>
//           <p className="text-center text-sm text-gray-600">
//             Already have an account?{" "}
//             <button type="button" className="text-blue-600 hover:underline" onClick={onSwitchToLogin}>Login here</button>
//           </p>
//         </form>
//       </DialogContent>
//     </Dialog>
//   );
// }

// src/components/RegisterDialog.tsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Eye, EyeOff, UserPlus, Check, X } from "lucide-react";
import { useToast } from "../context/ToastContext";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
}

export function RegisterDialog() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: ""
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const { register } = useAuth();
  const { addToast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    if (name === "password") {
      calculatePasswordStrength(value);
    }
  };

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]+/)) strength++;
    if (password.match(/[A-Z]+/)) strength++;
    if (password.match(/[0-9]+/)) strength++;
    if (password.match(/[$@#&!]+/)) strength++;
    setPasswordStrength(strength);
  };

  const getPasswordStrengthColor = () => {
    if (passwordStrength <= 2) return "bg-red-500";
    if (passwordStrength <= 3) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getPasswordStrengthText = () => {
    if (passwordStrength <= 2) return "Weak";
    if (passwordStrength <= 3) return "Medium";
    return "Strong";
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword || !formData.role) {
      addToast("Please fill in all fields", "error");
      return false;
    }

    if (formData.password !== formData.confirmPassword) {
      addToast("Passwords do not match", "error");
      return false;
    }

    if (formData.password.length < 8) {
      addToast("Password must be at least 8 characters long", "error");
      return false;
    }

    if (passwordStrength < 3) {
      addToast("Please choose a stronger password", "error");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      const success = await register(
        formData.name,
        formData.email,
        formData.password,
        formData.role
      );
      if (success) {
        setIsOpen(false);
        setFormData({ name: "", email: "", password: "", confirmPassword: "", role: "" });
        addToast("Registration successful! Please check your email to verify your account.", "success");
      }
    } catch (error) {
      addToast("Registration failed. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Register</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-white backdrop-blur-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="w-5 h-5" />
            Create Your Account
          </DialogTitle>
          <DialogDescription>
            Join our learning community today
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="role">I am a</Label>
            <Select value={formData.role} onValueChange={(value) => setFormData(prev => ({ ...prev, role: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="academic-student">Academic Student</SelectItem>
                <SelectItem value="tvet-student">TVET Student</SelectItem>
                <SelectItem value="instructor">Instructor</SelectItem>
                <SelectItem value="parent">Parent</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
            {formData.password && (
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all ${getPasswordStrengthColor()}`}
                      style={{ width: `${(passwordStrength / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-600">{getPasswordStrengthText()}</span>
                </div>
                <div className="text-xs text-gray-500">
                  Use 8+ characters with mix of upper/lower case, numbers, and symbols
                </div>
              </div>
            )}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm Password</Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
            {formData.confirmPassword && (
              <div className="flex items-center gap-1 text-xs">
                {formData.password === formData.confirmPassword ? (
                  <>
                    <Check className="w-3 h-3 text-green-500" />
                    <span className="text-green-500">Passwords match</span>
                  </>
                ) : (
                  <>
                    <X className="w-3 h-3 text-red-500" />
                    <span className="text-red-500">Passwords do not match</span>
                  </>
                )}
              </div>
            )}
          </div>
          
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creating Account..." : "Create Account"}
          </Button>
          
          <div className="text-xs text-gray-500 text-center">
            By creating an account, you agree to our{" "}
            <Button variant="link" className="p-0 h-auto text-xs">
              Terms of Service
            </Button>{" "}
            and{" "}
            <Button variant="link" className="p-0 h-auto text-xs">
              Privacy Policy
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}