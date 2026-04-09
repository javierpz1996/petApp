import { LoginForm } from "@/components/features/auth/login-form";

export const metadata = {
  title: "Acceso · PetApp",
};

type Props = {
  searchParams: Promise<{ next?: string }>;
};

function safeNext(next: string | undefined) {
  if (!next || typeof next !== "string") return undefined;
  if (!next.startsWith("/") || next.startsWith("//")) return undefined;
  return next;
}

export default async function LoginPage({ searchParams }: Props) {
  const { next } = await searchParams;
  return <LoginForm redirectTo={safeNext(next)} />;
}
