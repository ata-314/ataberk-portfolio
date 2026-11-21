// JSON-LD as one object: a list of nodes becomes {"@context", "@graph"}. A bare
// top-level array is valid, but some readers of ld+json on the page (browser
// extensions seen in /stats errors, Safari) read data["@context"] and threw on it.
type Node = Record<string, unknown>;

export function ldJson(data: Node | Node[]) {
  if (!Array.isArray(data)) return JSON.stringify(data);
  const graph = data.map((node) => {
    const rest = { ...node };
    delete rest["@context"];
    return rest;
  });
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}
