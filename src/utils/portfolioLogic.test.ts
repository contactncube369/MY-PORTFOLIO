import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolio';
import {
  buildContactMailtoUrl,
  computeCardTilt,
  countProjectsByCategory,
  filterProjectsByCategory,
  validateContactForm,
} from './portfolioLogic';
import {
  parseHashRoute,
  routeToHash,
  sanitizeChatHistory,
} from './routingAndChat';

test('filterProjectsByCategory returns all 9 projects for All', () => {
  const result = filterProjectsByCategory(PROJECTS, 'All');
  assert.equal(result.length, 9);
});

test('filterProjectsByCategory filters accurately per category', () => {
  const ai = filterProjectsByCategory(PROJECTS, 'AI & LLMs');
  const cyber = filterProjectsByCategory(PROJECTS, 'Cybersecurity & Networking');
  const systems = filterProjectsByCategory(PROJECTS, 'Systems & Apps');

  assert.equal(ai.length, 3);
  assert.equal(cyber.length, 3);
  assert.equal(systems.length, 3);
  assert.ok(ai.every((p) => p.category === 'AI & LLMs'));
  assert.ok(cyber.every((p) => p.category === 'Cybersecurity & Networking'));
  assert.ok(systems.every((p) => p.category === 'Systems & Apps'));
});

test('countProjectsByCategory computes expected totals', () => {
  const counts = countProjectsByCategory(PROJECTS);
  assert.deepEqual(counts, {
    All: 9,
    'AI & LLMs': 3,
    'Cybersecurity & Networking': 3,
    'Systems & Apps': 3,
  });
});

test('validateContactForm rejects empty or invalid submissions', () => {
  const empty = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(empty.valid, false);
  assert.ok(empty.errors.name);
  assert.ok(empty.errors.email);
  assert.ok(empty.errors.message);

  const badEmail = validateContactForm({
    name: 'Aarav',
    email: 'invalid-email',
    message: 'Interested in collaborating on RAG benchmarks.',
  });
  assert.equal(badEmail.valid, false);
  assert.equal(badEmail.errors.name, undefined);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.message, undefined);
});

test('validateContactForm accepts valid input', () => {
  const ok = validateContactForm({
    name: 'Priya Sharma',
    email: 'priya@example.com',
    message: 'Hi Nikhil, would love to discuss an AI engineering role.',
  });
  assert.equal(ok.valid, true);
  assert.deepEqual(ok.errors, {});
});

test('computeCardTilt clamps and returns symmetric perspective angles', () => {
  assert.deepEqual(computeCardTilt(0.5, 0.5, 6), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeCardTilt(1, 0, 6), { rotateX: 6, rotateY: 6 });
  assert.deepEqual(computeCardTilt(-1, 2, 6), { rotateX: -6, rotateY: -6 });
});

test('buildContactMailtoUrl encodes recipient, subject, and body cleanly', () => {
  const url = buildContactMailtoUrl('nikhilcu19@gmail.com', {
    name: 'Aarav Patel',
    email: 'aarav@example.com',
    message: 'Let us collaborate on AI & security!',
  });
  assert.ok(url.startsWith('mailto:nikhilcu19@gmail.com?subject='));
  assert.ok(url.includes(encodeURIComponent('Portfolio Contact from Aarav Patel')));
  assert.ok(url.includes(encodeURIComponent('Name: Aarav Patel')));
  assert.ok(url.includes(encodeURIComponent('Email: aarav@example.com')));
  assert.ok(url.includes(encodeURIComponent('Let us collaborate on AI & security!')));
});

test('parseHashRoute and routeToHash map all 6 dedicated pages accurately', () => {
  assert.equal(parseHashRoute(''), 'about');
  assert.equal(parseHashRoute('#/'), 'about');
  assert.equal(parseHashRoute('#/about'), 'about');
  assert.equal(parseHashRoute('#/experience'), 'experience');
  assert.equal(parseHashRoute('#/projects'), 'projects');
  assert.equal(parseHashRoute('#/skills'), 'skills');
  assert.equal(parseHashRoute('#/certifications'), 'certifications');
  assert.equal(parseHashRoute('#/contact'), 'contact');
  assert.equal(parseHashRoute('#/unknown'), 'about');

  assert.equal(routeToHash('about'), '#/');
  assert.equal(routeToHash('projects'), '#/projects');
  assert.equal(routeToHash('contact'), '#/contact');
});

test('sanitizeChatHistory validates user messages and rejects invalid inputs', () => {
  assert.equal(sanitizeChatHistory([]).valid, false);
  assert.equal(sanitizeChatHistory([{ role: 'model', text: 'hi' }]).valid, false);
  assert.equal(
    sanitizeChatHistory([{ role: 'user', text: 'a'.repeat(2005) }]).valid,
    false,
  );

  const ok = sanitizeChatHistory([
    { role: 'user', text: '  Hello Pengu!  ' },
    { role: 'model', text: 'Hi there!' },
    { role: 'user', text: 'Tell me about Nikhil.' },
  ]);
  assert.equal(ok.valid, true);
  assert.equal(ok.messages.length, 3);
  assert.equal(ok.messages[0].text, 'Hello Pengu!');
});

