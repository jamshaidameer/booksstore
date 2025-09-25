import Link from "next/link";

export default function HomePage() {
  return (
    <section className="text-center">
      <img src="/hero-books.jpg" alt="Books Banner" className="rounded-2xl mx-auto mb-6 shadow-lg" />
      <h1 className="text-4xl font-bold mb-4">Welcome to Online Book Store</h1>
      <p className="text-lg text-gray-600 mb-6">Discover your next great read with us.</p>
      <Link
        href="/books"
        className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700"
      >
        Browse Books
      </Link>
    </section>
  );
}
