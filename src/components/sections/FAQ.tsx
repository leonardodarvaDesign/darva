import { ChevronDown } from "lucide-react";
import Container from "@/src/components/ui/Container";

const questions = [
  "Question 001",
  "Question 002",
  "Question 002",
  "Question 002",
  "Question 002",
  "Question 002",
];

const answer =
  "Darva brings the tools your logistics team needs together in one place, from driver onboarding and workforce management to fleet and finance.";

export default function FAQ() {
  return (
    <section id="faq" className="pt-20 pb-24 sm:mt-[158px] sm:pt-0 sm:pb-32">
      <Container>
        <div className="mx-auto max-w-[900px]">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary-dark">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
          </div>
          <div className="space-y-3">
            {questions.map((question, index) => (
              <details
                key={`${question}-${index}`}
                open={index === 0}
                className="group rounded-xl border border-border bg-white px-5 py-4 open:border-primary"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-muted transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
