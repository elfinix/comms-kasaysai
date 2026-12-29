import type { ReactNode } from "react";

interface RichTextProps {
  text: string;
  strongClassName?: string;
}

/**
 * Lightweight inline formatter supporting **bold** and *italic* markers
 * so lesson copy stays readable without raw HTML or markdown dependencies.
 */
function RichText({
  text,
  strongClassName = "font-semibold text-[#2A160B]",
}: RichTextProps) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

  const nodes: ReactNode[] = tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={idx} className={strongClassName}>
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return token;
  });

  return <>{nodes}</>;
}

export default RichText;
