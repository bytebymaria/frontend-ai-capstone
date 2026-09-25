"use client";

import { useId, useState, type KeyboardEvent } from "react";

type Tab = {
  id: string;
  label: string;
  content: string;
};

type TabsProps = {
  tabs: Tab[];
};

export default function Tabs({ tabs }: TabsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const tabListId = useId();

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    let nextTab = activeTab;

    if (event.key === "ArrowRight") {
      nextTab = (activeTab + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextTab = (activeTab - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextTab = 0;
    } else if (event.key === "End") {
      nextTab = tabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    setActiveTab(nextTab);

    const nextButton = document.getElementById(
      `${tabListId}-tab-${nextTab}`
    );

    nextButton?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Example tabs"
        className="flex gap-2 border-b border-gray-300"
      >
        {tabs.map((tab, index) => {
          const isActive = index === activeTab;

          return (
            <button
              key={tab.id}
              id={`${tabListId}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${tabListId}-panel-${index}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(index)}
              onKeyDown={handleKeyDown}
              className={`px-4 py-2 focus:outline-none focus:ring-2 focus:ring-black ${
                isActive
                  ? "border-b-2 border-black font-semibold"
                  : "text-gray-500"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {tabs.map((tab, index) => {
        if (index !== activeTab) return null;

        return (
          <div
            key={tab.id}
            id={`${tabListId}-panel-${index}`}
            role="tabpanel"
            aria-labelledby={`${tabListId}-tab-${index}`}
            tabIndex={0}
            className="mt-4 rounded-lg border border-gray-200 p-5"
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}