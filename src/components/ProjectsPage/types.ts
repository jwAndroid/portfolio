export interface Project {
  title: string;
  grad: string;
  chips: string[];
  desc?: string;
  color?: string;
  image?: string;
}

export type FeaturedData = Project & { desc: string };

export type ThumbnailProps = Pick<Project, "image" | "title" | "grad" | "color"> & {
  size?: string;
  label: string;
};

export interface RevealProps {
  visible: boolean;
}

export interface LinkableProps {
  to: string;
}

/* ---------- data ---------- */
