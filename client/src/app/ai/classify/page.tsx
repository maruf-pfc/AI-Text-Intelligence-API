"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AiToolsNav } from "@/components/ai/AiToolsNav";

export default function ClassifyPage() {
  const [text, setText] = useState("");
  const [labels, setLabels] = useState(["positive", "negative"]);
  const [result, setResult] = useState<any | null>(null);

  function updateLabel(i: number, v: string) {
    const copy = [...labels];
    copy[i] = v;
    setLabels(copy);
  }

  function addLabel() {
    setLabels([...labels, ""]);
  }

  async function handleSubmit() {
    const res = await apiRequest("/ai/classify", { text, labels });
    setResult(res);
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <AiToolsNav />

      <Card>
        <CardHeader>
          <CardTitle>Classify Text</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Enter text to classify..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="space-y-2">
            <p className="font-medium">Labels</p>
            {labels.map((label, i) => (
              <Input
                key={i}
                value={label}
                onChange={(e) => updateLabel(i, e.target.value)}
              />
            ))}
            <Button variant="outline" onClick={addLabel}>
              + Add Label
            </Button>
          </div>

          <Button onClick={handleSubmit}>Classify</Button>

          {result && (
            <pre className="p-4 bg-gray-50 dark:bg-gray-900 rounded border">
              {JSON.stringify(result, null, 2)}
            </pre>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
