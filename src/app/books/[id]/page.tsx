interface BookProps {
  params: { id: string };
}

export default function BookDetail({ params }: BookProps) {
  const { id } = params;
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Book Detail - {id}</h1>
      <p className="text-gray-600">Here you can show full description of the book.</p>
    </div>
  );
}
