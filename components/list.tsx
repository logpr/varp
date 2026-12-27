import Link from "next/link";

import { SharedTitle } from "@/components/shared-title";
import { FORWARD } from "@/components/transitions";

export interface ListItem {
  name: string;
  href?: string;
  text?: React.ReactNode;
}

/** Names on the left, what they are on the right. */
export function List({ items }: { items: ListItem[] }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.name}>
          <Name {...item} />
          {item.text && <div className="list-text">{item.text}</div>}
        </li>
      ))}
    </ul>
  );
}

function Name({ name, href }: ListItem) {
  if (!href) return <span className="list-name">{name}</span>;
  if (href.startsWith("http")) {
    return (
      <a className="list-name" href={href} target="_blank" rel="noopener noreferrer">
        {name}
      </a>
    );
  }
  return (
    <Link className="list-name" href={href} transitionTypes={FORWARD}>
      <SharedTitle href={href}>
        <span>{name}</span>
      </SharedTitle>
    </Link>
  );
}
