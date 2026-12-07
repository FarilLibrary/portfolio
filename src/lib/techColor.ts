
const COLORS: Record<string, string> = {
  // Mobile Development
  Flutter: "bg-sky-100 text-sky-700",
  Dart: "bg-sky-100 text-sky-700",

  // Web Development
  Laravel: "bg-red-100 text-red-700",
  PHP: "bg-indigo-100 text-indigo-700",
  React: "bg-cyan-100 text-cyan-700",
  "React.js": "bg-cyan-100 text-cyan-700",
  "Next.js": "bg-zinc-200 text-zinc-800",
  TypeScript: "bg-blue-100 text-blue-700",
  JavaScript: "bg-yellow-100 text-yellow-700",
  HTML: "bg-orange-100 text-orange-700",
  CSS: "bg-blue-100 text-blue-700",
  "Tailwind CSS": "bg-teal-100 text-teal-700",
  Bootstrap: "bg-violet-100 text-violet-700",
  Filament: "bg-pink-100 text-pink-700",
  GoRouter: "bg-indigo-100 text-indigo-700",
  
  // Database & Backend
  Firebase: "bg-amber-100 text-amber-700",
  Supabase: "bg-emerald-100 text-emerald-700",
  MySQL: "bg-orange-100 text-orange-700",
  PostgreSQL: "bg-blue-100 text-blue-700",
  SQL: "bg-orange-100 text-orange-700",

  // State Management
  Riverpod: "bg-blue-100 text-blue-700",

  // Data & Analytics
  Python: "bg-yellow-100 text-yellow-800",
  Excel: "bg-green-100 text-green-700",
  "Google Colab": "bg-orange-100 text-orange-700",
  "Power BI": "bg-yellow-100 text-yellow-800",
  "Data Analytics": "bg-violet-100 text-violet-700",
  "Data Entry": "bg-teal-100 text-teal-700",

  // Tools & Platforms
  Odoo: "bg-purple-100 text-purple-700",
  Postman: "bg-orange-100 text-orange-700",
  Figma: "bg-pink-100 text-pink-700",

  // Web Development Competencies
  "Web Development": "bg-blue-100 text-blue-700",
  "Junior Web Programmer": "bg-indigo-100 text-indigo-700",
  "Live Coding": "bg-rose-100 text-rose-700",
  Troubleshooting: "bg-amber-100 text-amber-700",

  // English Proficiency
  "English Proficiency": "bg-sky-100 text-sky-700",
  Listening: "bg-cyan-100 text-cyan-700",
  Reading: "bg-indigo-100 text-indigo-700",
  Grammar: "bg-purple-100 text-purple-700",
  "Structure and Written Expression": "bg-purple-100 text-purple-700",
  "British Council": "bg-red-100 text-red-700",
  EnglishScore: "bg-sky-100 text-sky-700",

  // Certification
  "Professional Certification": "bg-emerald-100 text-emerald-700",
};

export const techClass = (name: string) =>
  COLORS[name] ?? "bg-slate-100 text-slate-600";
