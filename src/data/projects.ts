/* ============================================================
   projects.ts  —  LOCAL DATA
   ------------------------------------------------------------
   Copy the object inside the array for each new project you 
   want to add. Make sure the "slug" is unique and matches 
   the URL you want (e.g., "my-project" -> /work/my-project).
   ============================================================ */

export interface Project {
  slug: string;
  title: string;
  tag: string;
  image: string;
  description: string;
  problem: string;
  solution: string;
  results: string;
}

export const projects: Project[] = [
  {
    slug: "project-slug",
    title: "Project Title",
    tag: "Website / App / AI",
    image: "https://your-image-url.com/image.jpg",
    description: "A short one-liner shown on the Work page.",
    problem: "Explain the problem that inspired this project.",
    solution: "Explain how you solved the problem.",
    results: "Explain the results or impact of the project.",
  },
  // Copy and paste the block above to add more projects
];
