import { useApi } from "../contexts/ApiContext";
import { useNavigate } from "react-router-dom";

const ChildrenList = () => {
	const context = useApi();
	const navigate = useNavigate();

	return (
		<div className="container mt-4">
			<h2 className="mb-3">Children List</h2>
			<table className="table table-striped table-hover table-santa align-middle">
				<thead className="bg-danger text-white">
					<tr>
						<th scope="col">ID</th>
						<th scope="col">Name</th>
						<th scope="col">Address</th>
						<th scope="col">Good Kid</th>
					</tr>
				</thead>
				<tbody>
					{context?.children.map((child) => (
						<tr
							key={child.id}
							onClick={() => navigate(`/children/${child.id}`)}
							style={{ cursor: "pointer" }}
						>
							<td>{child.id}</td>
							<td>{child.name}</td>
							<td>{child.address}</td>
							<td>{child.goodKid ? "✅" : "❌"}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
};
export default ChildrenList;
