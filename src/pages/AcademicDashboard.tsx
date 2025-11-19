// // src/pages/AcademicDashboard.tsx
// import { useState, useEffect } from "react";
// import { useAuth } from "../context/AuthContext";
// import { Button } from "../components/ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
// import { BookOpen, Download, LogOut, User } from "lucide-react";
// import axios from "axios";

// const API = "http://localhost:5000/api";

// interface PDFResource {
//   id: string;
//   title: string;
//   grade: string;
//   subject: string;
//   url: string;
// }

// export default function AcademicDashboard() {
//   const { user, logout } = useAuth();
//   const [resources, setResources] = useState<PDFResource[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchResources = async () => {
//       try {
//         // In a real app, you'd fetch this from your API
//         // const { data } = await axios.get(`${API}/resources/academic`);
        
//         // For demo purposes, we'll use mock data
//         const mockResources: PDFResource[] = [];
//         const grades = ["P1", "P2", "P3", "P4", "P5", "P6", "S1", "S2", "S3", "S4", "S5", "S6"];
//         const subjects = ["Mathematics", "English", "Science", "Social Studies", "History", "Geography"];
        
//         grades.forEach(grade => {
//           subjects.forEach(subject => {
//             mockResources.push({
//               id: `${grade}-${subject}`,
//               title: `${grade} ${subject} Textbook`,
//               grade,
//               subject,
//               url: `https://example.com/pdfs/academic/${grade}/${subject}.pdf`
//             });
//           });
//         });
        
//         setResources(mockResources);
//       } catch (error) {
//         console.error("Failed to fetch resources:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchResources();
//   }, []);

//   const handleDownload = (url: string, title: string) => {
//     // In a real app, you might need to authenticate this request
//     window.open(url, '_blank');
//   };

//   const handleLogout = () => {
//     logout();
//   };

//   if (!user) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//         <Card className="w-full max-w-md">
//           <CardHeader className="text-center">
//             <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-2" />
//             <CardTitle className="text-2xl">Academic Dashboard</CardTitle>
//             <CardDescription>
//               Please log in or register to access academic resources
//             </CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <Button asChild className="w-full">
//               <a href="/register?role=academic-student">Register as Academic Student</a>
//             </Button>
//             <Button variant="outline" asChild className="w-full">
//               <a href="/login">Login</a>
//             </Button>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   if (user.role !== "academic-student" && user.role !== "instructor" && user.role !== "administrator") {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
//         <Card className="w-full max-w-md">
//           <CardHeader className="text-center">
//             <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-2" />
//             <CardTitle className="text-2xl">Access Denied</CardTitle>
//             <CardDescription>
//               Your account doesn't have permission to access the Academic Dashboard
//             </CardDescription>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <Button asChild className="w-full">
//               <a href="/dashboard">Go to Dashboard</a>
//             </Button>
//           </CardContent>
//         </Card>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//       <header className="bg-white shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
//           <div className="flex items-center gap-2">
//             <BookOpen className="h-8 w-8 text-blue-600" />
//             <h1 className="text-2xl font-bold text-gray-900">Academic Dashboard</h1>
//           </div>
//           <div className="flex items-center gap-4">
//             <div className="flex items-center gap-2">
//               <User className="h-5 w-5 text-gray-600" />
//               <span className="text-gray-700">{user.name}</span>
//             </div>
//             <Button variant="outline" onClick={handleLogout}>
//               <LogOut className="h-4 w-4 mr-2" />
//               Logout
//             </Button>
//           </div>
//         </div>
//       </header>

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="mb-8">
//           <h2 className="text-3xl font-bold text-gray-900 mb-2">Academic Resources</h2>
//           <p className="text-gray-600">Download government-issued educational materials from Primary 1 to Senior 6</p>
//         </div>

//         {loading ? (
//           <div className="flex justify-center items-center h-64">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {resources.map((resource) => (
//               <Card key={resource.id} className="overflow-hidden">
//                 <CardHeader className="pb-3">
//                   <CardTitle className="text-lg">{resource.title}</CardTitle>
//                   <CardDescription>
//                     Grade: {resource.grade} | Subject: {resource.subject}
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent className="pt-0">
//                   <Button 
//                     variant="outline" 
//                     className="w-full" 
//                     onClick={() => handleDownload(resource.url, resource.title)}
//                   >
//                     <Download className="h-4 w-4 mr-2" />
//                     Download PDF
//                   </Button>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         )}
//       </main>
//     </div>
//   );
// }

// src/pages/AcademicDashboard.tsx
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { BookOpen, Download, LogOut, User, Home, Filter } from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "http://localhost:5000/api";

interface PDFResource {
  id: string;
  title: string;
  grade: string;
  subject: string;
  url: string;
}

export default function AcademicDashboard() {
  const { user, logout } = useAuth();
  const [resources, setResources] = useState<PDFResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGrade, setSelectedGrade] = useState<string>("all");
  const [selectedSubject, setSelectedSubject] = useState<string>("all");

  useEffect(() => {
    const fetchResources = async () => {
      try {
        // In a real app, you'd fetch this from your API
        // const { data } = await axios.get(`${API}/resources/academic`);
        
        // For demo purposes, we'll use mock data
        const mockResources: PDFResource[] = [];
        const grades = ["P1", "P2", "P3", "P4", "P5", "P6", "S1", "S2", "S3", "S4", "S5", "S6"];
        const subjects = ["Mathematics", "English", "Science", "Social Studies", "History", "Geography", "Biology", "Chemistry", "Physics"];
        
        grades.forEach(grade => {
          subjects.forEach(subject => {
            mockResources.push({
              id: `${grade}-${subject}`,
              title: `${grade} ${subject} Textbook`,
              grade,
              subject,
              url: `https://example.com/pdfs/academic/${grade}/${subject}.pdf`
            });
          });
        });
        
        setResources(mockResources);
      } catch (error) {
        console.error("Failed to fetch resources:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, []);

  const handleDownload = (url: string, title: string) => {
    // In a real app, you might need to authenticate this request
    // For demo, we'll just open the URL in a new tab
    window.open(url, '_blank');
  };

  const handleLogout = () => {
    logout();
  };

  // Filter resources based on selected grade and subject
  const filteredResources = resources.filter(resource => {
    return (selectedGrade === "all" || resource.grade === selectedGrade) &&
           (selectedSubject === "all" || resource.subject === selectedSubject);
  });

  // Get unique grades and subjects for filter dropdowns
  const grades = [...new Set(resources.map(resource => resource.grade))];
  const subjects = [...new Set(resources.map(resource => resource.subject))];

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-2" />
            <CardTitle className="text-2xl">Academic Dashboard</CardTitle>
            <CardDescription>
              Please log in or register to access academic resources
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <Link to="/register?role=academic-student">Register as Academic Student</Link>
            </Button>
            <Button variant="outline" asChild className="w-full">
              <Link to="/">Login</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const userRole = localStorage.getItem("userRole");
  if (userRole !== "academic-student" && userRole !== "instructor" && userRole !== "administrator") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <BookOpen className="h-12 w-12 text-blue-600 mx-auto mb-2" />
            <CardTitle className="text-2xl">Access Denied</CardTitle>
            <CardDescription>
              Your account doesn't have permission to access the Academic Dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <Link to="/dashboard">Go to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <BookOpen className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">Academic Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" asChild>
              <Link to="/">
                <Home className="h-4 w-4 mr-2" />
                Homepage
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5 text-gray-600" />
              <span className="text-gray-700">{user.name}</span>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Academic Resources</h2>
          <p className="text-gray-600">Download government-issued educational materials from Primary 1 to Senior 6</p>
        </div>

        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filter:</span>
          </div>
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Grades</option>
            {grades.map(grade => (
              <option key={grade} value={grade}>{grade}</option>
            ))}
          </select>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Subjects</option>
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource) => (
              <Card key={resource.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">{resource.title}</CardTitle>
                  <CardDescription>
                    Grade: {resource.grade} | Subject: {resource.subject}
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-0">
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => handleDownload(resource.url, resource.title)}
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}