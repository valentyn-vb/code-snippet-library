import Link from "next/link";
import { getAllSnippets } from "@/lib/services/snippetsService";

export default function SnippetsOverview() {
  const snippets = getAllSnippets();
  return (
    <>
      <h1>Snippets Overview</h1>
      <ul>
        {snippets.map((snippet) => (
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
