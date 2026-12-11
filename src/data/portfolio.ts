export interface Profile {
  name: string;
  initials: string;
  role: string;
  focus: string;
  location: string;
  about: string;
  socials: {
    github: string;
    linkedin: string;
    email: string;
  };
}

export const profileData: Profile = {
  name: "Abdullah Muhammad Muttaqim",
  initials: "AMM",
  role: "Aspiring Junior Software Developer",
  focus: "Focused on Web Application Development",
  location: "Indonesia",
  about:
    "An Informatics student focused on Web Application Development. Interested in building practical software solutions and continuously improving programming skills through academic, independent, and collaborative projects.",
  socials: {
    github: "https://github.com/abdullohmmuttaqin",
    linkedin: "https://linkedin.com/in/abdullohmmuttaqin",
    email: "abdullah.22eo10034@mhs.unugha.ac.id",
  },
};