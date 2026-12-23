"use client";

import { createContext, useContext } from "react";
import type { Focus, Lens } from "@/data/content";

export const lensColor: Record<Focus, string> = {
  all: "#B9A5FF",
  build: "#7AA2FF",
  measure: "#5CE1C6",
  grow: "#FFB86B",
};

export const lenses: Lens[] = ["build", "measure", "grow"];
export const focuses: Focus[] = ["all", ...lenses];

type Ctx = { lens: Focus; setLens: (l: Focus) => void };
export const LensContext = createContext<Ctx>({ lens: "all", setLens: () => {} });
export const useLens = () => useContext(LensContext);
