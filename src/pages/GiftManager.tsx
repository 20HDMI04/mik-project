import { useState } from "react";
import AddGift from "../components/Gifts/AddGift";
import ListGift from "../components/Gifts/ListGift";
const GiftManager = () => {
	const [pageState, setPageState] = useState(false);

	const toggleButton = () => {
		setPageState(!pageState);
	};

	return (
		<div className="container mt-5">
			<div className="row justify-content-between align-items-center">
				<h2 className=" col mb-4 text-left">
					{pageState ? "Add New Gift" : "Gift List"}
				</h2>
				<div className=" col mb-4 text-end">
					<button
						onClick={toggleButton}
						className={`btn btn-lg ${
							pageState ? "btn-outline-danger" : "btn-danger"
						} px-5`}
					>
						{pageState ? "Show Gift List" : "Add New Gift"}
					</button>
				</div>
			</div>
			{pageState ? <AddGift setPageState={setPageState} /> : <ListGift />}
		</div>
	);
};
export default GiftManager;
