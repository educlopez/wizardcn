"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

const Motion = createContext<{ enabled: boolean; setEnabled: (enabled: boolean) => void }>({
	enabled: true,
	setEnabled: () => undefined,
});

export function FolioMotionProvider({ children }: { children: ReactNode }) {
	const [enabled, setEnabled] = useState(true);
	return <Motion.Provider value={{ enabled, setEnabled }}>{children}</Motion.Provider>;
}

export function useFolioMotion() {
	return useContext(Motion);
}
