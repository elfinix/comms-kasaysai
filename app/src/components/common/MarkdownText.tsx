import ReactMarkdown from "react-markdown";

interface MarkdownTextProps {
  content: string;
  className?: string;
}

/**
 * Clean, CommonMark-compliant Markdown renderer for KAI feedback.
 * Replaces fragile hand-rolled regex parsing with react-markdown.
 */
function MarkdownText({ content, className = "" }: MarkdownTextProps) {
  return (
    <div
      className={`space-y-2.5 text-[15px] font-normal text-[#3B2112] leading-[1.7] w-full ${className}`}
    >
      <ReactMarkdown
        components={{
          p: ({ children }) => <p className="leading-[1.7] text-pretty">{children}</p>,
          strong: ({ children }) => (
            <strong className="font-bold text-[#2A160B]">{children}</strong>
          ),
          em: ({ children }) => <em className="italic">{children}</em>,
          ul: ({ children }) => (
            <ul className="list-disc pl-5 space-y-1.5">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-5 space-y-1.5">{children}</ol>
          ),
          li: ({ children }) => <li className="leading-[1.65]">{children}</li>,
          h1: ({ children }) => (
            <p className="font-display text-base font-bold text-[#4C2C17] pt-1">
              {children}
            </p>
          ),
          h2: ({ children }) => (
            <p className="font-display text-[15px] font-bold text-[#4C2C17] pt-1">
              {children}
            </p>
          ),
          h3: ({ children }) => (
            <p className="font-display text-sm font-bold text-[#4C2C17] pt-1">
              {children}
            </p>
          ),
          code: ({ children }) => (
            <code className="rounded bg-[#4C2C17]/10 px-1.5 py-0.5 font-mono text-[0.9em] text-[#016180]">
              {children}
            </code>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}

export default MarkdownText;
