import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Not found" };

export default function NotFound() {
  return (
    <section className="pt-14 pb-[120px] md:pt-[88px]">
      <p className="font-mono text-[12px] text-dim">error 404</p>
      <h1 className="headline mt-4 max-w-[20ch]">
        <b>Nothing shipped here</b> yet. The page you&apos;re looking for doesn&apos;t exist.
      </h1>
      <div className="mt-8 flex gap-2.5">
        <Button href="/" variant="primary">
          Back home
        </Button>
        <Button href="/projects">See projects</Button>
      </div>
    </section>
  );
}
