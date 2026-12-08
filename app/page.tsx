import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-bold">Fetching Data</h1>
      <Link href="/todos" className="mt-4 inline-block underline">
        Открыть Todo →
      </Link>
    </main>
  );
}
