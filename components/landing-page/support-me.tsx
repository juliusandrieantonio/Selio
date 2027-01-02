import { Button } from "@/components/ui/button";

export default function SupportMe() {
  return (
    <section className="flex items-start gap-32 px-32 py-12 mt-4 border-b">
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
        <Button variant="outline" size="lg" className="cursor-pointer">
          Buy me a Coffee
        </Button>
      </div>
    </section>
  );
}
