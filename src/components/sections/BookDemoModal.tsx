"use client";

import { ChevronDown, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Button from "@/src/components/ui/Button";

type BookDemoModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const fieldClassName =
  "h-8 w-full rounded-md border border-[#838383] bg-white px-3 text-sm shadow-[0_1px_2px_rgba(0,0,0,0.1)] outline-none focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20";

function SelectField({
  id,
  label,
  options,
}: {
  id: string;
  label: string;
  options: string[];
}) {
  return (
    <label htmlFor={id} className="flex min-w-0 flex-col gap-1 text-sm leading-5">
      {label}
      <span className="relative block">
        <select
          id={id}
          name={id}
          defaultValue=""
          className={`${fieldClassName} appearance-none pr-9 text-muted`}
        >
          <option value="" disabled>
            Select
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="text-foreground">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          size={18}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-foreground"
        />
      </span>
    </label>
  );
}

export default function BookDemoModal({
  isOpen,
  onClose,
}: BookDemoModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog) {
      return;
    }

    const bodyOverflow = document.body.style.overflow;
    const documentOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    if (!dialog.open) {
      dialog.showModal();
    }

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = documentOverflow;
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  function handleClose() {
    setSubmitError("");
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      id="book-demo-dialog"
      aria-labelledby="book-demo-title"
      aria-modal="true"
      onClose={handleClose}
      onClick={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const clickedOutside =
          event.clientX < bounds.left ||
          event.clientX > bounds.right ||
          event.clientY < bounds.top ||
          event.clientY > bounds.bottom;

        if (event.target === event.currentTarget && clickedOutside) {
          event.currentTarget.close();
        }
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(560px,calc(100vw-2rem))] overflow-y-auto overscroll-contain rounded-lg border border-border bg-white p-6 text-foreground shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop:bg-black/70"
    >
      <div className="flex items-center justify-between">
        <h2
          id="book-demo-title"
          className="text-lg font-semibold leading-7 text-foreground"
        >
          Book a Free Demo
        </h2>
        <button
          type="button"
          aria-label="Close demo request"
          onClick={() => dialogRef.current?.close()}
          className="rounded-md p-1 text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <X aria-hidden="true" size={24} strokeWidth={1.8} />
        </button>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitError(
            "Demo requests can't be sent yet because no submission service is configured.",
          );
        }}
        className="mt-4"
      >
        <div className="flex flex-col gap-4">
          <label
            htmlFor="demo-full-name"
            className="flex flex-col gap-1 text-sm leading-5"
          >
            Full Name
            <input
              id="demo-full-name"
              name="fullName"
              autoFocus
              autoComplete="name"
              required
              className={fieldClassName}
            />
          </label>
          <label
            htmlFor="demo-email"
            className="flex flex-col gap-1 text-sm leading-5"
          >
            Work Email
            <input
              id="demo-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={fieldClassName}
            />
          </label>
          <label
            htmlFor="demo-phone"
            className="flex flex-col gap-1 text-sm leading-5"
          >
            Phone
            <input
              id="demo-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={fieldClassName}
            />
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label
              htmlFor="demo-company"
              className="flex min-w-0 flex-col gap-1 text-sm leading-5"
            >
              Company
              <input
                id="demo-company"
                name="company"
                autoComplete="organization"
                className={fieldClassName}
              />
            </label>
            <SelectField
              id="demo-fleet-size"
              label="Fleet Size"
              options={["1-10", "11-50", "51-200", "201-500", "500+"]}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField
              id="demo-subject"
              label="Subject"
              options={[
                "New business enquiry",
                "Product information",
                "Partnership",
                "Other",
              ]}
            />
            <SelectField
              id="demo-referral"
              label="How did you find us?"
              options={[
                "Search engine",
                "Social media",
                "Referral",
                "Event",
                "Other",
              ]}
            />
          </div>

          <label
            htmlFor="demo-message"
            className="flex flex-col gap-1 text-sm leading-5"
          >
            Tell us a little more
            <textarea
              id="demo-message"
              name="message"
              placeholder="What would you like to improve across your operations?"
              className="h-[76px] w-full resize-y rounded-md border border-[#838383] bg-white px-3 py-1.5 text-sm leading-5 shadow-[0_1px_2px_rgba(0,0,0,0.1)] outline-none placeholder:text-muted focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20"
            />
          </label>
        </div>

        <p className="mt-4 text-sm leading-5">
          By sending this form you agree to our{" "}
          <a
            href="#privacy"
            className="ui-button font-bold text-foreground underline underline-offset-2"
          >
            Privacy Policy
          </a>
        </p>
        {submitError && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {submitError}
          </p>
        )}
        <div className="mt-4 flex justify-end border-t border-border pt-4">
          <Button
            type="submit"
            className="!h-9 !w-full !max-h-none !rounded-lg !px-4 !py-2 sm:!w-[calc(50%-8px)]"
          >
            Talk to our team
          </Button>
        </div>
      </form>
    </dialog>
  );
}
