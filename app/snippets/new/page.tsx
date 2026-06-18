import Link from "next/link";
import { createSnippetAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function NewSnippet() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-10">
      <Button variant="link" className="mb-4 px-0" render={<Link href="/snippets" />}>
        ← Back to snippets
      </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">New snippet</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createSnippetAction} className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="language">Language</Label>
              <Input id="language" name="language" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="code">Code</Label>
              <Textarea id="code" name="code" rows={8} className="font-mono" required />
            </div>
            <Button type="submit" variant="brand" className="self-start">
              Create snippet
            </Button>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
