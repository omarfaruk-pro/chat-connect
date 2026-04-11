import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-125 flex items-center justify-center  text-white">
      <div className="text-center space-y-4 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
        <h1 className="text-6xl font-bold text-white/80">404</h1>
        <h2 className="text-xl font-semibold">Page Not Found</h2>
        <p className="text-gray-400 text-sm">
          The page you are looking for does not exist.
        </p>

        <Link
          href="/"
          className="inline-block mt-4 px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}