# Admin Dashboard CRM

Frontend-only dashboard built with Next.js, React, and Bootstrap.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Demo API

The interface uses a client-side mock API in `src/lib/mock-api.ts`. There are no Next.js API routes, database connection, or server authentication. The mock API simulates:

- `POST /auth/login`
- `POST /auth/signup`
- `POST /auth/logout`
- `GET /dashboard`
- `GET /dashboard/users`
- `GET /dashboard/inquiries`
- `GET /dashboard/products`
- `POST /dashboard/product/add`
- `PUT /dashboard/product/:id`
- `DELETE /dashboard/product/:id`
- `GET /dashboard/categories`
- `POST /dashboard/category/add`
- `PUT /dashboard/category/:id`
- `DELETE /dashboard/category/:id`

Sample products, users, inquiries, and categories are included. Product and category changes and the demo session are saved in browser `localStorage`. Login accepts any valid email and a password of at least six characters; this is demo behavior, not real authentication. All dashboard data tables use TanStack Table for sorting, search, and pagination.

To connect a real backend later, replace the mock handlers in `src/lib/mock-api.ts` with HTTP requests to that API.
