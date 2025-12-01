export type Level = 'básico' | 'intermedio' | 'avanzado';
export interface Course {
  id: number;
  title: string;
  description: string;
  durationHours: number;
  level: Level;
}

export interface CourseCreateDTO {
  title: unknown;
  description: unknown;
  durationHours: unknown;
  level: unknown;
}

export interface CourseUpdateDTO {
  title?: unknown;
  description?: unknown;
  durationHours?: unknown;
  level?: unknown;
}
