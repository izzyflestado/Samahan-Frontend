import type { Inline } from "@/data/integrationDetails";

// Renders a mix of plain text, links and inline code.
export default function InlineText({ content }: { content: Inline[] }) {
  return content.map((part, i) => {
    if (typeof part === "string") return part;
    if ("code" in part) {
      return (
        <code key={i} className="rounded-code border border-code-border bg-code-bg px-code-x py-px font-mono text-code">
          {part.code}
        </code>
      );
    }
    return (
      <a key={i} href={part.href} className="rounded-sm text-foreground underline underline-offset-2 hover:text-muted">
        {part.text}
      </a>
    );
  });
}
