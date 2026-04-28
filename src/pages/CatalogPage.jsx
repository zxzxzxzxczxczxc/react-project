import { useMemo, useState } from "react";
import { useProducts } from "../hooks/useProducts";
import Loader from "../components/ui/Loader";
import Message from "../components/ui/Message";
import ProductCard from "../components/product/ProductCard";
import ProductFilters from "../components/product/ProductFilters";
import styles from "./CatalogPage.module.css";

function CatalogPage() {
  const { products, loading, error } = useProducts();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("title-asc");

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== "all") {
      result = result.filter((product) => product.category === category);
    }

    switch (sort) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      default:
        return [...result].sort((a, b) => a.title.localeCompare(b.title));
    }
  }, [products, search, category, sort]);

  return (
    <section>
      <h1 className="page-title">Каталог товаров</h1>
      <p className="page-lead">
        Выберите категорию, отсортируйте список и перейдите в карточку товара.
      </p>

      <ProductFilters
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
        sort={sort}
        onSort={setSort}
        categories={categories}
      />

      {loading && <Loader text="Загружаем товары..." />}
      {error && <Message type="error">{error}</Message>}

      {!loading && !error && (
        <div className={styles.grid}>
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default CatalogPage;
