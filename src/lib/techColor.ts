const COLORS: Record<string, string> = {
    Flutter: "bg-sky-100 text-sky-700",
    Dart: "bg-sky-100 text-sky-700",
    Laravel: "bg-red-100 text-red-700",
    PHP: "bg-indigo-100 text-indigo-700",
    Firebase: "bg-amber-100 text-amber-700",
    Supabase: "bg-emerald-100 text-emerald-700",
    Riverpod: "bg-blue-100 text-blue-700",
    "Next.js": "bg-zinc-200 text-zinc-800",
    React: "bg-cyan-100 text-cyan-700",
    TypeScript: "bg-blue-100 text-blue-700",
    JavaScript: "bg-yellow-100 text-yellow-700",
    Python: "bg-yellow-100 text-yellow-800",
    Odoo: "bg-purple-100 text-purple-700",
    MySQL: "bg-orange-100 text-orange-700",
    PostgreSQL: "bg-blue-100 text-blue-700",
    "Tailwind CSS": "bg-teal-100 text-teal-700",
    Bootstrap: "bg-violet-100 text-violet-700",
  };
  
  export const techClass = (name: string) => COLORS[name] ?? "bg-slate-100 text-slate-600";