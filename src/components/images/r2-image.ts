// R2 public base URL - configure via env or constant
export const R2_PUBLIC_BASE = process.env.GATSBY_R2_PUBLIC_BASE || "https://img.magicoftravels.com"

const BREAKPOINT_SUFFIXES: Record<number, string> = { 2400: "xxl", 1800: "xl", 1200: "lg", 600: "md" }
const SUFFIX_PATTERN = new RegExp(`-(${Object.values(BREAKPOINT_SUFFIXES).join("|")})\\.webp$`)

/**
 * Strip any existing breakpoint suffix from an image path.
 * @param path - Image path that may have a suffix like "-xl.webp"
 * @returns Base path without suffix
 */
const stripR2ImageSuffix = (path: string): string => {
  return path.replace(SUFFIX_PATTERN, "")
}

/**
 * Build the full R2 path from namespace and name.
 * @param namespace - e.g., "asia/cambodia/angkor-wat"
 * @param name - e.g., "angkor-wat-spires"
 * @returns Combined path like "asia/cambodia/angkor-wat/angkor-wat-spires"
 */
export const buildR2Path = (namespace: string, name: string): string => {
  return `${namespace}/${name}`
}

/**
 * Build a full R2 image URL for a given base path and breakpoint width.
 * @param basePath - The image path in R2 (e.g., "asia/cambodia/angkor-wat/angkor-wat-main")
 *                   Can include a breakpoint suffix which will be stripped.
 * @param breakpoint - The breakpoint width (e.g., 1200, 1800)
 * @returns Full URL to the WebP image at that breakpoint
 */
export const buildR2ImagePath = (basePath: string, breakpoint: number): string => {
  const suffix = BREAKPOINT_SUFFIXES[breakpoint]
  if (!suffix) {
    throw new Error(`Unknown breakpoint: ${breakpoint}. Valid: ${Object.keys(BREAKPOINT_SUFFIXES).join(", ")}`)
  }
  const cleanPath = stripR2ImageSuffix(basePath)
  return `${R2_PUBLIC_BASE}/${cleanPath}-${suffix}.webp`
}

/**
 * Build a full R2 image URL from namespace and name at a specific breakpoint.
 * @param namespace - The namespace/path prefix (e.g., "asia/cambodia/angkor-wat")
 * @param name - The image name/slug (e.g., "angkor-wat-spires")
 * @param breakpoint - The breakpoint width (e.g., 1200, 1800)
 * @returns Full URL to the WebP image at that breakpoint
 */
export const buildR2ImageUrl = (namespace: string, name: string, breakpoint?: number): string => {
  const basePath = buildR2Path(namespace, name)
  return breakpoint ? buildR2ImagePath(basePath, breakpoint) : `${R2_PUBLIC_BASE}/${basePath}.webp`
}

/**
 * Build a srcSet string for responsive images from namespace and name.
 * @param namespace - The namespace/path prefix
 * @param name - The image name/slug
 * @param breakpoints - Array of breakpoint widths
 * @returns srcSet string for use in <img srcSet={...}>
 */
export const buildR2SrcSet = (namespace: string, name: string, breakpoints: number[]): string => {
  const basePath = buildR2Path(namespace, name)
  return breakpoints.map((w) => `${buildR2ImagePath(basePath, w)} ${w}w`).join(",\n")
}

/**
 * Build a srcSet string for responsive images from a base path.
 * @param basePath - The image path in R2
 * @param breakpoints - Array of breakpoint widths
 * @returns srcSet string for use in <img srcSet={...}>
 * @deprecated Use buildR2SrcSet(namespace, name, breakpoints) instead
 */
export const buildR2SrcSetFromPath = (basePath: string, breakpoints: number[]): string => {
  return breakpoints.map((w) => `${buildR2ImagePath(basePath, w)} ${w}w`).join(",\n")
}
