import { GraduationCap, Wrench, BookOpen, Users, ArrowRight } from "lucide-react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-7 h-7 text-blue-600" />
            <span className="text-xl font-semibold">EduTVET</span>
          </div>
          <div className="text-sm text-gray-600">
            Welcome, <span className="font-medium">{user.name || user.email}</span>
          </div>
        </div>
      </header>

      {/* Two-column layout */}
      <main className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12 relative">
        {/* Education side */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-blue-600" />
            <h2 className="text-3xl font-bold">Education</h2>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Build strong foundational knowledge through academic courses, interactive learning materials,
            and collaborative classrooms. Our programs foster critical thinking, creativity, and
            excellence across primary, secondary and preparatory levels.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2"><ArrowRight className="w-5 h-5 text-blue-500 mt-0.5" /><span>Rich library resources & e-books</span></li>
            <li className="flex items-start gap-2"><ArrowRight className="w-5 h-5 text-blue-500 mt-0.5" /><span>Modern science laboratories</span></li>
            <li className="flex items-start gap-2"><ArrowRight className="w-5 h-5 text-blue-500 mt-0.5" /><span>Curriculum-aligned content P1-S6</span></li>
          </ul>
          <button className="gap-2">
            Enter Education Portal <ArrowRight className="w-4 h-4" />
          </button>
        </section>

        {/* Tall vertical divider */}
        <div className="hidden md:flex items-center justify-center">
          <div className="h-full w-px bg-gray-300"></div>
        </div>

        {/* TVET side */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Wrench className="w-8 h-8 text-orange-600" />
            <h2 className="text-3xl font-bold">TVET Programs</h2>
          </div>
          <p className="text-gray-600 leading-relaxed">
            Master practical, industry-relevant skills in our fully-equipped workshops and labs.
            From electrical installation to automotive engineering, graduate with recognised
            certifications and immediate job-market readiness.
          </p>
          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2"><ArrowRight className="w-5 h-5 text-orange-500 mt-0.5" /><span>Hands-on workshop training</span></li>
            <li className="flex items-start gap-2"><ArrowRight className="w-5 h-5 text-orange-500 mt-0.5" /><span>Industry-grade tools & equipment</span></li>
            <li className="flex items-start gap-2"><ArrowRight className="w-5 h-5 text-orange-500 mt-0.5" /><span>National certification pathways</span></li>
          </ul>
          <button className="gap-2 inline-flex items-center rounded-md bg-secondary text-secondary-foreground px-4 py-2 hover:bg-secondary/80">
  Enter TVET Portal <ArrowRight className="w-4 h-4" />
</button>
        </section>
      </main>
    </div>
  );
}