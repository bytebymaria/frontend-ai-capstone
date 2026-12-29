"use client";

import { useState } from "react";
import Modal from "./components/Modal";

export default function PlaygroundPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-3xl font-bold">Accessibility Playground</h1>

        <p className="mt-2 text-gray-600">
          Testing our hand-built accessible components.
        </p>

        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="mt-8 rounded-lg bg-black px-5 py-3 text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
        >
          Open Modal
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Main Character Moment"
        >
          <p className="text-gray-700">
            This modal is built from scratch without a component library.
          </p>

          <div className="mt-6 flex gap-3">
            <button
              type="button"
              className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
            >
              Cancel
            </button>

            <button
              type="button"
              className="rounded-lg bg-black px-4 py-2 text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black"
            >
              Continue
            </button>
          </div>
        </Modal>
      </div>
    </main>
  );
}