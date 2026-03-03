export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        Best Tech for Students 🇮🇳
      </h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">
            Best Laptops Under ₹50,000
          </h2>
          <p className="text-gray-600 mb-4">
            Perfect for coding, college & daily tasks.
          </p>
          <a
            href="/best-laptops-under-50000"
            className="bg-black text-white px-4 py-2 rounded"
          >
            View Guide
          </a>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">
            Best Headphones for Coding
          </h2>
          <p className="text-gray-600 mb-4">
            Noise cancellation & focus boosters.
          </p>
          <a
            href="/best-headphones"
            className="bg-black text-white px-4 py-2 rounded"
          >
            View Guide
          </a>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold mb-2">
            Best Tablets for Notes
          </h2>
          <p className="text-gray-600 mb-4">
            Ideal for UPSC & B.Tech students.
          </p>
          <a
            href="/best-tablets"
            className="bg-black text-white px-4 py-2 rounded"
          >
            View Guide
          </a>
        </div>
      </div>
    </main>
  );
}