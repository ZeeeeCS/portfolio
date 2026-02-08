import { contactLinks } from "@/data/site";

export const metadata = {
  title: "Contact",
  description: "Get in touch: email, GitHub, LinkedIn.",
};

/**
 * Contact page: email, GitHub, LinkedIn.
 * Simple list of links; no form to keep scope minimal and avoid backend.
 */
export default function ContactPage() {
  return (
    <div className="section-container">
      <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
        Contact
      </h1>
      <p className="mt-2 text-neutral-600">
        Reach out for collaboration, questions, or opportunities.
      </p>
      <ul className="mt-8 space-y-4">
        {contactLinks.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-block text-neutral-700 underline underline-offset-2 hover:text-neutral-900"
            >
              {link.label} →
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
