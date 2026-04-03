import { createBrowserRouter, RouterProvider } from "react-router-dom";
import React, { Suspense, lazy } from "react";

// Lazy imports (MUST be default exports)
const Header = lazy(() => import("./components/Header"));
const ProductList = lazy(() => import("./components/ProductList"));
const ProductDetail = lazy(() => import("./components/ProductDetail"));
const Cart = lazy(() => import("./components/Cart"));
const Checkout = lazy(() => import("./components/Checkout"));
const NotFound = lazy(() => import("./components/NotFound"));

const Layout = () => (
  <Suspense fallback={<h2>Loading...</h2>}>
    <Header />
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <>
        <Layout />
        <Suspense fallback={<h2>Loading...</h2>}>
          <ProductList />
        </Suspense>
      </>
    ),
  },
  {
    path: "/product/:id",
    element: (
      <Suspense fallback={<h2>Loading...</h2>}>
        <ProductDetail />
      </Suspense>
    ),
  },
  {
    path: "/cart",
    element: (
      <Suspense fallback={<h2>Loading...</h2>}>
        <Cart />
      </Suspense>
    ),
  },
  {
    path: "/checkout",
    element: (
      <Suspense fallback={<h2>Loading...</h2>}>
        <Checkout />
      </Suspense>
    ),
  },
  {
    path: "*",
    element: (
      <Suspense fallback={<h2>Loading...</h2>}>
        <NotFound />
      </Suspense>
    ),
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}