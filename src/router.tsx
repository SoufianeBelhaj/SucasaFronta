import App from './App.tsx';
import Home from './pages/Home.tsx';
import Listing from './pages/Listing.tsx';
import Bookings from './pages/Bookings.tsx';
import MyBookings from './pages/MyBookings.tsx';
import Login from './pages/Login.tsx';
import Register from './pages/Register.tsx';
import BookingConfirmation from "./pages/BookingDetails.tsx";
import MyListings from './pages/Host/MyListings.tsx';
import ListingsManagement from './pages/Host/HostSpace.tsx';
import AddListing from './pages/Host/AddListing.tsx';
import VerifyIdentity from './pages/VerifyIdentity.tsx';
import EditListing from './pages/Host/EditListing.tsx';
import BookingsCalendar from './pages/Host/BookingsCalendar.tsx';
import Profile from "./pages/Profile.tsx"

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
        path: 'bookings',
        element: <Bookings />,
        // loader: async ({ params }) => bookingLoader({ params }, queryClient),
        // action: async ({ request }) => bookingAction({ request }, queryClient),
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
            path: 'add-listing',
            element: <AddListing />
          },
          {
            path: 'calendar',
            element: <BookingsCalendar />,
          },
          {
            path: 'edit-listing/:id',
            element: <EditListing />
          }
        ]
      },
      {
        path: "booking/details/:id",
        element: <BookingConfirmation />,
      },
      {
        path: "verify-identity",
        element: <VerifyIdentity />
      }

    ]
  },
  {
    path: 'account', // Added account route
    element: <Profile />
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
