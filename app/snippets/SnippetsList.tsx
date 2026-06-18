"use client";

import { useState } from "react";
import Link from "next/link";
import type { Snippet } from "@/lib/services/snippetsService";

export default function SnippetsList({ snippets }: { snippets: Snippet[] }) {
  const [language, setLanguage] = useState("All");

  const languages = Array.from(new Set(snippets.map((snippet) => snippet.language))).sort();

  const visibleSnippets =
    language === "All"
      ? snippets
      : snippets.filter((snippet) => snippet.language === language);

  return (
    <>
      <label>
        Filter by language:{" "}
        <select value={language} onChange={(event) => setLanguage(event.target.value)}>
          <option value="All">All</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </label>

      <ul>
        {visibleSnippets.map((snippet) => (
          <li key={snippet.id}>
            <h3>
              <Link href={`/snippets/${snippet.id}`}>{snippet.title}</Link>
            </h3>
            <p>{snippet.description}</p>
            <pre>
              <code>{snippet.code}</code>
            </pre>
          </li>
        ))}
      </ul>
    </>
  );
}
