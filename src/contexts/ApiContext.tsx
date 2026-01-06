import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";

export const Material = {
	WOOD: "wood",
	METAL: "metal",
	PLASTIC: "plastic",
	OTHER: "other",
} as const;
export type MaterialType = (typeof Material)[keyof typeof Material];

export interface Game {
	id: number;
	name: string;
	material: MaterialType;
	weight: number;
}
export interface Child {
	id: number;
	name: string;
	address: string;
	goodKid: boolean;
	games: Game[];
}

interface AppContextType {
	children: Child[];
	games: Game[];
	fetchChildren: () => Promise<void>;
	fetchGames: () => Promise<void>;
	addGame: (
		name: string,
		material: MaterialType,
		weight: number
	) => Promise<void>;
	removeGame: (id: number) => Promise<void>;
	assignGameToChild: (childId: number, gameId: number) => Promise<void>;
	removeGameFromChild: (childId: number, gameId: number) => Promise<void>;
}

const API_URL = "http://localhost:3002";

const AppContext = createContext<AppContextType | undefined>(undefined);

export const ApiProvider = ({ children }: { children: ReactNode }) => {
	const [childrenData, setChildrenData] = useState<Child[]>([]);
	const [gamesData, setGamesData] = useState<Game[]>([]);

	const fetchChildren = async () => {
		const res = await fetch(`${API_URL}/children`);
		const data = await res.json();
		setChildrenData(data);
	};

	const fetchGames = async () => {
		const res = await fetch(`${API_URL}/toys`);
		const data = await res.json();
		setGamesData(data);
	};

	const addGame = async (
		name: string,
		material: MaterialType,
		weight: number
	) => {
		await fetch(`${API_URL}/toys`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ name, material, weight }),
		});
		await fetchGames();
	};

	const removeGame = async (id: number) => {
		await fetch(`${API_URL}/toys/${id}`, { method: "DELETE" });
		await fetchGames();
		await fetchChildren();
	};

	const assignGameToChild = async (childId: number, gameId: number) => {
		await fetch(`${API_URL}/children/${childId}/toys/${gameId}`, {
			method: "PUT",
		});
		await fetchChildren();
	};

	const removeGameFromChild = async (childId: number, gameId: number) => {
		await fetch(`${API_URL}/children/${childId}/toys/${gameId}`, {
			method: "DELETE",
		});
		await fetchChildren();
	};

	useEffect(() => {
		fetchChildren();
		fetchGames();
	}, []);

	return (
		<AppContext
			value={{
				children: childrenData,
				games: gamesData,
				fetchChildren,
				fetchGames,
				addGame,
				removeGame,
				assignGameToChild,
				removeGameFromChild,
			}}
		>
			{children}
		</AppContext>
	);
};

export const useApi = () => {
	const context = useContext(AppContext);
	return context;
};
