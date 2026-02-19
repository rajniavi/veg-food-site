export default function Home() {
  const vegetables = [
    {
      name: "Green Capsicum",
      price: "₹40 / kg",
      img: "/vegetable/green-capsicum.jpg",
    },
    {
      name: "Red Capsicum",
      price: "₹60 / kg",
      img: "/vegetable/red-capsicum.jpg",
    },
    {
      name: "Yellow Capsicum",
      price: "₹70 / kg",
      img: "/vegetable/yellow-capsicum.jpg",
    },
    {
      name: "Tomato",
      price: "₹30 / kg",
      img: "/vegetable/tomato.jpg",
    },
    {
      name: "Desi Cucumber",
      price: "₹25 / kg",
      img: "/vegetable/cucumber.jpg",
    },
    {
      name: "Marigold",
      price: "₹20 / piece",
      img: "/vegetable/marigold-flower.jpg",
    },
  ];

  return (
    <main className="min-h-screen bg-green-50 p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-green-800 text-center">
        Fresh Vegetables by <span className="text-green-600">FRESH</span>
      </h1>
      <p className="text-center text-green-600 mt-2">
        Farm fresh vegetables delivered daily
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        {vegetables.map((veg, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow p-4 text-center"
          >
            {/* FULL IMAGE (no cut) */}
            <img
              src={veg.img}
              alt={veg.name}
              className="w-full h-40 object-contain rounded-lg bg-gray-50"
            />

            <h2 className="text-lg font-semibold mt-3">{veg.name}</h2>
            <p className="text-green-700 font-medium">{veg.price}</p>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href="https://wa.me/919425051355"
                target="_blank"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
              >
                Order on WhatsApp
              </a>

              <a
                href="tel:9425051355"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                📞 Call: 9425051355
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-500 mt-12">
        © 2026 Fresh Veg Store
      </footer>
    </main>
  );
}
