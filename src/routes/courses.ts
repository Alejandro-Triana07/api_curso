import express, { Request, Response } from 'express';
import { Course, CourseCreateDTO, CourseUpdateDTO } from '../models/course';
import { validateCourseCreate, validateCourseUpdate } from '../utils/validators';
const router = express.Router();

let courses: Course[] = [];
let nextId = 1;

function findCourseIndexById(id: number) {
  return courses.findIndex(c => c.id === id);
}

router.get('/', (req: Request, res: Response) => {
  const {
    id,
    title,
    description,
    durationHours,
    durationHoursMin,
    durationHoursMax,
    level
  } = req.query;

  let result = courses.slice();

  if (id !== undefined) {
    const parsed = Number(id);
    if (!Number.isFinite(parsed)) return res.status(400).json({ error: 'id debe ser un número válido' });
    result = result.filter(c => c.id === parsed);
  }

  if (title !== undefined) {
    const q = String(title).toLowerCase();
    result = result.filter(c => c.title.toLowerCase().includes(q));
  }

  if (description !== undefined) {
    const q = String(description).toLowerCase();
    result = result.filter(c => c.description.toLowerCase().includes(q));
  }

  if (level !== undefined) {
    const q = String(level).toLowerCase();
    result = result.filter(c => c.level.toLowerCase() === q);
  }

  if (durationHours !== undefined) {
    const parsed = Number(durationHours);
    if (!Number.isFinite(parsed)) return res.status(400).json({ error: 'durationHours debe ser número válido' });
    result = result.filter(c => c.durationHours === parsed);
  } else {
    if (durationHoursMin !== undefined) {
      const min = Number(durationHoursMin);
      if (!Number.isFinite(min)) return res.status(400).json({ error: 'durationHoursMin debe ser número válido' });
      result = result.filter(c => c.durationHours >= min);
    }
    if (durationHoursMax !== undefined) {
      const max = Number(durationHoursMax);
      if (!Number.isFinite(max)) return res.status(400).json({ error: 'durationHoursMax debe ser número válido' });
      result = result.filter(c => c.durationHours <= max);
    }
  }

  res.json(result);
});

router.get('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'id inválido' });

  const idx = findCourseIndexById(id);
  if (idx === -1) return res.status(404).json({ error: 'curso no encontrado' });

  res.json(courses[idx]);
});

router.post('/', (req: Request<{}, {}, CourseCreateDTO>, res: Response) => {
  const payload = req.body;
  const validated = validateCourseCreate(payload);

  if (!validated.valid) {
    return res.status(400).json({ errors: validated.errors });
  }

  const newCourse: Course = {
    id: nextId++,
    title: String(payload.title).trim(),
    description: String(payload.description).trim(),
    durationHours: Number(payload.durationHours),
    level: String(payload.level) as Course['level']
  };

  courses.push(newCourse);
  res.status(201).json(newCourse);
});

router.put('/:id', (req: Request<{ id: string }, {}, CourseUpdateDTO>, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'id inválido' });

  const idx = findCourseIndexById(id);
  if (idx === -1) return res.status(404).json({ error: 'curso no encontrado' });

  const payload = req.body;
  const validated = validateCourseUpdate(payload);
  if (!validated.valid) {
    return res.status(400).json({ errors: validated.errors });
  }

  const existing = courses[idx];
  const updated: Course = {
    ...existing,
    title: payload.title !== undefined ? String(payload.title).trim() : existing.title,
    description: payload.description !== undefined ? String(payload.description).trim() : existing.description,
    durationHours: payload.durationHours !== undefined ? Number(payload.durationHours) : existing.durationHours,
    level: payload.level !== undefined ? (payload.level as Course['level']) : existing.level
  };

  courses[idx] = updated;
  res.json(updated);
});

router.delete('/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  if (!Number.isFinite(id)) return res.status(400).json({ error: 'id inválido' });

  const idx = findCourseIndexById(id);
  if (idx === -1) return res.status(404).json({ error: 'curso no encontrado' });

  const deleted = courses.splice(idx, 1)[0];
  res.json({ message: 'curso eliminado', curso: deleted });
});

export default router;
