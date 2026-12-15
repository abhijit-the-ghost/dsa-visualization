import { Navigate, createBrowserRouter } from "react-router-dom";
import { BubbleSortPage } from "@/features/sorting/components/BubbleSortPage";
import { InsertionSortPage } from "@/features/sorting/components/InsertionSortPage";
import { HeapSortPage } from "@/features/sorting/components/HeapSortPage";
import { LinearSearchPage } from "@/features/arrays/components/LinearSearchPage";
import { BinarySearchPage } from "@/features/arrays/components/BinarySearchPage";
import { AboutPage } from "@/pages/AboutPage";
import { LandingPage } from "@/pages/LandingPage";
import { PageLayout } from "@/components/layout/PageLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PageLayout />,
    children: [
      {
        index: true,
        element: <LandingPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "sorting/bubble",
        element: <BubbleSortPage />,
      },
      {
        path: "sorting/insertion",
        element: <InsertionSortPage />,
      },
      {
        path: "sorting/heap",
        element: <HeapSortPage />,
      },
      {
        path: "searching/linear",
        element: <LinearSearchPage />,
      },
      {
        path: "searching/binary",
        element: <BinarySearchPage />,
      },
      {
        path: "*",
        element: <Navigate to="/" replace />,
      },
    ],
  },
]);
