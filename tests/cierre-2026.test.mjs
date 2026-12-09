import test from 'node:test';
import assert from 'node:assert/strict';
import { lessons } from '../lessons.js';
import { lessonSalvado } from '../server/lessons-cierre-2026.js';
import { studyForGroup, studyLessons } from '../server/studies.js';

test('all groups end the year with Salvado fui followed by the same Alabanza, without duplicate content', () => {
  const alabanza = lessons.find(l => l.id === 'alabanza');
  assert(alabanza);
  assert.equal(studyLessons.filter(l => l.id === lessonSalvado.id).length, 1);
  for (const [group, total] of [['adolescentes', 20], ['intermedio', 17], ['grande', 17]]) {
    const study = studyForGroup(group);
    assert.equal(study.lessons.length, total);
    assert.equal(study.lessons[0], lessonSalvado);
    assert.equal(study.lessons[1], alabanza);
    assert.equal(new Set(study.lessons.map(l => l.id)).size, total);
  }
});

test('Salvado fui retains all twelve cited passages and every in-content reference is available', () => {
  const expected = ['Génesis 3:8–10', 'Romanos 5:12', 'Levítico 4', 'Levítico 5–6', 'Levítico 1', 'Levítico 16', 'Salmos 51:17', 'Hebreos 9:12', 'Romanos 5:12–21', 'Romanos 8:15', '1 Juan 2:1', '2 Corintios 5:18'];
  assert.deepEqual(lessonSalvado.references.map(r => r.label), expected);
  const refs = [lessonSalvado.anchor.reference, ...lessonSalvado.timeline.map(r => r.ref), ...lessonSalvado.points.map(r => r.ref), ...lessonSalvado.extra.flatMap(section => section.items.map(r => r.ref))];
  for (const label of refs) assert(expected.includes(label), label);
  for (const ref of lessonSalvado.references) assert.deepEqual(ref.sources, lessonSalvado.sourceFiles);
});
