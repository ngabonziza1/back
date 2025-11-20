

// // // // // // // // --- Sub-Components (for simplicity, defined here) ---
// // // // // // // // NOTE: For larger projects, consider moving these to src/components/admin/
// // // // // // // // and importing them. e.g., import { BlogManager } from '../components/admin/BlogManager';

// // // // // // // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// // // // // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // // // // // //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// // // // // // //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// // // // // // //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// // // // // // //     </div>
// // // // // // // );

// // // // // // // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// // // // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // // // //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// // // // // // //     const [formData, setFormData] = useState({ title: '', content: '' });
// // // // // // //     const { addToast } = useToast(); // <-- Use Toast

// // // // // // //     const handleCreate = () => {
// // // // // // //         setIsCreating(true);
// // // // // // //         setEditingBlog(null);
// // // // // // //         setFormData({ title: '', content: '' });
// // // // // // //     };

// // // // // // //     const handleEdit = (blog: BlogPost) => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingBlog(blog);
// // // // // // //         setFormData({ title: blog.title, content: blog.content });
// // // // // // //     };

// // // // // // //     const handleSave = () => {
// // // // // // //         if (!formData.title || !formData.content) {
// // // // // // //             addToast('Title and content cannot be empty.', 'error');
// // // // // // //             return;
// // // // // // //         }

// // // // // // //         if (isCreating) {
// // // // // // //             const newBlog: BlogPost = {
// // // // // // //                 id: Date.now().toString(),
// // // // // // //                 title: formData.title,
// // // // // // //                 content: formData.content,
// // // // // // //                 date: new Date().toISOString().split('T')[0],
// // // // // // //             };
// // // // // // //             setBlogs([...blogs, newBlog]);
// // // // // // //             addToast('Blog post created successfully!', 'success'); // <-- Use Toast
// // // // // // //         } else if (editingBlog) {
// // // // // // //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b));
// // // // // // //             addToast('Blog post updated successfully!', 'success'); // <-- Use Toast
// // // // // // //         }

// // // // // // //         handleCancel();
// // // // // // //     };

// // // // // // //     const handleDelete = (id: string) => {
// // // // // // //         if (window.confirm('Are you sure you want to delete this blog post?')) {
// // // // // // //             setBlogs(blogs.filter(b => b.id !== id));
// // // // // // //             addToast('Blog post deleted.', 'info'); // <-- Use Toast
// // // // // // //         }
// // // // // // //     };

// // // // // // //     const handleCancel = () => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingBlog(null);
// // // // // // //         setFormData({ title: '', content: '' });
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <Card>
// // // // // // //             <CardHeader>
// // // // // // //                 <CardTitle>Blog Posts</CardTitle>
// // // // // // //                 <CardDescription>Manage your blog content.</CardDescription>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent>
// // // // // // //                 {(isCreating || editingBlog) ? (
// // // // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// // // // // // //                         <div>
// // // // // // //                             <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // // // //                             <input
// // // // // // //                                 type="text"
// // // // // // //                                 value={formData.title}
// // // // // // //                                 onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// // // // // // //                                 className="w-full p-2 border rounded"
// // // // // // //                             />
// // // // // // //                         </div>
// // // // // // //                         <div>
// // // // // // //                             <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// // // // // // //                             <textarea
// // // // // // //                                 value={formData.content}
// // // // // // //                                 onChange={(e) => setFormData({ ...formData, content: e.target.value })}
// // // // // // //                                 className="w-full p-2 border rounded h-24"
// // // // // // //                             />
// // // // // // //                         </div>
// // // // // // //                         <div className="flex gap-2">
// // // // // // //                             <Button onClick={handleSave}>
// // // // // // //                                 {isCreating ? 'Create' : 'Update'}
// // // // // // //                             </Button>
// // // // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // // // //                         </div>
// // // // // // //                     </div>
// // // // // // //                 ) : (
// // // // // // //                     <>
// // // // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// // // // // // //                         <div className="space-y-4">
// // // // // // //                             {blogs.map(blog => (
// // // // // // //                                 <div key={blog.id} className="flex justify-between items-center p-4 border rounded">
// // // // // // //                                     <div className="flex-1">
// // // // // // //                                         <h4 className="font-semibold">{blog.title}</h4>
// // // // // // //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// // // // // // //                                     </div>
// // // // // // //                                     <div className="flex gap-2 ml-4">
// // // // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// // // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // // //                                     </div>
// // // // // // //                                 </div>
// // // // // // //                             ))}
// // // // // // //                         </div>
// // // // // // //                     </>
// // // // // // //                 )}
// // // // // // //             </CardContent>
// // // // // // //         </Card>
// // // // // // //     );
// // // // // // // };

// // // // // // // // ... (Other manager components like AnnouncementManager, ResourceManager, etc. would follow the same pattern)
// // // // // // // // For brevity, I am not including them all here, but they should also be updated to use `addToast` instead of `alert()`.

// // // // // // // // --- MAIN ADMIN DASHBOARD COMPONENT ---
// // // // // // // export default function AdminDashboard() {
// // // // // // //     const { user, logout } = useAuth();
// // // // // // //     const [activeSection, setActiveSection] = useState('overview');
// // // // // // //     const [blogs, setBlogs] = useState(initialBlogs);
// // // // // // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // // // // // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // // // // // //     const [logs, setLogs] = useState(initialLogs);

// // // // // // //     const handleLogout = () => {
// // // // // // //         logout();
// // // // // // //     };

// // // // // // //     const menuItems = [
// // // // // // //         { id: 'overview', label: 'Overview', icon: Home },
// // // // // // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // // // // // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // // // // // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // // // // // //         { id: 'users', label: 'Users', icon: Users },
// // // // // // //         { id: 'logs', label: 'System Logs', icon: List },
// // // // // // //     ];

// // // // // // //     const renderContent = () => {
// // // // // // //         switch (activeSection) {
// // // // // // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // // // // // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />; // Assume this exists
// // // // // // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />; // Assume this exists
// // // // // // //             case 'users': return <UserManager />; // Assume this exists
// // // // // // //             case 'logs': return <LogViewer logs={logs} />; // Assume this exists
// // // // // // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // // //         }
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <div className="min-h-screen bg-gray-100 flex">
// // // // // // //             {/* Sidebar */}
// // // // // // //             <aside className="w-64 bg-white shadow-md">
// // // // // // //                 <div className="p-6">
// // // // // // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // // // // // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // // // // // //                 </div>
// // // // // // //                 <nav className="mt-6">
// // // // // // //                     {menuItems.map((item) => (
// // // // // // //                         <button
// // // // // // //                             key={item.id}
// // // // // // //                             onClick={() => setActiveSection(item.id)}
// // // // // // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // // // // // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // // // // // //                             }`}
// // // // // // //                         >
// // // // // // //                             <item.icon className="w-5 h-5" />
// // // // // // //                             {item.label}
// // // // // // //                         </button>
// // // // // // //                     ))}
// // // // // // //                 </nav>
// // // // // // //             </aside>

// // // // // // //             {/* Main Content */}
// // // // // // //             <main className="flex-1 p-8">
// // // // // // //                 <header className="flex justify-between items-center mb-8">
// // // // // // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // // // // // //                     <div className="flex gap-4">
// // // // // // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // // // // // //                         <Button variant="outline" onClick={handleLogout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // // // // // //                     </div>
// // // // // // //                 </header>
// // // // // // //                 {renderContent()}
// // // // // // //             </main>
// // // // // // //         </div>
// // // // // // //     );
// // // // // // // }


// // // // // // // // src/pages/AdminDashboard.tsx
// // // // // // // import { useState } from "react";
// // // // // // // import { useAuth } from "../context/AuthContext";
// // // // // // // import { useToast } from "../context/ToastContext";
// // // // // // // import { Button } from "../components/ui/button";
// // // // // // // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
// // // // // // // import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2, X } from "lucide-react";
// // // // // // // import { Link } from "react-router-dom";

// // // // // // // // --- Mock Data and Interfaces ---
// // // // // // // interface BlogPost { id: string; title: string; content: string; date: string; }
// // // // // // // interface Announcement { id: string; title: string; message: string; date: string; }
// // // // // // // interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// // // // // // // interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// // // // // // // interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// // // // // // // const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// // // // // // // const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// // // // // // // const initialPdfs: PDFResource[] = [
// // // // // // //     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
// // // // // // //     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// // // // // // // ];
// // // // // // // const initialLogs: LogEntry[] = [
// // // // // // //     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
// // // // // // //     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// // // // // // // ];
// // // // // // // const initialUsers: MockUser[] = [
// // // // // // //     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
// // // // // // //     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
// // // // // // //     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// // // // // // // ];


// // // // // // // // --- SUB-COMPONENT DEFINITIONS (MOVED OUTSIDE THE MAIN COMPONENT) ---
// // // // // // // // This is the key fix. By defining them here, they are in the correct scope
// // // // // // // // for the main component's renderContent function to use.

// // // // // // // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// // // // // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // // // // // //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// // // // // // //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// // // // // // //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// // // // // // //     </div>
// // // // // // // );

// // // // // // // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// // // // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // // // //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// // // // // // //     const [formData, setFormData] = useState({ title: '', content: '' });
// // // // // // //     const { addToast } = useToast();

// // // // // // //     const handleCreate = () => {
// // // // // // //         setIsCreating(true);
// // // // // // //         setEditingBlog(null);
// // // // // // //         setFormData({ title: '', content: '' });
// // // // // // //     };

// // // // // // //     const handleEdit = (blog: BlogPost) => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingBlog(blog);
// // // // // // //         setFormData({ title: blog.title, content: blog.content });
// // // // // // //     };

// // // // // // //     const handleSave = () => {
// // // // // // //         if (!formData.title || !formData.content) {
// // // // // // //             addToast('Title and content cannot be empty.', 'error');
// // // // // // //             return;
// // // // // // //         }

// // // // // // //         if (isCreating) {
// // // // // // //             const newBlog: BlogPost = {
// // // // // // //                 id: Date.now().toString(),
// // // // // // //                 title: formData.title,
// // // // // // //                 content: formData.content,
// // // // // // //                 date: new Date().toISOString().split('T')[0],
// // // // // // //             };
// // // // // // //             setBlogs([...blogs, newBlog]);
// // // // // // //             addToast('Blog post created successfully!', 'success');
// // // // // // //         } else if (editingBlog) {
// // // // // // //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b));
// // // // // // //             addToast('Blog post updated successfully!', 'success');
// // // // // // //         }

// // // // // // //         handleCancel();
// // // // // // //     };

// // // // // // //     const handleDelete = (id: string) => {
// // // // // // //         if (window.confirm('Are you sure you want to delete this blog post?')) {
// // // // // // //             setBlogs(blogs.filter(b => b.id !== id));
// // // // // // //             addToast('Blog post deleted.', 'info');
// // // // // // //         }
// // // // // // //     };

// // // // // // //     const handleCancel = () => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingBlog(null);
// // // // // // //         setFormData({ title: '', content: '' });
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <Card>
// // // // // // //             <CardHeader>
// // // // // // //                 <CardTitle>Blog Posts</CardTitle>
// // // // // // //                 <CardDescription>Manage your blog content.</CardDescription>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent>
// // // // // // //                 {(isCreating || editingBlog) ? (
// // // // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// // // // // // //                         <div>
// // // // // // //                             <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // // // //                             <input
// // // // // // //                                 type="text"
// // // // // // //                                 value={formData.title}
// // // // // // //                                 onChange={(e) => setFormData({ ...formData, title: e.target.value })}
// // // // // // //                                 className="w-full p-2 border rounded"
// // // // // // //                             />
// // // // // // //                         </div>
// // // // // // //                         <div>
// // // // // // //                             <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// // // // // // //                             <textarea
// // // // // // //                                 value={formData.content}
// // // // // // //                                 onChange={(e) => setFormData({ ...formData, content: e.target.value })}
// // // // // // //                                 className="w-full p-2 border rounded h-24"
// // // // // // //                             />
// // // // // // //                         </div>
// // // // // // //                         <div className="flex gap-2">
// // // // // // //                             <Button onClick={handleSave}>
// // // // // // //                                 {isCreating ? 'Create' : 'Update'}
// // // // // // //                             </Button>
// // // // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // // // //                         </div>
// // // // // // //                     </div>
// // // // // // //                 ) : (
// // // // // // //                     <>
// // // // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// // // // // // //                         <div className="space-y-4">
// // // // // // //                             {blogs.map(blog => (
// // // // // // //                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
// // // // // // //                                     <div className="flex-1">
// // // // // // //                                         <h4 className="font-semibold">{blog.title}</h4>
// // // // // // //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// // // // // // //                                     </div>
// // // // // // //                                     <div className="flex gap-2 ml-4">
// // // // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// // // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // // //                                     </div>
// // // // // // //                                 </div>
// // // // // // //                             ))}
// // // // // // //                         </div>
// // // // // // //                     </>
// // // // // // //                 )}
// // // // // // //             </CardContent>
// // // // // // //         </Card>
// // // // // // //     );
// // // // // // // };

// // // // // // // const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
// // // // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // // // //     const [editingAnn, setEditingAnn] = useState<Announcement | null>(null);
// // // // // // //     const [formData, setFormData] = useState({ title: '', message: '' });
// // // // // // //     const { addToast } = useToast();

// // // // // // //     const handleCreate = () => {
// // // // // // //         setIsCreating(true);
// // // // // // //         setEditingAnn(null);
// // // // // // //         setFormData({ title: '', message: '' });
// // // // // // //     };

// // // // // // //     const handleEdit = (ann: Announcement) => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingAnn(ann);
// // // // // // //         setFormData({ title: ann.title, message: ann.message });
// // // // // // //     };

// // // // // // //     const handleSave = () => {
// // // // // // //         if (!formData.title || !formData.message) {
// // // // // // //             addToast('Title and message cannot be empty.', 'error');
// // // // // // //             return;
// // // // // // //         }

// // // // // // //         if (isCreating) {
// // // // // // //             const newAnn: Announcement = {
// // // // // // //                 id: Date.now().toString(),
// // // // // // //                 title: formData.title,
// // // // // // //                 message: formData.message,
// // // // // // //                 date: new Date().toISOString().split('T')[0],
// // // // // // //             };
// // // // // // //             setAnnouncements([...announcements, newAnn]);
// // // // // // //             addToast('Announcement created successfully!', 'success');
// // // // // // //         } else if (editingAnn) {
// // // // // // //             setAnnouncements(announcements.map(a => a.id === editingAnn.id ? { ...a, ...formData } : a));
// // // // // // //             addToast('Announcement updated successfully!', 'success');
// // // // // // //         }

// // // // // // //         handleCancel();
// // // // // // //     };

// // // // // // //     const handleDelete = (id: string) => {
// // // // // // //         if (window.confirm('Are you sure you want to delete this announcement?')) {
// // // // // // //             setAnnouncements(announcements.filter(a => a.id !== id));
// // // // // // //             addToast('Announcement deleted.', 'info');
// // // // // // //         }
// // // // // // //     };
    
// // // // // // //     const handleCancel = () => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingAnn(null);
// // // // // // //         setFormData({ title: '', message: '' });
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <Card>
// // // // // // //             <CardHeader>
// // // // // // //                 <CardTitle>Announcements</CardTitle>
// // // // // // //                 <CardDescription>Manage system-wide announcements.</CardDescription>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent>
// // // // // // //                 {(isCreating || editingAnn) ? (
// // // // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
// // // // // // //                         <div>
// // // // // // //                             <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // // // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" />
// // // // // // //                         </div>
// // // // // // //                         <div>
// // // // // // //                             <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
// // // // // // //                             <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" />
// // // // // // //                         </div>
// // // // // // //                         <div className="flex gap-2">
// // // // // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // // // //                         </div>
// // // // // // //                     </div>
// // // // // // //                 ) : (
// // // // // // //                     <>
// // // // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
// // // // // // //                         <div className="space-y-4">
// // // // // // //                             {announcements.map(ann => (
// // // // // // //                                 <div key={ann.id} className="flex justify-between items-start p-4 border rounded">
// // // // // // //                                     <div className="flex-1">
// // // // // // //                                         <h4 className="font-semibold">{ann.title}</h4>
// // // // // // //                                         <p className="text-sm text-gray-600">{ann.message}</p>
// // // // // // //                                         <p className="text-xs text-gray-400 mt-1">{ann.date}</p>
// // // // // // //                                     </div>
// // // // // // //                                     <div className="flex gap-2 ml-4">
// // // // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(ann)}><Edit className="w-4 h-4" /></Button>
// // // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(ann.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // // //                                     </div>
// // // // // // //                                 </div>
// // // // // // //                             ))}
// // // // // // //                         </div>
// // // // // // //                     </>
// // // // // // //                 )}
// // // // // // //             </CardContent>
// // // // // // //         </Card>
// // // // // // //     );
// // // // // // // };

// // // // // // // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// // // // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // // // //     const [editingPdf, setEditingPdf] = useState<PDFResource | null>(null);
// // // // // // //     const [selectedFile, setSelectedFile] = useState<File | null>(null);
// // // // // // //     const [isDragOver, setIsDragOver] = useState(false);
// // // // // // //     const [formData, setFormData] = useState({ title: '', grade: '', subject: '', category: 'academic' as const, url: '', isComingSoon: false });
// // // // // // //     const { addToast } = useToast();

// // // // // // //     const handleCreate = () => {
// // // // // // //         setIsCreating(true);
// // // // // // //         setEditingPdf(null);
// // // // // // //         setSelectedFile(null);
// // // // // // //         setFormData({ title: '', grade: '', subject: '', category: 'academic', url: '', isComingSoon: false });
// // // // // // //     };

// // // // // // //     const handleEdit = (pdf: PDFResource) => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingPdf(pdf);
// // // // // // //         setSelectedFile(null);
// // // // // // //         setFormData({ title: pdf.title, grade: pdf.grade, subject: pdf.subject, category: pdf.category, url: pdf.url, isComingSoon: pdf.isComingSoon || false });
// // // // // // //     };

// // // // // // //     const handleSave = async () => {
// // // // // // //         if (!formData.title || !formData.grade || !formData.subject) {
// // // // // // //             addToast('Title, grade, and subject cannot be empty.', 'error');
// // // // // // //             return;
// // // // // // //         }

// // // // // // //         let finalPdfData: PDFResource;

// // // // // // //         if (isCreating) {
// // // // // // //             if (!selectedFile) {
// // // // // // //                 addToast('Please select a file to upload.', 'error');
// // // // // // //                 return;
// // // // // // //             }

// // // // // // //             // In a REAL application, this is where you would upload the file
// // // // // // //             // const uploadData = new FormData();
// // // // // // //             // uploadData.append('file', selectedFile);
// // // // // // //             // uploadData.append('title', formData.title);
// // // // // // //             // ... etc.
// // // // // // //             // const { data } = await axios.post(`${API}/resources/upload`, uploadData, { headers: { 'Content-Type': 'multipart/form-data' } });

// // // // // // //             // --- MOCK SIMULATION ---
// // // // // // //             finalPdfData = {
// // // // // // //                 id: Date.now().toString(),
// // // // // // //                 title: formData.title,
// // // // // // //                 grade: formData.grade,
// // // // // // //                 subject: formData.subject,
// // // // // // //                 category: formData.category,
// // // // // // //                 url: URL.createObjectURL(selectedFile),
// // // // // // //                 isComingSoon: false,
// // // // // // //                 fileName: selectedFile.name,
// // // // // // //             };
// // // // // // //             // --- END MOCK SIMULATION ---

// // // // // // //             setPdfs([...pdfs, finalPdfData]);
// // // // // // //             addToast('PDF created successfully!', 'success');
// // // // // // //         } else if (editingPdf) {
// // // // // // //             setPdfs(pdfs.map(p => p.id === editingPdf.id ? { ...p, ...formData } : p));
// // // // // // //             addToast('PDF updated successfully!', 'success');
// // // // // // //         }
        
// // // // // // //         handleCancel();
// // // // // // //     };

// // // // // // //     const handleDelete = (id: string) => {
// // // // // // //         if (window.confirm('Are you sure you want to delete this PDF?')) {
// // // // // // //             setPdfs(pdfs.filter(p => p.id !== id));
// // // // // // //             addToast('PDF deleted.', 'info');
// // // // // // //         }
// // // // // // //     };
    
// // // // // // //     const handleCancel = () => {
// // // // // // //         setIsCreating(false);
// // // // // // //         setEditingPdf(null);
// // // // // // //         setSelectedFile(null);
// // // // // // //         setFormData({ title: '', grade: '', subject: '', category: 'academic', url: '', isComingSoon: false });
// // // // // // //     };

// // // // // // //     const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
// // // // // // //         if (event.target.files && event.target.files.length > 0) {
// // // // // // //             setSelectedFile(event.target.files[0]);
// // // // // // //         }
// // // // // // //     };

// // // // // // //     const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
// // // // // // //         event.preventDefault();
// // // // // // //         setIsDragOver(true);
// // // // // // //     };

// // // // // // //     const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
// // // // // // //         event.preventDefault();
// // // // // // //         setIsDragOver(false);
// // // // // // //     };

// // // // // // //     const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
// // // // // // //         event.preventDefault();
// // // // // // //         setIsDragOver(false);
// // // // // // //         if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
// // // // // // //             setSelectedFile(event.dataTransfer.files[0]);
// // // // // // //         }
// // // // // // //     };
    
// // // // // // //     return (
// // // // // // //         <Card>
// // // // // // //             <CardHeader>
// // // // // // //                 <CardTitle>PDF Resources</CardTitle>
// // // // // // //                 <CardDescription>Manage all PDFs for Academic and TVET programs.</CardDescription>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent>
// // // // // // //                 {(isCreating || editingPdf) ? (
// // // // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Add New PDF' : 'Edit PDF'}</h3>
                        
// // // // // // //                         <div
// // // // // // //                             className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
// // // // // // //                                 isDragOver ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
// // // // // // //                             }`}
// // // // // // //                             onDragOver={handleDragOver}
// // // // // // //                             onDragLeave={handleDragLeave}
// // // // // // //                             onDrop={handleDrop}
// // // // // // //                         >
// // // // // // //                             <input
// // // // // // //                                 type="file"
// // // // // // //                                 accept=".pdf"
// // // // // // //                                 onChange={handleFileChange}
// // // // // // //                                 className="hidden"
// // // // // // //                                 id="file-upload"
// // // // // // //                             />
// // // // // // //                             <label htmlFor="file-upload" className="cursor-pointer">
// // // // // // //                                 {selectedFile ? (
// // // // // // //                                     <div className="flex flex-col items-center">
// // // // // // //                                         <p className="text-sm font-medium text-gray-900">{selectedFile.name}</p>
// // // // // // //                                         <p className="text-xs text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
// // // // // // //                                     </div>
// // // // // // //                                 ) : (
// // // // // // //                                     <div className="flex flex-col items-center text-gray-500">
// // // // // // //                                         <Plus className="w-8 h-8 mb-2" />
// // // // // // //                                         <p className="text-sm">Drag and drop your PDF here, or click to browse</p>
// // // // // // //                                     </div>
// // // // // // //                                 )}
// // // // // // //                             </label>
// // // // // // //                         </div>

// // // // // // //                         <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
// // // // // // //                             <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // // // //                             <div><label className="block text-sm font-medium text-gray-700 mb-1">Grade</label><input type="text" value={formData.grade} onChange={(e) => setFormData({ ...formData, grade: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // // // //                             <div><label className="block text-sm font-medium text-gray-700 mb-1">Subject</label><input type="text" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // // // //                             <div>
// // // // // // //                                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
// // // // // // //                                 <select value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value as 'academic' | 'tvet' })} className="w-full p-2 border rounded">
// // // // // // //                                     <option value="academic">Academic</option>
// // // // // // //                                     <option value="tvet">TVET</option>
// // // // // // //                                 </select>
// // // // // // //                             </div>
// // // // // // //                             <div className="md:col-span-2 flex items-center space-x-2">
// // // // // // //                                 <input type="checkbox" id="coming-soon" checked={formData.isComingSoon} onChange={(e) => setFormData({ ...formData, isComingSoon: e.target.checked })} />
// // // // // // //                                 <label htmlFor="coming-soon" className="text-sm">Mark as Coming Soon</label>
// // // // // // //                             </div>
// // // // // // //                         </div>
// // // // // // //                         <div className="flex gap-2">
// // // // // // //                             <Button onClick={handleSave}>
// // // // // // //                                 {isCreating ? 'Create' : 'Update'}
// // // // // // //                             </Button>
// // // // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // // // //                         </div>
// // // // // // //                     </div>
// // // // // // //                 ) : (
// // // // // // //                     <>
// // // // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New PDF</Button>
// // // // // // //                         <div className="space-y-4">
// // // // // // //                             {pdfs.map(pdf => (
// // // // // // //                                 <div key={pdf.id} className="flex justify-between items-start p-4 border rounded">
// // // // // // //                                     <div className="flex-1">
// // // // // // //                                         <h4 className="font-semibold">{pdf.title}</h4>
// // // // // // //                                         <p className="text-sm text-gray-600">Grade: {pdf.grade} | Subject: {pdf.subject} | Category: {pdf.category}</p>
// // // // // // //                                         {pdf.fileName && <p className="text-xs text-gray-400">File: {pdf.fileName}</p>}
// // // // // // //                                         {pdf.isComingSoon && <span className="text-xs text-orange-600 font-semibold">Coming Soon</span>}
// // // // // // //                                     </div>
// // // // // // //                                     <div className="flex gap-2 ml-4">
// // // // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(pdf)}><Edit className="w-4 h-4" /></Button>
// // // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // // //                                     </div>
// // // // // // //                                 </div>
// // // // // // //                             ))}
// // // // // // //                         </div>
// // // // // // //                     </>
// // // // // // //                 )}
// // // // // // //             </CardContent>
// // // // // // //         </Card>
// // // // // // //     );
// // // // // // // };

// // // // // // // const UserManager = () => {
// // // // // // //     const [users, setUsers] = useState(initialUsers);
// // // // // // //     const { addToast } = useToast();

// // // // // // //     const handleDelete = (id: string) => {
// // // // // // //         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
// // // // // // //             setUsers(users.filter(u => u.id !== id));
// // // // // // //             addToast('User deleted.', 'info');
// // // // // // //         }
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <Card>
// // // // // // //             <CardHeader>
// // // // // // //                 <CardTitle>User Management</CardTitle>
// // // // // // //                 <CardDescription>View all registered users.</CardDescription>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent>
// // // // // // //                 <div className="overflow-x-auto">
// // // // // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // // // // //                         <thead className="bg-gray-50">
// // // // // // //                             <tr>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // // // // //                             </tr>
// // // // // // //                         </thead>
// // // // // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // // // // //                             {users.map(user => (
// // // // // // //                                 <tr key={user.id}>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // // //                                 </tr>
// // // // // // //                             ))}
// // // // // // //                         </tbody>
// // // // // // //                     </table>
// // // // // // //                 </div>
// // // // // // //             </CardContent>
// // // // // // //         </Card>
// // // // // // //     );
// // // // // // // };

// // // // // // // const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
// // // // // // //     <Card>
// // // // // // //             <CardHeader><CardTitle>System Logs</CardTitle><CardDescription>View recent system activity.</CardDescription></CardHeader>
// // // // // // //             <CardContent>
// // // // // // //             <div className="space-y-2 font-mono text-sm">
// // // // // // //                 {logs.map(log => (
// // // // // // //                     <div key={log.id} className={`p-2 rounded border-l-4 ${
// // // // // // //                         log.level === 'error' ? 'border-red-500 bg-red-50' : 
// // // // // // //                         log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' : 
// // // // // // //                         'border-blue-500 bg-blue-50'
// // // // // // //                     }`}>
// // // // // // //                         <span className="text-gray-500">{log.timestamp}</span>
// // // // // // //                         <span className={`ml-4 font-semibold ${
// // // // // // //                             log.level === 'error' ? 'text-red-700' : 
// // // // // // //                             log.level === 'warning' ? 'text-yellow-700' : 
// // // // // // //                             'text-blue-700'
// // // // // // //                         }`}>[{log.level.toUpperCase()}]</span>
// // // // // // //                         <span className="ml-4">{log.message}</span>
// // // // // // //                     </div>
// // // // // // //                 ))}
// // // // // // //             </div>
// // // // // // //         </CardContent>
// // // // // // //     </Card>
// // // // // // // );


// // // // // // // // --- MAIN ADMIN DASHBOARD COMPONENT ---
// // // // // // // export default function AdminDashboard() {
// // // // // // //     const { user, logout } = useAuth();
// // // // // // //     const [activeSection, setActiveSection] = useState('overview');
// // // // // // //     const [blogs, setBlogs] = useState(initialBlogs);
// // // // // // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // // // // // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // // // // // //     const [logs, setLogs] = useState(initialLogs);

// // // // // // //     const handleLogout = () => {
// // // // // // //         logout();
// // // // // // //     };

// // // // // // //     const menuItems = [
// // // // // // //         { id: 'overview', label: 'Overview', icon: Home },
// // // // // // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // // // // // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // // // // // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // // // // // //         { id: 'users', label: 'Users', icon: Users },
// // // // // // //         { id: 'logs', label: 'System Logs', icon: List },
// // // // // // //     ];

// // // // // // //     // This is the CRITICAL function. It now correctly calls the components
// // // // // // //     // defined above, which are in the proper scope.
// // // // // // //     const renderContent = () => {
// // // // // // //         switch (activeSection) {
// // // // // // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // // // // // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
// // // // // // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
// // // // // // //             case 'users': return <UserManager />;
// // // // // // //             case 'logs': return <LogViewer logs={logs} />;
// // // // // // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // // //         }
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <div className="min-h-screen bg-gray-100 flex">
// // // // // // //             {/* Sidebar */}
// // // // // // //             <aside className="w-64 bg-white shadow-md">
// // // // // // //                 <div className="p-6">
// // // // // // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // // // // // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // // // // // //                 </div>
// // // // // // //                 <nav className="mt-6">
// // // // // // //                     {menuItems.map((item) => (
// // // // // // //                         <button
// // // // // // //                             key={item.id}
// // // // // // //                             onClick={() => setActiveSection(item.id)}
// // // // // // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // // // // // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // // // // // //                             }`}
// // // // // // //                         >
// // // // // // //                             <item.icon className="w-5 h-5" />
// // // // // // //                             {item.label}
// // // // // // //                         </button>
// // // // // // //                     ))}
// // // // // // //                 </nav>
// // // // // // //             </aside>

// // // // // // //             {/* Main Content */}
// // // // // // //             <main className="flex-1 p-8">
// // // // // // //                 <header className="flex justify-between items-center mb-8">
// // // // // // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // // // // // //                     <div className="flex gap-4">
// // // // // // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // // // // // //                         <Button variant="outline" onClick={handleLogout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // // // // // //                     </div>
// // // // // // //                 </header>
// // // // // // //                 {renderContent()}
// // // // // // //             </main>
// // // // // // //         </div>
// // // // // // //     );
// // // // // // // }



// // // // // // // // src/pages/AdminDashboard.tsx
// // // // // // // import { useState } from "react";
// // // // // // // import { useAuth } from "../context/AuthContext";
// // // // // // // import { useToast } from "../context/ToastContext";
// // // // // // // import { Button } from "../components/ui/button";
// // // // // // // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
// // // // // // // import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
// // // // // // // import { Link } from "react-router-dom";

// // // // // // // // --- Mock Data and Interfaces ---
// // // // // // // interface BlogPost { id: string; title: string; content: string; date: string; }
// // // // // // // interface Announcement { id: string; title: string; message: string; date: string; }
// // // // // // // interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// // // // // // // interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// // // // // // // interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// // // // // // // const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// // // // // // // const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// // // // // // // const initialPdfs: PDFResource[] = [
// // // // // // //     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
// // // // // // //     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// // // // // // // ];
// // // // // // // const initialLogs: LogEntry[] = [
// // // // // // //     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
// // // // // // //     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// // // // // // // ];
// // // // // // // const initialUsers: MockUser[] = [
// // // // // // //     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
// // // // // // //     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
// // // // // // //     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// // // // // // // ];

// // // // // // // // --- Sub-components ---
// // // // // // // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// // // // // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // // // // // //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// // // // // // //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// // // // // // //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// // // // // // //     </div>
// // // // // // // );

// // // // // // // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// // // // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // // // //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// // // // // // //     const [formData, setFormData] = useState({ title: '', content: '' });
// // // // // // //     const { addToast } = useToast();

// // // // // // //     const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
// // // // // // //     const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
// // // // // // //     const handleSave = () => {
// // // // // // //         if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
// // // // // // //         if (isCreating) {
// // // // // // //             const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
// // // // // // //             setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
// // // // // // //         } else if (editingBlog) {
// // // // // // //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
// // // // // // //         }
// // // // // // //         handleCancel();
// // // // // // //     };
// // // // // // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
// // // // // // //     const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

// // // // // // //     return (
// // // // // // //         <Card>
// // // // // // //             <CardHeader>
// // // // // // //                 <CardTitle>Blog Posts</CardTitle>
// // // // // // //                 <CardDescription>Manage your blog content.</CardDescription>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent>
// // // // // // //                 {(isCreating || editingBlog) ? (
// // // // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// // // // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // // // //                         <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// // // // // // //                         <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // // // // // //                         <div className="flex gap-2">
// // // // // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // // // //                         </div>
// // // // // // //                     </div>
// // // // // // //                 ) : (
// // // // // // //                     <>
// // // // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// // // // // // //                         <div className="space-y-4">
// // // // // // //                             {blogs.map(blog => (
// // // // // // //                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
// // // // // // //                                     <div className="flex-1">
// // // // // // //                                         <h4 className="font-semibold">{blog.title}</h4>
// // // // // // //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// // // // // // //                                     </div>
// // // // // // //                                     <div className="flex gap-2 ml-4">
// // // // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// // // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // // //                                     </div>
// // // // // // //                                 </div>
// // // // // // //                             ))}
// // // // // // //                         </div>
// // // // // // //                     </>
// // // // // // //                 )}
// // // // // // //             </CardContent>
// // // // // // //         </Card>
// // // // // // //     );
// // // // // // // };

// // // // // // // // --- AnnouncementManager, ResourceManager, LogViewer remain largely unchanged ---
// // // // // // // // I’ll skip them here for brevity; assume your earlier implementation works.
// // // // // // // // Only UserManager needed the JSX correction:

// // // // // // // const UserManager = () => {
// // // // // // //     const [users, setUsers] = useState(initialUsers);
// // // // // // //     const { addToast } = useToast();

// // // // // // //     const handleDelete = (id: string) => {
// // // // // // //         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
// // // // // // //             setUsers(users.filter(u => u.id !== id));
// // // // // // //             addToast('User deleted.', 'info');
// // // // // // //         }
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <Card>
// // // // // // //             <CardHeader>
// // // // // // //                 <CardTitle>User Management</CardTitle>
// // // // // // //                 <CardDescription>View all registered users.</CardDescription>
// // // // // // //             </CardHeader>
// // // // // // //             <CardContent>
// // // // // // //                 <div className="overflow-x-auto">
// // // // // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // // // // //                         <thead className="bg-gray-50">
// // // // // // //                             <tr>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
// // // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // // // // //                             </tr>
// // // // // // //                         </thead>
// // // // // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // // // // //                             {users.map(user => (
// // // // // // //                                 <tr key={user.id}>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
// // // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // // //                                     </td>
// // // // // // //                                 </tr>
// // // // // // //                             ))}
// // // // // // //                         </tbody>
// // // // // // //                     </table>
// // // // // // //                 </div>
// // // // // // //             </CardContent>
// // // // // // //         </Card>
// // // // // // //     );
// // // // // // // };

// // // // // // // // --- Main AdminDashboard ---
// // // // // // // export default function AdminDashboard() {
// // // // // // //     const { user, logout } = useAuth();
// // // // // // //     const [activeSection, setActiveSection] = useState('overview');
// // // // // // //     const [blogs, setBlogs] = useState(initialBlogs);
// // // // // // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // // // // // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // // // // // //     const [logs, setLogs] = useState(initialLogs);

// // // // // // //     const menuItems = [
// // // // // // //         { id: 'overview', label: 'Overview', icon: Home },
// // // // // // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // // // // // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // // // // // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // // // // // //         { id: 'users', label: 'Users', icon: Users },
// // // // // // //         { id: 'logs', label: 'System Logs', icon: List },
// // // // // // //     ];

// // // // // // //     const renderContent = () => {
// // // // // // //         switch (activeSection) {
// // // // // // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // // // // // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
// // // // // // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
// // // // // // //             case 'users': return <UserManager />;
// // // // // // //             case 'logs': return <LogViewer logs={logs} />;
// // // // // // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // // //         }
// // // // // // //     };

// // // // // // //     return (
// // // // // // //         <div className="min-h-screen bg-gray-100 flex">
// // // // // // //             <aside className="w-64 bg-white shadow-md">
// // // // // // //                 <div className="p-6">
// // // // // // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // // // // // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // // // // // //                 </div>
// // // // // // //                 <nav className="mt-6">
// // // // // // //                     {menuItems.map((item) => (
// // // // // // //                         <button
// // // // // // //                             key={item.id}
// // // // // // //                             onClick={() => setActiveSection(item.id)}
// // // // // // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // // // // // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // // // // // //                             }`}
// // // // // // //                         >
// // // // // // //                             <item.icon className="w-5 h-5" />
// // // // // // //                             {item.label}
// // // // // // //                         </button>
// // // // // // //                     ))}
// // // // // // //                 </nav>
// // // // // // //             </aside>
// // // // // // //             <main className="flex-1 p-8">
// // // // // // //                 <header className="flex justify-between items-center mb-8">
// // // // // // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // // // // // //                     <div className="flex gap-4">
// // // // // // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // // // // // //                         <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // // // // // //                     </div>
// // // // // // //                 </header>
// // // // // // //                 {renderContent()}
// // // // // // //             </main>
// // // // // // //         </div>
// // // // // // //     );
// // // // // // // }



// // // // // // // src/pages/AdminDashboard.tsx
// // // // // // import { useState } from "react";
// // // // // // import { useAuth } from "../../context/AuthContext";
// // // // // // import { useToast } from "../../context/ToastContext";
// // // // // // import { Button } from "../ui/button";
// // // // // // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
// // // // // // import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
// // // // // // import { Link } from "react-router-dom";

// // // // // // // --- Mock Data and Interfaces ---
// // // // // // interface BlogPost { id: string; title: string; content: string; date: string; }
// // // // // // interface Announcement { id: string; title: string; message: string; date: string; }
// // // // // // interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// // // // // // interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// // // // // // interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// // // // // // const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// // // // // // const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// // // // // // const initialPdfs: PDFResource[] = [
// // // // // //     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
// // // // // //     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// // // // // // ];
// // // // // // const initialLogs: LogEntry[] = [
// // // // // //     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
// // // // // //     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// // // // // // ];
// // // // // // const initialUsers: MockUser[] = [
// // // // // //     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
// // // // // //     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
// // // // // //     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// // // // // // ];

// // // // // // // --- Sub-components ---

// // // // // // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// // // // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // // // // //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// // // // // //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// // // // // //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// // // // // //     </div>
// // // // // // );

// // // // // // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// // // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // // //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// // // // // //     const [formData, setFormData] = useState({ title: '', content: '' });
// // // // // //     const { addToast } = useToast();

// // // // // //     const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
// // // // // //     const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
// // // // // //     const handleSave = () => {
// // // // // //         if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
// // // // // //         if (isCreating) {
// // // // // //             const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
// // // // // //             setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
// // // // // //         } else if (editingBlog) {
// // // // // //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
// // // // // //         }
// // // // // //         handleCancel();
// // // // // //     };
// // // // // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
// // // // // //     const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

// // // // // //     return (
// // // // // //         <Card>
// // // // // //             <CardHeader>
// // // // // //                 <CardTitle>Blog Posts</CardTitle>
// // // // // //                 <CardDescription>Manage your blog content.</CardDescription>
// // // // // //             </CardHeader>
// // // // // //             <CardContent>
// // // // // //                 {(isCreating || editingBlog) ? (
// // // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// // // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// // // // // //                             <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // // // // //                         <div className="flex gap-2">
// // // // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // // //                         </div>
// // // // // //                     </div>
// // // // // //                 ) : (
// // // // // //                     <>
// // // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// // // // // //                         <div className="space-y-4">
// // // // // //                             {blogs.map(blog => (
// // // // // //                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
// // // // // //                                     <div className="flex-1">
// // // // // //                                         <h4 className="font-semibold">{blog.title}</h4>
// // // // // //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// // // // // //                                     </div>
// // // // // //                                     <div className="flex gap-2 ml-4">
// // // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                             ))}
// // // // // //                         </div>
// // // // // //                     </>
// // // // // //                 )}
// // // // // //             </CardContent>
// // // // // //         </Card>
// // // // // //     );
// // // // // // };

// // // // // // // --- START OF MISSING COMPONENTS ---

// // // // // // const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
// // // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // // //     const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
// // // // // //     const [formData, setFormData] = useState({ title: '', message: '' });
// // // // // //     const { addToast } = useToast();

// // // // // //     const handleCreate = () => { setIsCreating(true); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };
// // // // // //     const handleEdit = (announcement: Announcement) => { setIsCreating(false); setEditingAnnouncement(announcement); setFormData({ title: announcement.title, message: announcement.message }); };
// // // // // //     const handleSave = () => {
// // // // // //         if (!formData.title || !formData.message) { addToast('Title and message cannot be empty.', 'error'); return; }
// // // // // //         if (isCreating) {
// // // // // //             const newAnnouncement: Announcement = { id: Date.now().toString(), title: formData.title, message: formData.message, date: new Date().toISOString().split('T')[0] };
// // // // // //             setAnnouncements([...announcements, newAnnouncement]); addToast('Announcement created successfully!', 'success');
// // // // // //         } else if (editingAnnouncement) {
// // // // // //             setAnnouncements(announcements.map(a => a.id === editingAnnouncement.id ? { ...a, ...formData } : a)); addToast('Announcement updated successfully!', 'success');
// // // // // //         }
// // // // // //         handleCancel();
// // // // // //     };
// // // // // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this announcement?')) { setAnnouncements(announcements.filter(a => a.id !== id)); addToast('Announcement deleted.', 'info'); } };
// // // // // //     const handleCancel = () => { setIsCreating(false); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };

// // // // // //     return (
// // // // // //         <Card>
// // // // // //             <CardHeader>
// // // // // //                 <CardTitle>Announcements</CardTitle>
// // // // // //                 <CardDescription>Manage system announcements.</CardDescription>
// // // // // //             </CardHeader>
// // // // // //             <CardContent>
// // // // // //                 {(isCreating || editingAnnouncement) ? (
// // // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
// // // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
// // // // // //                             <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // // // // //                         <div className="flex gap-2">
// // // // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // // //                         </div>
// // // // // //                     </div>
// // // // // //                 ) : (
// // // // // //                     <>
// // // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
// // // // // //                         <div className="space-y-4">
// // // // // //                             {announcements.map(announcement => (
// // // // // //                                 <div key={announcement.id} className="flex justify-between items-start p-4 border rounded">
// // // // // //                                     <div className="flex-1">
// // // // // //                                         <h4 className="font-semibold">{announcement.title}</h4>
// // // // // //                                         <p className="text-sm text-gray-800">{announcement.message}</p>
// // // // // //                                         <p className="text-sm text-gray-600">{announcement.date}</p>
// // // // // //                                     </div>
// // // // // //                                     <div className="flex gap-2 ml-4">
// // // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(announcement)}><Edit className="w-4 h-4" /></Button>
// // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(announcement.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // //                                     </div>
// // // // // //                                 </div>
// // // // // //                             ))}
// // // // // //                         </div>
// // // // // //                     </>
// // // // // //                 )}
// // // // // //             </CardContent>
// // // // // //         </Card>
// // // // // //     );
// // // // // // };

// // // // // // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// // // // // //     const { addToast } = useToast();
// // // // // //     const handleDelete = (id: string) => {
// // // // // //         if (window.confirm('Are you sure you want to delete this resource?')) {
// // // // // //             setPdfs(pdfs.filter(p => p.id !== id));
// // // // // //             addToast('Resource deleted.', 'info');
// // // // // //         }
// // // // // //     };
// // // // // //     return (
// // // // // //         <Card>
// // // // // //             <CardHeader>
// // // // // //                 <CardTitle>Manage PDFs</CardTitle>
// // // // // //                 <CardDescription>A list of all available academic and TVET resources.</CardDescription>
// // // // // //             </CardHeader>
// // // // // //             <CardContent>
// // // // // //                 <div className="overflow-x-auto">
// // // // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // // // //                         <thead className="bg-gray-50">
// // // // // //                             <tr>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // // // //                             </tr>
// // // // // //                         </thead>
// // // // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // // // //                             {pdfs.map(pdf => (
// // // // // //                                 <tr key={pdf.id}>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.category}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.isComingSoon ? 'Coming Soon' : 'Available'}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // //                                     </td>
// // // // // //                                 </tr>
// // // // // //                             ))}
// // // // // //                         </tbody>
// // // // // //                     </table>
// // // // // //                 </div>
// // // // // //             </CardContent>
// // // // // //         </Card>
// // // // // //     );
// // // // // // };

// // // // // // const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
// // // // // //     <Card>
// // // // // //         <CardHeader>
// // // // // //             <CardTitle>System Logs</CardTitle>
// // // // // //             <CardDescription>A chronological list of system events.</CardDescription>
// // // // // //         </CardHeader>
// // // // // //         <CardContent>
// // // // // //             <div className="space-y-2">
// // // // // //                 {logs.map(log => (
// // // // // //                     <div key={log.id} className={`p-3 rounded border-l-4 ${
// // // // // //                         log.level === 'error' ? 'border-red-500 bg-red-50' :
// // // // // //                         log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' :
// // // // // //                         'border-blue-500 bg-blue-50'
// // // // // //                     }`}>
// // // // // //                         <div className="flex justify-between items-center">
// // // // // //                             <span className={`font-semibold text-sm uppercase ${
// // // // // //                                 log.level === 'error' ? 'text-red-700' :
// // // // // //                                 log.level === 'warning' ? 'text-yellow-700' :
// // // // // //                                 'text-blue-700'
// // // // // //                             }`}>{log.level}</span>
// // // // // //                             <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
// // // // // //                         </div>
// // // // // //                         <p className="text-sm text-gray-800 mt-1">{log.message}</p>
// // // // // //                     </div>
// // // // // //                 ))}
// // // // // //             </div>
// // // // // //         </CardContent>
// // // // // //     </Card>
// // // // // // );

// // // // // // // --- END OF MISSING COMPONENTS ---


// // // // // // const UserManager = () => {
// // // // // //     const [users, setUsers] = useState(initialUsers);
// // // // // //     const { addToast } = useToast();

// // // // // //     const handleDelete = (id: string) => {
// // // // // //         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
// // // // // //             setUsers(users.filter(u => u.id !== id));
// // // // // //             addToast('User deleted.', 'info');
// // // // // //         }
// // // // // //     };

// // // // // //     return (
// // // // // //         <Card>
// // // // // //             <CardHeader>
// // // // // //                 <CardTitle>User Management</CardTitle>
// // // // // //                 <CardDescription>View all registered users.</CardDescription>
// // // // // //             </CardHeader>
// // // // // //             <CardContent>
// // // // // //                 <div className="overflow-x-auto">
// // // // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // // // //                         <thead className="bg-gray-50">
// // // // // //                             <tr>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
// // // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // // // //                             </tr>
// // // // // //                         </thead>
// // // // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // // // //                             {users.map(user => (
// // // // // //                                 <tr key={user.id}>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
// // // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // // //                                     </td>
// // // // // //                                 </tr>
// // // // // //                             ))}
// // // // // //                         </tbody>
// // // // // //                     </table>
// // // // // //                 </div>
// // // // // //             </CardContent>
// // // // // //         </Card>
// // // // // //     );
// // // // // // };

// // // // // // // --- Main AdminDashboard ---
// // // // // // export default function AdminDashboard() {
// // // // // //     const { user, logout } = useAuth();
// // // // // //     const [activeSection, setActiveSection] = useState('overview');
// // // // // //     const [blogs, setBlogs] = useState(initialBlogs);
// // // // // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // // // // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // // // // //     const [logs, setLogs] = useState(initialLogs);

// // // // // //     const menuItems = [
// // // // // //         { id: 'overview', label: 'Overview', icon: Home },
// // // // // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // // // // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // // // // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // // // // //         { id: 'users', label: 'Users', icon: Users },
// // // // // //         { id: 'logs', label: 'System Logs', icon: List },
// // // // // //     ];

// // // // // //     const renderContent = () => {
// // // // // //         switch (activeSection) {
// // // // // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // // // // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
// // // // // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
// // // // // //             case 'users': return <UserManager />;
// // // // // //             case 'logs': return <LogViewer logs={logs} />;
// // // // // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // // //         }
// // // // // //     };

// // // // // //     return (
// // // // // //         <div className="min-h-screen bg-gray-100 flex">
// // // // // //             <aside className="w-64 bg-white shadow-md">
// // // // // //                 <div className="p-6">
// // // // // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // // // // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // // // // //                 </div>
// // // // // //                 <nav className="mt-6">
// // // // // //                     {menuItems.map((item) => (
// // // // // //                         <button
// // // // // //                             key={item.id}
// // // // // //                             onClick={() => setActiveSection(item.id)}
// // // // // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // // // // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // // // // //                             }`}
// // // // // //                         >
// // // // // //                             <item.icon className="w-5 h-5" />
// // // // // //                             {item.label}
// // // // // //                         </button>
// // // // // //                     ))}
// // // // // //                 </nav>
// // // // // //             </aside>
// // // // // //             <main className="flex-1 p-8">
// // // // // //                 <header className="flex justify-between items-center mb-8">
// // // // // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // // // // //                     <div className="flex gap-4">
// // // // // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // // // // //                         <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // // // // //                     </div>
// // // // // //                 </header>
// // // // // //                 {renderContent()}
// // // // // //             </main>
// // // // // //         </div>
// // // // // //     );
// // // // // // }


// // // // // // src/components/admin/AdminDashboard.tsx
// // // // // import { useState } from "react";
// // // // // import { useAuth } from "../../context/AuthContext";
// // // // // import { useToast } from "../../context/ToastContext";
// // // // // import { Button } from "../ui/button";
// // // // // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
// // // // // import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
// // // // // import { Link } from "react-router-dom";

// // // // // // --- Mock Data and Interfaces ---
// // // // // interface BlogPost { id: string; title: string; content: string; date: string; }
// // // // // interface Announcement { id: string; title: string; message: string; date: string; }
// // // // // interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// // // // // interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// // // // // interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// // // // // const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// // // // // const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// // // // // const initialPdfs: PDFResource[] = [
// // // // //     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
// // // // //     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// // // // // ];
// // // // // const initialLogs: LogEntry[] = [
// // // // //     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
// // // // //     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// // // // // ];
// // // // // const initialUsers: MockUser[] = [
// // // // //     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
// // // // //     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
// // // // //     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// // // // // ];

// // // // // // --- Sub-components ---

// // // // // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// // // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // // // //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// // // // //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// // // // //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// // // // //     </div>
// // // // // );

// // // // // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// // // // //     const [formData, setFormData] = useState({ title: '', content: '' });
// // // // //     const { addToast } = useToast();

// // // // //     const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
// // // // //     const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
// // // // //     const handleSave = () => {
// // // // //         if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
// // // // //         if (isCreating) {
// // // // //             const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
// // // // //             setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
// // // // //         } else if (editingBlog) {
// // // // //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
// // // // //         }
// // // // //         handleCancel();
// // // // //     };
// // // // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
// // // // //     const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

// // // // //     return (
// // // // //         <Card>
// // // // //             <CardHeader>
// // // // //                 <CardTitle>Blog Posts</CardTitle>
// // // // //                 <CardDescription>Manage your blog content.</CardDescription>
// // // // //             </CardHeader>
// // // // //             <CardContent>
// // // // //                 {(isCreating || editingBlog) ? (
// // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// // // // //                             <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // // // //                         <div className="flex gap-2">
// // // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 ) : (
// // // // //                     <>
// // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// // // // //                         <div className="space-y-4">
// // // // //                             {blogs.map(blog => (
// // // // //                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
// // // // //                                     <div className="flex-1">
// // // // //                                         <h4 className="font-semibold">{blog.title}</h4>
// // // // //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// // // // //                                     </div>
// // // // //                                     <div className="flex gap-2 ml-4">
// // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             ))}
// // // // //                         </div>
// // // // //                     </>
// // // // //                 )}
// // // // //             </CardContent>
// // // // //         </Card>
// // // // //     );
// // // // // };

// // // // // const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
// // // // //     const [isCreating, setIsCreating] = useState(false);
// // // // //     const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
// // // // //     const [formData, setFormData] = useState({ title: '', message: '' });
// // // // //     const { addToast } = useToast();

// // // // //     const handleCreate = () => { setIsCreating(true); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };
// // // // //     const handleEdit = (announcement: Announcement) => { setIsCreating(false); setEditingAnnouncement(announcement); setFormData({ title: announcement.title, message: announcement.message }); };
// // // // //     const handleSave = () => {
// // // // //         if (!formData.title || !formData.message) { addToast('Title and message cannot be empty.', 'error'); return; }
// // // // //         if (isCreating) {
// // // // //             const newAnnouncement: Announcement = { id: Date.now().toString(), title: formData.title, message: formData.message, date: new Date().toISOString().split('T')[0] };
// // // // //             setAnnouncements([...announcements, newAnnouncement]); addToast('Announcement created successfully!', 'success');
// // // // //         } else if (editingAnnouncement) {
// // // // //             setAnnouncements(announcements.map(a => a.id === editingAnnouncement.id ? { ...a, ...formData } : a)); addToast('Announcement updated successfully!', 'success');
// // // // //         }
// // // // //         handleCancel();
// // // // //     };
// // // // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this announcement?')) { setAnnouncements(announcements.filter(a => a.id !== id)); addToast('Announcement deleted.', 'info'); } };
// // // // //     const handleCancel = () => { setIsCreating(false); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };

// // // // //     return (
// // // // //         <Card>
// // // // //             <CardHeader>
// // // // //                 <CardTitle>Announcements</CardTitle>
// // // // //                 <CardDescription>Manage system announcements.</CardDescription>
// // // // //             </CardHeader>
// // // // //             <CardContent>
// // // // //                 {(isCreating || editingAnnouncement) ? (
// // // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
// // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
// // // // //                             <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // // // //                         <div className="flex gap-2">
// // // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // // //                         </div>
// // // // //                     </div>
// // // // //                 ) : (
// // // // //                     <>
// // // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
// // // // //                         <div className="space-y-4">
// // // // //                             {announcements.map(announcement => (
// // // // //                                 <div key={announcement.id} className="flex justify-between items-start p-4 border rounded">
// // // // //                                     <div className="flex-1">
// // // // //                                         <h4 className="font-semibold">{announcement.title}</h4>
// // // // //                                         <p className="text-sm text-gray-800">{announcement.message}</p>
// // // // //                                         <p className="text-sm text-gray-600">{announcement.date}</p>
// // // // //                                     </div>
// // // // //                                     <div className="flex gap-2 ml-4">
// // // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(announcement)}><Edit className="w-4 h-4" /></Button>
// // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(announcement.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // //                                     </div>
// // // // //                                 </div>
// // // // //                             ))}
// // // // //                         </div>
// // // // //                     </>
// // // // //                 )}
// // // // //             </CardContent>
// // // // //         </Card>
// // // // //     );
// // // // // };

// // // // // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// // // // //     const { addToast } = useToast();
// // // // //     const handleDelete = (id: string) => {
// // // // //         if (window.confirm('Are you sure you want to delete this resource?')) {
// // // // //             setPdfs(pdfs.filter(p => p.id !== id));
// // // // //             addToast('Resource deleted.', 'info');
// // // // //         }
// // // // //     };
// // // // //     return (
// // // // //         <Card>
// // // // //             <CardHeader>
// // // // //                 <CardTitle>Manage PDFs</CardTitle>
// // // // //                 <CardDescription>A list of all available academic and TVET resources.</CardDescription>
// // // // //             </CardHeader>
// // // // //             <CardContent>
// // // // //                 <div className="overflow-x-auto">
// // // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // // //                         <thead className="bg-gray-50">
// // // // //                             <tr>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // // //                             </tr>
// // // // //                         </thead>
// // // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // // //                             {pdfs.map(pdf => (
// // // // //                                 <tr key={pdf.id}>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.category}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.isComingSoon ? 'Coming Soon' : 'Available'}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // //                                     </td>
// // // // //                                 </tr>
// // // // //                             ))}
// // // // //                         </tbody>
// // // // //                     </table>
// // // // //                 </div>
// // // // //             </CardContent>
// // // // //         </Card>
// // // // //     );
// // // // // };

// // // // // const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
// // // // //     <Card>
// // // // //         <CardHeader>
// // // // //             <CardTitle>System Logs</CardTitle>
// // // // //             <CardDescription>A chronological list of system events.</CardDescription>
// // // // //         </CardHeader>
// // // // //         <CardContent>
// // // // //             <div className="space-y-2">
// // // // //                 {logs.map(log => (
// // // // //                     <div key={log.id} className={`p-3 rounded border-l-4 ${
// // // // //                         log.level === 'error' ? 'border-red-500 bg-red-50' :
// // // // //                         log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' :
// // // // //                         'border-blue-500 bg-blue-50'
// // // // //                     }`}>
// // // // //                         <div className="flex justify-between items-center">
// // // // //                             <span className={`font-semibold text-sm uppercase ${
// // // // //                                 log.level === 'error' ? 'text-red-700' :
// // // // //                                 log.level === 'warning' ? 'text-yellow-700' :
// // // // //                                 'text-blue-700'
// // // // //                             }`}>{log.level}</span>
// // // // //                             <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
// // // // //                         </div>
// // // // //                         <p className="text-sm text-gray-800 mt-1">{log.message}</p>
// // // // //                     </div>
// // // // //                 ))}
// // // // //             </div>
// // // // //         </CardContent>
// // // // //     </Card>
// // // // // );

// // // // // const UserManager = () => {
// // // // //     const [users, setUsers] = useState(initialUsers);
// // // // //     const { addToast } = useToast();

// // // // //     const handleDelete = (id: string) => {
// // // // //         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
// // // // //             setUsers(users.filter(u => u.id !== id));
// // // // //             addToast('User deleted.', 'info');
// // // // //         }
// // // // //     };

// // // // //     return (
// // // // //         <Card>
// // // // //             <CardHeader>
// // // // //                 <CardTitle>User Management</CardTitle>
// // // // //                 <CardDescription>View all registered users.</CardDescription>
// // // // //             </CardHeader>
// // // // //             <CardContent>
// // // // //                 <div className="overflow-x-auto">
// // // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // // //                         <thead className="bg-gray-50">
// // // // //                             <tr>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
// // // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // // //                             </tr>
// // // // //                         </thead>
// // // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // // //                             {users.map(user => (
// // // // //                                 <tr key={user.id}>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
// // // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
// // // // //                                     </td>
// // // // //                                 </tr>
// // // // //                             ))}
// // // // //                         </tbody>
// // // // //                     </table>
// // // // //                 </div>
// // // // //             </CardContent>
// // // // //         </Card>
// // // // //     );
// // // // // };

// // // // // // --- Main AdminDashboard ---
// // // // // function AdminDashboard() {
// // // // //     const { user, logout } = useAuth();
// // // // //     const [activeSection, setActiveSection] = useState('overview');
// // // // //     const [blogs, setBlogs] = useState(initialBlogs);
// // // // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // // // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // // // //     const [logs, setLogs] = useState(initialLogs);

// // // // //     const menuItems = [
// // // // //         { id: 'overview', label: 'Overview', icon: Home },
// // // // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // // // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // // // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // // // //         { id: 'users', label: 'Users', icon: Users },
// // // // //         { id: 'logs', label: 'System Logs', icon: List },
// // // // //     ];

// // // // //     const renderContent = () => {
// // // // //         switch (activeSection) {
// // // // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // // // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
// // // // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
// // // // //             case 'users': return <UserManager />;
// // // // //             case 'logs': return <LogViewer logs={logs} />;
// // // // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // // //         }
// // // // //     };

// // // // //     return (
// // // // //         <div className="min-h-screen bg-gray-100 flex">
// // // // //             <aside className="w-64 bg-white shadow-md">
// // // // //                 <div className="p-6">
// // // // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // // // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // // // //                 </div>
// // // // //                 <nav className="mt-6">
// // // // //                     {menuItems.map((item) => (
// // // // //                         <button
// // // // //                             key={item.id}
// // // // //                             onClick={() => setActiveSection(item.id)}
// // // // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // // // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // // // //                             }`}
// // // // //                         >
// // // // //                             <item.icon className="w-5 h-5" />
// // // // //                             {item.label}
// // // // //                         </button>
// // // // //                     ))}
// // // // //                 </nav>
// // // // //             </aside>
// // // // //             <main className="flex-1 p-8">
// // // // //                 <header className="flex justify-between items-center mb-8">
// // // // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // // // //                     <div className="flex gap-4">
// // // // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // // // //                         <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // // // //                     </div>
// // // // //                 </header>
// // // // //                 {renderContent()}
// // // // //             </main>
// // // // //         </div>
// // // // //     );
// // // // // }

// // // // // // Export both as default and named export for compatibility
// // // // // export default AdminDashboard;
// // // // // export { AdminDashboard };


// // // // // src/components/admin/AdminDashboard.tsx
// // // // import { useState } from "react";
// // // // import { useAuth } from "../../context/AuthContext";
// // // // import { useToast } from "../../context/ToastContext";
// // // // import { Button } from "../ui/button";
// // // // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
// // // // import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
// // // // import { Link } from "react-router-dom";
// // // // import { useContext } from "react";
// // // // import { AuthContext } from "../../context/AuthContext";

// // // // // --- Mock Data and Interfaces ---
// // // // interface BlogPost { id: string; title: string; content: string; date: string; }
// // // // interface Announcement { id: string; title: string; message: string; date: string; }
// // // // interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// // // // interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// // // // interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// // // // const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// // // // const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// // // // const initialPdfs: PDFResource[] = [
// // // //     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
// // // //     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// // // // ];
// // // // const initialLogs: LogEntry[] = [
// // // //     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
// // // //     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// // // // ];
// // // // const initialUsers: MockUser[] = [
// // // //     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
// // // //     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
// // // //     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// // // // ];

// // // // // --- Sub-components ---

// // // // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// // // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // // //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// // // //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// // // //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// // // //     </div>
// // // // );

// // // // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// // // //     const [isCreating, setIsCreating] = useState(false);
// // // //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// // // //     const [formData, setFormData] = useState({ title: '', content: '' });
// // // //     const { addToast } = useToast();

// // // //     const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
// // // //     const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
// // // //     const handleSave = () => {
// // // //         if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
// // // //         if (isCreating) {
// // // //             const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
// // // //             setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
// // // //         } else if (editingBlog) {
// // // //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
// // // //         }
// // // //         handleCancel();
// // // //     };
// // // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
// // // //     const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

// // // //     return (
// // // //         <Card>
// // // //             <CardHeader>
// // // //                 <CardTitle>Blog Posts</CardTitle>
// // // //                 <CardDescription>Manage your blog content.</CardDescription>
// // // //             </CardHeader>
// // // //             <CardContent>
// // // //                 {(isCreating || editingBlog) ? (
// // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// // // //                             <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // // //                         <div className="flex gap-2">
// // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // //                         </div>
// // // //                     </div>
// // // //                 ) : (
// // // //                     <>
// // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// // // //                         <div className="space-y-4">
// // // //                             {blogs.map(blog => (
// // // //                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
// // // //                                     <div className="flex-1">
// // // //                                         <h4 className="font-semibold">{blog.title}</h4>
// // // //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// // // //                                     </div>
// // // //                                     <div className="flex gap-2 ml-4">
// // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// // // //                                     </div>
// // // //                                 </div>
// // // //                             ))}
// // // //                         </div>
// // // //                     </>
// // // //                 )}
// // // //             </CardContent>
// // // //         </Card>
// // // //     );
// // // // };

// // // // const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
// // // //     const [isCreating, setIsCreating] = useState(false);
// // // //     const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
// // // //     const [formData, setFormData] = useState({ title: '', message: '' });
// // // //     const { addToast } = useToast();

// // // //     const handleCreate = () => { setIsCreating(true); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };
// // // //     const handleEdit = (announcement: Announcement) => { setIsCreating(false); setEditingAnnouncement(announcement); setFormData({ title: announcement.title, message: announcement.message }); };
// // // //     const handleSave = () => {
// // // //         if (!formData.title || !formData.message) { addToast('Title and message cannot be empty.', 'error'); return; }
// // // //         if (isCreating) {
// // // //             const newAnnouncement: Announcement = { id: Date.now().toString(), title: formData.title, message: formData.message, date: new Date().toISOString().split('T')[0] };
// // // //             setAnnouncements([...announcements, newAnnouncement]); addToast('Announcement created successfully!', 'success');
// // // //         } else if (editingAnnouncement) {
// // // //             setAnnouncements(announcements.map(a => a.id === editingAnnouncement.id ? { ...a, ...formData } : a)); addToast('Announcement updated successfully!', 'success');
// // // //         }
// // // //         handleCancel();
// // // //     };
// // // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this announcement?')) { setAnnouncements(announcements.filter(a => a.id !== id)); addToast('Announcement deleted.', 'info'); } };
// // // //     const handleCancel = () => { setIsCreating(false); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };

// // // //     return (
// // // //         <Card>
// // // //             <CardHeader>
// // // //                 <CardTitle>Announcements</CardTitle>
// // // //                 <CardDescription>Manage system announcements.</CardDescription>
// // // //             </CardHeader>
// // // //             <CardContent>
// // // //                 {(isCreating || editingAnnouncement) ? (
// // // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
// // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
// // // //                             <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // // //                         <div className="flex gap-2">
// // // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // // //                         </div>
// // // //                     </div>
// // // //                 ) : (
// // // //                     <>
// // // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
// // // //                         <div className="space-y-4">
// // // //                             {announcements.map(announcement => (
// // // //                                 <div key={announcement.id} className="flex justify-between items-start p-4 border rounded">
// // // //                                     <div className="flex-1">
// // // //                                         <h4 className="font-semibold">{announcement.title}</h4>
// // // //                                         <p className="text-sm text-gray-800">{announcement.message}</p>
// // // //                                         <p className="text-sm text-gray-600">{announcement.date}</p>
// // // //                                     </div>
// // // //                                     <div className="flex gap-2 ml-4">
// // // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(announcement)}><Edit className="w-4 h-4" /></Button>
// // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(announcement.id)}><Trash2 className="w-4 h-4" /></Button>
// // // //                                     </div>
// // // //                                 </div>
// // // //                             ))}
// // // //                         </div>
// // // //                     </>
// // // //                 )}
// // // //             </CardContent>
// // // //         </Card>
// // // //     );
// // // // };

// // // // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// // // //     const { addToast } = useToast();
// // // //     const handleDelete = (id: string) => {
// // // //         if (window.confirm('Are you sure you want to delete this resource?')) {
// // // //             setPdfs(pdfs.filter(p => p.id !== id));
// // // //             addToast('Resource deleted.', 'info');
// // // //         }
// // // //     };
// // // //     return (
// // // //         <Card>
// // // //             <CardHeader>
// // // //                 <CardTitle>Manage PDFs</CardTitle>
// // // //                 <CardDescription>A list of all available academic and TVET resources.</CardDescription>
// // // //             </CardHeader>
// // // //             <CardContent>
// // // //                 <div className="overflow-x-auto">
// // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // //                         <thead className="bg-gray-50">
// // // //                             <tr>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // //                             </tr>
// // // //                         </thead>
// // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // //                             {pdfs.map(pdf => (
// // // //                                 <tr key={pdf.id}>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.category}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.isComingSoon ? 'Coming Soon' : 'Available'}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}><Trash2 className="w-4 h-4" /></Button>
// // // //                                     </td>
// // // //                                 </tr>
// // // //                             ))}
// // // //                         </tbody>
// // // //                     </table>
// // // //                 </div>
// // // //             </CardContent>
// // // //         </Card>
// // // //     );
// // // // };

// // // // const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
// // // //     <Card>
// // // //         <CardHeader>
// // // //             <CardTitle>System Logs</CardTitle>
// // // //             <CardDescription>A chronological list of system events.</CardDescription>
// // // //         </CardHeader>
// // // //         <CardContent>
// // // //             <div className="space-y-2">
// // // //                 {logs.map(log => (
// // // //                     <div key={log.id} className={`p-3 rounded border-l-4 ${
// // // //                         log.level === 'error' ? 'border-red-500 bg-red-50' :
// // // //                         log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' :
// // // //                         'border-blue-500 bg-blue-50'
// // // //                     }`}>
// // // //                         <div className="flex justify-between items-center">
// // // //                             <span className={`font-semibold text-sm uppercase ${
// // // //                                 log.level === 'error' ? 'text-red-700' :
// // // //                                 log.level === 'warning' ? 'text-yellow-700' :
// // // //                                 'text-blue-700'
// // // //                             }`}>{log.level}</span>
// // // //                             <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
// // // //                         </div>
// // // //                         <p className="text-sm text-gray-800 mt-1">{log.message}</p>
// // // //                     </div>
// // // //                 ))}
// // // //             </div>
// // // //         </CardContent>
// // // //     </Card>
// // // // );

// // // // const UserManager = () => {
// // // //     const [users, setUsers] = useState(initialUsers);
// // // //     const { addToast } = useToast();

// // // //     const handleDelete = (id: string) => {
// // // //         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
// // // //             setUsers(users.filter(u => u.id !== id));
// // // //             addToast('User deleted.', 'info');
// // // //         }
// // // //     };

// // // //     return (
// // // //         <Card>
// // // //             <CardHeader>
// // // //                 <CardTitle>User Management</CardTitle>
// // // //                 <CardDescription>View all registered users.</CardDescription>
// // // //             </CardHeader>
// // // //             <CardContent>
// // // //                 <div className="overflow-x-auto">
// // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // //                         <thead className="bg-gray-50">
// // // //                             <tr>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // //                             </tr>
// // // //                         </thead>
// // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // //                             {users.map(user => (
// // // //                                 <tr key={user.id}>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
// // // //                                     </td>
// // // //                                 </tr>
// // // //                             ))}
// // // //                         </tbody>
// // // //                     </table>
// // // //                 </div>
// // // //             </CardContent>
// // // //         </Card>
// // // //     );
// // // // };

// // // // // --- Main AdminDashboard ---
// // // // function AdminDashboard() {
// // // //     // Check if AuthContext is available
// // // //     const authContext = useContext(AuthContext);
// // // //     if (!authContext) {
// // // //         throw new Error('AdminDashboard must be used within an AuthProvider. Please wrap your App component with AuthProvider.');
// // // //     }
    
// // // //     const { user, logout } = useAuth();
// // // //     const [activeSection, setActiveSection] = useState('overview');
// // // //     const [blogs, setBlogs] = useState(initialBlogs);
// // // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // // //     const [logs, setLogs] = useState(initialLogs);

// // // //     const menuItems = [
// // // //         { id: 'overview', label: 'Overview', icon: Home },
// // // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // // //         { id: 'users', label: 'Users', icon: Users },
// // // //         { id: 'logs', label: 'System Logs', icon: List },
// // // //     ];

// // // //     const renderContent = () => {
// // // //         switch (activeSection) {
// // // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
// // // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
// // // //             case 'users': return <UserManager />;
// // // //             case 'logs': return <LogViewer logs={logs} />;
// // // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // //         }
// // // //     };

// // // //     return (
// // // //         <div className="min-h-screen bg-gray-100 flex">
// // // //             <aside className="w-64 bg-white shadow-md">
// // // //                 <div className="p-6">
// // // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // // //                 </div>
// // // //                 <nav className="mt-6">
// // // //                     {menuItems.map((item) => (
// // // //                         <button
// // // //                             key={item.id}
// // // //                             onClick={() => setActiveSection(item.id)}
// // // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // // //                             }`}
// // // //                         >
// // // //                             <item.icon className="w-5 h-5" />
// // // //                             {item.label}
// // // //                         </button>
// // // //                     ))}
// // // //                 </nav>
// // // //             </aside>
// // // //             <main className="flex-1 p-8">
// // // //                 <header className="flex justify-between items-center mb-8">
// // // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // // //                     <div className="flex gap-4">
// // // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // // //                         <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // // //                     </div>
// // // //                 </header>
// // // //                 {renderContent()}
// // // //             </main>
// // // //         </div>
// // // //     );
// // // // }

// // // // // Export both as default and named export for compatibility
// // // // export default AdminDashboard;
// // // // export { AdminDashboard };

// // // // src/components/admin/AdminDashboard.tsx
// // // import { FileUpload } from "../ui/file-upload";
// // // import { useState } from "react";
// // // import { useAuth } from "../../context/AuthContext";
// // // import { useToast } from "../../context/ToastContext";
// // // import { Button } from "../ui/button";
// // // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
// // // import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
// // // import { Link } from "react-router-dom";

// // // // --- Mock Data and Interfaces ---
// // // interface BlogPost { id: string; title: string; content: string; date: string; }
// // // interface Announcement { id: string; title: string; message: string; date: string; }
// // // interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// // // interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// // // interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// // // const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// // // const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// // // const initialPdfs: PDFResource[] = [
// // //     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
// // //     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// // // ];
// // // const initialLogs: LogEntry[] = [
// // //     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
// // //     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// // // ];
// // // const initialUsers: MockUser[] = [
// // //     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
// // //     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
// // //     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// // // ];

// // // // --- Sub-components ---

// // // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// // //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// // //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// // //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// // //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// // //     </div>
// // // );

// // // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// // //     const [isCreating, setIsCreating] = useState(false);
// // //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// // //     const [formData, setFormData] = useState({ title: '', content: '' });
// // //     const { addToast } = useToast();

// // //     const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
// // //     const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
// // //     const handleSave = () => {
// // //         if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
// // //         if (isCreating) {
// // //             const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
// // //             setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
// // //         } else if (editingBlog) {
// // //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
// // //         }
// // //         handleCancel();
// // //     };
// // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
// // //     const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

// // //     return (
// // //         <Card>
// // //             <CardHeader>
// // //                 <CardTitle>Blog Posts</CardTitle>
// // //                 <CardDescription>Manage your blog content.</CardDescription>
// // //             </CardHeader>
// // //             <CardContent>
// // //                 {(isCreating || editingBlog) ? (
// // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// // //                             <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // //                         <div className="flex gap-2">
// // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // //                         </div>
// // //                     </div>
// // //                 ) : (
// // //                     <>
// // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// // //                         <div className="space-y-4">
// // //                             {blogs.map(blog => (
// // //                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
// // //                                     <div className="flex-1">
// // //                                         <h4 className="font-semibold">{blog.title}</h4>
// // //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// // //                                     </div>
// // //                                     <div className="flex gap-2 ml-4">
// // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                         </div>
// // //                     </>
// // //                 )}
// // //             </CardContent>
// // //         </Card>
// // //     );
// // // };

// // // const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
// // //     const [isCreating, setIsCreating] = useState(false);
// // //     const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
// // //     const [formData, setFormData] = useState({ title: '', message: '' });
// // //     const { addToast } = useToast();

// // //     const handleCreate = () => { setIsCreating(true); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };
// // //     const handleEdit = (announcement: Announcement) => { setIsCreating(false); setEditingAnnouncement(announcement); setFormData({ title: announcement.title, message: announcement.message }); };
// // //     const handleSave = () => {
// // //         if (!formData.title || !formData.message) { addToast('Title and message cannot be empty.', 'error'); return; }
// // //         if (isCreating) {
// // //             const newAnnouncement: Announcement = { id: Date.now().toString(), title: formData.title, message: formData.message, date: new Date().toISOString().split('T')[0] };
// // //             setAnnouncements([...announcements, newAnnouncement]); addToast('Announcement created successfully!', 'success');
// // //         } else if (editingAnnouncement) {
// // //             setAnnouncements(announcements.map(a => a.id === editingAnnouncement.id ? { ...a, ...formData } : a)); addToast('Announcement updated successfully!', 'success');
// // //         }
// // //         handleCancel();
// // //     };
// // //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this announcement?')) { setAnnouncements(announcements.filter(a => a.id !== id)); addToast('Announcement deleted.', 'info'); } };
// // //     const handleCancel = () => { setIsCreating(false); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };

// // //     return (
// // //         <Card>
// // //             <CardHeader>
// // //                 <CardTitle>Announcements</CardTitle>
// // //                 <CardDescription>Manage system announcements.</CardDescription>
// // //             </CardHeader>
// // //             <CardContent>
// // //                 {(isCreating || editingAnnouncement) ? (
// // //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// // //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
// // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// // //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
// // //                             <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// // //                         <div className="flex gap-2">
// // //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// // //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// // //                         </div>
// // //                     </div>
// // //                 ) : (
// // //                     <>
// // //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
// // //                         <div className="space-y-4">
// // //                             {announcements.map(announcement => (
// // //                                 <div key={announcement.id} className="flex justify-between items-start p-4 border rounded">
// // //                                     <div className="flex-1">
// // //                                         <h4 className="font-semibold">{announcement.title}</h4>
// // //                                         <p className="text-sm text-gray-800">{announcement.message}</p>
// // //                                         <p className="text-sm text-gray-600">{announcement.date}</p>
// // //                                     </div>
// // //                                     <div className="flex gap-2 ml-4">
// // //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(announcement)}><Edit className="w-4 h-4" /></Button>
// // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(announcement.id)}><Trash2 className="w-4 h-4" /></Button>
// // //                                     </div>
// // //                                 </div>
// // //                             ))}
// // //                         </div>
// // //                     </>
// // //                 )}
// // //             </CardContent>
// // //         </Card>
// // //     );
// // // };

// // // // In src/components/admin/AdminDashboard.tsx, replace the ResourceManager component with this:

// // // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// // //   const { addToast } = useToast();
// // //   const [isUploading, setIsUploading] = useState(false);
// // //   const [uploadProgress, setUploadProgress] = useState(0);
// // //   const [showUploadForm, setShowUploadForm] = useState(false);
// // //   const [uploadFiles, setUploadFiles] = useState<File[]>([]);
// // //   const [newPdfData, setNewPdfData] = useState({
// // //     title: '',
// // //     grade: '',
// // //     subject: '',
// // //     category: 'academic' as 'academic' | 'tvet'
// // //   });

// // //   const handleDelete = (id: string) => {
// // //     if (window.confirm('Are you sure you want to delete this resource?')) {
// // //       setPdfs(pdfs.filter(p => p.id !== id));
// // //       addToast('Resource deleted.', 'info');
// // //     }
// // //   };

// // //   const handleFileUpload = async () => {
// // //     if (uploadFiles.length === 0) {
// // //       addToast('Please select at least one PDF file', 'error');
// // //       return;
// // //     }

// // //     if (!newPdfData.title || !newPdfData.grade || !newPdfData.subject) {
// // //       addToast('Please fill in all PDF details', 'error');
// // //       return;
// // //     }

// // //     setIsUploading(true);
// // //     setUploadProgress(0);

// // //     try {
// // //       // Simulate file upload progress
// // //       const progressInterval = setInterval(() => {
// // //         setUploadProgress(prev => {
// // //           if (prev >= 90) {
// // //             clearInterval(progressInterval);
// // //             return 90;
// // //           }
// // //           return prev + 10;
// // //         });
// // //       }, 200);

// // //       // Simulate API call to upload files
// // //       await new Promise(resolve => setTimeout(resolve, 2000));

// // //       clearInterval(progressInterval);
// // //       setUploadProgress(100);

// // //       // Create new PDF entries
// // //       const newPdfs: PDFResource[] = uploadFiles.map(file => ({
// // //         id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
// // //         title: newPdfData.title || file.name.replace('.pdf', ''),
// // //         grade: newPdfData.grade,
// // //         subject: newPdfData.subject,
// // //         category: newPdfData.category,
// // //         url: '#', // In a real app, this would be the URL to the uploaded file
// // //         fileName: file.name
// // //       }));

// // //       setPdfs([...pdfs, ...newPdfs]);
// // //       addToast(`${uploadFiles.length} PDF(s) uploaded successfully!`, 'success');

// // //       // Reset form
// // //       setUploadFiles([]);
// // //       setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
// // //       setShowUploadForm(false);
// // //       setUploadProgress(0);
// // //     } catch (error) {
// // //       addToast('Upload failed. Please try again.', 'error');
// // //     } finally {
// // //       setIsUploading(false);
// // //       setUploadProgress(0);
// // //     }
// // //   };

// // //   return (
// // //     <Card>
// // //       <CardHeader>
// // //         <div className="flex justify-between items-center">
// // //           <div>
// // //             <CardTitle>Manage PDFs</CardTitle>
// // //             <CardDescription>A list of all available academic and TVET resources.</CardDescription>
// // //           </div>
// // //           <Button onClick={() => setShowUploadForm(!showUploadForm)}>
// // //             {showUploadForm ? 'Cancel' : 'Add New PDF'}
// // //           </Button>
// // //         </div>
// // //       </CardHeader>
// // //       <CardContent>
// // //         {showUploadForm && (
// // //           <div className="mb-6 p-4 border rounded-lg bg-gray-50 space-y-4">
// // //             <h3 className="text-lg font-semibold">Upload New PDF</h3>
            
// // //             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //               <div className="space-y-2">
// // //                 <Label htmlFor="pdf-title">Title</Label>
// // //                 <Input
// // //                   id="pdf-title"
// // //                   value={newPdfData.title}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, title: e.target.value})}
// // //                   placeholder="Enter PDF title"
// // //                 />
// // //               </div>
              
// // //               <div className="space-y-2">
// // //                 <Label htmlFor="pdf-grade">Grade</Label>
// // //                 <Input
// // //                   id="pdf-grade"
// // //                   value={newPdfData.grade}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, grade: e.target.value})}
// // //                   placeholder="e.g., P1, S4, etc."
// // //                 />
// // //               </div>
              
// // //               <div className="space-y-2">
// // //                 <Label htmlFor="pdf-subject">Subject</Label>
// // //                 <Input
// // //                   id="pdf-subject"
// // //                   value={newPdfData.subject}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, subject: e.target.value})}
// // //                   placeholder="e.g., Mathematics, Science, etc."
// // //                 />
// // //               </div>
              
// // //               <div className="space-y-2">
// // //                 <Label htmlFor="pdf-category">Category</Label>
// // //                 <select
// // //                   id="pdf-category"
// // //                   value={newPdfData.category}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, category: e.target.value as 'academic' | 'tvet'})}
// // //                   className="w-full p-2 border rounded-md"
// // //                 >
// // //                   <option value="academic">Academic</option>
// // //                   <option value="tvet">TVET</option>
// // //                 </select>
// // //               </div>
// // //             </div>
            
// // //             <div className="space-y-2">
// // //               <Label>PDF Files</Label>
// // //               <FileUpload
// // //                 accept=".pdf"
// // //                 multiple={true}
// // //                 maxSize={10}
// // //                 onFilesChange={setUploadFiles}
// // //               />
// // //             </div>
            
// // //             {isUploading && (
// // //               <div className="space-y-2">
// // //                 <div className="flex justify-between text-sm">
// // //                   <span>Uploading...</span>
// // //                   <span>{uploadProgress}%</span>
// // //                 </div>
// // //                 <div className="w-full bg-gray-200 rounded-full h-2">
// // //                   <div 
// // //                     className="bg-blue-600 h-2 rounded-full transition-all duration-300"
// // //                     style={{ width: `${uploadProgress}%` }}
// // //                   />
// // //                 </div>
// // //               </div>
// // //             )}
            
// // //             <div className="flex gap-2">
// // //               <Button 
// // //                 onClick={handleFileUpload} 
// // //                 disabled={isUploading || uploadFiles.length === 0}
// // //                 className="flex-1"
// // //               >
// // //                 {isUploading ? 'Uploading...' : 'Upload PDF(s)'}
// // //               </Button>
// // //               <Button 
// // //                 variant="outline" 
// // //                 onClick={() => {
// // //                   setShowUploadForm(false);
// // //                   setUploadFiles([]);
// // //                   setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
// // //                 }}
// // //               >
// // //                 Cancel
// // //               </Button>
// // //             </div>
// // //           </div>
// // //         )}

// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full divide-y divide-gray-200">
// // //             <thead className="bg-gray-50">
// // //               <tr>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File Name</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody className="bg-white divide-y divide-gray-200">
// // //               {pdfs.map(pdf => (
// // //                 <tr key={pdf.id}>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.category}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.fileName || '-'}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.isComingSoon ? 'Coming Soon' : 'Available'}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // //                     <div className="flex gap-2">
// // //                       <Button size="sm" variant="outline" disabled>
// // //                         View
// // //                       </Button>
// // //                       <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}>
// // //                         <Trash2 className="w-4 h-4" />
// // //                       </Button>
// // //                     </div>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </CardContent>
// // //     </Card>
// // //   );
// // // };
// // // // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// // // //     const { addToast } = useToast();
// // // //     const handleDelete = (id: string) => {
// // // //         if (window.confirm('Are you sure you want to delete this resource?')) {
// // // //             setPdfs(pdfs.filter(p => p.id !== id));
// // // //             addToast('Resource deleted.', 'info');
// // // //         }
// // // //     };
// // // //     return (
// // // //         <Card>
// // // //             <CardHeader>
// // // //                 <CardTitle>Manage PDFs</CardTitle>
// // // //                 <CardDescription>A list of all available academic and TVET resources.</CardDescription>
// // // //             </CardHeader>
// // // //             <CardContent>
// // // //                 <div className="overflow-x-auto">
// // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // //                         <thead className="bg-gray-50">
// // // //                             <tr>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // //                             </tr>
// // // //                         </thead>
// // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // //                             {pdfs.map(pdf => (
// // // //                                 <tr key={pdf.id}>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.category}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.isComingSoon ? 'Coming Soon' : 'Available'}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}><Trash2 className="w-4 h-4" /></Button>
// // // //                                     </td>
// // // //                                 </tr>
// // // //                             ))}
// // // //                         </tbody>
// // // //                     </table>
// // // //                 </div>
// // // //             </CardContent>
// // // //         </Card>
// // // //     );
// // // // };

// // // // const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
// // // //     <Card>
// // // //         <CardHeader>
// // // //             <CardTitle>System Logs</CardTitle>
// // // //             <CardDescription>A chronological list of system events.</CardDescription>
// // // //         </CardHeader>
// // // //         <CardContent>
// // // //             <div className="space-y-2">
// // // //                 {logs.map(log => (
// // // //                     <div key={log.id} className={`p-3 rounded border-l-4 ${
// // // //                         log.level === 'error' ? 'border-red-500 bg-red-50' :
// // // //                         log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' :
// // // //                         'border-blue-500 bg-blue-50'
// // // //                     }`}>
// // // //                         <div className="flex justify-between items-center">
// // // //                             <span className={`font-semibold text-sm uppercase ${
// // // //                                 log.level === 'error' ? 'text-red-700' :
// // // //                                 log.level === 'warning' ? 'text-yellow-700' :
// // // //                                 'text-blue-700'
// // // //                             }`}>{log.level}</span>
// // // //                             <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
// // // //                         </div>
// // // //                         <p className="text-sm text-gray-800 mt-1">{log.message}</p>
// // // //                     </div>
// // // //                 ))}
// // // //             </div>
// // // //         </CardContent>
// // // //     </Card>
// // // // );

// // // // const UserManager = () => {
// // // //     const [users, setUsers] = useState(initialUsers);
// // // //     const { addToast } = useToast();

// // // //     const handleDelete = (id: string) => {
// // // //         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
// // // //             setUsers(users.filter(u => u.id !== id));
// // // //             addToast('User deleted.', 'info');
// // // //         }
// // // //     };

// // // //     return (
// // // //         <Card>
// // // //             <CardHeader>
// // // //                 <CardTitle>User Management</CardTitle>
// // // //                 <CardDescription>View all registered users.</CardDescription>
// // // //             </CardHeader>
// // // //             <CardContent>
// // // //                 <div className="overflow-x-auto">
// // // //                     <table className="min-w-full divide-y divide-gray-200">
// // // //                         <thead className="bg-gray-50">
// // // //                             <tr>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
// // // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // // //                             </tr>
// // // //                         </thead>
// // // //                         <tbody className="bg-white divide-y divide-gray-200">
// // // //                             {users.map(user => (
// // // //                                 <tr key={user.id}>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
// // // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
// // // //                                     </td>
// // // //                                 </tr>
// // // //                             ))}
// // // //                         </tbody>
// // // //                     </table>
// // // //                 </div>
// // // //             </CardContent>
// // // //         </Card>
// // // //     );
// // // // };

// // // // // --- Main AdminDashboard ---
// // // // function AdminDashboard() {
// // // //     // Use the useAuth hook instead of trying to access AuthContext directly
// // // //     const { user, logout } = useAuth();
// // // //     const [activeSection, setActiveSection] = useState('overview');
// // // //     const [blogs, setBlogs] = useState(initialBlogs);
// // // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // // //     const [logs, setLogs] = useState(initialLogs);

// // // //     const menuItems = [
// // // //         { id: 'overview', label: 'Overview', icon: Home },
// // // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // // //         { id: 'users', label: 'Users', icon: Users },
// // // //         { id: 'logs', label: 'System Logs', icon: List },
// // // //     ];

// // // //     const renderContent = () => {
// // // //         switch (activeSection) {
// // // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
// // // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
// // // //             case 'users': return <UserManager />;
// // // //             case 'logs': return <LogViewer logs={logs} />;
// // // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // // //         }
// // // //     };

// // // //     return (
// // // //         <div className="min-h-screen bg-gray-100 flex">
// // // //             <aside className="w-64 bg-white shadow-md">
// // // //                 <div className="p-6">
// // // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // // //                 </div>
// // // //                 <nav className="mt-6">
// // // //                     {menuItems.map((item) => (
// // // //                         <button
// // // //                             key={item.id}
// // // //                             onClick={() => setActiveSection(item.id)}
// // // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // // //                             }`}
// // // //                         >
// // // //                             <item.icon className="w-5 h-5" />
// // // //                             {item.label}
// // // //                         </button>
// // // //                     ))}
// // // //                 </nav>
// // // //             </aside>
// // // //             <main className="flex-1 p-8">
// // // //                 <header className="flex justify-between items-center mb-8">
// // // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // // //                     <div className="flex gap-4">
// // // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // // //                         <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // // //                     </div>
// // // //                 </header>
// // // //                 {renderContent()}
// // // //             </main>
// // // //         </div>
// // // //     );
// // // // }

// // // // // Export both as default and named export for compatibility
// // // // export default AdminDashboard;
// // // // export { AdminDashboard };


// // // src/components/admin/AdminDashboard.tsx
// // import { FileUpload } from "../ui/file-upload";
// // import { useState } from "react";
// // import { useAuth } from "../../context/AuthContext";
// // import { useToast } from "../../context/ToastContext";
// // import { Button } from "../ui/button";
// // import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
// // import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
// // import { Link } from "react-router-dom";

// // // --- Mock Data and Interfaces ---
// // interface BlogPost { id: string; title: string; content: string; date: string; }
// // interface Announcement { id: string; title: string; message: string; date: string; }
// // interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// // interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// // interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// // const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// // const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// // const initialPdfs: PDFResource[] = [
// //     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
// //     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// // ];
// // const initialLogs: LogEntry[] = [
// //     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
// //     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// // ];
// // const initialUsers: MockUser[] = [
// //     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
// //     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
// //     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// // ];

// // // --- Sub-components ---

// // const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
// //     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
// //         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
// //         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
// //         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
// //     </div>
// // );

// // const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
// //     const [isCreating, setIsCreating] = useState(false);
// //     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
// //     const [formData, setFormData] = useState({ title: '', content: '' });
// //     const { addToast } = useToast();

// //     const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
// //     const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
// //     const handleSave = () => {
// //         if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
// //         if (isCreating) {
// //             const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
// //             setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
// //         } else if (editingBlog) {
// //             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
// //         }
// //         handleCancel();
// //     };
// //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
// //     const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

// //     return (
// //         <Card>
// //             <CardHeader>
// //                 <CardTitle>Blog Posts</CardTitle>
// //                 <CardDescription>Manage your blog content.</CardDescription>
// //             </CardHeader>
// //             <CardContent>
// //                 {(isCreating || editingBlog) ? (
// //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
// //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
// //                             <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// //                         <div className="flex gap-2">
// //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// //                         </div>
// //                     </div>
// //                 ) : (
// //                     <>
// //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
// //                         <div className="space-y-4">
// //                             {blogs.map(blog => (
// //                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
// //                                     <div className="flex-1">
// //                                         <h4 className="font-semibold">{blog.title}</h4>
// //                                         <p className="text-sm text-gray-600">{blog.date}</p>
// //                                     </div>
// //                                     <div className="flex gap-2 ml-4">
// //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
// //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
// //                                     </div>
// //                                 </div>
// //                             ))}
// //                         </div>
// //                     </>
// //                 )}
// //             </CardContent>
// //         </Card>
// //     );
// // };

// // const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
// //     const [isCreating, setIsCreating] = useState(false);
// //     const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
// //     const [formData, setFormData] = useState({ title: '', message: '' });
// //     const { addToast } = useToast();

// //     const handleCreate = () => { setIsCreating(true); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };
// //     const handleEdit = (announcement: Announcement) => { setIsCreating(false); setEditingAnnouncement(announcement); setFormData({ title: announcement.title, message: announcement.message }); };
// //     const handleSave = () => {
// //         if (!formData.title || !formData.message) { addToast('Title and message cannot be empty.', 'error'); return; }
// //         if (isCreating) {
// //             const newAnnouncement: Announcement = { id: Date.now().toString(), title: formData.title, message: formData.message, date: new Date().toISOString().split('T')[0] };
// //             setAnnouncements([...announcements, newAnnouncement]); addToast('Announcement created successfully!', 'success');
// //         } else if (editingAnnouncement) {
// //             setAnnouncements(announcements.map(a => a.id === editingAnnouncement.id ? { ...a, ...formData } : a)); addToast('Announcement updated successfully!', 'success');
// //         }
// //         handleCancel();
// //     };
// //     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this announcement?')) { setAnnouncements(announcements.filter(a => a.id !== id)); addToast('Announcement deleted.', 'info'); } };
// //     const handleCancel = () => { setIsCreating(false); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };

// //     return (
// //         <Card>
// //             <CardHeader>
// //                 <CardTitle>Announcements</CardTitle>
// //                 <CardDescription>Manage system announcements.</CardDescription>
// //             </CardHeader>
// //             <CardContent>
// //                 {(isCreating || editingAnnouncement) ? (
// //                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
// //                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
// //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// //                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
// //                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
// //                             <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
// //                         <div className="flex gap-2">
// //                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
// //                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
// //                         </div>
// //                     </div>
// //                 ) : (
// //                     <>
// //                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
// //                         <div className="space-y-4">
// //                             {announcements.map(announcement => (
// //                                 <div key={announcement.id} className="flex justify-between items-start p-4 border rounded">
// //                                     <div className="flex-1">
// //                                         <h4 className="font-semibold">{announcement.title}</h4>
// //                                         <p className="text-sm text-gray-800">{announcement.message}</p>
// //                                         <p className="text-sm text-gray-600">{announcement.date}</p>
// //                                     </div>
// //                                     <div className="flex gap-2 ml-4">
// //                                         <Button size="sm" variant="outline" onClick={() => handleEdit(announcement)}><Edit className="w-4 h-4" /></Button>
// //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(announcement.id)}><Trash2 className="w-4 h-4" /></Button>
// //                                     </div>
// //                                 </div>
// //                             ))}
// //                         </div>
// //                     </>
// //                 )}
// //             </CardContent>
// //         </Card>
// //     );
// // };

// // // Replace the ResourceManager component in AdminDashboard.tsx with this fixed version:

// // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// //   const { addToast } = useToast();
// //   const [isUploading, setIsUploading] = useState(false);
// //   const [uploadProgress, setUploadProgress] = useState(0);
// //   const [showUploadForm, setShowUploadForm] = useState(false);
// //   const [uploadFiles, setUploadFiles] = useState<File[]>([]);
// //   const [newPdfData, setNewPdfData] = useState({
// //     title: '',
// //     grade: '',
// //     subject: '',
// //     category: 'academic' as 'academic' | 'tvet'
// //   });

// //   const handleDelete = (id: string) => {
// //     if (window.confirm('Are you sure you want to delete this resource?')) {
// //       setPdfs(prevPdfs => prevPdfs.filter(p => p.id !== id));
// //       addToast('Resource deleted.', 'info');
// //     }
// //   };

// //   const handleFileUpload = async () => {
// //     if (uploadFiles.length === 0) {
// //       addToast('Please select at least one PDF file', 'error');
// //       return;
// //     }

// //     if (!newPdfData.title || !newPdfData.grade || !newPdfData.subject) {
// //       addToast('Please fill in all PDF details', 'error');
// //       return;
// //     }

// //     setIsUploading(true);
// //     setUploadProgress(0);

// //     try {
// //       // Simulate file upload progress
// //       const progressInterval = setInterval(() => {
// //         setUploadProgress(prev => {
// //           if (prev >= 90) {
// //             clearInterval(progressInterval);
// //             return 90;
// //           }
// //           return prev + 10;
// //         });
// //       }, 200);

// //       // Simulate API call to upload files
// //       await new Promise(resolve => setTimeout(resolve, 2000));

// //       clearInterval(progressInterval);
// //       setUploadProgress(100);

// //       // Create new PDF entries with unique IDs
// //       const newPdfs: PDFResource[] = uploadFiles.map((file, index) => ({
// //         id: `${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
// //         title: newPdfData.title || file.name.replace('.pdf', ''),
// //         grade: newPdfData.grade,
// //         subject: newPdfData.subject,
// //         category: newPdfData.category,
// //         url: '#', // In a real app, this would be the URL to the uploaded file
// //         fileName: file.name,
// //         isComingSoon: false
// //       }));

// //       // Use functional update to ensure state is updated correctly
// //       setPdfs(prevPdfs => {
// //         const updatedPdfs = [...prevPdfs, ...newPdfs];
// //         console.log('Updated PDFs:', updatedPdfs); // Debug log
// //         return updatedPdfs;
// //       });

// //       addToast(`${uploadFiles.length} PDF(s) uploaded successfully!`, 'success');

// //       // Reset form
// //       setUploadFiles([]);
// //       setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
// //       setShowUploadForm(false);
// //       setUploadProgress(0);
// //     } catch (error) {
// //       console.error('Upload error:', error);
// //       addToast('Upload failed. Please try again.', 'error');
// //     } finally {
// //       setIsUploading(false);
// //       setUploadProgress(0);
// //     }
// //   };

// //   const resetForm = () => {
// //     setShowUploadForm(false);
// //     setUploadFiles([]);
// //     setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
// //     setUploadProgress(0);
// //   };

// //   return (
// //     <Card>
// //       <CardHeader>
// //         <div className="flex justify-between items-center">
// //           <div>
// //             <CardTitle>Manage PDFs</CardTitle>
// //             <CardDescription>
// //               A list of all available academic and TVET resources. ({pdfs.length} total)
// //             </CardDescription>
// //           </div>
// //           <Button onClick={() => setShowUploadForm(!showUploadForm)}>
// //             {showUploadForm ? 'Cancel' : 'Add New PDF'}
// //           </Button>
// //         </div>
// //       </CardHeader>
// //       <CardContent>
// //         {showUploadForm && (
// //           <div className="mb-6 p-4 border rounded-lg bg-gray-50 space-y-4">
// //             <h3 className="text-lg font-semibold">Upload New PDF</h3>
            
// //             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// //               <div className="space-y-2">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// //                 <input
// //                   id="pdf-title"
// //                   value={newPdfData.title}
// //                   onChange={(e) => setNewPdfData({...newPdfData, title: e.target.value})}
// //                   placeholder="Enter PDF title"
// //                   className="w-full p-2 border rounded-md"
// //                 />
// //               </div>
              
// //               <div className="space-y-2">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
// //                 <input
// //                   id="pdf-grade"
// //                   value={newPdfData.grade}
// //                   onChange={(e) => setNewPdfData({...newPdfData, grade: e.target.value})}
// //                   placeholder="e.g., P1, S4, etc."
// //                   className="w-full p-2 border rounded-md"
// //                 />
// //               </div>
              
// //               <div className="space-y-2">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
// //                 <input
// //                   id="pdf-subject"
// //                   value={newPdfData.subject}
// //                   onChange={(e) => setNewPdfData({...newPdfData, subject: e.target.value})}
// //                   placeholder="e.g., Mathematics, Science, etc."
// //                   className="w-full p-2 border rounded-md"
// //                 />
// //               </div>
              
// //               <div className="space-y-2">
// //                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
// //                 <select
// //                   id="pdf-category"
// //                   value={newPdfData.category}
// //                   onChange={(e) => setNewPdfData({...newPdfData, category: e.target.value as 'academic' | 'tvet'})}
// //                   className="w-full p-2 border rounded-md"
// //                 >
// //                   <option value="academic">Academic</option>
// //                   <option value="tvet">TVET</option>
// //                 </select>
// //               </div>
// //             </div>
            
// //             <div className="space-y-2">
// //               <label className="block text-sm font-medium text-gray-700 mb-1">PDF Files</label>
// //               <FileUpload
// //                 accept=".pdf"
// //                 multiple={true}
// //                 maxSize={10}
// //                 onFilesChange={setUploadFiles}
// //               />
// //             </div>
            
// //             {isUploading && (
// //               <div className="space-y-2">
// //                 <div className="flex justify-between text-sm">
// //                   <span>Uploading...</span>
// //                   <span>{uploadProgress}%</span>
// //                 </div>
// //                 <div className="w-full bg-gray-200 rounded-full h-2">
// //                   <div 
// //                     className="bg-blue-600 h-2 rounded-full transition-all duration-300"
// //                     style={{ width: `${uploadProgress}%` }}
// //                   />
// //                 </div>
// //               </div>
// //             )}
            
// //             <div className="flex gap-2">
// //               <Button 
// //                 onClick={handleFileUpload} 
// //                 disabled={isUploading || uploadFiles.length === 0}
// //                 className="flex-1"
// //               >
// //                 {isUploading ? 'Uploading...' : 'Upload PDF(s)'}
// //               </Button>
// //               <Button 
// //                 variant="outline" 
// //                 onClick={resetForm}
// //               >
// //                 Cancel
// //               </Button>
// //             </div>
// //           </div>
// //         )}

// //         {/* Debug: Show current PDFs count */}
// //         <div className="mb-4 p-2 bg-blue-50 rounded text-sm">
// //           Current PDFs in database: {pdfs.length}
// //         </div>

// //         <div className="overflow-x-auto">
// //           <table className="min-w-full divide-y divide-gray-200">
// //             <thead className="bg-gray-50">
// //               <tr>
// //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
// //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
// //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
// //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
// //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File Name</th>
// //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody className="bg-white divide-y divide-gray-200">
// //               {pdfs.length === 0 ? (
// //                 <tr>
// //                   <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500">
// //                     No PDFs found. Upload your first PDF to get started.
// //                   </td>
// //                 </tr>
// //               ) : (
// //                 pdfs.map(pdf => (
// //                   <tr key={pdf.id}>
// //                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
// //                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
// //                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
// //                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
// //                       <span className={`px-2 py-1 text-xs rounded-full ${
// //                         pdf.category === 'academic' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
// //                       }`}>
// //                         {pdf.category}
// //                       </span>
// //                     </td>
// //                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.fileName || '-'}</td>
// //                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
// //                       {pdf.isComingSoon ? 'Coming Soon' : 'Available'}
// //                     </td>
// //                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// //                       <div className="flex gap-2">
// //                         <Button size="sm" variant="outline" disabled>
// //                           View
// //                         </Button>
// //                         <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}>
// //                           <Trash2 className="w-4 h-4" />
// //                         </Button>
// //                       </div>
// //                     </td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </table>
// //         </div>
// //       </CardContent>
// //     </Card>
// //   );
// // };


// // src/components/admin/AdminDashboard.tsx
// import { FileUpload } from "../ui/file-upload";
// import { useState, useEffect } from "react";
// import { useAuth } from "../../context/AuthContext";
// import { useToast } from "../../context/ToastContext";
// import { Button } from "../ui/button";
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
// import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
// import { Link } from "react-router-dom";

// // --- Mock Data and Interfaces ---
// interface BlogPost { id: string; title: string; content: string; date: string; }
// interface Announcement { id: string; title: string; message: string; date: string; }
// interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
// interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
// interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

// const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
// const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
// const initialPdfs: PDFResource[] = [
//     { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
//     { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
// ];
// const initialLogs: LogEntry[] = [
//     { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
//     { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
// ];
// const initialUsers: MockUser[] = [
//     { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
//     { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
//     { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
// ];

// // --- Sub-components ---

// const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
//     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
//         <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
//         <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
//     </div>
// );

// const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
//     const [isCreating, setIsCreating] = useState(false);
//     const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
//     const [formData, setFormData] = useState({ title: '', content: '' });
//     const { addToast } = useToast();

//     const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
//     const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
//     const handleSave = () => {
//         if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
//         if (isCreating) {
//             const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
//             setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
//         } else if (editingBlog) {
//             setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
//         }
//         handleCancel();
//     };
//     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
//     const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

//     return (
//         <Card>
//             <CardHeader>
//                 <CardTitle>Blog Posts</CardTitle>
//                 <CardDescription>Manage your blog content.</CardDescription>
//             </CardHeader>
//             <CardContent>
//                 {(isCreating || editingBlog) ? (
//                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
//                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
//                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
//                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
//                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
//                             <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
//                         <div className="flex gap-2">
//                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
//                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
//                         </div>
//                     </div>
//                 ) : (
//                     <>
//                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
//                         <div className="space-y-4">
//                             {blogs.map(blog => (
//                                 <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
//                                     <div className="flex-1">
//                                         <h4 className="font-semibold">{blog.title}</h4>
//                                         <p className="text-sm text-gray-600">{blog.date}</p>
//                                     </div>
//                                     <div className="flex gap-2 ml-4">
//                                         <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
//                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </>
//                 )}
//             </CardContent>
//         </Card>
//     );
// };

// const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
//     const [isCreating, setIsCreating] = useState(false);
//     const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
//     const [formData, setFormData] = useState({ title: '', message: '' });
//     const { addToast } = useToast();

//     const handleCreate = () => { setIsCreating(true); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };
//     const handleEdit = (announcement: Announcement) => { setIsCreating(false); setEditingAnnouncement(announcement); setFormData({ title: announcement.title, message: announcement.message }); };
//     const handleSave = () => {
//         if (!formData.title || !formData.message) { addToast('Title and message cannot be empty.', 'error'); return; }
//         if (isCreating) {
//             const newAnnouncement: Announcement = { id: Date.now().toString(), title: formData.title, message: formData.message, date: new Date().toISOString().split('T')[0] };
//             setAnnouncements([...announcements, newAnnouncement]); addToast('Announcement created successfully!', 'success');
//         } else if (editingAnnouncement) {
//             setAnnouncements(announcements.map(a => a.id === editingAnnouncement.id ? { ...a, ...formData } : a)); addToast('Announcement updated successfully!', 'success');
//         }
//         handleCancel();
//     };
//     const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this announcement?')) { setAnnouncements(announcements.filter(a => a.id !== id)); addToast('Announcement deleted.', 'info'); } };
//     const handleCancel = () => { setIsCreating(false); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };

//     return (
//         <Card>
//             <CardHeader>
//                 <CardTitle>Announcements</CardTitle>
//                 <CardDescription>Manage system announcements.</CardDescription>
//             </CardHeader>
//             <CardContent>
//                 {(isCreating || editingAnnouncement) ? (
//                     <div className="space-y-4 p-4 border rounded-md bg-gray-50">
//                         <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
//                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
//                             <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
//                         <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
//                             <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
//                         <div className="flex gap-2">
//                             <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
//                             <Button variant="outline" onClick={handleCancel}>Cancel</Button>
//                         </div>
//                     </div>
//                 ) : (
//                     <>
//                         <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
//                         <div className="space-y-4">
//                             {announcements.map(announcement => (
//                                 <div key={announcement.id} className="flex justify-between items-start p-4 border rounded">
//                                     <div className="flex-1">
//                                         <h4 className="font-semibold">{announcement.title}</h4>
//                                         <p className="text-sm text-gray-800">{announcement.message}</p>
//                                         <p className="text-sm text-gray-600">{announcement.date}</p>
//                                     </div>
//                                     <div className="flex gap-2 ml-4">
//                                         <Button size="sm" variant="outline" onClick={() => handleEdit(announcement)}><Edit className="w-4 h-4" /></Button>
//                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(announcement.id)}><Trash2 className="w-4 h-4" /></Button>
//                                     </div>
//                                 </div>
//                             ))}
//                         </div>
//                     </>
//                 )}
//             </CardContent>
//         </Card>
//     );
// };

// const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
//   const { addToast } = useToast();
//   const [isUploading, setIsUploading] = useState(false);
//   const [uploadProgress, setUploadProgress] = useState(0);
//   const [showUploadForm, setShowUploadForm] = useState(false);
//   const [uploadFiles, setUploadFiles] = useState<File[]>([]);
//   const [newPdfData, setNewPdfData] = useState({
//     title: '',
//     grade: '',
//     subject: '',
//     category: 'academic' as 'academic' | 'tvet'
//   });

//   const handleDelete = (id: string) => {
//     if (window.confirm('Are you sure you want to delete this resource?')) {
//       setPdfs(prevPdfs => prevPdfs.filter(p => p.id !== id));
//       addToast('Resource deleted.', 'info');
//     }
//   };

//   const handleFileUpload = async () => {
//     if (uploadFiles.length === 0) {
//       addToast('Please select at least one PDF file', 'error');
//       return;
//     }

//     if (!newPdfData.title || !newPdfData.grade || !newPdfData.subject) {
//       addToast('Please fill in all PDF details', 'error');
//       return;
//     }

//     setIsUploading(true);
//     setUploadProgress(0);

//     try {
//       // Simulate file upload progress
//       const progressInterval = setInterval(() => {
//         setUploadProgress(prev => {
//           if (prev >= 90) {
//             clearInterval(progressInterval);
//             return 90;
//           }
//           return prev + 10;
//         });
//       }, 200);

//       // Simulate API call to upload files
//       await new Promise(resolve => setTimeout(resolve, 2000));

//       clearInterval(progressInterval);
//       setUploadProgress(100);

//       // Create new PDF entries with unique IDs
//       const newPdfs: PDFResource[] = uploadFiles.map((file, index) => ({
//         id: `${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
//         title: newPdfData.title || file.name.replace('.pdf', ''),
//         grade: newPdfData.grade,
//         subject: newPdfData.subject,
//         category: newPdfData.category,
//         url: '#', // In a real app, this would be URL to uploaded file
//         fileName: file.name,
//         isComingSoon: false
//       }));

//       // Use functional update to ensure state is updated correctly
//       setPdfs(prevPdfs => {
//         const updatedPdfs = [...prevPdfs, ...newPdfs];
//         console.log('Updated PDFs:', updatedPdfs); // Debug log
//         return updatedPdfs;
//       });

//       addToast(`${uploadFiles.length} PDF(s) uploaded successfully!`, 'success');

//       // Reset form
//       setUploadFiles([]);
//       setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
//       setShowUploadForm(false);
//       setUploadProgress(0);
//     } catch (error) {
//       console.error('Upload error:', error);
//       addToast('Upload failed. Please try again.', 'error');
//     } finally {
//       setIsUploading(false);
//       setUploadProgress(0);
//     }
//   };

//   const resetForm = () => {
//     setShowUploadForm(false);
//     setUploadFiles([]);
//     setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
//     setUploadProgress(0);
//   };

//   return (
//     <Card>
//       <CardHeader>
//         <div className="flex justify-between items-center">
//           <div>
//             <CardTitle>Manage PDFs</CardTitle>
//             <CardDescription>
//               A list of all available academic and TVET resources. ({pdfs.length} total)
//             </CardDescription>
//           </div>
//           <Button onClick={() => setShowUploadForm(!showUploadForm)}>
//             {showUploadForm ? 'Cancel' : 'Add New PDF'}
//           </Button>
//         </div>
//       </CardHeader>
//       <CardContent>
//         {showUploadForm && (
//           <div className="mb-6 p-4 border rounded-lg bg-gray-50 space-y-4">
//             <h3 className="text-lg font-semibold">Upload New PDF</h3>
            
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
//                 <input
//                   id="pdf-title"
//                   value={newPdfData.title}
//                   onChange={(e) => setNewPdfData({...newPdfData, title: e.target.value})}
//                   placeholder="Enter PDF title"
//                   className="w-full p-2 border rounded-md"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
//                 <input
//                   id="pdf-grade"
//                   value={newPdfData.grade}
//                   onChange={(e) => setNewPdfData({...newPdfData, grade: e.target.value})}
//                   placeholder="e.g., P1, S4, etc."
//                   className="w-full p-2 border rounded-md"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
//                 <input
//                   id="pdf-subject"
//                   value={newPdfData.subject}
//                   onChange={(e) => setNewPdfData({...newPdfData, subject: e.target.value})}
//                   placeholder="e.g., Mathematics, Science, etc."
//                   className="w-full p-2 border rounded-md"
//                 />
//               </div>
              
//               <div className="space-y-2">
//                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
//                 <select
//                   id="pdf-category"
//                   value={newPdfData.category}
//                   onChange={(e) => setNewPdfData({...newPdfData, category: e.target.value as 'academic' | 'tvet'})}
//                   className="w-full p-2 border rounded-md"
//                 >
//                   <option value="academic">Academic</option>
//                   <option value="tvet">TVET</option>
//                 </select>
//               </div>
//             </div>
            
//             <div className="space-y-2">
//               <label className="block text-sm font-medium text-gray-700 mb-1">PDF Files</label>
//               <FileUpload
//                 accept=".pdf"
//                 multiple={true}
//                 maxSize={10}
//                 onFilesChange={setUploadFiles}
//               />
//             </div>
            
//             {isUploading && (
//               <div className="space-y-2">
//                 <div className="flex justify-between text-sm">
//                   <span>Uploading...</span>
//                   <span>{uploadProgress}%</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div 
//                     className="bg-blue-600 h-2 rounded-full transition-all duration-300"
//                     style={{ width: `${uploadProgress}%` }}
//                   />
//                 </div>
//               </div>
//             )}
            
//             <div className="flex gap-2">
//               <Button 
//                 onClick={handleFileUpload} 
//                 disabled={isUploading || uploadFiles.length === 0}
//                 className="flex-1"
//               >
//                 {isUploading ? 'Uploading...' : 'Upload PDF(s)'}
//               </Button>
//               <Button 
//                 variant="outline" 
//                 onClick={resetForm}
//               >
//                 Cancel
//               </Button>
//             </div>
//           </div>
//         )}

//         {/* Debug: Show current PDFs count */}
//         <div className="mb-4 p-2 bg-blue-50 rounded text-sm">
//           Current PDFs in database: {pdfs.length}
//         </div>

//         <div className="overflow-x-auto">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File Name</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               {pdfs.length === 0 ? (
//                 <tr>
//                   <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500">
//                     No PDFs found. Upload your first PDF to get started.
//                   </td>
//                 </tr>
//               ) : (
//                 pdfs.map(pdf => (
//                   <tr key={pdf.id}>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       <span className={`px-2 py-1 text-xs rounded-full ${
//                         pdf.category === 'academic' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
//                       }`}>
//                         {pdf.category}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.fileName || '-'}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
//                       {pdf.isComingSoon ? 'Coming Soon' : 'Available'}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                       <div className="flex gap-2">
//                         <Button size="sm" variant="outline" disabled>
//                           View
//                         </Button>
//                         <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}>
//                           <Trash2 className="w-4 h-4" />
//                         </Button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
//     <Card>
//         <CardHeader>
//             <CardTitle>System Logs</CardTitle>
//             <CardDescription>A chronological list of system events.</CardDescription>
//         </CardHeader>
//         <CardContent>
//             <div className="space-y-2">
//                 {logs.map(log => (
//                     <div key={log.id} className={`p-3 rounded border-l-4 ${
//                         log.level === 'error' ? 'border-red-500 bg-red-50' :
//                         log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' :
//                         'border-blue-500 bg-blue-50'
//                     }`}>
//                         <div className="flex justify-between items-center">
//                             <span className={`font-semibold text-sm uppercase ${
//                                 log.level === 'error' ? 'text-red-700' :
//                                 log.level === 'warning' ? 'text-yellow-700' :
//                                 'text-blue-700'
//                             }`}>{log.level}</span>
//                             <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
//                         </div>
//                         <p className="text-sm text-gray-800 mt-1">{log.message}</p>
//                     </div>
//                 ))}
//             </div>
//         </CardContent>
//     </Card>
// );

// const UserManager = () => {
//     const [users, setUsers] = useState(initialUsers);
//     const { addToast } = useToast();

//     const handleDelete = (id: string) => {
//         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
//             setUsers(users.filter(u => u.id !== id));
//             addToast('User deleted.', 'info');
//         }
//     };

//     return (
//         <Card>
//             <CardHeader>
//                 <CardTitle>User Management</CardTitle>
//                 <CardDescription>View all registered users.</CardDescription>
//             </CardHeader>
//             <CardContent>
//                 <div className="overflow-x-auto">
//                     <table className="min-w-full divide-y divide-gray-200">
//                         <thead className="bg-gray-50">
//                             <tr>
//                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
//                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                             </tr>
//                         </thead>
//                         <tbody className="bg-white divide-y divide-gray-200">
//                             {users.map(user => (
//                                 <tr key={user.id}>
//                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
//                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
//                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
//                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
//                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
//                                     </td>
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 </div>
//             </CardContent>
//         </Card>
//     );
// };

// // --- Main AdminDashboard ---
// function AdminDashboard() {
//     const { user, logout } = useAuth();
//     const [activeSection, setActiveSection] = useState('overview');
    
//     // Initialize with data from localStorage if available
//     const [blogs, setBlogs] = useState<BlogPost[]>(() => {
//         const savedBlogs = localStorage.getItem('admin_blogs');
//         return savedBlogs ? JSON.parse(savedBlogs) : initialBlogs;
//     });
    
//     const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
//         const savedAnnouncements = localStorage.getItem('admin_announcements');
//         return savedAnnouncements ? JSON.parse(savedAnnouncements) : initialAnnouncements;
//     });
    
//     const [pdfs, setPdfs] = useState<PDFResource[]>(() => {
//         const savedPdfs = localStorage.getItem('admin_pdfs');
//         return savedPdfs ? JSON.parse(savedPdfs) : initialPdfs;
//     });
    
//     const [logs, setLogs] = useState<LogEntry[]>(() => {
//         const savedLogs = localStorage.getItem('admin_logs');
//         return savedLogs ? JSON.parse(savedLogs) : initialLogs;
//     });

//     // Save to localStorage whenever state changes
//     useEffect(() => {
//         localStorage.setItem('admin_blogs', JSON.stringify(blogs));
//     }, [blogs]);

//     useEffect(() => {
//         localStorage.setItem('admin_announcements', JSON.stringify(announcements));
//     }, [announcements]);

//     useEffect(() => {
//         localStorage.setItem('admin_pdfs', JSON.stringify(pdfs));
//     }, [pdfs]);

//     useEffect(() => {
//         localStorage.setItem('admin_logs', JSON.stringify(logs));
//     }, [logs]);

//     const menuItems = [
//         { id: 'overview', label: 'Overview', icon: Home },
//         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
//         { id: 'announcements', label: 'Announcements', icon: Megaphone },
//         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
//         { id: 'users', label: 'Users', icon: Users },
//         { id: 'logs', label: 'System Logs', icon: List },
//     ];

//     const renderContent = () => {
//         switch (activeSection) {
//             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
//             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
//             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
//             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
//             case 'users': return <UserManager />;
//             case 'logs': return <LogViewer logs={logs} />;
//             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
//         }
//     };

//     return (
//         <div className="min-h-screen bg-gray-100 flex">
//             <aside className="w-64 bg-white shadow-md">
//                 <div className="p-6">
//                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
//                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
//                 </div>
//                 <nav className="mt-6">
//                     {menuItems.map((item) => (
//                         <button
//                             key={item.id}
//                             onClick={() => setActiveSection(item.id)}
//                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
//                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
//                             }`}
//                         >
//                             <item.icon className="w-5 h-5" />
//                             {item.label}
//                             {item.id === 'resources' && pdfs.length > 0 && (
//                                 <span className="ml-auto bg-blue-600 text-white text-xs rounded-full px-2 py-1">
//                                     {pdfs.length}
//                                 </span>
//                             )}
//                         </button>
//                     ))}
//                 </nav>
//             </aside>
//             <main className="flex-1 p-8">
//                 <header className="flex justify-between items-center mb-8">
//                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
//                     <div className="flex gap-4">
//                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
//                         <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
//                     </div>
//                 </header>
//                 {renderContent()}
//             </main>
//         </div>
//     );
// }

// // Export both as default and named export for compatibility
// export default AdminDashboard;
// export { AdminDashboard };



// // // const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
// // //   const { addToast } = useToast();
// // //   const [isUploading, setIsUploading] = useState(false);
// // //   const [uploadProgress, setUploadProgress] = useState(0);
// // //   const [showUploadForm, setShowUploadForm] = useState(false);
// // //   const [uploadFiles, setUploadFiles] = useState<File[]>([]);
// // //   const [newPdfData, setNewPdfData] = useState({
// // //     title: '',
// // //     grade: '',
// // //     subject: '',
// // //     category: 'academic' as 'academic' | 'tvet'
// // //   });

// // //   const handleDelete = (id: string) => {
// // //     if (window.confirm('Are you sure you want to delete this resource?')) {
// // //       setPdfs(pdfs.filter(p => p.id !== id));
// // //       addToast('Resource deleted.', 'info');
// // //     }
// // //   };

// // //   const handleFileUpload = async () => {
// // //     if (uploadFiles.length === 0) {
// // //       addToast('Please select at least one PDF file', 'error');
// // //       return;
// // //     }

// // //     if (!newPdfData.title || !newPdfData.grade || !newPdfData.subject) {
// // //       addToast('Please fill in all PDF details', 'error');
// // //       return;
// // //     }

// // //     setIsUploading(true);
// // //     setUploadProgress(0);

// // //     try {
// // //       // Simulate file upload progress
// // //       const progressInterval = setInterval(() => {
// // //         setUploadProgress(prev => {
// // //           if (prev >= 90) {
// // //             clearInterval(progressInterval);
// // //             return 90;
// // //           }
// // //           return prev + 10;
// // //         });
// // //       }, 200);

// // //       // Simulate API call to upload files
// // //       await new Promise(resolve => setTimeout(resolve, 2000));

// // //       clearInterval(progressInterval);
// // //       setUploadProgress(100);

// // //       // Create new PDF entries
// // //       const newPdfs: PDFResource[] = uploadFiles.map(file => ({
// // //         id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
// // //         title: newPdfData.title || file.name.replace('.pdf', ''),
// // //         grade: newPdfData.grade,
// // //         subject: newPdfData.subject,
// // //         category: newPdfData.category,
// // //         url: '#', // In a real app, this would be URL to uploaded file
// // //         fileName: file.name
// // //       }));

// // //       setPdfs([...pdfs, ...newPdfs]);
// // //       addToast(`${uploadFiles.length} PDF(s) uploaded successfully!`, 'success');

// // //       // Reset form
// // //       setUploadFiles([]);
// // //       setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
// // //       setShowUploadForm(false);
// // //       setUploadProgress(0);
// // //     } catch (error) {
// // //       addToast('Upload failed. Please try again.', 'error');
// // //     } finally {
// // //       setIsUploading(false);
// // //       setUploadProgress(0);
// // //     }
// // //   };

// // //   return (
// // //     <Card>
// // //       <CardHeader>
// // //         <div className="flex justify-between items-center">
// // //           <div>
// // //             <CardTitle>Manage PDFs</CardTitle>
// // //             <CardDescription>A list of all available academic and TVET resources.</CardDescription>
// // //           </div>
// // //           <Button onClick={() => setShowUploadForm(!showUploadForm)}>
// // //             {showUploadForm ? 'Cancel' : 'Add New PDF'}
// // //           </Button>
// // //         </div>
// // //       </CardHeader>
// // //       <CardContent>
// // //         {showUploadForm && (
// // //           <div className="mb-6 p-4 border rounded-lg bg-gray-50 space-y-4">
// // //             <h3 className="text-lg font-semibold">Upload New PDF</h3>
            
// // //             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// // //               <div className="space-y-2">
// // //                 <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
// // //                 <input
// // //                   id="pdf-title"
// // //                   value={newPdfData.title}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, title: e.target.value})}
// // //                   placeholder="Enter PDF title"
// // //                   className="w-full p-2 border rounded"
// // //                 />
// // //               </div>
              
// // //               <div className="space-y-2">
// // //                 <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
// // //                 <input
// // //                   id="pdf-grade"
// // //                   value={newPdfData.grade}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, grade: e.target.value})}
// // //                   placeholder="e.g., P1, S4, etc."
// // //                   className="w-full p-2 border rounded"
// // //                 />
// // //               </div>
              
// // //               <div className="space-y-2">
// // //                 <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
// // //                 <input
// // //                   id="pdf-subject"
// // //                   value={newPdfData.subject}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, subject: e.target.value})}
// // //                   placeholder="e.g., Mathematics, Science, etc."
// // //                   className="w-full p-2 border rounded"
// // //                 />
// // //               </div>
              
// // //               <div className="space-y-2">
// // //                 <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
// // //                 <select
// // //                   id="pdf-category"
// // //                   value={newPdfData.category}
// // //                   onChange={(e) => setNewPdfData({...newPdfData, category: e.target.value as 'academic' | 'tvet'})}
// // //                   className="w-full p-2 border rounded-md"
// // //                 >
// // //                   <option value="academic">Academic</option>
// // //                   <option value="tvet">TVET</option>
// // //                 </select>
// // //               </div>
// // //             </div>
            
// // //             <div className="space-y-2">
// // //               <label className="block text-sm font-medium text-gray-700 mb-1">PDF Files</label>
// // //               <FileUpload
// // //                 accept=".pdf"
// // //                 multiple={true}
// // //                 maxSize={10}
// // //                 onFilesChange={setUploadFiles}
// // //               />
// // //             </div>
            
// // //             {isUploading && (
// // //               <div className="space-y-2">
// // //                 <div className="flex justify-between text-sm">
// // //                   <span>Uploading...</span>
// // //                   <span>{uploadProgress}%</span>
// // //                 </div>
// // //                 <div className="w-full bg-gray-200 rounded-full h-2">
// // //                   <div 
// // //                     className="bg-blue-600 h-2 rounded-full transition-all duration-300"
// // //                     style={{ width: `${uploadProgress}%` }}
// // //                   />
// // //                 </div>
// // //               </div>
// // //             )}
            
// // //             <div className="flex gap-2">
// // //               <Button 
// // //                 onClick={handleFileUpload} 
// // //                 disabled={isUploading || uploadFiles.length === 0}
// // //                 className="flex-1"
// // //               >
// // //                 {isUploading ? 'Uploading...' : 'Upload PDF(s)'}
// // //               </Button>
// // //               <Button 
// // //                 variant="outline" 
// // //                 onClick={() => {
// // //                   setShowUploadForm(false);
// // //                   setUploadFiles([]);
// // //                   setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
// // //                 }}
// // //               >
// // //                 Cancel
// // //               </Button>
// // //             </div>
// // //           </div>
// // //         )}

// // //         <div className="overflow-x-auto">
// // //           <table className="min-w-full divide-y divide-gray-200">
// // //             <thead className="bg-gray-50">
// // //               <tr>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File Name</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
// // //                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody className="bg-white divide-y divide-gray-200">
// // //               {pdfs.map(pdf => (
// // //                 <tr key={pdf.id}>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.category}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.fileName || '-'}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.isComingSoon ? 'Coming Soon' : 'Available'}</td>
// // //                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // //                     <div className="flex gap-2">
// // //                       <Button size="sm" variant="outline" disabled>
// // //                         View
// // //                       </Button>
// // //                       <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}>
// // //                         <Trash2 className="w-4 h-4" />
// // //                       </Button>
// // //                     </div>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //         </div>
// // //       </CardContent>
// // //     </Card>
// // //   );
// // // };

// // // const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
// // //     <Card>
// // //         <CardHeader>
// // //             <CardTitle>System Logs</CardTitle>
// // //             <CardDescription>A chronological list of system events.</CardDescription>
// // //         </CardHeader>
// // //         <CardContent>
// // //             <div className="space-y-2">
// // //                 {logs.map(log => (
// // //                     <div key={log.id} className={`p-3 rounded border-l-4 ${
// // //                         log.level === 'error' ? 'border-red-500 bg-red-50' :
// // //                         log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' :
// // //                         'border-blue-500 bg-blue-50'
// // //                     }`}>
// // //                         <div className="flex justify-between items-center">
// // //                             <span className={`font-semibold text-sm uppercase ${
// // //                                 log.level === 'error' ? 'text-red-700' :
// // //                                 log.level === 'warning' ? 'text-yellow-700' :
// // //                                 'text-blue-700'
// // //                             }`}>{log.level}</span>
// // //                             <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
// // //                         </div>
// // //                         <p className="text-sm text-gray-800 mt-1">{log.message}</p>
// // //                     </div>
// // //                 ))}
// // //             </div>
// // //         </CardContent>
// // //     </Card>
// // // );

// // // const UserManager = () => {
// // //     const [users, setUsers] = useState(initialUsers);
// // //     const { addToast } = useToast();

// // //     const handleDelete = (id: string) => {
// // //         if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
// // //             setUsers(users.filter(u => u.id !== id));
// // //             addToast('User deleted.', 'info');
// // //         }
// // //     };

// // //     return (
// // //         <Card>
// // //             <CardHeader>
// // //                 <CardTitle>User Management</CardTitle>
// // //                 <CardDescription>View all registered users.</CardDescription>
// // //             </CardHeader>
// // //             <CardContent>
// // //                 <div className="overflow-x-auto">
// // //                     <table className="min-w-full divide-y divide-gray-200">
// // //                         <thead className="bg-gray-50">
// // //                             <tr>
// // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
// // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
// // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
// // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
// // //                                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
// // //                             </tr>
// // //                         </thead>
// // //                         <tbody className="bg-white divide-y divide-gray-200">
// // //                             {users.map(user => (
// // //                                 <tr key={user.id}>
// // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
// // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
// // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
// // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
// // //                                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
// // //                                         <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
// // //                                     </td>
// // //                                 </tr>
// // //                             ))}
// // //                         </tbody>
// // //                     </table>
// // //                 </div>
// // //             </CardContent>
// // //         </Card>
// // //     );
// // // };

// // // // --- Main AdminDashboard ---
// // // function AdminDashboard() {
// // //     const { user, logout } = useAuth();
// // //     const [activeSection, setActiveSection] = useState('overview');
// // //     const [blogs, setBlogs] = useState(initialBlogs);
// // //     const [announcements, setAnnouncements] = useState(initialAnnouncements);
// // //     const [pdfs, setPdfs] = useState(initialPdfs);
// // //     const [logs, setLogs] = useState(initialLogs);

// // //     const menuItems = [
// // //         { id: 'overview', label: 'Overview', icon: Home },
// // //         { id: 'blogs', label: 'Manage Blogs', icon: FileText },
// // //         { id: 'announcements', label: 'Announcements', icon: Megaphone },
// // //         { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
// // //         { id: 'users', label: 'Users', icon: Users },
// // //         { id: 'logs', label: 'System Logs', icon: List },
// // //     ];

// // //     const renderContent = () => {
// // //         switch (activeSection) {
// // //             case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // //             case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
// // //             case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
// // //             case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
// // //             case 'users': return <UserManager />;
// // //             case 'logs': return <LogViewer logs={logs} />;
// // //             default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
// // //         }
// // //     };

// // //     return (
// // //         <div className="min-h-screen bg-gray-100 flex">
// // //             <aside className="w-64 bg-white shadow-md">
// // //                 <div className="p-6">
// // //                     <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
// // //                     <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
// // //                 </div>
// // //                 <nav className="mt-6">
// // //                     {menuItems.map((item) => (
// // //                         <button
// // //                             key={item.id}
// // //                             onClick={() => setActiveSection(item.id)}
// // //                             className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
// // //                                 activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
// // //                             }`}
// // //                         >
// // //                             <item.icon className="w-5 h-5" />
// // //                             {item.label}
// // //                         </button>
// // //                     ))}
// // //                 </nav>
// // //             </aside>
// // //             <main className="flex-1 p-8">
// // //                 <header className="flex justify-between items-center mb-8">
// // //                     <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
// // //                     <div className="flex gap-4">
// // //                         <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
// // //                         <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
// // //                     </div>
// // //                 </header>
// // //                 {renderContent()}
// // //             </main>
// // //         </div>
// // //     );
// // // }

// // // // Export both as default and named export for compatibility
// // // export default AdminDashboard;
// // // export { AdminDashboard };


// src/components/admin/AdminDashboard.tsx
import { FileUpload } from "../ui/file-upload";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { Button } from "../ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { LogOut, User, Home, FileText, Megaphone, BookOpen, Users, List, Plus, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

// --- Mock Data and Interfaces ---
interface BlogPost { id: string; title: string; content: string; date: string; }
interface Announcement { id: string; title: string; message: string; date: string; }
interface PDFResource { id: string; title: string; grade: string; subject: string; category: 'academic' | 'tvet'; url: string; isComingSoon?: boolean; fileName?: string; }
interface LogEntry { id: string; timestamp: string; level: 'info' | 'warning' | 'error'; message: string; }
interface MockUser { id: string; name: string; email: string; role: string; registrationDate: string; }

const initialBlogs: BlogPost[] = [{ id: '1', title: 'New Academic Year', content: 'Details about the upcoming academic year...', date: '2023-10-01' }];
const initialAnnouncements: Announcement[] = [{ id: '1', title: 'System Maintenance', message: 'The system will be down for maintenance on Sunday.', date: '2023-10-02' }];
const initialPdfs: PDFResource[] = [
    { id: '1', title: 'P1 Mathematics', grade: 'P1', subject: 'Mathematics', category: 'academic', url: '#' },
    { id: '2', title: 'S4 Metalwork Basics', grade: 'S4', subject: 'Metalwork', category: 'tvet', url: '#', isComingSoon: true },
];
const initialLogs: LogEntry[] = [
    { id: '1', timestamp: new Date().toISOString(), level: 'info', message: 'User John Doe logged in.' },
    { id: '2', timestamp: new Date().toISOString(), level: 'warning', message: 'Failed login attempt for user test@test.com.' },
];
const initialUsers: MockUser[] = [
    { id: '1', name: 'Alice Smith', email: 'alice@example.com', role: 'academic-student', registrationDate: '2023-01-15' },
    { id: '2', name: 'Bob Johnson', email: 'bob@example.com', role: 'tvet-student', registrationDate: '2023-02-20' },
    { id: '3', name: 'Charlie Brown', email: 'charlie@example.com', role: 'instructor', registrationDate: '2023-03-10' },
];

// --- Sub-components ---

const AdminOverview = ({ blogs, announcements, pdfs }: { blogs: BlogPost[], announcements: Announcement[], pdfs: PDFResource[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card><CardHeader><CardTitle>Total Blogs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{blogs.length}</p></CardContent></Card>
        <Card><CardHeader><CardTitle>Announcements</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{announcements.length}</p></CardContent></Card>
        <Card><CardHeader><CardTitle>Total PDFs</CardTitle></CardHeader><CardContent><p className="text-3xl font-bold">{pdfs.length}</p></CardContent></Card>
    </div>
);

const BlogManager = ({ blogs, setBlogs }: { blogs: BlogPost[], setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>> }) => {
    const [isCreating, setIsCreating] = useState(false);
    const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
    const [formData, setFormData] = useState({ title: '', content: '' });
    const { addToast } = useToast();

    const handleCreate = () => { setIsCreating(true); setEditingBlog(null); setFormData({ title: '', content: '' }); };
    const handleEdit = (blog: BlogPost) => { setIsCreating(false); setEditingBlog(blog); setFormData({ title: blog.title, content: blog.content }); };
    const handleSave = () => {
        if (!formData.title || !formData.content) { addToast('Title and content cannot be empty.', 'error'); return; }
        if (isCreating) {
            const newBlog: BlogPost = { id: Date.now().toString(), title: formData.title, content: formData.content, date: new Date().toISOString().split('T')[0] };
            setBlogs([...blogs, newBlog]); addToast('Blog post created successfully!', 'success');
        } else if (editingBlog) {
            setBlogs(blogs.map(b => b.id === editingBlog.id ? { ...b, ...formData } : b)); addToast('Blog post updated successfully!', 'success');
        }
        handleCancel();
    };
    const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this blog post?')) { setBlogs(blogs.filter(b => b.id !== id)); addToast('Blog post deleted.', 'info'); } };
    const handleCancel = () => { setIsCreating(false); setEditingBlog(null); setFormData({ title: '', content: '' }); };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Blog Posts</CardTitle>
                <CardDescription>Manage your blog content.</CardDescription>
            </CardHeader>
            <CardContent>
                {(isCreating || editingBlog) ? (
                    <div className="space-y-4 p-4 border rounded-md bg-gray-50">
                        <h3 className="text-lg font-semibold">{isCreating ? 'Create New Post' : 'Edit Post'}</h3>
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                            <textarea value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
                        <div className="flex gap-2">
                            <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
                            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                        </div>
                    </div>
                ) : (
                    <>
                        <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Post</Button>
                        <div className="space-y-4">
                            {blogs.map(blog => (
                                <div key={blog.id} className="flex justify-between items-start p-4 border rounded">
                                    <div className="flex-1">
                                        <h4 className="font-semibold">{blog.title}</h4>
                                        <p className="text-sm text-gray-600">{blog.date}</p>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <Button size="sm" variant="outline" onClick={() => handleEdit(blog)}><Edit className="w-4 h-4" /></Button>
                                        <Button size="sm" variant="destructive" onClick={() => handleDelete(blog.id)}><Trash2 className="w-4 h-4" /></Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
};

const AnnouncementManager = ({ announcements, setAnnouncements }: { announcements: Announcement[], setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>> }) => {
    const [isCreating, setIsCreating] = useState(false);
    const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
    const [formData, setFormData] = useState({ title: '', message: '' });
    const { addToast } = useToast();

    const handleCreate = () => { setIsCreating(true); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };
    const handleEdit = (announcement: Announcement) => { setIsCreating(false); setEditingAnnouncement(announcement); setFormData({ title: announcement.title, message: announcement.message }); };
    const handleSave = () => {
        if (!formData.title || !formData.message) { addToast('Title and message cannot be empty.', 'error'); return; }
        if (isCreating) {
            const newAnnouncement: Announcement = { id: Date.now().toString(), title: formData.title, message: formData.message, date: new Date().toISOString().split('T')[0] };
            setAnnouncements([...announcements, newAnnouncement]); addToast('Announcement created successfully!', 'success');
        } else if (editingAnnouncement) {
            setAnnouncements(announcements.map(a => a.id === editingAnnouncement.id ? { ...a, ...formData } : a)); addToast('Announcement updated successfully!', 'success');
        }
        handleCancel();
    };
    const handleDelete = (id: string) => { if (window.confirm('Are you sure you want to delete this announcement?')) { setAnnouncements(announcements.filter(a => a.id !== id)); addToast('Announcement deleted.', 'info'); } };
    const handleCancel = () => { setIsCreating(false); setEditingAnnouncement(null); setFormData({ title: '', message: '' }); };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Announcements</CardTitle>
                <CardDescription>Manage system announcements.</CardDescription>
            </CardHeader>
            <CardContent>
                {(isCreating || editingAnnouncement) ? (
                    <div className="space-y-4 p-4 border rounded-md bg-gray-50">
                        <h3 className="text-lg font-semibold">{isCreating ? 'Create New Announcement' : 'Edit Announcement'}</h3>
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="w-full p-2 border rounded" /></div>
                        <div><label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                            <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full p-2 border rounded h-24" /></div>
                        <div className="flex gap-2">
                            <Button onClick={handleSave}>{isCreating ? 'Create' : 'Update'}</Button>
                            <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                        </div>
                    </div>
                ) : (
                    <>
                        <Button onClick={handleCreate} className="mb-4"><Plus className="w-4 h-4 mr-2" /> Add New Announcement</Button>
                        <div className="space-y-4">
                            {announcements.map(announcement => (
                                <div key={announcement.id} className="flex justify-between items-start p-4 border rounded">
                                    <div className="flex-1">
                                        <h4 className="font-semibold">{announcement.title}</h4>
                                        <p className="text-sm text-gray-800">{announcement.message}</p>
                                        <p className="text-sm text-gray-600">{announcement.date}</p>
                                    </div>
                                    <div className="flex gap-2 ml-4">
                                        <Button size="sm" variant="outline" onClick={() => handleEdit(announcement)}><Edit className="w-4 h-4" /></Button>
                                        <Button size="sm" variant="destructive" onClick={() => handleDelete(announcement.id)}><Trash2 className="w-4 h-4" /></Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </CardContent>
        </Card>
    );
};

const ResourceManager = ({ pdfs, setPdfs }: { pdfs: PDFResource[], setPdfs: React.Dispatch<React.SetStateAction<PDFResource[]>> }) => {
  const { addToast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [newPdfData, setNewPdfData] = useState({
    title: '',
    grade: '',
    subject: '',
    category: 'academic' as 'academic' | 'tvet'
  });

  // ADD DEBUG EFFECT HERE
  useEffect(() => {
    console.log('PDFs state updated:', pdfs);
  }, [pdfs]);

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this resource?')) {
      setPdfs(prevPdfs => prevPdfs.filter(p => p.id !== id));
      addToast('Resource deleted.', 'info');
    }
  };

  const handleFileUpload = async () => {
    if (uploadFiles.length === 0) {
      addToast('Please select at least one PDF file', 'error');
      return;
    }

    if (!newPdfData.title || !newPdfData.grade || !newPdfData.subject) {
      addToast('Please fill in all PDF details', 'error');
      return;
    }

    setIsUploading(true);
    setUploadProgress(0);

    try {
      // Simulate file upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      // Simulate API call to upload files
      await new Promise(resolve => setTimeout(resolve, 2000));

      clearInterval(progressInterval);
      setUploadProgress(100);

      // Create new PDF entries with unique IDs
      const newPdfs: PDFResource[] = uploadFiles.map((file, index) => ({
        id: `${Date.now()}_${index}_${Math.random().toString(36).substr(2, 9)}`,
        title: newPdfData.title || file.name.replace('.pdf', ''),
        grade: newPdfData.grade,
        subject: newPdfData.subject,
        category: newPdfData.category,
        url: '#', // In a real app, this would be URL to uploaded file
        fileName: file.name,
        isComingSoon: false
      }));

      // ADD DEBUG LOGS HERE
      console.log('Files to upload:', uploadFiles);
      console.log('New PDF data:', newPdfData);
      console.log('Created PDFs:', newPdfs);

      // Use functional update to ensure state is updated correctly
      setPdfs(prevPdfs => {
        const updatedPdfs = [...prevPdfs, ...newPdfs];
        console.log('Updated PDFs:', updatedPdfs); // This is the existing debug log
        return updatedPdfs;
      });

      addToast(`${uploadFiles.length} PDF(s) uploaded successfully!`, 'success');

      // Reset form
      setUploadFiles([]);
      setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
      setShowUploadForm(false);
      setUploadProgress(0);
    } catch (error) {
      console.error('Upload error:', error);
      addToast('Upload failed. Please try again.', 'error');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const resetForm = () => {
    setShowUploadForm(false);
    setUploadFiles([]);
    setNewPdfData({ title: '', grade: '', subject: '', category: 'academic' });
    setUploadProgress(0);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Manage PDFs</CardTitle>
            <CardDescription>
              A list of all available academic and TVET resources. ({pdfs.length} total)
            </CardDescription>
          </div>
          <Button onClick={() => setShowUploadForm(!showUploadForm)}>
            {showUploadForm ? 'Cancel' : 'Add New PDF'}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showUploadForm && (
          <div className="mb-6 p-4 border rounded-lg bg-gray-50 space-y-4">
            <h3 className="text-lg font-semibold">Upload New PDF</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  id="pdf-title"
                  value={newPdfData.title}
                  onChange={(e) => setNewPdfData({...newPdfData, title: e.target.value})}
                  placeholder="Enter PDF title"
                  className="w-full p-2 border rounded-md"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
                <input
                  id="pdf-grade"
                  value={newPdfData.grade}
                  onChange={(e) => setNewPdfData({...newPdfData, grade: e.target.value})}
                  placeholder="e.g., P1, S4, etc."
                  className="w-full p-2 border rounded-md"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input
                  id="pdf-subject"
                  value={newPdfData.subject}
                  onChange={(e) => setNewPdfData({...newPdfData, subject: e.target.value})}
                  placeholder="e.g., Mathematics, Science, etc."
                  className="w-full p-2 border rounded-md"
                />
              </div>
              
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  id="pdf-category"
                  value={newPdfData.category}
                  onChange={(e) => setNewPdfData({...newPdfData, category: e.target.value as 'academic' | 'tvet'})}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="academic">Academic</option>
                  <option value="tvet">TVET</option>
                </select>
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">PDF Files</label>
              <FileUpload
                accept=".pdf"
                multiple={true}
                maxSize={10}
                onFilesChange={setUploadFiles}
              />
            </div>
            
            {isUploading && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Uploading...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}
            
            <div className="flex gap-2">
              <Button 
                onClick={handleFileUpload} 
                disabled={isUploading || uploadFiles.length === 0}
                className="flex-1"
              >
                {isUploading ? 'Uploading...' : 'Upload PDF(s)'}
              </Button>
              <Button 
                variant="outline" 
                onClick={resetForm}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}

        {/* Debug: Show current PDFs count */}
        <div className="mb-4 p-2 bg-blue-50 rounded text-sm">
          Current PDFs in database: {pdfs.length}
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">File Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {pdfs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-4 text-center text-sm text-gray-500">
                    No PDFs found. Upload your first PDF to get started.
                  </td>
                </tr>
              ) : (
                pdfs.map(pdf => (
                  <tr key={pdf.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{pdf.title}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.grade}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.subject}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        pdf.category === 'academic' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      }`}>
                        {pdf.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{pdf.fileName || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {pdf.isComingSoon ? 'Coming Soon' : 'Available'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" disabled>
                          View
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(pdf.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

const LogViewer = ({ logs }: { logs: LogEntry[] }) => (
    <Card>
        <CardHeader>
            <CardTitle>System Logs</CardTitle>
            <CardDescription>A chronological list of system events.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="space-y-2">
                {logs.map(log => (
                    <div key={log.id} className={`p-3 rounded border-l-4 ${
                        log.level === 'error' ? 'border-red-500 bg-red-50' :
                        log.level === 'warning' ? 'border-yellow-500 bg-yellow-50' :
                        'border-blue-500 bg-blue-50'
                    }`}>
                        <div className="flex justify-between items-center">
                            <span className={`font-semibold text-sm uppercase ${
                                log.level === 'error' ? 'text-red-700' :
                                log.level === 'warning' ? 'text-yellow-700' :
                                'text-blue-700'
                            }`}>{log.level}</span>
                            <span className="text-xs text-gray-500">{new Date(log.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="text-sm text-gray-800 mt-1">{log.message}</p>
                    </div>
                ))}
            </div>
        </CardContent>
    </Card>
);

const UserManager = () => {
    const [users, setUsers] = useState(initialUsers);
    const { addToast } = useToast();

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
            setUsers(users.filter(u => u.id !== id));
            addToast('User deleted.', 'info');
        }
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>View all registered users.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Registration Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.role.replace('-', ' ')}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.registrationDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <Button size="sm" variant="destructive" onClick={() => handleDelete(user.id)}><Trash2 className="w-4 h-4" /></Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </CardContent>
        </Card>
    );
};

// --- Main AdminDashboard ---
function AdminDashboard() {
    const { user, logout } = useAuth();
    const [activeSection, setActiveSection] = useState('overview');
    
    // Initialize with data from localStorage if available
    const [blogs, setBlogs] = useState<BlogPost[]>(() => {
        const savedBlogs = localStorage.getItem('admin_blogs');
        return savedBlogs ? JSON.parse(savedBlogs) : initialBlogs;
    });
    
    const [announcements, setAnnouncements] = useState<Announcement[]>(() => {
        const savedAnnouncements = localStorage.getItem('admin_announcements');
        return savedAnnouncements ? JSON.parse(savedAnnouncements) : initialAnnouncements;
    });
    
    const [pdfs, setPdfs] = useState<PDFResource[]>(() => {
        const savedPdfs = localStorage.getItem('admin_pdfs');
        return savedPdfs ? JSON.parse(savedPdfs) : initialPdfs;
    });
    
    const [logs, setLogs] = useState<LogEntry[]>(() => {
        const savedLogs = localStorage.getItem('admin_logs');
        return savedLogs ? JSON.parse(savedLogs) : initialLogs;
    });

    // Save to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem('admin_blogs', JSON.stringify(blogs));
    }, [blogs]);

    useEffect(() => {
        localStorage.setItem('admin_announcements', JSON.stringify(announcements));
    }, [announcements]);

    useEffect(() => {
        localStorage.setItem('admin_pdfs', JSON.stringify(pdfs));
    }, [pdfs]);

    useEffect(() => {
        localStorage.setItem('admin_logs', JSON.stringify(logs));
    }, [logs]);

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: Home },
        { id: 'blogs', label: 'Manage Blogs', icon: FileText },
        { id: 'announcements', label: 'Announcements', icon: Megaphone },
        { id: 'resources', label: 'Manage PDFs', icon: BookOpen },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'logs', label: 'System Logs', icon: List },
    ];

    const renderContent = () => {
        switch (activeSection) {
            case 'overview': return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
            case 'blogs': return <BlogManager blogs={blogs} setBlogs={setBlogs} />;
            case 'announcements': return <AnnouncementManager announcements={announcements} setAnnouncements={setAnnouncements} />;
            case 'resources': return <ResourceManager pdfs={pdfs} setPdfs={setPdfs} />;
            case 'users': return <UserManager />;
            case 'logs': return <LogViewer logs={logs} />;
            default: return <AdminOverview blogs={blogs} announcements={announcements} pdfs={pdfs} />;
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex">
            <aside className="w-64 bg-white shadow-md">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-800">Admin Panel</h2>
                    <p className="text-sm text-gray-600">Welcome, {user?.name}</p>
                </div>
                <nav className="mt-6">
                    {menuItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            className={`w-full flex items-center gap-3 px-6 py-3 text-left hover:bg-gray-100 transition-colors ${
                                activeSection === item.id ? 'bg-blue-50 border-r-4 border-blue-600 text-blue-600' : 'text-gray-700'
                            }`}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                            {item.id === 'resources' && pdfs.length > 0 && (
                                <span className="ml-auto bg-blue-600 text-white text-xs rounded-full px-2 py-1">
                                    {pdfs.length}
                                </span>
                            )}
                        </button>
                    ))}
                </nav>
            </aside>
            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold capitalize text-gray-900">{activeSection}</h1>
                    <div className="flex gap-4">
                        <Button variant="ghost" asChild><Link to="/"><Home className="w-4 h-4 mr-2" /> Homepage</Link></Button>
                        <Button variant="outline" onClick={logout}><LogOut className="w-4 h-4 mr-2" /> Logout</Button>
                    </div>
                </header>
                {renderContent()}
            </main>
        </div>
    );
}

// Export both as default and named export for compatibility
export default AdminDashboard;
export { AdminDashboard };