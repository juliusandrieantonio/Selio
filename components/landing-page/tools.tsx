import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Fingerprint, LockKeyhole, Merge, Stamp } from "lucide-react";

export default function Tools() {
  const tools = [
    {
      id: 1,
      icon: Stamp,
      name: "Watermark PDF",
      description: "Put text or an image across every page.",
    },
    {
      id: 2,
      icon: LockKeyhole,
      name: "Protect PDF",
      description: "Encrypt a file so it opens only with a password.",
    },
    {
      id: 3,
      icon: Fingerprint,
      name: "Document Fingerprinting",
      description: "Give each recipient a copy you can trace.",
    },
    {
      id: 4,
      icon: Merge,
      name: "Merge PDF",
      description: "Combine several files into one document.",
    },
  ];
  return (
    <section className="flex flex-col gap-4 px-32 py-12">
      <div className="flex w-full items-center justify-between">
        <h2 className="text-2xl font-bold text-foreground">
          Start with a tool
        </h2>
        <p className="text-brand text-sm font-bold">
          <Link href="/">See all 13 tools</Link>
        </p>
      </div>
      <div className="flex w-full gap-4">
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <Card
              key={tool.id}
              className="flex-1 cursor-pointer transition-shadow duration-150 ease-in-out hover:ring-brand"
            >
              <CardHeader className="gap-2">
                <Icon className="size-6 text-brand" />
                <CardTitle>{tool.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p>{tool.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
      <div></div>
    </section>
  );
}
