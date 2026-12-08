// The address the site is published at on GitHub Pages; used for share cards and structured data.
export const SITE_URL = "https://aghil-hub.github.io/AmmratanshGhildyal.github.io/";

// "/" in the Lovable preview, "/AmmratanshGhildyal.github.io/" in the GitHub Pages build.
const BASE = import.meta.env.BASE_URL;

/** True only in the GitHub Pages build, so analytics never counts preview visits. */
export const IS_PAGES_BUILD = BASE !== "/";

/** Path of a file in public/, valid under whichever base path the build uses. */
export function publicPath(file: string): string {
  return `${BASE}${file}`;
}

export const GA_ID = "G-5G189T6WT8";

export const LINKS = {
  linkedin: "https://www.linkedin.com/in/ammratansh-ghildyal",
  github: "https://github.com/Aghil-hub",
  tableau: "https://public.tableau.com/app/profile/ammratansh.ghildyal8518/vizzes",
} as const;

export const SITE_TITLE = "Ammratansh Ghildyal · Product Analyst & BI";
export const SITE_DESCRIPTION =
  "Ammratansh Ghildyal turns data into product decisions. Product analytics and BI across Mu Sigma, EY and Axis Bank. MS Business Analytics, UIUC '26.";
