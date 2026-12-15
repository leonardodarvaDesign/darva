import { ArrowRight, Truck } from "lucide-react";
import Container from "@/src/components/ui/Container";

export default function PlansCTA() {
  return (
    <section
      id="contact"
      className="relative isolate mt-16 flex min-h-[560px] items-center overflow-hidden bg-dark text-white sm:mt-[134px] sm:min-h-[772px]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(85,197,208,0.32),transparent_42%),linear-gradient(110deg,#102a2b_0%,#173b3d_55%,#102a2b_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute -right-20 top-1/2 -z-10 -translate-y-1/2 text-white/[0.08]"
      >
        <Truck size={560} strokeWidth={0.65} />
      </div>
      <Container className="py-20 sm:py-28">
        <div className="max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            Built by logistics people
          </p>
          <h2 className="mt-4 font-display text-4xl font-normal leading-tight sm:text-6xl">
            To Logistics
            <br />
            from Logistics
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-white/75">
            Tools shaped by real experience, helping logistics teams do their
            best work and grow with confidence.
          </p>
          <a
            href="#plans"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-dark transition hover:bg-white"
          >
            See Plans <ArrowRight size={17} />
          </a>
        </div>
      </Container>
    </section>
  );
}
