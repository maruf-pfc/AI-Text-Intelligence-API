"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const tools = [
  { label: "Summarize", path: "/ai/summarize" },
  { label: "Extract", path: "/ai/extract" },
  { label: "Classify", path: "/ai/classify" },
  { label: "Translate", path: "/ai/translate" },
  { label: "Tone Rewrite", path: "/ai/tone" },
];

export function AiToolsNav() {
  const pathname = usePathname();

  return (
    <div className="w-full overflow-x-auto py-4">
      <div className="flex gap-3 min-w-max justify-center mx-auto">
        {tools.map((tool) => (
          <Link key={tool.path} href={tool.path}>
            <Button
              variant={pathname === tool.path ? "default" : "outline"}
              className={cn(
                "rounded-full",
                pathname === tool.path && "font-semibold"
              )}
            >
              {tool.label}
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
