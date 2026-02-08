import { skillsData } from "@/data/skills";

export const metadata = {
  title: "Skills",
  description:
    "Programming, Machine Learning, Statistics, and Tools.",
};

/**
 * Skills page: categories (Programming, ML, Statistics, Tools) with item lists.
 * Simple grid layout for clarity.
 */
export default function SkillsPage() {
  return (
    <div className="section-container">
      <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
        Skills
      </h1>
      <p className="mt-2 text-neutral-600">
        Technical skills organized by category.
      </p>
      <div className="mt-10 grid gap-10 sm:grid-cols-1 md:grid-cols-2">
        {skillsData.map((category) => (
          <section
            key={category.name}
            className="border border-neutral-200 bg-white p-6"
          >
            <h2 className="text-lg font-medium text-neutral-900">
              {category.name}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li
                  key={item}
                  className="rounded bg-neutral-100 px-3 py-1.5 text-sm text-neutral-800"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
