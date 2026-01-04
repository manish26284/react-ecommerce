import { useEffect, useState } from "react";
import ProductList from "../components/ProductList";
import Filters from "../components/Filters";

function Home() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products.slice(0, 20));
      });
  }, []);

  // Extract unique categories
  const categories = [...new Set(products.map(p => p.category))];

  // Apply search + filter + sort together
  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category ? product.category === category : true
    )
    .sort((a, b) => {
      if (sort === "low-high") return a.price - b.price;
      if (sort === "high-low") return b.price - a.price;
      return 0;
    });

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setSort("");
  };

  return (
    <div>
      <h1>Products</h1>

      <Filters
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        sort={sort}
        setSort={setSort}
        categories={categories}
        clearFilters={clearFilters}
      />

      <ProductList products={filteredProducts} />
    </div>
  );
}

export default Home;
