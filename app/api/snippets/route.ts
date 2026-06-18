import { getAllSnippets, createSnippet } from "@/lib/services/snippetsService";

export async function GET() {
  const snippets = await getAllSnippets();
  return Response.json(snippets);
}

export async function POST(request: Request) {
  const { title, language, description, code } = await request.json();
  const snippet = await createSnippet({ title, language, description, code });
  return Response.json(snippet, { status: 201 });
}
