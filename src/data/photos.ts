// To add a photo, drop the file into src/assets/photography/. It appears automatically.

export interface PhotoCaption {
  title?: string;
  client?: string;
  year?: string;
}

export interface PhotoAsset {
  kind: 'photo';
  id: string;
  filename: string;
  src: string;
  alt: string;
  isCollage: boolean;
  caption?: PhotoCaption;
}

export const photoCaptions: Record<string, PhotoCaption> = {
  'collage-05-shoot-my-work-gallery.jpg': { title: 'Shoot: My Work Gallery', client: 'PHOTOGRAPHY · 2025' },
  'collage-06-event-gallery.jpg': { title: 'Event Gallery', client: 'PHOTOGRAPHY · 2025' },
};

const photoFiles = import.meta.glob('/src/assets/photography/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const getFilename = (path: string) => path.split('/').pop() ?? path;
const sortedPaths = Object.keys(photoFiles).sort((left, right) => left.localeCompare(right, undefined, { numeric: true }));
let photoNumber = 0;

export const photography: PhotoAsset[] = sortedPaths.map((path, index) => {
  const filename = getFilename(path);
  const isCollage = /^collage-/i.test(filename);
  if (!isCollage) photoNumber += 1;
  return {
    kind: 'photo',
    id: `photo-${filename}`,
    filename,
    src: photoFiles[path],
    alt: isCollage ? `Photography collage ${index + 1}` : `Photography by Vedansh Jethwa, photo ${photoNumber}`,
    isCollage,
    caption: photoCaptions[filename],
  };
});

export const collagePhotos = photography.filter((photo) => photo.isCollage);
export const individualPhotos = photography.filter((photo) => !photo.isCollage);
