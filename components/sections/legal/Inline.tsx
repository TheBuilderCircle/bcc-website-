import Link from "next/link";
import type { ReactNode } from "react";

/** `[label](/path)` becomes an internal link and a bare email address becomes a
 * mailto link. Everything else is plain text. */
const TOKEN = /\[([^\]]+)\]\((\/[^)\s]*)\)|([\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

export const linkClass =
  "text-accent-chip-text underline underline-offset-2 hover:text-accent-hover";

export default function Inline({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const [whole, label, path, email] = match;
    nodes.push(
      email ? (
        <a key={key++} href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
      ) : (
        <Link key={key++} href={path} className={linkClass}>
          {label}
        </Link>
      ),
    );
    last = start + whole.length;
  }
  if (last < text.length) nodes.push(text.slice(last));

  return <>{nodes}</>;
}
