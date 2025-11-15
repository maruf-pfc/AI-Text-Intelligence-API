"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { AiToolsNav } from "@/components/ai/AiToolsNav";

export default function SummarizePage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit() {
    setLoading(true);
    try {
      const res = await apiRequest("/ai/summarize", { text });
      setResult(res.summary);
    } catch (err: any) {
      alert(err.message);
    }
    setLoading(false);
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <AiToolsNav />

      <Card>
        <CardHeader>
          <CardTitle>Summarize Text</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Paste text here..."
            className="min-h-[180px]"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <Button onClick={handleSubmit} disabled={loading}>
            {loading ? "Summarizing..." : "Summarize"}
          </Button>

          {result && (
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded border">
              {result}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
