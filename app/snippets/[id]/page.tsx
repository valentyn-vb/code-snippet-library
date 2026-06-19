import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSnippetById } from "@/lib/services/snippetsService";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function SnippetDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const snippet = await getSnippetById(id);

  if (!snippet) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <Button
        variant="link"
        className="mb-4 px-0"
        nativeButton={false}
        render={<Link href="/snippets" />}
      >
        ← Back to snippets
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{snippet.title}</CardTitle>
          <Badge variant="secondary">{snippet.language}</Badge>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-muted-foreground">{snippet.description}</p>
          <pre className="overflow-x-auto rounded-md bg-muted p-4 font-mono text-sm">
            <code>{snippet.code}</code>
          </pre>
        </CardContent>
      </Card>
    </main>
  );
}
