import { useApi } from "../contexts/ApiContext";
import { useParams } from "react-router-dom";
import ErrorPage from "./ErrorPage";

const OneChild = () => {
	const { id } = useParams<{ id: string }>();
	const context = useApi();

	if (context === undefined)
		return <ErrorPage msg="API context is unavailable." code={500} />;

	const child = context.children.find((c) => c.id === Number(id));

	if (context?.children && !child)
		return <ErrorPage msg="There is no such child." code={404} />;

	return (
		<div className="container mt-5">
			<div className="card shadow border-danger">
				<div className="card-header bg-danger text-white">
					<h2 className="mb-0">Child Details</h2>
				</div>
				<div className="card-body">
					<div className="row mb-4">
						<div className="col-md-6">
							<h5 className="text-muted text-uppercase small">Name</h5>
							<p className="display-6 text-dark">{child?.name}</p>
						</div>
						<div className="col-md-6">
							<h5 className="text-muted text-uppercase small">Status</h5>
							<h3>
								<span
									className={`badge ${
										child?.goodKid ? "bg-success" : "bg-warning text-dark"
									}`}
								>
									{child?.goodKid ? "Good Kid" : "Bad Kid"}
								</span>
							</h3>
						</div>
					</div>
					<div className="mb-4">
						<h5 className="text-muted text-uppercase small">Address</h5>
						<p className="fs-5">{child?.address}</p>
					</div>
					<hr className="text-danger" />
					<div className="d-flex justify-content-end">
						<a href="/children" className="btn btn-outline-danger">
							Back to List
						</a>
					</div>
				</div>
			</div>
		</div>
	);
};
export default OneChild;
