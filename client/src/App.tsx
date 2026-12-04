import { createBrowserRouter, RouterProvider } from "react-router";
import Home from "./components/Home/Home.tsx";
import './App.css'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App
