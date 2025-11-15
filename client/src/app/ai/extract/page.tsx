"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AiToolsNav } from "@/components/ai/AiToolsNav";

export default function ExtractPage() {
  const [text, setText] = useState("");
  const [fields, setFields] = useState(["name"]);
  const [result, setResult] = useState<any | null>(null);

  function updateField(i: number, v: string) {
    const copy = [...fields];
    copy[i] = v;
    setFields(copy);
  }

  function addField() {
    setFields([...fields, ""]);
  }

  async function handleExtract() {
    const res = await apiRequest("/ai/extract", { text, fields });
    setResult(res);
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <AiToolsNav />

      <Card>
        <CardHeader>
          <CardTitle>Extract Fields</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Enter text to extract from..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="space-y-2">
            <p className="font-medium">Fields</p>
            {fields.map((field, i) => (
              <Input
                key={i}
                value={field}
                onChange={(e) => updateField(i, e.target.value)}
              />
            ))}
            <Button variant="outline" onClick={addField}>
              + Add Field
            </Button>
          </div>

          <Button onClick={handleExtract}>Extract</Button>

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
