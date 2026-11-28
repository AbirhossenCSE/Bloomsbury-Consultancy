// Keep the authored page metadata authoritative while retaining Wix's consent,
// verification and other site scripts. Wix's default tags arrive after the page.
export function normalizeHead(document: string): string {
  return document.replace(/(<head\b[^>]*>)([\s\S]*?)(<\/head>)/i, (_, open, head, close) => {
    const seen = new Set<string>();
    const attribute = (tag: string, name: string) => {
      const match = tag.match(new RegExp('\\b' + name + '\\s*=\\s*(?:"([^"]*)"|\x27([^\x27]*)\x27|([^\\s>]+))', 'i'));
      return match ? (match[1] ?? match[2] ?? match[3]) : undefined;
    };
    const hasAuthoredSchema = /<script\s+type="application\/ld\+json">/i.test(head);
    const clean = head.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<title\b[^>]*>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>/gi, (tag: string) => {
      let key: string | undefined;
      if (hasAuthoredSchema && /^<script\b/i.test(tag)) {
        const openingTag = tag.slice(0, tag.indexOf('>') + 1);
        if (attribute(openingTag, 'wix-seo-tag') === 'true'
          && attribute(openingTag, 'schemaType') === 'static-page-home-page-schema') return '';
      }
      if (/^<title\b/i.test(tag)) key = 'title';
      else if (/^<meta\b/i.test(tag)) {
        const name = attribute(tag, 'name') ?? attribute(tag, 'property');
        if (name) key = 'meta:' + name.toLowerCase();
      } else if (/^<link\b/i.test(tag) && attribute(tag, 'rel')?.toLowerCase() === 'canonical') key = 'canonical';
      if (!key) return tag;
      // Remove only duplicate Wix defaults, never unique tags or scripts.
      if (seen.has(key) && /\bwix-seo-tag\s*=/i.test(tag)) return '';
      seen.add(key);
      return tag;
    });
    return open + clean + close;
  });
}
