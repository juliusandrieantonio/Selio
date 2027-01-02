import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-1 items-center gap-24 px-32 py-12 mt-4">
      <div className="flex flex-1 flex-col gap-6">
        <h1 className="text-5xl font-bold text-foreground">
          Protect Your Documents. Keep Your Privacy.
        </h1>
        <p className="text-muted-foreground">
          Free, simple, and secure PDF tools. Watermark, encrypt, and protect
          your documents directly in your browser. Your files stay on your
          device.
        </p>
        <div className="flex gap-4">
          <Button
            variant="default"
            className="bg-foreground cursor-pointer"
            size="lg"
          >
            <Link href="/tools">Explore PDF Tools</Link>
          </Button>
          <Button variant="outline" size="lg" className="cursor-pointer">
            <Link href="/how-it-works">How It Works</Link>
          </Button>
        </div>
      </div>
      <div className="flex flex-1 justify-center self-center h-100">
        <div className="flex flex-col p-10 w-full h-full items-center justify-center rounded-xl border border-foreground border-dashed text-sm gap-2">
          <Upload className="size-[clamp(2rem,5vw,4rem)] text-foreground" />
          <span className="text-lg text-foreground font-bold hidden pointer-fine:inline-block text-center">
            Drop a PDF here
          </span>
          <span className="text-muted-foreground text-center">
            or pick one from your device
          </span>
          <Button
            variant="outline"
            size="lg"
            className="w-full mt-4 cursor-pointer"
          >
            Choose File
          </Button>
          <span className="text-sm text-muted-foreground text-center mt-2">
            Your documents are processed locally. <br /> We don&apos;t upload or
            store your files.
          </span>
        </div>
      </div>
    </div>
  );
}
