/** Fake "photos" for the swipe demo: pure CSS gradients, so the site ships
 *  no real pictures and needs no image rights. `keep` drives the direction. */
export type DemoPhoto = { id: string; label: string; keep: boolean; background: string }

export const demoPhotos: DemoPhoto[] = [
  {
    id: 'sunset',
    label: 'Pôr do sol',
    keep: true,
    background:
      'radial-gradient(circle at 50% 78%, #ffd27a 0 9%, transparent 10%), linear-gradient(180deg, #2b2d6e 0%, #b8487a 45%, #ff8a4c 70%, #1c2a3a 71%, #0e1a26 100%)',
  },
  {
    id: 'screenshot',
    label: 'Print antigo',
    keep: false,
    background:
      'repeating-linear-gradient(180deg, #e9e9ee 0 46px, #ffffff 46px 92px), linear-gradient(#fff, #fff)',
  },
  {
    id: 'forest',
    label: 'Trilha',
    keep: true,
    background:
      'linear-gradient(160deg, transparent 55%, #0f3d2a 56%), linear-gradient(200deg, transparent 50%, #17573a 51%), linear-gradient(180deg, #bfe3ff 0%, #e9f6ff 45%, #2f7a4f 46%, #123d27 100%)',
  },
  {
    id: 'blurry',
    label: 'Foto tremida',
    keep: false,
    background:
      'radial-gradient(ellipse at 40% 45%, #8a8f99 0%, #5c616b 35%, #3b3f46 70%, #2a2d33 100%)',
  },
  {
    id: 'beach',
    label: 'Praia',
    keep: true,
    background:
      'linear-gradient(180deg, #7fd0ff 0%, #c6ecff 42%, #1d8fd1 43%, #39b2e6 62%, #f2d8a6 63%, #e8c58a 100%)',
  },
]
