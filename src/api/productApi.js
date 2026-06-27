const BASE_URL = "https://dummyjson.com";

const PRODUCT_FIELDS =
  "id,title,price,rating,thumbnail,category,stock,description,brand,discountPercentage";

const PRODUCTS_URL = `${BASE_URL}/products?limit=100&select=${PRODUCT_FIELDS}`;

const APP_CATEGORIES = [
  {
    slug: "electronics",
    name: "Electronics",
    icon: "💻",
    apiSlugs: ["smartphones", "laptops", "tablets", "mobile-accessories"],
  },
  {
    slug: "clothing",
    name: "Clothing",
    icon: "👕",
    apiSlugs: [
      "mens-shirts",
      "womens-dresses",
      "tops",
      "mens-shoes",
      "womens-shoes",
    ],
  },
  {
    slug: "furniture",
    name: "Furniture",
    icon: "🪑",
    apiSlugs: ["furniture"],
  },
  {
    slug: "home",
    name: "Home",
    icon: "🏠",
    apiSlugs: ["home-decoration", "kitchen-accessories"],
  },
  {
    slug: "sports",
    name: "Sports",
    icon: "🏀",
    apiSlugs: ["sports-accessories"],
  },
  {
    slug: "accessories",
    name: "Accessories",
    icon: "⌚",
    apiSlugs: [
      "mens-watches",
      "womens-watches",
      "womens-bags",
      "womens-jewellery",
      "sunglasses",
    ],
  },
];

const fetchJson = async (url, signal) => {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("Unable to load products. Please try again.");
  }

  return response.json();
};

export const fetchProductsApi = async (signal) => {
  const data = await fetchJson(PRODUCTS_URL, signal);
  return data.products ?? [];
};

export const fetchCategoriesApi = async () => {
  return APP_CATEGORIES.map(({ slug, name, icon }) => ({ slug, name, icon }));
};

export const fetchProductsByCategoryApi = async (categorySlug, signal) => {
  const categoryGroup = APP_CATEGORIES.find(
    (category) => category.slug === categorySlug
  );

  if (!categoryGroup) {
    return [];
  }

  const requests = categoryGroup.apiSlugs.map((apiSlug) => {
    return fetchJson(
      `${BASE_URL}/products/category/${apiSlug}?select=${PRODUCT_FIELDS}`,
      signal
    );
  });

  const results = await Promise.all(requests);

  return results.flatMap((data) => data.products ?? []);
};

export const fetchProductByIdApi = async (productId, signal) => {
  return fetchJson(`${BASE_URL}/products/${productId}`, signal);
};
