/**
 * Tech stack — grouped for the "toolkit" bento on the home page.
 * `slug` is the Simple Icons name (https://simpleicons.org); leave it null to
 * fall back to a generic icon.
 */
export const techGroups = [
  { id: 'data', title: 'Data & Analysis', blurb: 'From raw tables to answers people can act on.' },
  { id: 'workflow', title: 'Workflow', blurb: 'Where experiments live and get shared.' },
  { id: 'build', title: 'Engineering & Web', blurb: 'Shipping the results as software.' },
];

export const techStack = [
  { name: 'Python', slug: 'python', group: 'data', desc: 'Data Analysis & Programming' },
  { name: 'SQL', slug: null, group: 'data', desc: 'Database Query & Data Processing' },
  { name: 'Pandas', slug: 'pandas', group: 'data', desc: 'Data Manipulation' },
  { name: 'NumPy', slug: 'numpy', group: 'data', desc: 'Numerical Computing' },
  { name: 'Matplotlib', slug: null, group: 'data', desc: 'Data Visualization' },
  { name: 'Google Colab', slug: 'googlecolab', group: 'workflow', desc: 'Data Analysis Environment' },
  { name: 'Jupyter Notebook', slug: 'jupyter', group: 'workflow', desc: 'Interactive Analysis' },
  { name: 'C++', slug: 'cplusplus', group: 'build', desc: 'Robotics Programming' },
  { name: 'C', slug: 'c', group: 'build', desc: 'Programming' },
  { name: 'HTML', slug: 'html5', group: 'build', desc: 'Web Structure' },
  { name: 'CSS', slug: 'css', group: 'build', desc: 'Web Styling' },
  { name: 'JavaScript', slug: 'javascript', group: 'build', desc: 'Frontend Development' },
];
