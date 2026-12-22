import { designPieces, type DesignPiece } from "@/data/design";
import { projects, type Project } from "@/data/portfolio";
import type { Locale } from "./config";
import { en } from "./en";
import { es } from "./es";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { es, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Structural project data merged with the localized descriptions. */
export function getProjects(dict: Dictionary): Project[] {
  return projects.map((project) => ({
    ...project,
    description: dict.work.projectDescriptions[project.id],
  }));
}

/** Structural Behance pieces merged with the localized descriptions. */
export function getDesignPieces(dict: Dictionary): DesignPiece[] {
  return designPieces.map((piece) => ({
    ...piece,
    description: dict.design.pieceDescriptions[piece.id],
  }));
}

export * from "./config";
export type * from "./types";
