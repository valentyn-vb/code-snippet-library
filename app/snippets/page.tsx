import { getAllSnippets } from "@/lib/services/snippetsService";

export default function SnippetsOverview() {
  const snippets = getAllSnippets();
  <>
    <h1>SnippetsOverview</h1>;
    <ul>
      {snippets.map((snippet) => (
        <li key={snippet.id}>
          <h2>{snippet.title}</h2>
          <p>{snippet.description}</p>
          <pre>{snippet.code}</pre>
        </li>
      ))}
    </ul>
  </>;
}
