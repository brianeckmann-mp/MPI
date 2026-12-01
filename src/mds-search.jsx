import { useEffect, useId, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare, faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, "");

function findResults(entries, query) {
  const terms = query.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  if (!terms.length) return entries.slice(0, 5);

  const key = terms.join("");
  return entries
    .map((entry) => {
      const title = normalize(entry.title);
      const text = normalize([entry.title, entry.group, entry.terms].join(" "));
      const score = title === key ? 0 : title.startsWith(key) ? 1 :
        title.includes(key) ? 2 : terms.every((term) => text.includes(term)) ? 3 : Infinity;
      return { entry, score };
    })
    .filter(({ score }) => Number.isFinite(score))
    .sort((a, b) => a.score - b.score || a.entry.title.localeCompare(b.entry.title))
    .slice(0, 8)
    .map(({ entry }) => entry);
}

export function MdsSearch({ entries, onNavigate }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef(null);
  const listId = useId();
  const results = findResults(entries, query);

  useEffect(() => {
    const shortcut = (event) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey) || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      input.current?.focus();
      input.current?.select();
      setOpen(true);
    };
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);

  function choose(item) {
    setOpen(false);
    setActive(-1);
    setQuery("");
    if (!item.id) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    onNavigate(item.id);
    requestAnimationFrame(() => {
      const title = document.getElementById("mds-page-title");
      title?.setAttribute("tabindex", "-1");
      title?.focus({ preventScroll: true });
    });
  }

  function handleKey(event) {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Escape" && open) {
      event.preventDefault();
      setOpen(false);
      setActive(-1);
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      if (!results.length) return;
      const next = event.key === "ArrowDown"
        ? (active + 1) % results.length
        : (active <= 0 ? results.length - 1 : active - 1);
      setActive(next);
      requestAnimationFrame(() => document.getElementById(`${listId}-${next}`)?.scrollIntoView({ block: "nearest" }));
    } else if (event.key === "Enter" && open && results.length) {
      event.preventDefault();
      choose(results[active < 0 ? 0 : active]);
    }
  }

  return (
    <div className="mds-search" role="search" aria-label="Design system" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        setOpen(false);
        setActive(-1);
      }
    }}>
      <div className="mds-search__field">
        <FontAwesomeIcon icon={faMagnifyingGlass} aria-hidden="true" />
        <input
          ref={input}
          role="combobox"
          aria-label="Search design system"
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={open ? listId : undefined}
          aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
          autoComplete="off"
          placeholder="Search design system"
          value={query}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(-1);
            setOpen(true);
          }}
          onKeyDown={handleKey}
        />
        <kbd aria-hidden="true">{/Mac/i.test(navigator.platform) ? "⌘ K" : "Ctrl K"}</kbd>
      </div>
      {open && <div className="mds-search__popup">
        <div className="mds-search__status" role="status">
          {!results.length ? "No matches. Try a component, token, or topic." : query.trim() ? `${results.length} shown` : "Quick links"}
        </div>
        <ul id={listId} role="listbox" aria-label="Search results">
          {results.map((item, index) => (
            <li
              key={item.id ?? item.href}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === active}
              onPointerMove={() => setActive(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => choose(item)}
            >
              <span>{item.title}</span>
              <small>{item.group}{!item.id && <FontAwesomeIcon icon={faArrowUpRightFromSquare} aria-hidden="true" />}</small>
            </li>
          ))}
        </ul>
      </div>}
    </div>
  );
}
