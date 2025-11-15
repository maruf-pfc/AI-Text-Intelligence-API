"use client";

import { useState } from "react";
import { apiRequest } from "@/lib/api";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { AiToolsNav } from "@/components/ai/AiToolsNav";

export default function TonePage() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState("professional");
  const [result, setResult] = useState<string | null>(null);

  async function handleRewrite() {
    const res = await apiRequest("/ai/tone", { text, tone });
    setResult(res.rewritten);
  }

  return (
    <div className="max-w-3xl mx-auto py-10">
      <AiToolsNav />

      <Card>
        <CardHeader>
          <CardTitle>Rewrite Tone</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Textarea
            placeholder="Enter text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <Select onValueChange={setTone} defaultValue={tone}>
            <SelectTrigger className="w-full">Tone: {tone}</SelectTrigger>
            <SelectContent>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="friendly">Friendly</SelectItem>
              <SelectItem value="casual">Casual</SelectItem>
              <SelectItem value="aggressive">Aggressive</SelectItem>
              <SelectItem value="motivational">Motivational</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="short_form">Short Form</SelectItem>
              <SelectItem value="long_form">Long Form</SelectItem>
            </SelectContent>
          </Select>

          <Button onClick={handleRewrite}>Rewrite</Button>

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
