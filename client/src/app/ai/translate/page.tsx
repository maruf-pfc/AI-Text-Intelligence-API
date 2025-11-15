"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AiToolsNav } from "@/components/ai/AiToolsNav";

export default function TranslatePage() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("Bangla");
  const [result, setResult] = useState<string | null>(null);

  async function handleTranslate() {
    const res = await apiRequest("/ai/translate", { text, language });
    setResult(res.translated);
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <AiToolsNav />

      <Card>
        <CardHeader>
          <CardTitle>Translate Text</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Textarea
            placeholder="Enter text to translate..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <Input
            placeholder="Language (e.g., Bangla)"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          />

          <Button onClick={handleTranslate}>Translate</Button>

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
