import type { Block } from "@/data/integrationDetails";
import InlineText from "@/components/detail/InlineText";

// Space above a block depends on the block before it.
function topSpace(block: Block, prev?: Block) {
  if (!prev) return "";
  if (block.type === "heading") return "mt-heading-top";
  if (prev.type === "heading") return prev.level === 2 ? "mt-after-h2" : "mt-after-h3";
  return "mt-block-gap";
}

// Maps each content block to its HTML element.
function ContentBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2 className="text-detail-h2 font-semibold text-foreground">{block.text}</h2>
      ) : (
        <h3 className="text-detail-h3 font-semibold text-foreground">{block.text}</h3>
      );
    case "paragraph":
      return (
        <p>
          <InlineText content={block.content} />
        </p>
      );
    case "list":
      return (
        <ul className="list-disc pl-5">
          {block.items.map((item, i) => (
            <li key={i}>
              <InlineText content={item} />
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-2 border-subtle pl-quote-pad font-medium text-foreground">
          <InlineText content={block.content} />
        </blockquote>
      );
    case "video":
      return (
        <figure className="flex flex-col gap-caption-gap">
          <video src={block.src} controls playsInline preload="metadata" className="w-full rounded-media bg-card" />
          {block.caption && <figcaption className="text-caption">{block.caption}</figcaption>}
        </figure>
      );
  }
}

export default function ContentBlocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-detail-body text-foreground">
      {blocks.map((block, i) => (
        <div key={i} className={topSpace(block, blocks[i - 1])}>
          <ContentBlock block={block} />
        </div>
      ))}
    </div>
  );
}
