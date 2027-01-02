import Link from "next/link";
import { Fragment } from "react";
import { buttonVariants } from "@/components/ui/button";
import { COFFEE_URL, CONTACT_URL } from "@/lib/links";
import { cn } from "@/lib/utils";

const sections = [
  {
    title: "About",
    description:
      "Selio provides free and easy-to-use tools for protecting, managing, and securing digital documents. From adding watermarks and encrypting PDFs to verifying document authenticity, our goal is to make document security accessible to everyone.",
  },
  {
    title: "Mission",
    description:
      "To make document protection simple, accessible, and free for everyone.",
  },
  {
    title: "Commitment to Privacy",
    description:
      "Your documents belong to you. We prioritize local browser processing whenever possible, minimizing unnecessary file uploads and keeping your documents under your control.",
  },
  {
    title: "Business services",
    description:
      "Help with larger document workflows, custom setups and support for your team.",
    action: {
      name: "Contact us",
      link: CONTACT_URL,
    },
  },
  {
    title: "Donate",
    description:
      "Donations pay for hosting and new tools. Every tool stays free whether you give or not.",
    action: {
      name: "Buy me a Coffee",
      link: COFFEE_URL,
      primary: true,
    },
  },
];

export default function AboutPage() {
  return (
    <section className="flex flex-col px-32 py-12">
      {sections.map((section, index) => (
        <Fragment key={section.title}>
          <div className="flex items-center justify-between gap-8 py-4">
            <div className="flex flex-1 flex-col gap-1">
              <h2 className="text-xl font-bold text-foreground">
                {section.title}
              </h2>
              <p className="text-muted-foreground">{section.description}</p>
            </div>
            {section.action && (
              <Link
                href={section.action.link}
                target={
                  section.action.link.startsWith("http") ? "_blank" : undefined
                }
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({
                    variant: section.action.primary ? "default" : "outline",
                    size: "lg",
                  }),
                  section.action.primary && "bg-foreground"
                )}
              >
                {section.action.name}
              </Link>
            )}
          </div>
          {index !== sections.length - 1 && <hr className="mb-2" />}
        </Fragment>
      ))}
    </section>
  );
}
