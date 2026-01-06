import { useState } from "react";
import { useApi } from "../../contexts/ApiContext";
import type { MaterialType } from "../../contexts/ApiContext";
import { Material } from "../../contexts/ApiContext";
import ErrorPage from "../../pages/ErrorPage";

interface AddGiftProps {
	setPageState: (state: boolean) => void;
}

const AddGift = ({ setPageState }: AddGiftProps) => {
	const context = useApi();
	const [name, setName] = useState("");
	const [material, setMaterial] = useState<MaterialType>(Material.WOOD);
	const [weight, setWeight] = useState<number>(0);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (context) {
			try {
				await context.addGame(name, material, weight);
				setName("");
				setMaterial(Material.WOOD);
				setWeight(0);
				setPageState(false);
			} catch (error) {
				return ErrorPage({
					msg: "Failed to add gift. Please try again.",
					code: 500,
				});
			}
		}
	};

	return (
		<div className="card shadow-sm border-danger">
			<div className="card-header bg-danger text-white">
				<h4 className="mb-0">Add New Gift</h4>
			</div>
			<div className="card-body">
				<form onSubmit={handleSubmit}>
					<div className="mb-3">
						<label htmlFor="name" className="form-label text-danger fw-bold">
							Name
						</label>
						<input
							type="text"
							className="form-control border-danger"
							id="name"
							value={name}
							onChange={(e) => setName(e.target.value)}
							required
							placeholder="Enter gift name"
						/>
					</div>

					<div className="mb-3">
						<label
							htmlFor="material"
							className="form-label text-danger fw-bold"
						>
							Material
						</label>
						<select
							className="form-select border-danger"
							id="material"
							value={material}
							onChange={(e) => setMaterial(e.target.value as MaterialType)}
						>
							{Object.values(Material).map((m) => (
								<option key={m} value={m}>
									{m.charAt(0).toUpperCase() + m.slice(1)}
								</option>
							))}
						</select>
					</div>

					<div className="mb-3">
						<label htmlFor="weight" className="form-label text-danger fw-bold">
							Weight (kg)
						</label>
						<input
							type="number"
							step="0.1"
							className="form-control border-danger"
							id="weight"
							value={weight}
							onChange={(e) => setWeight(Number(e.target.value))}
							required
							placeholder="Enter weight in kg"
						/>
					</div>

					<div className="d-grid">
						<button type="submit" className="btn btn-danger">
							Add Gift
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};
export default AddGift;
