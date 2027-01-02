import Link from "next/link";
import { Fragment } from "react";

export default function About() {
  const processes = [
    {
      title: "Processed locally",
      description: "Files are processed on your device whenever supported.",
    },
    {
      title: "Not permanently stored",
      description: "Close the tab and your document is gone from the page.",
    },
    {
      title: "No account required",
      description:
        "Open a basic tool and use it. There is nothing to sign up for.",
    },
    {
      title: "You stay in control",
      description:
        "You choose what to add, what to remove and where to save it.",
    },
  ];

  return (
    <section className="flex min-h-100 items-start gap-32 px-32 py-12 mt-4 border bg-secondary">
      <div className="flex flex-2 flex-col gap-4">
        <h2 className="text-3xl font-bold text-foreground">
          Your file never has to leave this tab
        </h2>
        <p className="text-md text-muted-foreground">
          The tools run inside your browser, on your own computer or phone.
        </p>
        <p className="text-brand text-sm font-bold">
          <Link href="/how-it-works">How It Works</Link>
        </p>
      </div>
      <div className="flex flex-col flex-3 gap-1">
        {processes.map((process, index) => (
          <Fragment key={index}>
            <p className="text-foreground text-sm font-bold">{process.title}</p>
            <p className="text-sm text-muted-foreground">
              {process.description}
            </p>
            {index !== processes.length - 1 && <hr className="mt-4 mb-4" />}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
