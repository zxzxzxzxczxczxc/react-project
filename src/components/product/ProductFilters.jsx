import styles from "./ProductFilters.module.css";

function ProductFilters({
  search,
  onSearch,
  category,
  onCategory,
  sort,
  onSort,
  categories
}) {
  return (
    <section className={styles.filters} aria-label="Фильтры товаров">
      <input
        type="search"
        placeholder="Поиск товаров"
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />
      <select value={category} onChange={(event) => onCategory(event.target.value)}>
        <option value="all">Все категории</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>
      <select value={sort} onChange={(event) => onSort(event.target.value)}>
        <option value="title-asc">Сортировка: название А-Я</option>
        <option value="price-asc">Сортировка: цена по возрастанию</option>
        <option value="price-desc">Сортировка: цена по убыванию</option>
      </select>
    </section>
  );
}

export default ProductFilters;
