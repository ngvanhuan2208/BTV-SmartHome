import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import ProductCard from "../components/ProductCard";

const ProductsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const limit = 6;

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get(`/products?page=${currentPage}&limit=${limit}`);
      setProducts(data.products || []);
      setTotalPages(data.pagination.totalPages || 1);
    } catch (err) {
      setError("Failed to fetch products");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [currentPage]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  return (
    <main className="px-8 py-20">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-3xl font-semibold tracking-tight text-white mb-3">
          Products
        </h1>
        <p className="text-zinc-300 mb-10">
          Premium devices built to work together.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 min-h-[300px]">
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
    </main>
  );
};

export default ProductsPage;

