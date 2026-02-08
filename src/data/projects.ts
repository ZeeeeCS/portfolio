import type { ProjectCard } from "@/types";

/**
 * Example Data Science & AI projects.
 * Replace with your real projects; structure supports problem, dataset, model, results, GitHub.
 */
export const projects: ProjectCard[] = [
  {
    id: "1",
    title: "Breast Cancer Classification",
    problem: "Binary classification of breast cancer (malignant vs benign) from clinical measurements.",
    dataset: "UCI Breast Cancer Wisconsin (Diagnostic).",
    model: "SVM with RBF kernel, cross-validated hyperparameters.",
    results: "~97% accuracy; emphasis on recall for malignant cases.",
    githubUrl: "https://github.com/yourusername/breast-cancer-svm",
    tags: ["Python", "scikit-learn", "SVM"],
  },
  {
    id: "2",
    title: "Income Prediction",
    problem: "Predict whether a person’s income exceeds $50K/year from census-style features.",
    dataset: "UCI Adult / Census Income.",
    model: "Logistic regression and tree-based ensemble (Random Forest).",
    results: "Comparable to published baselines; feature importance analysis included.",
    githubUrl: "https://github.com/yourusername/income-prediction",
    tags: ["Python", "pandas", "scikit-learn"],
  },
  {
    id: "3",
    title: "Iris Species Classification",
    problem: "Multi-class classification of iris species from sepal and petal measurements.",
    dataset: "Classic Iris dataset.",
    model: "K-Nearest Neighbors with optimized k.",
    results: "High accuracy on held-out set; simple, interpretable baseline.",
    githubUrl: "https://github.com/yourusername/iris-knn",
    tags: ["Python", "scikit-learn", "KNN"],
  },
];
