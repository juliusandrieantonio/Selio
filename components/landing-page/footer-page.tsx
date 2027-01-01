export default function FooterPage() {
  return (
    <section className="flex items-start justify-between gap-32 px-32 py-4 mt-4">
      <p className="text-xs text-muted-foreground">
        Files are processed locally whenever supported. No account is required
        for basic tools.
      </p>
      <div className="flex items-start gap-8">
        <p className="text-xs text-muted-foreground">© 2027 Selio</p>
        <p className="text-xs text-muted-foreground">
          made with 🫶 by{" "}
          <a
            href="https://github.com/juliusandrieantonio"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            juliusandrieantonio
          </a>
        </p>
      </div>
    </section>
  );
}
