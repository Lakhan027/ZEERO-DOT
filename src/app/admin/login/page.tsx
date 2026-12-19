import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/adminAuth";
import { LoginForm } from "./LoginForm";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = { title: { absolute: "Login | ZERO DOT Tech Admin" } };
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="card w-full max-w-sm p-7">
        <div className="mb-6 flex flex-col items-center gap-3 text-center">
          <Logo background="white" height={56} />
          <h1 className="text-2xl font-bold text-brand">Admin</h1>
          <p className="text-sm text-ink-soft">Enter your password to see your leads.</p>
        </div>
        <LoginForm />
      </div>
    </main>
  );
}
