import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import Home from "../pages/Home/Home";
import About from "../components/About/About";
import BookDetails from "../components/BookDetails/BookDetails";
import WishList from "../components/WishList/WishList";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                path: "/",
                loader: () => fetch('booksData.json'),
                Component: Home
            },
            {
                path: "/about",
                Component: About
            },
            {
                path: "/bookDetails/:id",
                loader: () => fetch('booksData.json'),
                Component: BookDetails
            },
            {
                path: "/wishList",
                loader: () => fetch('booksData.json'),
                Component: WishList
            }
        ]
    }
])