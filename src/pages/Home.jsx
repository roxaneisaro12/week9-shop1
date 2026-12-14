
import { useEffect, useState } from "react";
import {
  fetchCategories,
  fetchProducts,
  createProduct,
  deleteProduct,
} from "../api/products";
import { useProducts } from "../hooks/useProducts";
import AddProduct from "../components/AddProduct";

function getInitialURLState() {
  const params = new URLSearchParams(window.location.search);

  return {
    category: params.get("category") || "",
    page: Math.max(1, Number(params.get("page")) || 1),
  };
}

export default function Home() {
  const [initialURL] = useState(getInitialURLState);
  const [categories, setCategories] = useState([]);
  const [featured, setFeatured] = useState([]);
  const [category, setCategory] = useState(initialURL.category);
  const [page, setPage] = useState(initialURL.page);
  const [search, setSearch] = useState("");
  const [categoryLoading, setCategoryLoading] = useState(true);

  const limit = 12;

  const {
    products,
    setProducts,
    total,
    loading,
    error,
  } = useProducts({
    category,
    limit,
    skip: (page - 1) * limit,
  });

  // Load independent requests in parallel
  useEffect(() => {
    async function loadHome() {
      try {
        const [categoryData, productData] = await Promise.all([
          fetchCategories(),
          fetchProducts({ limit: 4 }),
        ]);

        setCategories(categoryData);
        setFeatured(productData.products);
      } catch (error) {
        console.error("Home loading failed:", error);
      } finally {
        setCategoryLoading(false);
      }
    }

    loadHome();
  }, []);

  // Synchronize URL with application state
  useEffect(() => {
    const url = new URL(window.location.href);

    if (category) {
      url.searchParams.set("category", category);
    } else {
      url.searchParams.delete("category");
    }

    url.searchParams.set("page", page);
    window.history.replaceState(null, "", url);
  }, [category, page]);

  // Add product
  async function handleAdd(product) {
    const newProduct = await createProduct(product);
    setProducts((previous) => [newProduct, ...previous]);
  }

  // Optimistic delete with rollback
  async function handleDelete(id) {
    const previousProducts = products;

    setProducts((previous) =>
      previous.filter((product) => product.id !== id)
    );

    try {
      await deleteProduct(id);
    } catch (error) {
      setProducts(previousProducts);
      alert("Delete failed. Product restored.");
    }
  }

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(total / limit);

  return (
    <main className="min-h-screen bg-[#F5F7F6] text-[#263735]">

      <header className="bg-[#172B32] text-white px-6 md:px-10 py-5 flex justify-between items-center">
        <h1 className="text-2xl font-bold">MiniShop</h1>
        <span className="text-sm text-gray-300">
          Week 9 Classwork
        </span>
      </header>

      <section className="bg-[#172B32] text-white px-8 md:px-12 py-16">
        <p className="text-[#65B9AD] uppercase tracking-widest text-sm mb-3">
          Welcome to MiniShop
        </p>

        <h2 className="text-3xl md:text-5xl font-bold mb-4">
          Find Your Perfect Product
        </h2>

        <p className="text-gray-300 max-w-xl">
          Explore our collection and discover products that match your needs.
        </p>
      </section>

      <section className="px-6 md:px-10 py-10">
        <h2 className="text-2xl font-bold mb-6">
          Featured Products
        </h2>

        {categoryLoading ? (
          <p>Loading featured products...</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {featured.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-[#E0E7E4] p-4"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-36 object-contain"
                />
                <h3 className="font-semibold mt-3">
                  {product.title}
                </h3>
                <p className="text-[#167D78] font-bold mt-2">
                  ${product.price}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="px-6 md:px-10 pb-14">
        <AddProduct onAdd={handleAdd} />

        <h2 className="text-2xl font-bold mb-6">
          All Products
        </h2>

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-[#DCE5E2] bg-white p-3 w-full mb-5 outline-none focus:border-[#167D78]"
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="border border-[#DCE5E2] bg-white p-3 mb-6 w-full outline-none focus:border-[#167D78]"
        >
          <option value="">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        {loading && <p>Loading products...</p>}

        {error && (
          <p className="text-red-600">{error}</p>
        )}

        {!loading && !error && (
          <>
            {filteredProducts.length === 0 ? (
              <p className="text-gray-500 py-8">
                No products found.
              </p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white border border-[#E0E7E4] p-4 flex flex-col"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="w-full h-40 object-contain"
                    />

                    <h3 className="font-semibold mt-3">
                      {product.title}
                    </h3>

                    <p className="text-[#167D78] font-bold mt-2">
                      ${product.price}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Rating: {product.rating ?? "N/A"}
                    </p>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="mt-auto border border-[#D6A5A5] text-[#A34F4F] hover:bg-[#FAEEEE] px-4 py-2 mt-4 text-sm transition-colors"
                    >
                      Delete product
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex justify-center items-center gap-5 mt-10">
              <button
                disabled={page === 1}
                onClick={() => setPage((p) => p - 1)}
                className="bg-[#172B32] hover:bg-[#29444C] text-white px-5 py-3 disabled:opacity-40"
              >
                Previous
              </button>

              <span className="text-sm font-medium">
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page >= totalPages || totalPages === 0}
                onClick={() => setPage((p) => p + 1)}
                className="bg-[#172B32] hover:bg-[#29444C] text-white px-5 py-3 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>

      <footer className="bg-[#172B32] text-gray-300 text-center py-6">
        <p>MiniShop © 2026 | React Week 9 Classwork</p>
      </footer>

    </main>
  );
}
