"use server";

import { revalidatePath } from "next/cache";

export const RefreshGithubRepos = async () => {
  revalidatePath("/");
};
