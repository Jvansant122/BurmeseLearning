/** The folder the site is served from, always ending in "/". */
export const HOME = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;

/** Turns "words/" into a full path on this site. */
export const to = (path = ''): string => HOME + path;
