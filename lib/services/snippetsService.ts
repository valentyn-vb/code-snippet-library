import { sql } from "@/lib/db";

export type Snippet = {
  id: number;
  title: string;
  language: string;
  description: string;
  code: string;
};

export type NewSnippet = Omit<Snippet, "id">;

export async function getAllSnippets(): Promise<Snippet[]> {
  return sql<Snippet[]>`
    SELECT id, title, language, description, code
    FROM snippets
    ORDER BY id
  `;
}

export async function getSnippetById(id: string): Promise<Snippet | null> {
  const [snippet] = await sql<Snippet[]>`
    SELECT id, title, language, description, code
    FROM snippets
    WHERE id = ${id}
  `;
  return snippet ?? null;
}

export async function createSnippet({
  title,
  language,
  description,
  code,
}: NewSnippet): Promise<Snippet> {
  const [snippet] = await sql<Snippet[]>`
    INSERT INTO snippets (title, language, description, code)
    VALUES (${title}, ${language}, ${description}, ${code})
    RETURNING id, title, language, description, code
  `;
  return snippet;
}
