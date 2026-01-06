import { useApi } from "../../contexts/ApiContext";

const ChildrenList = () => {
	const context = useApi();
	const handleDelete = (id: number) => async () => {
		if (context) {
			await context.removeGame(id);
		}
	};

	return (
		<table className="table table-striped table-santa align-middle">
			<thead className="bg-danger text-white">
				<tr>
					<th scope="col">ID</th>
					<th scope="col">Name</th>
					<th scope="col">Material</th>
					<th scope="col">Weight</th>
					<th scope="col">Actions</th>
				</tr>
			</thead>
			<tbody>
				{context?.games.map((gift) => (
					<tr key={gift.id}>
						<td>{gift.id}</td>
						<td>{gift.name}</td>
						<td>{gift.material}</td>
						<td>{gift.weight}</td>
						<td>
							<button
								className="btn btn-sm btn-outline-danger"
								onClick={handleDelete(gift.id)}
							>
								Delete
							</button>
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
};
export default ChildrenList;
