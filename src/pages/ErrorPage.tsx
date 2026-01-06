interface ErrorPageProps {
	msg?: string;
	code?: number;
}

const ErrorPage = ({ msg, code }: ErrorPageProps) => {
	return (
		<div className="d-flex align-items-center justify-content-center vh-100 bg-light">
			<div className="text-center">
				<h1 className="display-1 fw-bold text-danger">{code || 404}</h1>
				<p className="fs-3">
					<span className="text-danger">Opps!</span> Page not found.
				</p>
				<p className="lead">
					{msg || "The page you are looking for does not exist."}
				</p>
				<a href="/" className="btn btn-danger">
					Go Home
				</a>
			</div>
		</div>
	);
};
export default ErrorPage;
