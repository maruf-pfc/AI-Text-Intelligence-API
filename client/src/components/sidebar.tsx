import Link from "next/link";
import { cn } from "@/lib/utils";

const items = [
  { name: "Summarize", path: "/ai/summarize" },
  { name: "Extract", path: "/ai/extract" },
  { name: "Classify", path: "/ai/classify" },
  { name: "Translate", path: "/ai/translate" },
  { name: "Tone Rewrite", path: "/ai/tone" },
];

export function Sidebar() {
  return (
    <aside className="w-64 border-r bg-white dark:bg-gray-950 p-4">
      <h2 className="font-bold text-xl mb-4">AI Tools</h2>
      <nav className="flex flex-col gap-2">
        {items.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={cn(
              "p-2 rounded text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            )}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
