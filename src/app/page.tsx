import Link from "next/link";
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white">
      <h1 className="text-5xl font-bold">TeamMind AI</h1>
      <p className="mt-4 text-lg text-zinc-400">
        AI assistant for your team
      </p>
      <Link
         href="/dashboard"
         className="mt-8 rounded-xl bg-white px-6 py-3 font-medium text-black transition hover:bg-zinc-200"
       >
         Get Started
       </Link>
    </main>
  );
}
