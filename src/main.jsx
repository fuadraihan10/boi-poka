import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './components/root/root.jsx';
import ErrorPage from './components/ErrorPage/errorPage.jsx';
import Home from './components/Home/home.jsx';
import Dashboard from './components/Dashboard/dashboard.jsx';
import Bookdetails from './components/bookdetails/bookdetails.jsx';
import SelectedBooks from './components/SelectedBooks/SelectedBooks.jsx';

const router = createBrowserRouter([
  {
    path: "/", 
    element: <Root></Root>,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        path: "/",
        element: <Home></Home>,
      },
      {
        path: "books/:bookId",
        element: <Bookdetails></Bookdetails>,
        loader: () => fetch(`../../../public/data/booksData.json`),
      },
      {
        path: "/selected-books",
        element: <SelectedBooks />,
      },
      {
        path: "/Dashboard",
        element: <Dashboard></Dashboard>,
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
