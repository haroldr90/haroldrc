import { createBrowserRouter, redirect, Outlet } from "react-router";
import Home from "@/app/pages/Home";
import SpatialIdentity from "@/app/pages/SpatialIdentity";
import ZenithDesignSystem from "@/app/pages/ZenithDesignSystem";
import PantryDesignSystem from "@/app/pages/PantryDesignSystem";
import AbstractNarratives from "@/app/pages/AbstractNarratives";
import MonogramCollection from "@/app/pages/MonogramCollection";
import PulseAnalytics from "@/app/pages/PulseAnalytics";
import TypefaceQuarterly from "@/app/pages/TypefaceQuarterly";
import AnalysisQueryCreation from "@/app/pages/AnalysisQueryCreation";
import NameEntitiesAddVendor from "@/app/pages/NameEntitiesAddVendor";
import GHLabsRobot from "@/app/pages/GHLabsRobot";
import { ScrollToTop } from "@/app/components/ScrollToTop";

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/projects/spatial-identity",
        loader: () => redirect("/projects/clear-cohort-reports-redesign"),
      },
      {
        path: "/projects/clear-cohort-reports-redesign",
        Component: SpatialIdentity,
      },
      {
        path: "/projects/studio-collective",
        loader: () => redirect("/projects/zenith-design-system"),
      },
      {
        path: "/projects/zenith-design-system",
        Component: ZenithDesignSystem,
      },
      {
        path: "/projects/pantry-design-system",
        Component: PantryDesignSystem,
      },
      {
        path: "/projects/analysis-query-creation",
        Component: AnalysisQueryCreation,
      },
      {
        path: "/projects/abstract-narratives",
        Component: AbstractNarratives,
      },
      {
        path: "/projects/monogram-collection",
        Component: MonogramCollection,
      },
      {
        path: "/projects/pulse-analytics",
        Component: PulseAnalytics,
      },
      {
        path: "/projects/typeface-quarterly",
        Component: TypefaceQuarterly,
      },
      {
        path: "/projects/name-entities-add-vendor",
        Component: NameEntitiesAddVendor,
      },
      {
        path: "/projects/ghlabs-robot",
        Component: GHLabsRobot,
      },
    ],
  },
]);