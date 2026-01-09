import App from './App.tsx';
import Home from './pages/Home/Home.tsx';
import Listing from './pages/Listing/Listing.tsx';
import Bookings from './pages/Bookings/Bookings.tsx';
import MyBookings from './pages/MyBookings/MyBookings.tsx';
import Login from './pages/Login/Login.tsx';
import Register from './pages/Register/Register.tsx';
import BookingConfirmation from "./pages/BookingDetails/BookingDetails.tsx";
import MyListings from './pages/Host/MyListings/MyListings.tsx';
import ListingsManagement from './pages/Host/HostSpace.tsx';
import AddListing from './pages/Host/AddListing/AddListing.tsx';
import VerifyIdentity from './pages/VerifyIdentity/VerifyIdentity.tsx';
import EditListing from './pages/Host/EditListing/EditListing.tsx';
import BookingsCalendar from './pages/Host/BookingsCalendar/BookingsCalendar.tsx';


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
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  }
];