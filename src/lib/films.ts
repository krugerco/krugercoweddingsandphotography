// Wedding films on YouTube (Kruger Co. Productions channel). Used for the film covers and for
// VideoObject structured data, which helps Google and AI search show the films.
export type Film = { id: string; name: string; description: string; uploadDate: string; duration?: string; thumb?: string };

export const FILMS: Record<string, Film> = {
  firstLook: {
    id: "_pn-J9UGXNo",
    name: "First Looks: Sam & Kyra",
    description: "From family and friends to seeing each other for the first time, Sam and Kyra's wedding day was full of genuine reactions. A first look film by Kruger Co., Iowa wedding videographers.",
    uploadDate: "2026-11-19",
  },
  recap: {
    id: "miNUol3YFX0",
    name: "The Bortschellers: Iowa wedding recap film",
    description: "A fun, relaxed Iowa wedding recap film: getting ready, the ceremony, speeches, dancing and messages from friends and family. Filmed by Kruger Co.",
    uploadDate: "2026-07-22",
    duration: "PT4M27S",
  },
  ceremony: {
    id: "gYgUx5eSD5Q",
    name: "Sam & Kyra Young: full wedding ceremony film",
    description: "The full wedding ceremony of Sam and Kyra Young, filmed by Kruger Co. Productions in Iowa.",
    uploadDate: "2026-09-22",
    duration: "PT26M10S",
    thumb: "https://i.ytimg.com/vi/_pn-J9UGXNo/maxres2.jpg",
  },
};

export const filmThumb = (f: Film) => f.thumb ?? `https://i.ytimg.com/vi/${f.id}/maxresdefault.jpg`;

export const videoSchema = (f: Film) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: f.name,
  description: f.description,
  thumbnailUrl: [filmThumb(f)],
  uploadDate: f.uploadDate,
  ...(f.duration ? { duration: f.duration } : {}),
  embedUrl: `https://www.youtube-nocookie.com/embed/${f.id}`,
  contentUrl: `https://www.youtube.com/watch?v=${f.id}`,
  publisher: { "@type": "Organization", name: "Kruger Co. Weddings & Portraits" },
});
