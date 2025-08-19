import { Link } from "react-router-dom";

export function HomePage() {
	return (
		<div className="home">
			<h1>React Form Libraries Comparison</h1>
			<p>Select a form library to see its implementation:</p>
			<div className="library-links">
				<Link to="/tanstack-form" className="library-card">
					<h2>Tanstack Form</h2>
					<p>Modern, type-safe form library</p>
				</Link>
				<Link to="/react-hook-form" className="library-card">
					<h2>React Hook Form</h2>
					<p>Performance-focused form library</p>
				</Link>
				<Link to="/react-hook-form-complex" className="library-card">
					<h2>React Hook Form Complex</h2>
					<p>Performance-focused form library</p>
				</Link>
			</div>
		</div>
	);
}
