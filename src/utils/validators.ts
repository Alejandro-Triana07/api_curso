import { CourseCreateDTO, CourseUpdateDTO, Level } from "../models/course";

function isString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isLevel(value: unknown): value is Level {
  return value === 'básico' || value === 'intermedio' || value === 'avanzado';
}

export function validateCourseCreate(dto: CourseCreateDTO) {
  const errors: string[] = [];

  if (!isString(dto.title)) errors.push("title debe ser string no vacío.");
  if (!isString(dto.description)) errors.push("description debe ser string no vacío.");
  if (!isNumber(dto.durationHours)) errors.push("durationHours debe ser un número.");
  if (!isLevel(dto.level)) errors.push("level debe ser 'básico', 'intermedio' o 'avanzado'.");

  return { valid: errors.length === 0, errors };
}

export function validateCourseUpdate(dto: CourseUpdateDTO) {
  const errors: string[] = [];

  if (dto.title !== undefined && !isString(dto.title)) errors.push("title debe ser string no vacío.");
  if (dto.description !== undefined && !isString(dto.description)) errors.push("description debe ser string no vacío.");
  if (dto.durationHours !== undefined && !isNumber(dto.durationHours)) errors.push("durationHours debe ser un número.");
  if (dto.level !== undefined && !isLevel(dto.level)) errors.push("level debe ser 'básico', 'intermedio' o 'avanzado'.");

  return { valid: errors.length === 0, errors };
}
