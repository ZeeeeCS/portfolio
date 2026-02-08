export const metadata = {
  title: "About",
  description:
    "Professional bio: data-driven, impact-focused Data Scientist and AI Engineer.",
};

/**
 * About page: short professional bio.
 * Data-driven, impact-focused tone; minimal layout.
 */
export default function AboutPage() {
  return (
    <div className="section-container">
      <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
        About
      </h1>
      <div className="mt-8 max-w-2xl space-y-4 text-neutral-700">
        <p>
          I am a Data Scientist and AI Engineer focused on turning raw data into
          clear insights and robust models. I care about rigor in experimentation,
          interpretability where it matters, and impact—whether that means better
          predictions, clearer dashboards, or smarter automation.
        </p>
        <p>
          My work spans classical ML, deep learning, and practical engineering:
          from building pipelines and training models to communicating results
          and shipping solutions. I prefer simple, maintainable systems and
          evidence-based decisions.
        </p>
        <p>
          When I&apos;m not in the data, I enjoy staying current with research
          and open-source tools and contributing back where I can.
        </p>
      </div>
    </div>
  );
}
