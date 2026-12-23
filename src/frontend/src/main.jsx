import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ReactDOM from "react-dom/client";
import { InternetIdentityProvider } from "./hooks/useInternetIdentity";
import "../index.css";
import { RouterProvider, createRouter, createRootRoute, createRoute } from '@tanstack/react-router';
import { inject } from "@vercel/analytics";
import Home from "./components/Home";
import Blog from "./components/Blog";
import BlogDetails from "./components/BlogDetails";
import Reviews from "./components/Reviews";

import HeritageHotelVaranasi from "./components/HeritageHotelVaranasi";
import KashiFamilySuite from "./components/KashiFamilySuite";
import SuperiorRoomTerrace from "./components/SuperiorRoomTerrace";
import StandardRoom from "./components/StandardRoom";
import HotelNearKashiVishwanath from "./components/HotelNearKashiVishwanath";
import HotelNearDashashwamedhGhat from "./components/HotelNearDashashwamedhGhat";
import HotelNearGangaAarti from "./components/HotelNearGangaAarti";
import HotelNearGangaGhat from "./components/HotelNearGangaGhat";
import HotelNearGodowlia from "./components/HotelNearGodowlia";
import TempleRitualsAndPuja from "./components/TempleRitualsAndPuja";
import LocationHowToReach from "./components/LocationHowToReach";
import Rooms from "./components/Rooms";

// Inject Vercel Analytics
inject();
BigInt.prototype.toJSON = function () {
  return this.toString();
};
const rootRoute = createRootRoute();
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home
});
const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/blog',
  component: Blog
});


const blogdetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
   path: '/blog-details/$slug',
  component: BlogDetails
});
const reviewsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/reviews',
  component: Reviews
});
const heritageHotelRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/heritage-hotel-in-varanasi',
  component: HeritageHotelVaranasi
});
const kashiFamilySuiteRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/rooms/kashi-family-suite',
  component: KashiFamilySuite
});
const superiorRoomTerraceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/rooms/superior-room-terrace',
  component: SuperiorRoomTerrace
});
const standardRoomRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/rooms/standard-room',
  component: StandardRoom
});
const hotelNearTempleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hotel-near-kashi-vishwanath-temple',
  component: HotelNearKashiVishwanath
});
const hotelNearDashashwamedhRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hotel-near-dashashwamedh-ghat',
  component: HotelNearDashashwamedhGhat
});
const hotelNearGangaAartiRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hotel-near-ganga-aarti-varanasi',
  component: HotelNearGangaAarti
});
const hotelNearGangaGhatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hotel-near-ganga-ghat-varanasi',
  component: HotelNearGangaGhat
});
const hotelNearGodowliaRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/hotel-near-godowlia-varanasi',
  component: HotelNearGodowlia
});
const templeRitualsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/temple-rituals-and-puja',
  component: TempleRitualsAndPuja
});
const locationHowToReachRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/location-how-to-reach',
  component: LocationHowToReach
});
const roomsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/rooms',
  component: Rooms
});
const routeTree = rootRoute.addChildren([indexRoute, blogRoute, blogdetailsRoute, reviewsRoute,heritageHotelRoute,kashiFamilySuiteRoute,superiorRoomTerraceRoute,standardRoomRoute,hotelNearTempleRoute,hotelNearDashashwamedhRoute,hotelNearGangaAartiRoute,hotelNearGangaGhatRoute,hotelNearGodowliaRoute,templeRitualsRoute,locationHowToReachRoute,roomsRoute]);
const router = createRouter({
  routeTree
});

// Register generic types for router

import { HelmetProvider } from 'react-helmet-async';
const queryClient = new QueryClient();
ReactDOM.createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <InternetIdentityProvider>
        <RouterProvider router={router} />
      </InternetIdentityProvider>
    </HelmetProvider>
  </QueryClientProvider>
);
