import type { PublicationFigure } from "./selected-publication-figures";
import {
  driftFigure,
  gui360Figure,
  harnessFigure,
  srgenFigure,
} from "./selected-publication-figures";

type Summary = string | (string | { strong: string })[];

export interface FeaturedPublication {
  paper: string;
  /** Optional short project or method name. The full title comes from BibTeX. */
  name?: string;
  figure?: PublicationFigure;
  summary: Summary[];
}

const selectedPublications: FeaturedPublication[] = [
  {
    paper: "gui360",
    name: "GUI-360°",
    figure: gui360Figure,
    summary: [
      "Desktop apps like Word and Excel have complex layouts, and recording human demonstrations by hand is too slow to scale.",
      "GUI-360° automatically turns real user questions into over 1.2 million recorded steps to train and test desktop agents.",
    ],
  },
  {
    paper: "drift",
    name: "DRIFT",
    figure: driftFigure,
    summary: [
      "Teaching a model to fix mistakes across turns is slow with online reinforcement learning, while standard fine-tuning often falls short.",
      "DRIFT collects multi-turn attempts once offline and weights earlier fixes higher, matching online RL at nearly fine-tuning speed.",
    ],
  },
  {
    paper: "srgen",
    name: "SRGen",
    figure: srgenFigure,
    summary: [
      "Language models generate solutions one word at a time, so a single early slip can derail the whole answer.",
      "SRGen spots uncertain steps on the fly and adjusts the hidden state before choosing the next word, without extra training.",
    ],
  },
];

const preprints: FeaturedPublication[] = [
  {
    paper: "harness",
    name: "Your Policy Is Secretly a Harness",
    figure: harnessFigure,
    summary: [
      "Post-training an agent shapes its preferences around its current interface, so even harmless prompt or tool edits can hurt accuracy.",
      "Separating what a harness offers from how well a model fits it predicts which interface upgrades will pay off after adaptation.",
    ],
  },
];

export const home = {
  background: [
    "I am a first-year Ph.D. student in ",
    { strong: "Artificial Intelligence" },
    " at The Hong Kong University of Science and Technology (Guangzhou), advised by ",
    { text: "Prof. Yao Shu", href: "https://yao.notion.site/" },
    ". Prior to that, I received my bachelor's and master's degrees from Nanjing University. My research interests include LLM agents, computer-using agents, multi-turn post-training, and test-time adaptation. Recently, I have been focusing on recursive self-improvement (RSI), especially the co-evolution of models and harnesses.",
  ] as const,
  email: "mujian2002@gmail.com",
  selectedPublications,
  preprints,
  news: [
    {
      date: "2026-08",
      before: "One paper has been accepted to EMNLP 2026!",
    },
    {
      date: "2026-05",
      before: "One paper has been accepted to ICML 2026!",
    },
    {
      date: "2026-05",
      before: "One paper has been accepted to TMLR!",
    },
    {
      date: "2026-04",
      before: "One paper has been accepted to ACL 2026!",
    },
    {
      date: "2026-03",
      before: "One paper has been accepted to FSE 2026!",
    },
    {
      date: "2025-09",
      before: "One paper has been accepted to NeurIPS 2025!",
    },
  ],
};
