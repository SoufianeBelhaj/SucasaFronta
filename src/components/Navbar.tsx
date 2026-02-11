import { Link } from "react-router-dom";
import { MessageCircle as MessageCircleIcon } from "lucide-react";
import { DropDownMenu, type DropDownItem } from "./DropDownMenu.tsx";
import type { Utilisateur } from "../types/Utilisateur";
import styles from "./styles/navbar.module.css";

interface NavbarProps {
	user: Utilisateur | undefined;
	items: DropDownItem[];
}

function Navbar({ user, items }: NavbarProps) {
	// Debug: log the user object to see what's actually being passed
	console.log("Navbar user:", user);
	if (user) {
		console.log("User type:", user.typeUtilisateur);
		console.log("All user properties:", Object.keys(user));
	}

	const getUserInitials = () => {
		if (!user) return "?";

		const firstInitial = user.prenomUtilisateur?.[0]?.toUpperCase() || "";
		const lastInitial = user.nomUtilisateur?.[0]?.toUpperCase() || "";

		return `${firstInitial}${lastInitial}` || "?";
	};

	// Helper to check if user is a host/bailleur
	const isBailleur = () => {
		if (!user || !user.typeUtilisateur) return false;

		// Try different possible values
		const type = user.typeUtilisateur.toUpperCase();
		return type === "BAILLEUR" || type === "HOST" || type === "B";
	};

	return (
		<nav className={styles.navbar}>
			<h2 className={styles.logoTitle}>
				<Link className={styles.logoLink} to="/">SuCasa</Link>
			</h2>

			<div className={styles.navLinks}>
				{user ? (
					<>
						{/* FIXED: Using the helper function */}
						{isBailleur() && (
							<Link to="/host" className={styles.navItem}>
								Espace Bailleur
							</Link>
						)}

						<button className={styles.messagesButton}>
							<MessageCircleIcon size={22} strokeWidth={1} />
						</button>

						<DropDownMenu
							title={getUserInitials()}
							items={items}
						/>
					</>
				) : (
					<>
						<Link to="/login" className={styles.navItem}>Connexion</Link>
						<Link to="/register" className={styles.navItem}>Inscription</Link>
					</>
				)}
			</div>
		</nav>
	);
}

export default Navbar;