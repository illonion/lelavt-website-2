import { createBrowserRouter, RouterProvider, redirect } from "react-router";
import Home from "./components/Home/Home.tsx";
import './App.css'
import Admin from "./components/Admin/Admin.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/admin",
    element: <Admin />
  },
  {
    path: "/*",
    loader: async () => {
      return redirect("/")
    }
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
