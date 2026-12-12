/**
 * INSEGNAMENTO / TUTORATO
 * Ogni voce è un corso. "role" es. Teaching Assistant, Tutor, Lecturer.
 */
export interface Course {
  title: string;
  role: string;
  institution: string;
  degree?: string; // es. "B.Sc. in Computer Science"
  period: string; // es. "A.Y. 2025/26"
  description?: string;
  href?: string;
}

export const courses: Course[] = [
  {
    title: "Numerical Methods for Molecular Simulation",
    role: "Teaching Assistant",
    institution: "Politecnico di Milano",
    degree: "M.Sc. in Chemical Engineering",
    period: "A.Y. 2023/24",
    description: "Implementation of numerical methods for molecular dynamics in MATLAB. ",
  },
  {
    title: "Advanced Methods for Scientific Computing",
    role: "Tutor",
    institution: "Politecnico di Milano",
    degree: "M.Sc. in High Performance Computing",
    period: "A.Y. 2024/25",
    description: "Tutoring students on projects focused on parallel programming implementation in C++",
  },
  {
    title: "Numerical Analysis",
    role: "Teaching Assistant",
    institution: "Politecnico di Milano",
    degree: "M.Sc. in Computer Science and Engineering",
    period: "A.Y. 2024/25",
    description: "MATLAB-based laboratory sessions on fundamentals topics in numerical analysis.",
  },
];

/** Tesi supervisionate / offerte (opzionale: lascia [] per nascondere la sezione). */
export const theses: { title: string; student?: string; year?: string }[] = [];
