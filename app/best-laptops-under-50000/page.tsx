async function getProducts() {
  const res = await fetch(
    "https://smart-price-comparator.onrender.com/api/products",
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  return res.json();
}

export default async function LaptopsPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-white p-8">
      <h1 className="text-3xl font-bold mb-6">
        Best Laptops Under ₹50,000 (2026)
      </h1>

      {products.map((product: any) => (
        <div
          key={product._id}
          className="border p-6 rounded-lg shadow mb-6"
        >
          <h2 className="text-xl font-semibold">
            {product.name}
          </h2>

          <p className="text-gray-600 mb-3">
            Rating: {product.rating} ⭐ | Reviews: {product.reviews}
          </p>

          <p className="font-bold mb-3">
            ₹{product.price}
          </p>

          <a
            href="#"
            className="bg-yellow-500 text-black px-4 py-2 rounded"
          >
            Buy on Amazon
          </a>
        </div>
      ))}
    </main>
  );
}