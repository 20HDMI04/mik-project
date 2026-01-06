import { Outlet, NavLink } from "react-router-dom";

const Layout = () => {
	return (
		<div className="d-flex flex-column min-vh-100">
			<nav className="navbar navbar-expand-lg navbar-dark bg-danger shadow-sm">
				<div className="container">
					<span className="navbar-brand fw-bold">🎁 MikAdmin</span>

					<div className="navbar-nav ms-auto">
						<NavLink
							to="/children"
							className={({ isActive }) =>
								`nav-link ${isActive ? "active fw-bold" : ""}`
							}
						>
							Children
						</NavLink>
						<NavLink
							to="/gifts"
							className={({ isActive }) =>
								`nav-link ${isActive ? "active fw-bold" : ""}`
							}
						>
							Gifts
						</NavLink>
						<NavLink
							to="/assignment"
							className={({ isActive }) =>
								`nav-link ${isActive ? "active fw-bold" : ""}`
							}
						>
							Assignment
						</NavLink>
					</div>
				</div>
			</nav>

			<main className="container my-5 flex-grow-1">
				<div className="p-4">
					<Outlet />
				</div>
			</main>

			<footer className="bg-light py-3 border-top mt-auto">
				<div className="container text-center">
					<span className="text-muted small">
						&copy; 2026 MikAdmin | Made by: János Balogh
					</span>
				</div>
			</footer>
		</div>
	);
};

export default Layout;
