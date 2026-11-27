interface Honor {
  name: string;
  note?: string;
  noteLang?: string;
  year?: number;
  featured?: boolean;
}

// Uncomment and fill in real awards when ready; section hides automatically while empty.
export const honors: Honor[] = [
  // { name: "Scholarship or Award Name", year: 2026, featured: true },
];

export const selectedHonors = honors.filter((award) => award.featured);
