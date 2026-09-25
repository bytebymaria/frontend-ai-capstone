"use client";

import { useId, useState } from "react";

type DisclosureProps = {
  title: string;
  children: React.ReactNode;
};

export default function Disclosure({
  title,
  children,
}: DisclosureProps) {
  const [isOpen, setIsOpen] = useState(false);
  const contentId = useId();

  return (
    <div className="rounded-lg border border-gray-200">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full items-center justify-between p-4 text-left font-semibold focus:outline-none focus:ring-2 focus:ring-inset focus:ring-black"
      >
        <span>{title}</span>

        <span aria-hidden="true">{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div
          id={contentId}
          className="border-t border-gray-200 p-4 text-gray-700"
        >
          {children}
        </div>
      )}
    </div>
  );
}