import { Outlet } from "react-router-dom";
import Footer from "./components/Footer/Footer.tsx";
import Navbar from "./components/Navbar/Navbar.tsx";
import "./App.css"
import useAuth from "./auth/useAuth.ts";

function App() {
    const { user } = useAuth();

    return (
        <>
            <Navbar user={user} />
            <div className="content">
                <Outlet />
            </div>
            <Footer />
        </>
    );
}

export default App;
