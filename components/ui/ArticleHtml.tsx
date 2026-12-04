/**
 * Renders a pre-sanitised article body.
 *
 * Deliberately a server component with no client JavaScript: the HTML is
 * authored and checked at build time, so there is nothing to hydrate. It also
 * does NOT run the markdown converter, which would mangle real HTML such as
 * <figure> and <table>.
 */
export function ArticleHtml({ html, className = "" }: { html: string; className?: string }) {
  return (
    <div
      className={`prose prose-article max-w-none ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
