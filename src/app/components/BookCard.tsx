import Link from "next/link";

interface Book {
  id: number;
  title: string;
  price: number;
  image: string;
}

export function BookCard({ book }: { book: Book }) {
  return (
    <div className="border rounded-xl p-4 shadow hover:shadow-lg transition">
      <img src={book.image} alt={book.title} className="w-full h-48 object-cover rounded-lg mb-4" />
      <h2 className="text-xl font-bold">{book.title}</h2>
      <p className="text-gray-600 mb-2">${book.price}</p>
      <Link
        href={`/books/${book.id}`}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}
