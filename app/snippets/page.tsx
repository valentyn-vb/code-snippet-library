import Link from "next/link";
import { getAllSnippets } from "@/lib/services/snippetsService";
import SnippetsList from "./SnippetsList";

export default async function SnippetsOverview() {
  const snippets = await getAllSnippets();
  return (
    <>
      <h1>Snippets Overview</h1>
      <p>
        <Link href="/snippets/new">+ New snippet</Link>
      </p>
      <SnippetsList snippets={snippets} />
    </>
  );
}
