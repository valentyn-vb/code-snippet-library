"use client";

import { useState } from "react";
import Link from "next/link";
import type { Snippet } from "@/lib/services/snippetsService";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export default function SnippetsList({ snippets }: { snippets: Snippet[] }) {
  const [language, setLanguage] = useState("All");

  const languages = Array.from(
    new Set(snippets.map((snippet) => snippet.language))
  ).sort();

  const visibleSnippets =
    language === "All"
      ? snippets
      : snippets.filter((snippet) => snippet.language === language);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-2">
        <Label htmlFor="language-filter">Filter by language</Label>
        <Select
          value={language}
          onValueChange={(value) => setLanguage((value as string) ?? "All")}
        >
          <SelectTrigger id="language-filter" className="w-44">
            <SelectValue placeholder="All" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All</SelectItem>
            {languages.map((lang) => (
              <SelectItem key={lang} value={lang}>
                {lang}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {visibleSnippets.map((snippet) => (
          <li key={snippet.id}>
            <Card className="h-full">
              <CardHeader>
                <CardTitle>
                  <Link
                    href={`/snippets/${snippet.id}`}
                    className="hover:underline"
                  >
                    {snippet.title}
                  </Link>
                </CardTitle>
                <Badge variant="secondary">{snippet.language}</Badge>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p className="text-muted-foreground">{snippet.description}</p>
                <pre className="overflow-x-auto rounded-md bg-muted p-3 font-mono text-xs">
                  <code>{snippet.code}</code>
                </pre>
              </CardContent>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
