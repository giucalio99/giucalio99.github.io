/**
 * INSEGNAMENTO / TUTORATO
 * Ogni voce è un corso. "role" es. Teaching Assistant, Tutor, Lecturer.
 * Lingue: title, degree e institution restano come li scrivi (titolo sempre in inglese);
 * role, description e period si traducono → { en: "...", it: "..." }.
 */

import type { Localized } from "../i18n/utils";

export interface Course {
  title: string;
  role: Localized;
  institution: string;
  degree?: string; // es. "B.Sc. in Computer Science"
  period: Localized; // es. "A.Y. 2025/26"
  description?: Localized;
  href?: string;
}

export const courses: Course[] = [
  {
    title: "Numerical Methods for Molecular Simulation",
    role: { en: "Teaching Assistant", it: "Esercitatore" },
    institution: "Politecnico di Milano",
    degree: "M.Sc. in Chemical Engineering",
    period: { en: "A.Y. 2023/24", it: "A.A. 2023/24" },
    description: {
      en: "Implementation of numerical methods for molecular dynamics in MATLAB. ",
      it: "Implementazione in MATLAB di metodi numerici per la dinamica molecolare.",
    },
  },
  {
    title: "Advanced Methods for Scientific Computing",
    role: { en: "Tutor", it: "Tutor" },
    institution: "Politecnico di Milano",
    degree: "M.Sc. in High Performance Computing",
    period: { en: "A.Y. 2024/25", it: "A.A. 2024/25" },
    description: {
      en: "Tutoring students on projects focused on parallel programming implementation in C++",
      it: "Tutoraggio degli studenti in progetti di programmazione parallela in C++.",
    },
  },
  {
    title: "Numerical Analysis",
    role: { en: "Teaching Assistant", it: "Esercitatore" },
    institution: "Politecnico di Milano",
    degree: "M.Sc. in Computer Science and Engineering",
    period: { en: "A.Y. 2024/25", it: "A.A. 2024/25" },
    description: {
      en: "MATLAB-based laboratory sessions on fundamentals topics in numerical analysis.",
      it: "Laboratori in MATLAB su argomenti fondamentali dell'analisi numerica.",
    },
  },
];

/** Tesi supervisionate / offerte (opzionale: lascia [] per nascondere la sezione). */
export const theses: { title: string; student?: string; year?: string }[] = [];
