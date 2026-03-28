import Link from "next/link";

export default function Home() {
  return (
    <main className="h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">
          LMS Learning Platform
        </h1>

        <Link
          href="/dashboard"
          className="bg-blue-500 text-white px-6 py-3 rounded-lg"
        >
          Go to Dashboard
        </Link>
      </div>
    </main>
  );
}