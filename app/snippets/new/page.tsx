"use client";
import { createSnippetAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { useForm } from "react-hook-form";

export type FormValues = {
  title: string;
  language: string;
  description: string;
  code: string;
};

export default function NewSnippet() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>();

  async function onSubmit(data: FormValues) {
    await createSnippetAction(data);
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
          <CardTitle className="text-xl">New snippet</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                {...register("title", {
                  required: "Where is title?",
                })}
              />
              {errors.title && <FieldError>{errors.title.message}</FieldError>}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="language">Language</Label>
              <Input
                id="language"
                {...register("language", {
                  required: "Where is language?",
                })}
              />
              {errors.language && (
                <FieldError>{errors.language.message}</FieldError>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                {...register("description", {
                  required: "Where is description?",
                })}
              />
              {errors.description && (
                <FieldError>{errors.description.message}</FieldError>
              )}
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="code">Code</Label>
              <Textarea
                id="code"
                rows={8}
                className="font-mono"
                {...register("code", {
                  required: "Where is code?",
                })}
              />
              {errors.code && <FieldError>{errors.code.message}</FieldError>}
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
