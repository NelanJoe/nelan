export type SocialLink = {
  label: string;
  name: string;
  href: string;
  icon: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  cover: string;
  href: string;
  tags: string[];
  date: string;
  className?: string;
};

export type Experience = {
  id: string;
  company: string;
};
