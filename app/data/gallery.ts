export type GalleryImage = {
  /** Path inside the public folder. */
  src: string;
  /** What the image shows, for people who can't see it. */
  alt: string;
};

/**
 * The images that the frames on the home page fade through. Add as many as
 * you like: put the file in public/gallery and append a line here.
 * TODO: replace the placeholders with real photos.
 */
export const galleryImages: GalleryImage[] = [
  { src: "/gallery/photo-1.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-2.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-3.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-4.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-5.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-6.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-7.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-8.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-9.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-10.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-11.png", alt: "Placeholder for a chapter photo" },
  { src: "/gallery/photo-12.png", alt: "Placeholder for a chapter photo" },
];
