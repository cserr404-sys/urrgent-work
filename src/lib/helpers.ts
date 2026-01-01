import { PlaceHolderImages, type ImagePlaceholder } from './placeholder-images';

const fallbackImage: ImagePlaceholder = {
    id: 'fallback',
    description: 'A generic placeholder image',
    imageUrl: 'https://picsum.photos/seed/fallback/1200/800',
    imageHint: 'placeholder'
}

export function getPlaceholderImage(id: string | undefined): ImagePlaceholder {
  if (!id) {
    return fallbackImage;
  }
  const image = PlaceHolderImages.find(img => img.id === id);
  return image || fallbackImage;
}
