import type { ImageMetadata } from "astro";
import gui360 from "../assets/home/gui360.png";
import drift from "../assets/home/drift.png";
import srgen from "../assets/home/srgen.png";
import harness from "../assets/home/harness.png";

export interface PublicationFigure {
  image: ImageMetadata;
  alt: string;
  useViewer?: boolean;
  credit?: string;
}

export const gui360Figure: PublicationFigure = {
  image: gui360,
  useViewer: true,
  alt: "GUI-360° automated pipeline for query acquisition, automatic trajectory collection, and evaluation",
};

export const driftFigure: PublicationFigure = {
  image: drift,
  useViewer: true,
  alt: "DRIFT framework for offline multi-turn rollout, return weighting, and weighted supervised fine-tuning",
};

export const srgenFigure: PublicationFigure = {
  image: srgen,
  useViewer: true,
  alt: "SRGen framework for uncertainty monitoring and test-time hidden-state optimization",
};

export const harnessFigure: PublicationFigure = {
  image: harness,
  useViewer: true,
  alt: "Illustration of how a harness revision shifts ceiling and mismatch while weight adaptation lowers mismatch",
};
