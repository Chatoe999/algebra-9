import { quadratic } from "./quadratic.js";
import { inequalities } from "./inequalities.js";
import { systems } from "./systems.js";
import { arithmetic } from "./arithmetic.js";
import { geometric } from "./geometric.js";
import { combinatorics } from "./combinatorics.js";
import { powers } from "./powers.js";
import { applied } from "./applied.js";

import { quadraticEn } from "./en/quadratic.js";
import { inequalitiesEn } from "./en/inequalities.js";
import { systemsEn } from "./en/systems.js";
import { arithmeticEn } from "./en/arithmetic.js";
import { geometricEn } from "./en/geometric.js";
import { combinatoricsEn } from "./en/combinatorics.js";
import { powersEn } from "./en/powers.js";
import { appliedEn } from "./en/applied.js";

import { localizeCourse } from "./localize.js";
import { getLang } from "../i18n.js";

export const courses = [
  quadratic,
  inequalities,
  systems,
  arithmetic,
  geometric,
  combinatorics,
  powers,
  applied,
];

const overlays = {
  quadratic: quadraticEn,
  inequalities: inequalitiesEn,
  systems: systemsEn,
  arithmetic: arithmeticEn,
  geometric: geometricEn,
  combinatorics: combinatoricsEn,
  powers: powersEn,
  applied: appliedEn,
};

export function getCourses() {
  if (getLang() !== "en") return courses;
  return courses.map((course) => localizeCourse(course, overlays[course.id]));
}

export function getCourse(id) {
  const base = courses.find((c) => c.id === id) || courses[0];
  if (getLang() !== "en") return base;
  return localizeCourse(base, overlays[base.id]);
}

export function getOverlays() {
  return overlays;
}
