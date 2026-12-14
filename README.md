# Week 9 - Mini-shop Data Layer

A React mini-shop application built with Vite, Axios, and the DummyJSON API. This project demonstrates API service organization, custom React hooks, parallel data fetching, URL state management, and product mutations.

## Live Demo

https://week9-shop1.vercel.app

## GitHub Repository

https://github.com/roxaneisaro12/week9-shop1

## Technologies Used

- React
- Vite
- JavaScript
- Tailwind CSS
- Axios
- DummyJSON API

## Features

### 1. API Service Layer
- Centralized Axios client.
- Request and response interceptors.
- Product fetching, searching, and category filtering.
- Create and delete product requests.

### 2. Custom Hooks
- `useProducts()` fetches products.
- `useProduct(id)` fetches an individual product.
- Loading and error handling.
- Request cancellation using AbortController.

### 3. Parallel Data Loading
- Categories and featured products load independently using `Promise.all()`.

### 4. URL State Management
- Category selection is synchronized with the URL.
- Pagination is synchronized with the URL.
- Shareable URLs preserve category and page selections.

### 5. Product Mutations
- Add products using POST requests.
- Delete products using DELETE requests.
- Optimistic deletion updates the interface immediately.
- Rollback restores a product if deletion fails.

## API

This project uses the DummyJSON API:

https://dummyjson.com

Main endpoints:

- `GET /products`
- `GET /products/{id}`
- `GET /products/category-list`
- `GET /products/category/{category}`
- `GET /products/search?q={query}`
- `POST /products/add`
- `DELETE /products/{id}`

**Note:** DummyJSON simulates product creation and deletion. Changes are not permanently stored on the server.

## Installation

Clone the repository:

```bash
git clone https://github.com/roxaneisaro12/week9-shop1.git
```

Move into the project folder:

```bash
cd week9-shop1
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Build for Production

```bash
npm run build
```

The production files are generated in the `dist` folder.

## Project Structure

```text
week9-shop/
├── public/
├── src/
│   ├── api/
│   │   ├── client.js
│   │   └── products.js
│   ├── components/
│   │   └── AddProduct.jsx
│   ├── hooks/
│   │   ├── useProduct.js
│   │   └── useProducts.js
│   ├── pages/
│   │   └── Home.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── NOTES.md
├── package.json
└── vite.config.js
```

## Learning Outcomes

Through this assignment, I learned how to:

- Separate API logic from UI components.
- Create reusable custom hooks.
- Handle asynchronous requests.
- Load independent data in parallel.
- Synchronize application state with URL parameters.
- Perform POST and DELETE requests.
- Implement optimistic updates and rollback.
- Understand the limitations of fetching data with useEffect.

## Author

Roxane Isaro Rubagumya

## Deployment

Deployed using Vercel:

https://week9-shop1.vercel.app