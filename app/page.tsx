import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Code Snippet Library</h1>
      <p>
        <Link href="/snippets">Browse snippets →</Link>
      </p>
    </main>
  );
}
