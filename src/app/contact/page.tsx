export default function ContactPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>
      <form className="space-y-4 max-w-md">
        <input type="text" placeholder="Your Name" className="w-full border rounded-xl p-2" />
        <input type="email" placeholder="Your Email" className="w-full border rounded-xl p-2" />
        <textarea placeholder="Message" className="w-full border rounded-xl p-2"></textarea>
        <button className="px-6 py-2 bg-blue-600 text-white rounded-xl">Send</button>
      </form>
    </div>
  );
}
