"use client";

export default function Error({ error, reset }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
      <div className="text-center space-y-4 p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md shadow-lg">
        <h1 className="text-5xl font-bold text-red-400">Something went wrong</h1>

        <p className="text-gray-400 text-sm max-w-sm">
          An unexpected error occurred. Please try again.
        </p>

        <button
          onClick={() => reset()}
          className="mt-4 px-5 py-2 rounded-lg bg-red-500/80 hover:bg-red-500 transition"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}