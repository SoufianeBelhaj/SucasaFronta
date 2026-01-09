import { Link } from "react-router-dom";
import { MessageCircle as MessageCircleIcon } from "lucide-react";
import { DropDownMenu, type DropDownItem } from "../DropDownMenu/DropDownMenu.tsx";
import type { User } from "../../types/user.ts";
import styles from "./navbar.module.css";

interface NavbarProps {
	user: User | undefined;
	items: DropDownItem[];
}

function Navbar({ user, items }: NavbarProps) {

	return (
		<nav className={styles.navbar}>
			<h2>
				<Link className={styles.logoLink} to="/">SuCasa</Link>
			</h2>
			<div className={styles.navLinks}>
				{
					user ? (
						<>
							{user.typeId === 1 && (
								<Link to="/host" className={styles.navItem}>
									Espace Bailleur
								</Link>
							)}

							<button className={styles.messagesButton}>
								<MessageCircleIcon size={22} strokeWidth={1} />
							</button>

							<DropDownMenu
								title={`${user.fName.charAt(0).toUpperCase()}${user.lName.charAt(0).toUpperCase()}`}
								items={items}
							/>
						</>
					) : (
						<>
							<Link to="/login" className={styles.navItem}>Connexion</Link>
							<Link to="/register" className={styles.navItem}>Inscription</Link>
						</>
					)
				}
			</div>
		</nav>
	);
}

export default Navbar;