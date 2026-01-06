import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ChildrenList from "./pages/ChildrenList";
import GiftManager from "./pages/GiftManager";
import Assignment from "./pages/Assignment";
import OneChild from "./pages/OneChild";
import { Navigate } from "react-router-dom";
import "./App.css";

function App() {
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<Navigate to="/children" replace />} />
				<Route path="children" element={<ChildrenList />} />
				<Route path="children/:id" element={<OneChild />} />
				<Route path="gifts" element={<GiftManager />} />
				<Route path="assignment" element={<Assignment />} />
			</Route>
		</Routes>
	);
}

export default App;
