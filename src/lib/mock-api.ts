export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  stock: number;
  createdAt: string;
  imageUrl?: string;
};

export type ProductInput = Omit<Product, "id" | "createdAt">;

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
};

export type ProductInquiry = {
  id: string;
  customerName: string;
  email: string;
  phone?: string;
  productId: string;
  productName: string;
  message: string;
  status: "new" | "in_progress" | "replied" | "closed";
  reply?: string;
  repliedAt?: string;
  createdAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string;
  status: "active" | "inactive";
  createdAt: string;
  productCount?: number;
};

export type CategoryInput = Pick<Category, "name" | "description" | "status">;

export type DashboardSummary = {
  users: number;
  products: number;
};

type MockSession = {
  name: string;
  email: string;
};

type RequestMethod = "GET" | "POST" | "PUT" | "DELETE";

const routes = {
  login: "/auth/login",
  signup: "/auth/signup",
  logout: "/auth/logout",
  dashboard: "/dashboard",
  users: "/dashboard/users",
  products: "/dashboard/products",
  addProduct: "/dashboard/product/add",
  inquiries: "/dashboard/inquiries",
  categories: "/dashboard/categories",
  addCategory: "/dashboard/category/add",
};

const productStorageKey = "admin-dashboard-products";
const userStorageKey = "admin-dashboard-users";
const inquiryStorageKey = "admin-dashboard-inquiries";
const categoryStorageKey = "admin-dashboard-categories";
const sessionStorageKey = "admin-dashboard-session";

const initialProducts: Product[] = [
  {
    id: "product-1001",
    name: "Wireless Headphones",
    category: "Audio",
    description: "Over-ear Bluetooth headphones with noise cancellation.",
    price: 89.99,
    stock: 24,
    createdAt: "2026-12-01T09:00:00.000Z",
  },
  {
    id: "product-1002",
    name: "Mechanical Keyboard",
    category: "Accessories",
    description: "Compact mechanical keyboard with tactile switches.",
    price: 119,
    stock: 12,
    createdAt: "2026-12-02T09:00:00.000Z",
  },
  {
    id: "product-1003",
    name: "USB-C Hub",
    category: "Accessories",
    description: "Multi-port hub with HDMI, USB-A, and power delivery.",
    price: 42.5,
    stock: 0,
    createdAt: "2026-12-03T09:00:00.000Z",
  },
];

const initialUsers: User[] = [
  {
    id: "user-1001",
    name: "Alex Morgan",
    email: "alex@example.com",
    role: "admin",
    createdAt: "2026-11-25T09:00:00.000Z",
  },
  {
    id: "user-1002",
    name: "Sam Taylor",
    email: "sam@example.com",
    role: "user",
    createdAt: "2026-11-27T09:00:00.000Z",
  },
  {
    id: "user-1003",
    name: "Jordan Lee",
    email: "jordan@example.com",
    role: "user",
    createdAt: "2026-11-30T09:00:00.000Z",
  },
];

const initialInquiries: ProductInquiry[] = [
  {
    id: "inquiry-1001",
    customerName: "Alice Johnson",
    email: "alice@example.com",
    phone: "555-1234",
    productId: "product-1001",
    productName: "Wireless Headphones",
    message: "I have a question about the noise cancellation feature.",
    status: "new",
    createdAt: "2026-12-01T09:00:00.000Z",
  },
  {
    id: "inquiry-1002",
    customerName: "Bob Smith",
    email: "bob@example.com",
    phone: "555-5678",
    productId: "product-1002",
    productName: "Mechanical Keyboard",
    message: "Is this keyboard compatible with my Mac?",
    status: "in_progress",
    reply: "Yes, it is compatible with macOS.",
    repliedAt: "2026-12-02T10:00:00.000Z",
    createdAt: "2026-12-02T09:00:00.000Z",
  },
];

const initialCategories: Category[] = [
  {
    id: "category-1001",
    name: "Audio",
    slug: "audio",
    description: "Audio products and accessories.",
    status: "active",
    createdAt: "2026-11-25T09:00:00.000Z",
  },
  {
    id: "category-1002",
    name: "Accessories",
    slug: "accessories",
    description: "Everyday accessories for your devices.",
    status: "active",
    createdAt: "2026-11-26T09:00:00.000Z",
  },
];

function isProduct(value: unknown): value is Product {
  if (typeof value !== "object" || value === null) return false;
  const product = value as Record<string, unknown>;

  return (
    typeof product.id === "string" &&
    typeof product.name === "string" &&
    typeof product.category === "string" &&
    typeof product.description === "string" &&
    typeof product.price === "number" &&
    typeof product.stock === "number" &&
    typeof product.createdAt === "string"
  );
}

function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const user = value as Record<string, unknown>;

  return (
    typeof user.id === "string" &&
    typeof user.name === "string" &&
    typeof user.email === "string" &&
    typeof user.role === "string" &&
    typeof user.createdAt === "string"
  );
}

function isInquiry(value: unknown): value is ProductInquiry {
  if (typeof value !== "object" || value === null) return false;
  const inquiry = value as Record<string, unknown>;

  return (
    typeof inquiry.id === "string" &&
    typeof inquiry.customerName === "string" &&
    typeof inquiry.email === "string" &&
    typeof inquiry.productId === "string" &&
    typeof inquiry.productName === "string" &&
    typeof inquiry.message === "string" &&
    (inquiry.status === "new" ||
      inquiry.status === "in_progress" ||
      inquiry.status === "replied" ||
      inquiry.status === "closed") &&
    typeof inquiry.createdAt === "string"
  );
}

function isCategory(value: unknown): value is Category {
  if (typeof value !== "object" || value === null) return false;
  const category = value as Record<string, unknown>;

  return (
    typeof category.id === "string" &&
    typeof category.name === "string" &&
    typeof category.slug === "string" &&
    typeof category.description === "string" &&
    (category.status === "active" || category.status === "inactive") &&
    typeof category.createdAt === "string"
  );
}

function readProducts() {
  const stored = window.localStorage.getItem(productStorageKey);
  if (stored === null) {
    window.localStorage.setItem(productStorageKey, JSON.stringify(initialProducts));
    return initialProducts.map((product) => ({ ...product }));
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error("Saved product data is invalid. Clear this site's browser storage to reset the demo.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isProduct)) {
    throw new Error("Saved product data is invalid. Clear this site's browser storage to reset the demo.");
  }
  return parsed;
}

function readUsers() {
  const stored = window.localStorage.getItem(userStorageKey);
  if (stored === null) {
    window.localStorage.setItem(userStorageKey, JSON.stringify(initialUsers));
    return initialUsers.map((user) => ({ ...user }));
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error("Saved user data is invalid. Clear this site's browser storage to reset the demo.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isUser)) {
    throw new Error("Saved user data is invalid. Clear this site's browser storage to reset the demo.");
  }
  return parsed;
}

function readInquiries() {
  const stored = window.localStorage.getItem(inquiryStorageKey);
  if (stored === null) {
    window.localStorage.setItem(inquiryStorageKey, JSON.stringify(initialInquiries));
    return initialInquiries.map((inquiry) => ({ ...inquiry }));
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error("Saved inquiry data is invalid. Clear this site's browser storage to reset the demo.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isInquiry)) {
    throw new Error("Saved inquiry data is invalid. Clear this site's browser storage to reset the demo.");
  }
  return parsed;
}

function readCategories() {
  const stored = window.localStorage.getItem(categoryStorageKey);
  if (stored === null) {
    window.localStorage.setItem(categoryStorageKey, JSON.stringify(initialCategories));
    return initialCategories.map((category) => ({ ...category }));
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error("Saved category data is invalid. Clear this site's browser storage to reset the demo.");
  }

  if (!Array.isArray(parsed) || !parsed.every(isCategory)) {
    throw new Error("Saved category data is invalid. Clear this site's browser storage to reset the demo.");
  }
  return parsed;
}

function saveProducts(products: Product[]) {
  window.localStorage.setItem(productStorageKey, JSON.stringify(products));
}

function saveUsers(users: User[]) {
  window.localStorage.setItem(userStorageKey, JSON.stringify(users));
}

function saveCategories(categories: Category[]) {
  window.localStorage.setItem(categoryStorageKey, JSON.stringify(categories));
}

function asObject(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null) {
    throw new Error("Invalid request data.");
  }
  return value as Record<string, unknown>;
}

function toProductInput(value: unknown): ProductInput {
  const input = asObject(value);
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const category =
    typeof input.category === "string" && input.category.trim()
      ? input.category.trim()
      : "Uncategorized";
  const description =
    typeof input.description === "string" ? input.description.trim() : "";
  const price = input.price;
  const stock = input.stock;

  if (
    !name ||
    name.length > 120 ||
    category.length > 80 ||
    description.length > 500 ||
    typeof price !== "number" ||
    !Number.isFinite(price) ||
    price < 0 ||
    typeof stock !== "number" ||
    !Number.isInteger(stock) ||
    stock < 0
  ) {
    throw new Error("Enter a product name, non-negative price, and whole-number stock.");
  }

  return { name, category, description, price, stock };
}

function toCategoryInput(value: unknown): CategoryInput {
  const input = asObject(value);
  const name = typeof input.name === "string" ? input.name.trim() : "";
  const description =
    typeof input.description === "string" ? input.description.trim() : "";
  const status = input.status;

  if (
    !name ||
    name.length > 80 ||
    description.length > 500 ||
    (status !== "active" && status !== "inactive")
  ) {
    throw new Error("Enter a category name and choose a valid status.");
  }

  return { name, description, status };
}

function toCategorySlug(name: string) {
  const slug = name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  if (!slug) throw new Error("Category name must contain a letter or number.");
  return slug;
}

async function mockApiRequest<T>(
  path: string,
  method: RequestMethod = "GET",
  body?: unknown,
): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, 120));
  let result: unknown;

  if (path === routes.login && method === "POST") {
    const input = asObject(body);
    const email = typeof input.email === "string" ? input.email.trim() : "";
    const password = typeof input.password === "string" ? input.password : "";
    if (!email || !email.includes("@") || password.length < 6) {
      throw new Error("Enter a valid email and a password with at least 6 characters.");
    }

    const session = { name: email.split("@")[0], email };
    window.localStorage.setItem(sessionStorageKey, JSON.stringify(session));
    result = session;
  } else if (path === routes.signup && method === "POST") {
    const input = asObject(body);
    const name = typeof input.name === "string" ? input.name.trim() : "";
    const email = typeof input.email === "string" ? input.email.trim() : "";
    const password = typeof input.password === "string" ? input.password : "";
    if (!name || !email.includes("@") || password.length < 6) {
      throw new Error("Enter a name, valid email, and a password with at least 6 characters.");
    }

    const users = readUsers();
    if (users.some((user) => user.email.toLowerCase() === email.toLowerCase())) {
      throw new Error("An account with this email already exists.");
    }

    saveUsers([
      {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name,
        email,
        role: "user",
        createdAt: new Date().toISOString(),
      },
      ...users,
    ]);

    const session = { name, email };
    window.localStorage.setItem(sessionStorageKey, JSON.stringify(session));
    result = session;
  } else if (path === routes.logout && method === "POST") {
    window.localStorage.removeItem(sessionStorageKey);
    result = { message: "Logged out." };
  } else if (path === routes.dashboard && method === "GET") {
    result = {
      users: readUsers().length,
      products: readProducts().length,
    } satisfies DashboardSummary;
  } else if (path === routes.users && method === "GET") {
    result = readUsers();
  } else if (path === routes.inquiries && method === "GET") {
    result = readInquiries();
  } else if (path === routes.categories && method === "GET") {
    const products = readProducts();
    result = readCategories().map((category) => ({
      ...category,
      productCount: products.filter(
        (product) => product.category.toLowerCase() === category.name.toLowerCase(),
      ).length,
    }));
  } else if (path === routes.addCategory && method === "POST") {
    const input = toCategoryInput(body);
    const categories = readCategories();
    const slug = toCategorySlug(input.name);
    if (categories.some((category) => category.slug === slug)) {
      throw new Error("A category with this name already exists.");
    }

    const category: Category = {
      ...input,
      id: `category-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      slug,
      createdAt: new Date().toISOString(),
    };
    saveCategories([category, ...categories]);
    result = category;
  } else if (path === routes.products && method === "GET") {
    result = readProducts();
  } else if (path === routes.addProduct && method === "POST") {
    const products = readProducts();
    const product: Product = {
      ...toProductInput(body),
      id: `product-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
    };
    saveProducts([product, ...products]);
    result = product;
  } else {
    const categoryRoute = path.match(/^\/dashboard\/category\/([^/]+)$/);
    if (categoryRoute) {
      const categoryId = decodeURIComponent(categoryRoute[1]);
      const categories = readCategories();
      const categoryIndex = categories.findIndex((item) => item.id === categoryId);
      if (categoryIndex === -1) throw new Error("Category not found.");

      if (method === "PUT") {
        const input = toCategoryInput(body);
        const slug = toCategorySlug(input.name);
        if (
          categories.some(
            (item) => item.id !== categoryId && item.slug === slug,
          )
        ) {
          throw new Error("A category with this name already exists.");
        }

        const updatedCategory = { ...categories[categoryIndex], ...input, slug };
        categories[categoryIndex] = updatedCategory;
        saveCategories(categories);
        result = updatedCategory;
      } else if (method === "DELETE") {
        saveCategories(categories.filter((item) => item.id !== categoryId));
        result = { message: "Category deleted." };
      } else {
        throw new Error(`No mock API route for ${method} ${path}.`);
      }
    } else {
      const productRoute = path.match(/^\/dashboard\/product\/([^/]+)$/);
      if (!productRoute) {
        throw new Error(`No mock API route for ${method} ${path}.`);
      }

      const productId = decodeURIComponent(productRoute[1]);
      const products = readProducts();
      const productIndex = products.findIndex((product) => product.id === productId);
      if (productIndex === -1) throw new Error("Product not found.");

      if (method === "PUT") {
        const updatedProduct = {
          ...products[productIndex],
          ...toProductInput(body),
        };
        products[productIndex] = updatedProduct;
        saveProducts(products);
        result = updatedProduct;
      } else if (method === "DELETE") {
        saveProducts(products.filter((product) => product.id !== productId));
        result = { message: "Product deleted." };
      } else {
        throw new Error(`No mock API route for ${method} ${path}.`);
      }
    }
  }

  return result as T;
}

export function login(input: { email: string; password: string }) {
  return mockApiRequest<MockSession>(routes.login, "POST", input);
}

export function signup(input: { name: string; email: string; password: string }) {
  return mockApiRequest<MockSession>(routes.signup, "POST", input);
}

export function logout() {
  return mockApiRequest<{ message: string }>(routes.logout, "POST");
}

export function getDashboardSummary() {
  return mockApiRequest<DashboardSummary>(routes.dashboard);
}

export function getUsers() {
  return mockApiRequest<User[]>(routes.users);
}

export function getInquiries() {
  return mockApiRequest<ProductInquiry[]>(routes.inquiries);
}

export function getCategories() {
  return mockApiRequest<Category[]>(routes.categories);
}

export function createCategory(input: CategoryInput) {
  return mockApiRequest<Category>(routes.addCategory, "POST", input);
}

export function updateCategory(id: string, input: CategoryInput) {
  return mockApiRequest<Category>(
    `/dashboard/category/${encodeURIComponent(id)}`,
    "PUT",
    input,
  );
}

export function deleteCategory(id: string) {
  return mockApiRequest<{ message: string }>(
    `/dashboard/category/${encodeURIComponent(id)}`,
    "DELETE",
  );
}

export function getProducts() {
  return mockApiRequest<Product[]>(routes.products);
}

export function createProduct(input: ProductInput) {
  return mockApiRequest<Product>(routes.addProduct, "POST", input);
}

export function updateProduct(id: string, input: ProductInput) {
  return mockApiRequest<Product>(
    `/dashboard/product/${encodeURIComponent(id)}`,
    "PUT",
    input,
  );
}

export function deleteProduct(id: string) {
  return mockApiRequest<{ message: string }>(
    `/dashboard/product/${encodeURIComponent(id)}`,
    "DELETE",
  );
}
