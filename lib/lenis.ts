import type Lenis from "lenis";

// One Lenis instance for the whole page, so other components can pause or resize it.
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;
