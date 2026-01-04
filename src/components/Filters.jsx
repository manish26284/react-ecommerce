function Filters({
  search,
  setSearch,
  category,
  setCategory,
  sort,
  setSort,
  categories,
  clearFilters
}) {
  return (
    <div className="filters">
      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Category Filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Sort */}
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Sort by Price</option>
        <option value="low-high">Low → High</option>
        <option value="high-low">High → Low</option>
      </select>

      {/* Clear */}
      <button onClick={clearFilters}>
        Clear All
      </button>
    </div>
  );
}

export default Filters;
