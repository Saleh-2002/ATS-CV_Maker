export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  year: string;
  gpa?: string;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  duration: string;
  description: string;
  projects: Project[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
}

export interface CVData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: string[];
  certifications: string[];
  languages: string[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
}