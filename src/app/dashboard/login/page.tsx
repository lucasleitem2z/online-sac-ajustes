import { redirect } from "next/navigation";
import { LOGIN_PATH } from "@/lib/auth-routes";

type Props = {
  searchParams: Promise<{ returnTo?: string }>;
};

export default async function LegacyDashboardLoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const returnTo = params.returnTo?.trim();
  const target = returnTo
    ? `${LOGIN_PATH}?returnTo=${encodeURIComponent(returnTo)}`
    : LOGIN_PATH;
  redirect(target);
}
