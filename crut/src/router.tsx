import App from './App.tsx';
import Home from './pages/Home/Home.tsx';
import Listing from './pages/Listing/Listing.tsx';
import Bookings, { loader as bookingLoader, action as bookingAction } from './pages/Bookings/Bookings.tsx';
import MyBookings from './pages/MyBookings/MyBookings.tsx';
import Login from './pages/Login/Login.tsx';
import Register from './pages/Register/Register.tsx';
import { queryClient } from "./queryClient.ts";
import BookingConfirmation from "./pages/BookingConfirmation/BookingConfirmation.tsx";
import MyListings from './pages/ListingsManagement/MyListings/MyListings.tsx';
import { Children } from 'react';
import ListingsManagement from './pages/ListingsManagement/ListingsManagement.tsx';
import Calendar from './pages/ListingsManagement/Calendar/Calendar.tsx';
import EditListing from './pages/EditListing/EditListing.tsx';


export const routes = [
  {
    path: "/",
    element: <App />,
    // loader: loadRootData,
    children: [
      {
        index: true,
        element: <Home />,
        // loader: async ({ request }) => HomeLoader({ request }, queryClient)
      },
      {
        path: 'listing/:id',
        element: <Listing />
      },
      {
        path: 'bookings/:id',
        element: <Bookings />,
        loader: async ({ params }) => bookingLoader({ params }, queryClient),
        action: async ({ request }) => bookingAction({ request }, queryClient),
      },
      {
        path: 'my-bookings',
        element: <MyBookings />
      },
      {
        path: 'host',
        element: <ListingsManagement />,
        children: [
          {
            index: true,
            element: <MyListings />,
          },
          {
            index: true,
            path: 'listings',
            element: <MyListings />,
          },
          {
            path: 'calendar',
            element: <Calendar />,
          },
          {
            path: 'edit',
            element: <EditListing />
          }
        ]
      },
      {
        path: "booking/confirmation/:id",
        element: <BookingConfirmation />,
      }

    ]
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  }
];