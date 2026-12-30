import { lazy, Suspense } from "react";
import { ErrorBoundary } from "../ErrorBoundary";

const Product = lazy(() => import("product/ProductApp"));
const Cart = lazy(() => import("cart/CartApp"));

export default function App() {
  return (
    <div>
      <h1>This is the host</h1>
      <ErrorBoundary>
        <Suspense fallback={<div>loading....</div>}>
          <Product />
        </Suspense>
      </ErrorBoundary>
      <ErrorBoundary>
        <Suspense fallback={<div>loading....</div>}>
          <Cart />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
