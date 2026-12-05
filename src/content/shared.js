// Not translated.
export const brandName = 'LivrExpress'

const unsplash = (id, quality) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&q=${quality}`

export const images = {
  hero: unsplash('1511818966892-d7d671e672a2', 60),
  manifesto: unsplash('1566305977571-5666677c6e98', 30), // faint texture, low quality is enough
}
