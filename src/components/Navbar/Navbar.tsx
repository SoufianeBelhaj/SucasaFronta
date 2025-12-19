import { Link } from "react-router-dom";
import "./navbar.css";
import type { User } from "../../types/user.ts";
import { DropDownMenu } from "../DropDownMenu/DropDownMenu.tsx";
import { Briefcase as BriefcaseIcon, House as HouseIcon, LogOut as LogOutIcon, MessageCircle as MessageCircleIcon, User as UserIcon } from "lucide-react";

interface NavbarProps {
	user: User | undefined;
}

function Navbar({ user }: NavbarProps) {

	const signout = () => {
		console.log("signout");
	}

	const items = [
		{
			id: 1,
			content: 'Compte',
			link: '/account',
			icon: <span className="dropdown-icon"><UserIcon size={16} strokeWidth={1.25} /></span>
		},
		{
			id: 2,
			content: 'Mes réservations',
			link: '/my-bookings',
			icon: <span className="dropdown-icon"><BriefcaseIcon size={16} strokeWidth={1.25} /></span>
		}
	]

	if (user?.typeId === 1)
		items.push({
			id: 3,
			content: 'Espace bailleur',
			link: '/host',
			icon: <span className="dropdown-icon"><HouseIcon size={16} strokeWidth={1.25} /></span>
		})

	items.push(
		{
			id: 4,
			isSeparator: true
		}
		,
		{
			id: items[items.length - 1]?.id + 1,
			content: 'Déconnecter',
			action: signout,
			icon: <span className="dropdown-icon"><LogOutIcon size={16} strokeWidth={1.25} /></span>
		}
	)

	return (
		<nav className="navbar">
			<h2><Link className="logo-link" to="/">SuCasa</Link></h2>
			<div className="nav-links">
				{
					user ? <>
						<Link to="/listings/add">Inscrivez votre logement</Link>
						<button className="messages-button">
							<MessageCircleIcon size={22} strokeWidth={1} />
						</button>
						<DropDownMenu title={`${user.fName.charAt(0).toUpperCase()}${user.lName.charAt(0).toUpperCase()}`} items={items} />
					</>
						: <>
							<Link to="/login">Connexion</Link>
							<Link to="/register">Inscription</Link>
						</>
				}
			</div>
		</nav>
	);
}

export default Navbar;
