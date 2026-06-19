import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 px-6">
      <h1 className="text-4xl font-bold tracking-tight">
        Code Snippet Library
      </h1>
      <p className="text-muted-foreground">
        A small library of reusable code snippets, filterable by language.
      </p>
      <Button
        variant="brand"
        nativeButton={false}
        render={<Link href="/snippets" />}
      >
        Browse snippets →
      </Button>
    </main>
  );
}
