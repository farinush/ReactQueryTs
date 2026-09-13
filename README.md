
# 🔐 React + TypeScript Product Dashboard (TanStack Query + Auth)

A **TypeScript** admin dashboard with access/refresh token authentication, infinite-scrolling product listings, and full CRUD for products and categories — built with **React**, **TanStack Query**, and **Axios**.

> 🔗 Live Demo: [react-query-ts.vercel.app](https://react-query-ts.vercel.app/)

---

## 📖 Overview

This project started as a way to properly learn **TanStack Query (React Query)** and **token-based authentication** end-to-end, instead of just following a tutorial. It's a small but complete dashboard: log in, browse products with infinite scroll, filter/search/sort them, and create, edit, or delete products and categories — all backed by a real token-refresh flow.

## ✨ Features

-  **Access/refresh token authentication** with automatic silent refresh on `401` responses via an Axios response interceptor
-  **Infinite scroll product list** using `useInfiniteQuery`, with server-driven pagination (`next` URL parsed for the next page number)
-  Search, category filter, and ordering — all reflected in the TanStack Query cache key so results are cached per filter combination
-  **Full CRUD** for products (create/edit with `FormData` for image uploads, delete) and categories, with automatic cache invalidation (`queryClient.invalidateQueries`) after each mutation
-  **Nested routing** with `react-router-dom` v7 (`createBrowserRouter`) — a `/dashboard` layout route with `brands` and `cars` child routes
-  **Cookie-based token storage** (custom `setCookie` / `getCookie` / `deleteCookie` helpers) instead of `localStorage`
-  Tailwind CSS + DaisyUI, with Framer Motion for transitions

## 🧠 Key Technical Decisions

- **Cookies over localStorage for tokens** — I chose cookies for storing the access/refresh tokens instead of `localStorage`. `localStorage` is readable by any script on the page, which makes stolen tokens easier to exfiltrate via XSS; cookies (especially with proper flags) reduce that surface. This was a deliberate trade-off I looked into after reading about common auth pitfalls.
- **A single Axios instance with interceptors** (`apiTs`) — all requests attach the current token automatically, and a `401` response triggers exactly one silent token refresh + request retry (`reTry` flag prevents infinite refresh loops), rather than sprinkling refresh logic across every API call.
- **TanStack Query as the single source of server state** — no Redux for server data; Redux Toolkit is present in the dependencies but the actual data-fetching state (products, categories, auth mutations) is handled entirely through Query's cache, mutations, and `invalidateQueries`, which removes a lot of manual loading/error state juggling.

## 🛠️ Tech Stack

| Category | Tools |
|---|---|
| Core | React 19, TypeScript |
| Data fetching / server state | TanStack (React) Query |
| HTTP client | Axios (with request/response interceptors) |
| Routing | React Router v7 |
| Styling | Tailwind CSS, DaisyUI, Framer Motion |
| Build tool | Vite |

## 📁 Project Structure

```
src/
├── Api/            # apiClient (axios instance), auth, products, categories, cookie helpers
├── Hooks/          # useAuth, useProducts, useCategories — all TanStack Query hooks
├── components/     # Router entry (Component1), CRUD forms (NewProduct, EditProduct, ...)
├── pages/          # RootPage, RootDashboard, DashboardHome, Brands, Cars
└── utils/          # queryClient, PageContext, currencyFormatter
```

## 🚀 Getting Started

```bash
git clone https://github.com/farinush/ReactQueryTs.git
cd ReactQueryTs
npm install
```

Create a `.env` file in the project root:

```
VITE_API_URL=<your backend API base URL>
```

Then run:

```bash
npm run dev
```

## 📌 What I'd Improve Next

- Extract the repeated "car"/"brand" naming into clearer domain terms (`product`/`category`) throughout the codebase for readability
- Add a proper loading/error UI state per route instead of relying only on Query's `isPending`/`isError`
- Add unit tests around the Axios refresh-token interceptor, since it's the trickiest piece of logic in the app
- Consider `httpOnly` cookies set by the backend instead of client-set cookies, for stronger XSS protection

## 📄 License

This project was built for learning and portfolio purposes.
