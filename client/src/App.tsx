import { createBrowserRouter, RouterProvider, redirect } from "react-router";
import Home from "./components/Home/Home.tsx";
import './App.css'
import { useCursors } from "./utils/useCursor.ts";

async function adminLoader() {
  const res = await fetch("/api/auth/me")
  if (res.status === 401) {
    window.location.replace("/api/auth/login")
    return new Promise(() => {});
  }
  if (!res.ok) return redirect("/")
  return res.json();
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/admin",
    lazy: {
      Component: async () => (await import("./components/Admin/Admin.tsx")).default,
    },
    loader: adminLoader,
    HydrateFallback: () => null
  },
  {
    path: "/*",
    loader: async () => {
      return redirect("/")
    }
  }
]);

function App() {
  useCursors();

  return (
    <RouterProvider router={router} />
  )
}

export default App
