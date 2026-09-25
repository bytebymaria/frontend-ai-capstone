# FE-05 — Accessibility Component Notes

## Hand-Built Components

I built three interactive components from scratch in React + TypeScript without using a component library:

* **Modal Dialog** — uses `role="dialog"`, `aria-modal="true"`, and `aria-labelledby`. Focus moves into the dialog when it opens. Tab and Shift+Tab are trapped inside the dialog, Escape closes it, and focus returns to the element that opened it.
* **Tabs** — uses `tablist`, `tab`, and `tabpanel` roles with `aria-selected`, `aria-controls`, and `aria-labelledby`. The active tab uses roving `tabIndex`. ArrowLeft/ArrowRight, Home, and End are supported for keyboard navigation.
* **Disclosure** — uses a button with `aria-expanded` and `aria-controls`. The disclosure can be opened and closed using the keyboard as well as the mouse.

I tested all three components using keyboard-only interaction.

## What shadcn/ui Handles That My Version Does Not

After installing shadcn/ui, I added its Dialog and Tabs components and read the generated source. The generated components use Base UI primitives from `@base-ui/react`.

### 1. Dialog behavior is delegated to an accessibility primitive

My Modal manually implements focus entry, the Tab/Shift+Tab focus trap, Escape handling, and focus restoration.

The shadcn Dialog wrapper delegates these behaviors to Base UI through primitives such as `DialogPrimitive.Root`, `DialogPrimitive.Trigger`, `DialogPrimitive.Popup`, `DialogPrimitive.Close`, and `DialogPrimitive.Backdrop`.

**Gap:** My implementation manually manages these interaction details, while shadcn provides a primitive-based abstraction for them.

###
