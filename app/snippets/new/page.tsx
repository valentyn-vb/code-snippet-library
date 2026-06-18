import Link from "next/link";
import { createSnippetAction } from "@/app/actions";

export default function NewSnippet() {
  return (
    <>
      <p>
        <Link href="/snippets">← Back to snippets</Link>
      </p>
      <h1>New snippet</h1>
      <form action={createSnippetAction}>
        <p>
          <label>
            Title
            <br />
            <input type="text" name="title" required />
          </label>
        </p>
        <p>
          <label>
            Language
            <br />
            <input type="text" name="language" required />
          </label>
        </p>
        <p>
          <label>
            Description
            <br />
            <input type="text" name="description" required />
          </label>
        </p>
        <p>
          <label>
            Code
            <br />
            <textarea name="code" rows={8} required />
          </label>
        </p>
        <button type="submit">Create snippet</button>
      </form>
    </>
  );
}
