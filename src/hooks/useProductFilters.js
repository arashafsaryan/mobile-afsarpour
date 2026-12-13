"use client";

import { useMemo, useState } from "react";

/** Client-side catalog filtering: search, category, brand, sort. */
export function useProductFilters(
  products,
  initialCategory = "all",
  initialQuery = "",
) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState("all");
  const [sort, setSort] = useState("featured");
  const [onlyAvailable, setOnlyAvailable] = useState(false);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    let list = [...products];

    if (category !== "all") {
      list = list.filter((item) => item.category === category);
    }

    if (brand !== "all") {
      list = list.filter((item) => item.brand === brand);
    }

    if (onlyAvailable) {
      list = list.filter((item) => item.inStock);
    }

    if (term) {
      list = list.filter((item) =>
        `${item.name} ${item.nameLatin} ${item.tagline}`
          .toLowerCase()
          .includes(term),
      );
    }

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;

      default:
        list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [products, query, category, brand, sort, onlyAvailable]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setBrand("all");
    setSort("featured");
    setOnlyAvailable(false);
  };

  return {
    query,
    setQuery,
    category,
    setCategory,
    brand,
    setBrand,
    sort,
    setSort,
    onlyAvailable,
    setOnlyAvailable,
    filtered,
    reset,
  };
}
