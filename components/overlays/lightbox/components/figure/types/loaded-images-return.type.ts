/**
 * Return value of `useLoadedImages`.
 * @interface LoadedImagesReturnProps
 * @property {(src: string) => boolean} isLoaded - Whether an image src finished loading.
 * @property {(src: string) => void} markLoaded - Marks an image src as loaded.
 */
export interface LoadedImagesReturnProps {
  isLoaded: (src: string) => boolean
  markLoaded: (src: string) => void
}
