import { useEffect, useState } from "react";
import { sections, type SectionId } from "./sections";

function useActiveSection() {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const anchors = sections.map(({ id }) => ({
      id,
      element: document.getElementById(id)!,
    }));

    function update() {
      const root = document.documentElement;
      const inset = parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
      const remaining = root.scrollHeight - root.clientHeight - window.scrollY;

      // Several anchors can share the bottom scroll position on a tall screen.
      if (remaining <= 1) {
        const target = anchors.find(
          ({ id }) => id === window.location.hash.slice(1),
        );
        setActive(
          target && target.element.getBoundingClientRect().top >= inset - 2
            ? target.id
            : "contact",
        );
        return;
      }

      // Move the reading position toward the middle near the end of the page.
      const marker = Math.max(inset, root.clientHeight / 2 - remaining);
      let current: SectionId = "about";
      for (const { id, element } of anchors) {
        if (element.getBoundingClientRect().top > marker) break;
        current = id;
      }
      setActive(current);
    }

    // The dev server renders on the client, after native fragment navigation.
    if (import.meta.env.DEV && window.location.hash) {
      document
        .getElementById(window.location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
    }
    update();
    const events = ["scroll", "resize", "hashchange", "pageshow"];
    for (const event of events)
      window.addEventListener(event, update, { passive: true });
    return () => {
      for (const event of events) window.removeEventListener(event, update);
    };
  }, []);

  return active;
}

export default function Header() {
  const active = useActiveSection();
  return (
    <header>
      <a className="brand" href="#">
        Melody Wu
      </a>
      <nav aria-label="Main navigation">
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </header>
  );
}
