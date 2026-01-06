import { useState } from "react";
import { useApi } from "../contexts/ApiContext";

const Assignment = () => {
	const context = useApi();
	const [selected, setSelected] = useState<Record<number, string>>({});

	if (!context) return null;
	const { children, games, assignGameToChild, removeGameFromChild } = context;

	return (
		<div className="container mt-5">
			<h2 className="mb-4">Gift Assignment</h2>
			<div className="card shadow border-danger">
				<div className="table-responsive">
					<table className="table table-striped table-hover table-santa align-middle">
						<thead className="bg-light text-danger">
							<tr>
								<th style={{ width: "20%" }}>Child Name</th>
								<th style={{ width: "50%" }}>Assigned Gifts</th>
								<th style={{ width: "30%" }}>Manage Gifts</th>
							</tr>
						</thead>
						<tbody className="align-middle">
							{children.map((child) => (
								<tr key={child.id}>
									<td>
										<div className="fw-bold">{child.name}</div>
										<span
											className={`badge bg-${
												child.goodKid ? "success" : "warning text-dark"
											}`}
										>
											{child.goodKid ? "Good" : "Bad"} Kid
										</span>
									</td>
									<td>
										<div className="d-flex flex-wrap gap-2">
											{child.games?.map((g) => (
												<div key={g.id} className="btn-group btn-group-sm">
													<span className="btn btn-outline-danger disabled text-dark border-danger">
														{g.name}
													</span>
													<button
														className="btn btn-danger"
														onClick={() => removeGameFromChild(child.id, g.id)}
													>
														&times;
													</button>
												</div>
											)) || <i className="text-muted">No gifts.</i>}
										</div>
									</td>
									<td>
										<div className="input-group">
											<select
												className="form-select border-danger"
												value={selected[child.id] || ""}
												onChange={(e) =>
													setSelected({
														...selected,
														[child.id]: e.target.value,
													})
												}
											>
												<option value="">Choose...</option>
												{games.map((g) => (
													<option key={g.id} value={g.id}>
														{g.name}
													</option>
												))}
											</select>
											<button
												className="btn btn-danger"
												disabled={!selected[child.id]}
												onClick={() => {
													assignGameToChild(
														child.id,
														Number(selected[child.id])
													);
													setSelected({ ...selected, [child.id]: "" });
												}}
											>
												Add
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
};

export default Assignment;
