import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { COFFEE_URL } from "@/lib/links";

export default function SupportMe() {
  return (
    <section className="flex items-start gap-32 px-32 py-12 mt-4">
      <div className="flex flex-1 flex-col gap-2">
        <h2 className="text-xl font-bold text-foreground">
          Free for everyday use
        </h2>
        <p className="text-sm text-muted-foreground">
          If the tools save you time, a donation helps keep them free for
          everyone.
        </p>
      </div>
      <div className="flex flex-col gap-1">
        <Link
          href={COFFEE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          Buy me a Coffee
        </Link>
      </div>
    </section>
  );
}
