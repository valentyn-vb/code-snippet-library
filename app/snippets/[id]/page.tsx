import Link from "next/link";
import { notFound } from "next/navigation";
import { getSnippetById } from "@/lib/services/snippetsService";

export default async function SnippetDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const snippet = getSnippetById(id);

  if (!snippet) {
    notFound();
  }

  return (
    <>
      <p>
        <Link href="/snippets">← Back to snippets</Link>
      </p>
      <h1>{snippet.title}</h1>
      <p>
        <strong>Language:</strong> {snippet.language}
      </p>
      <p>{snippet.description}</p>
      <pre>
        <code>{snippet.code}</code>
      </pre>
    </>
  );
}
