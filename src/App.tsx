import { Outlet, useNavigate } from "react-router-dom";
import { PayPalScriptProvider } from "@paypal/react-paypal-js";
import Footer from "./components/Footer.tsx";
import Navbar from "./components/Navbar.tsx";
import useAuth from "./auth/useAuth.ts";
import { useLogout } from "./auth/useLogout.ts";
import "./App.css"
import { BriefcaseIcon, IdCard, LogOutIcon, UserIcon } from "lucide-react";
import type { DropDownItem } from "./components/DropDownMenu.tsx";


// Renders errors or successful transactions on the screen.
function Message({ content }) {
    return <p>{content}</p>;
}


function App() {
    const { user } = useAuth() ?? { user: undefined };
    const navigate = useNavigate();
    const logoutMutation = useLogout();

    const initialOptions = {
        "client-id": "test",
        "enable-funding": "venmo",
        "disable-funding": "",
        "buyer-country": "US",
        currency: "EUR",
        "data-page-type": "product-details",
        components: "buttons",
        "data-sdk-integration-source": "developer-studio",
    };

    const signout = () => {
        logoutMutation.mutate(undefined, {
            onSuccess: () => {
                console.log("User logged out successfully");
                navigate("/login");
            },
            onError: (error) => {
                console.error("Logout error:", error);
                // Still redirect to login even if backend fails
                navigate("/login");
            }
        });
    }

    const items: DropDownItem[] = [
        {
            id: 1,
            content: 'Compte',
            link: '/account',
            icon: <span className="dropdown-icon"><UserIcon size={18} strokeWidth={1.25} /></span>
        },
        {
            id: 2,
            content: 'Mes réservations',
            link: '/my-bookings',
            icon: <span className="dropdown-icon"><BriefcaseIcon size={18} strokeWidth={1.25} /></span>
        }
    ]

    if (!user?.isVerified)
        items.push({
            id: items.length + 1,
            content: 'Vérifier votre identité',
            link: '/verify-identity',
            isImportant: true,
            icon: <span className="dropdown-icon"><IdCard size={18} strokeWidth={1.25} /></span>
        })

    items.push(
        {
            id: items.length + 1,
            isSeparator: true
        },
        {
            id: items.length + 1,
            content: 'Déconnecter',
            action: signout,
            icon: <span className="dropdown-icon"><LogOutIcon size={18} strokeWidth={1.25} /></span>
        }
    )

    return (
        <PayPalScriptProvider options={initialOptions}>
            <>
                <Navbar user={user} items={items} />
                <div className="content">
                    <Outlet />
                </div>
                <Footer />
            </>
        </PayPalScriptProvider>
    );
}

export default App;