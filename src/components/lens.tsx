"use client";

import { createContext, useContext } from "react";
import type { Lens } from "@/data/content";

export const lensColor: Record<Lens, string> = {
  build: "#7AA2FF",
  measure: "#5CE1C6",
  grow: "#FFB86B",
};

export const lenses: Lens[] = ["build", "measure", "grow"];

type Ctx = { lens: Lens; setLens: (l: Lens) => void };
export const LensContext = createContext<Ctx>({ lens: "build", setLens: () => {} });
export const useLens = () => useContext(LensContext);
