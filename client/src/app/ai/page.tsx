import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AiDashboard() {
  const tools = [
    { title: "Summarize Text", path: "/ai/summarize" },
    { title: "Extract Fields", path: "/ai/extract" },
    { title: "Classify Text", path: "/ai/classify" },
    { title: "Translate Text", path: "/ai/translate" },
    { title: "Tone Rewrite", path: "/ai/tone" },
  ];

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6">AI Text Intelligence Tools</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {tools.map((tool) => (
          <Link key={tool.path} href={tool.path}>
            <Card className="cursor-pointer hover:shadow-md transition border">
              <CardHeader>
                <CardTitle>{tool.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 dark:text-gray-400">Open tool →</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
