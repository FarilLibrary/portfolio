import { techClass } from "@/lib/techColor";

export default function TechChip({ name }: { name: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[12px] font-medium ${techClass(name)}`}
    >
      {name}
    </span>
  );
}