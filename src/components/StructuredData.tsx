export default function StructuredData({ data }: { data: Record<string, unknown> }) {
  // RSS titles and repository descriptions may contain HTML, including closing tags.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
