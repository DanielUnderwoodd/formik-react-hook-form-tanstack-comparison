import { Link, Outlet } from "react-router-dom";

export function Layout() {
	return (
		<div className="app">
			<nav className="sidebar">
				<h2>Form Libraries</h2>
				<ul>
					<li>
						<Link to="/tanstack-form">Tanstack Form</Link>
					</li>
					<li>
						<Link to="/react-hook-form">React Hook Form</Link>
					</li>
					<li>
						<Link to="/react-hook-form-complex">React Hook Form Complex</Link>
					</li>
					<li>
						<Link to="/formik-form">Formik Form</Link>
					</li>
				</ul>
			</nav>
			<main className="content">
				<Outlet />
			</main>
		</div>
	);
}
