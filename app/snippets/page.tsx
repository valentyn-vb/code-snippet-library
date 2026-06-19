import { Button } from "@/components/ui/button";
import { getAllSnippets } from "@/lib/services/snippetsService";
import Link from "next/link";
import SnippetsList from "./SnippetsList";

export default async function SnippetsOverview() {
  const snippets = await getAllSnippets();
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-semibold tracking-tight">Snippets</h1>
        <Button
          variant="brand"
          nativeButton={false}
          render={<Link href="/snippets/new" />}
        >
          + New snippet
        </Button>
      </div>
      <SnippetsList snippets={snippets} />
    </main>
  );
}
