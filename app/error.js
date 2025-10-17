"use client";

export default function Error({ error, reset }) {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-4">Something went wrong!</h1>
      <p className="mb-4">{error?.message}</p>
      <button
        onClick={() => reset?.()}
        className="px-6 py-3 bg-[#FF6B00] text-black font-semibold rounded-lg hover:bg-[#FFD166] transition"
      >
        Try Again
      </button>
    </div>
  );
}
