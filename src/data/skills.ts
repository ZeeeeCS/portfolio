import type { SkillCategory } from "@/types";

/**
 * Skills grouped for the Skills page.
 * Update with your own categories and items.
 */
export const skillsData: SkillCategory[] = [
  {
    name: "Programming",
    items: ["Python", "R", "SQL", "JavaScript/TypeScript", "Bash"],
  },
  {
    name: "Machine Learning",
    items: [
      "Supervised & unsupervised learning",
      "scikit-learn",
      "TensorFlow / PyTorch",
      "Feature engineering",
      "Model evaluation & tuning",
    ],
  },
  {
    name: "Statistics",
    items: [
      "Hypothesis testing",
      "Regression analysis",
      "Experimental design",
      "Probability & distributions",
    ],
  },
  {
    name: "Tools",
    items: [
      "Git & GitHub",
      "Jupyter",
      "Pandas, NumPy",
      "Docker",
      "Cloud (AWS / GCP basics)",
    ],
  },
];
