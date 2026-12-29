import { STRAPI_URL } from 'astro:env/server';

interface ImageFormat {
  url: string;
  width: number;
}

interface ImageFormats {
  small?: ImageFormat;
  medium?: ImageFormat;
  large?: ImageFormat;
}

interface StrapiImage {
  url: string;
  formats?: unknown;
}

export const absoluteUrl = (url: string): string =>
  url.startsWith('http') ? url : `${STRAPI_URL}${url}`;

/**
 * `src` and `srcset` from Strapi's resized copies (500 to 1000 px wide), since
 * uploads are full-size camera files. The original is only a fallback for
 * images too small to have any copies.
 */
export const responsivePhoto = (image: StrapiImage): { src: string; srcset?: string } => {
  const formats = (image.formats ?? {}) as ImageFormats;
  const copies = [formats.small, formats.medium, formats.large].filter((f) => f !== undefined);
  return {
    src: absoluteUrl(copies.at(-1)?.url ?? image.url),
    srcset: copies.map((f) => `${absoluteUrl(f.url)} ${f.width}w`).join(', ') || undefined,
  };
};
