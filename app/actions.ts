"use server";

import { createSnippet } from "@/lib/services/snippetsService";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { FormValues } from "./snippets/new/page";

export async function createSnippetAction(formData: FormValues) {
  await createSnippet(formData);
  revalidatePath("/snippets");
  redirect("/snippets");
}
