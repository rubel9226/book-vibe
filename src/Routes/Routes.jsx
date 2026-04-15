import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import HomePage from "../Pages/HomePage/HomePage";
import Books from "../Pages/Books/Books";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import BookDetails from "../Pages/BookDetails/BookDetails";




const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: HomePage 
      },
      {
        path: '/books',
        Component: Books

      },
      {
        path: '/book-details/:bookId',
        Component: BookDetails,
        loader: () => fetch('/booksData.json')
      }
    ],
    errorElement: <ErrorPage />
  },
])

export default router;
