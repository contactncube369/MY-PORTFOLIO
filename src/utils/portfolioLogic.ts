import type { ProjectCategory, ProjectItem } from '../data/portfolio';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjectsByCategory(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function countProjectsByCategory(
  projects: ProjectItem[],
): Record<ProjectCategory, number> {
  return {
    All: projects.length,
    'AI & LLMs': projects.filter((p) => p.category === 'AI & LLMs').length,
    'Cybersecurity & Networking': projects.filter(
      (p) => p.category === 'Cybersecurity & Networking',
    ).length,
    'Systems & Apps': projects.filter((p) => p.category === 'Systems & Apps').length,
  };
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const trimmedName = input.name.trim();
  const trimmedEmail = input.email.trim();
  const trimmedMessage = input.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function computeCardTilt(
  relativeX: number,
  relativeY: number,
  maxDeg = 6,
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, relativeX - 0.5));
  const clampedY = Math.max(-0.5, Math.min(0.5, relativeY - 0.5));
  return {
    rotateX: Number((-clampedY * 2 * maxDeg).toFixed(2)),
    rotateY: Number((clampedX * 2 * maxDeg).toFixed(2)),
  };
}

export function buildContactMailtoUrl(
  recipientEmail: string,
  input: ContactFormInput,
): string {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const subject = `Portfolio Contact from ${name}`;
  const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
