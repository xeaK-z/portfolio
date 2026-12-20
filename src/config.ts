// ─────────────────────────────────────────────────────────────
//  Edit this file to make the site yours.
//  Projects live in src/data/projects.yaml
//  Experience lives in src/data/experience.yaml
//  Books live in    src/data/books.yaml
//  Blog posts live in src/content/blog/*.md
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Luke Jason Ariguin', 
  description: 'Software engineering student looking for an internship.', // TODO: used for search engines / link previews

  links: {
    github: 'https://github.com/xeaK-z',
    linkedin: 'https://www.linkedin.com/in/your-handle', // TODO
  },

  // "Who I am" — shown at the top of the home page. One string per paragraph.
  intro: [
    "Hi, I am Luke Jason Ariguin. I'm a 1.1 computer science student from Dublin City University (DCU) who likes building things that are small, fast and useful.", // TODO
    'I care about clean code, good tools, and learning how systems work under the hood.', // TODO
  ],

  // "What I'm currently doing" — shown below the intro. One string per bullet.
  // A "Currently reading ..." bullet is added automatically from the books
  // marked `status: reading` in src/data/books.yaml.
  now: [
    'Right now I am interested in learning machine learning models.',
  ],

  // "Interests" — shown at the bottom of the home page. One string per bullet.
  interests: ['Language learning', 'Fitness', 'Volleyball'],
};
