import React, { useState, useEffect, useCallback } from "react";
import { api } from "./services/api";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import SolutionCard from "./components/SolutionCard";
import FeatureItem from "./components/FeatureItem";
import Footer from "./components/Footer";
import LoginForm from "./features/auth/LoginForm";
import RegisterForm from "./features/auth/RegisterForm";

type RoomId = "living-room" | "bedroom" | "kitchen";
type SizeId = "small" | "medium" | "large";
type Product = {
  _id: string;
  name: string;
  image?: string;
  price: string;
  rating?: number;
  reviews?: number;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

const solutionCards = [
  {
    id: "living-room",
    title: "Living Room",
    description: "Comfort-focused automation with seamless lighting, climate, and audio control.",
  },
  {
    id: "bedroom",
    title: "Bedroom",
    description: "Quiet, energy-smart routines for deeper sleep and effortless daily reset.",
  },
  {
    id: "kitchen",
    title: "Kitchen",
    description: "Smart sensing and scheduling that keeps your space efficient and ready.",
  },
];

const featureItems = [
  {
    id: "fast",
    title: "Fast",
    description: "Instant setup and responsive controls that feel effortless.",
  },
  {
    id: "secure",
    title: "Secure",
    description: "Private-by-design protections for your home and devices.",
  },
  {
    id: "support",
    title: "Support",
    description: "Guidance when you need it, with reliable tools to help you win.",
  },
];

export default function App() {
  const [room, setRoom] = useState<RoomId>("living-room");
  const [size, setSize] = useState<SizeId>("medium");
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const limit = 6;
  const roomOptions = [
    { id: "living-room", label: "Living Room" },
    { id: "bedroom", label: "Bedroom" },
    { id: "kitchen", label: "Kitchen" },
  ];

  const sizeOptions = [
    { id: "small", label: "Small" },
    { id: "medium", label: "Medium" },
    { id: "large", label: "Large" },
  ];

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/products?page=${currentPage}&limit=${limit}`);
      setProducts(data.products || []);
      setTotalPages(data.pagination?.totalPages || 1);
    } catch (err: any) {
      setError("Failed to fetch products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <main>
        <Hero
          title="Smart Home, Smarter Living"
          description="Automate comfort, security, and everyday routines with a clean, secure smart home experience."
          ctaLabel="Explore Solutions"
          ctaHref="#solutions"
        />

        <section className="px-8 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-6 text-3xl font-bold text-center text-gray-900">Get Started Today</h2>
            <p className="mb-12 text-lg text-center text-gray-600 max-w-2xl mx-auto">Join thousands of smart homes. Sign up or log in to access personalized recommendations and exclusive deals.</p>
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 max-w-4xl mx-auto">
              <LoginForm />
              <RegisterForm />
            </div>
          </div>
        </section>

        <section id="products" className="px-8 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Products
            </h2>
            <p className="mt-3 text-zinc-300">
              Premium devices built to work together.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 min-h-[300px]">
              {loading ? (
                <div className="col-span-full flex items-center justify-center py-12">
                  <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary"></div>
                </div>
              ) : error ? (
                <p className="col-span-full text-center text-red-400 py-12">{error}</p>
              ) : products.length === 0 ? (
                <p className="col-span-full text-center text-zinc-400 py-12">No products found. Add some via admin.</p>
              ) : (
                products.map((product) => (
                  <ProductCard
                    key={product._id}
                    image={product.image || "https://images.unsplash.com/photo-1585414754513-52b6a1815e3d?w=400"}
                    name={product.name}
                    price={product.price || "$0"}
                    rating={product.rating || 4.5}
                    reviews={product.reviews || 0}
                  />
                ))
              )}
            </div>
            <div className="mt-8 flex items-center justify-center gap-1">
              <button
                onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1 || loading}
                className="px-3 py-2 text-sm font-medium rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  disabled={loading}
                  className={`px-3 py-2 text-sm font-medium rounded-lg border transition-colors ${
                    currentPage === page
                      ? "border-blue-500 bg-blue-600 text-white hover:bg-blue-500"
                      : "border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700"
                  } ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages || loading}
                className="px-3 py-2 text-sm font-medium rounded-lg border border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </section>

        <section id="solutions" className="px-8 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Solutions
            </h2>
            <p className="mt-3 text-zinc-300">
              Room-ready setups designed for real life.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {solutionCards.map((card) => (
                <SolutionCard
                  key={card.id}
                  title={card.title}
                  description={card.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="px-8 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Features
            </h2>
            <p className="mt-3 text-zinc-300">
              Everything you want from a modern smart home.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {featureItems.map((item) => (
                <FeatureItem
                  key={item.id}
                  title={item.title}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="get-started" className="px-8 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Configure Your Setup
            </h2>
            <p className="mt-3 text-zinc-300">
              Pick a room and size to tailor your smart home experience.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-[220px]">
                      <div className="text-sm font-medium text-white">
                        Room
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {roomOptions.map((opt) => {
                          const selected = room === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setRoom(opt.id as RoomId)}
                              className={[
                                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                                "border",
                                selected
                                  ? "border-blue-400 bg-blue-600 text-white hover:bg-blue-500"
                                  : "border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700",
                              ].join(" ")}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="min-w-[220px]">
                      <div className="text-sm font-medium text-white">
                        Size
                      </div>
                      <div className="mt-4 flex flex-wrap gap-3">
                        {sizeOptions.map((opt) => {
                          const selected = size === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSize(opt.id as SizeId)}
                              className={[
                                "rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                                "border",
                                selected
                                  ? "border-blue-400 bg-blue-600 text-white hover:bg-blue-500"
                                  : "border-zinc-700 bg-zinc-800 text-zinc-200 hover:bg-zinc-700",
                              ].join(" ")}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="text-sm text-zinc-300">
                      Selected:{" "}
                      <span className="text-white">
                        {roomOptions.find((o) => o.id === room)?.label}
                      </span>{" "}
                      •{" "}
                      <span className="text-white">
                        {sizeOptions.find((o) => o.id === size)?.label}
                      </span>
                    </div>

                    <a
                      href="#products"
                      className="inline-flex w-fit items-center justify-center rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-500"
                    >
                      View Matching Products
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                  <div className="text-sm font-medium text-white">
                    Preview
                  </div>
                  <div className="mt-3 text-sm leading-relaxed text-zinc-300">
                    Tailored recommendations for{" "}
                    <span className="text-white">
                      {roomOptions.find((o) => o.id === room)?.label}
                    </span>{" "}
                    with a{" "}
                    <span className="text-white">
                      {sizeOptions.find((o) => o.id === size)?.label}
                    </span>{" "}
                    footprint.
                  </div>

                  <div className="mt-6 rounded-lg border border-zinc-800 bg-zinc-950/40 p-4">
                    <div className="text-xs font-medium text-zinc-300">
                      Suggested Setup
                    </div>
                    <div className="mt-2 text-sm text-white">
                      Smart hub + climate + security.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
