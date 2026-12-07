/**
 * Site feature switches. Set one to false, commit and push, and the site rebuilds
 * without it.
 */
export const FEATURES = {
  /**
   * The Petrophysics Museum, the walk-through museum of well logging: its headline card
   * at the top of the labs page and its banner on the home page. The museum itself stays
   * at /labs/petrophysics-museum/ either way (to hide it from search engines as well, republish it
   * from its own project with `npm run publish:site -- --unlisted`).
   */
  petrophysicsMuseum: false,
};
