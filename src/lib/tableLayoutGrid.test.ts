import assert from 'node:assert/strict';
import test from 'node:test';
import { buildAutoArrangedTables } from './tableLayoutGrid';
import { formatTableNameFromSequence } from './tableNumbering';
import type { Table } from '@/types';

const rect = { width: 800, height: 600 } as DOMRect;

test('buildAutoArrangedTables preserves custom table names while renumbering standard ones', () => {
  const tables: Table[] = [
    { id: 't1', name: '1 号桌', type: 'round', capacity: 8, guests: [] },
    { id: 't2', name: '主桌', type: 'round', capacity: 10, guests: [] },
    { id: 't3', name: '2 号桌', type: 'round', capacity: 8, guests: [] },
    { id: 't4', name: 'VIP 1', type: 'rectangle', capacity: 6, guests: [] },
    { id: 't5', name: '3 号桌', type: 'round', capacity: 8, guests: [] },
    { id: 't6', name: '4 号桌', type: 'round', capacity: 8, guests: [] },
  ];

  const arranged = buildAutoArrangedTables(
    tables,
    rect,
    true,
    { direction: 'ltr-ttb' },
    (seq) => formatTableNameFromSequence(seq, '{n} 号桌', true),
  );

  const byId = new Map(arranged.map((t) => [t.id, t]));
  assert.equal(byId.get('t2')?.name, '主桌');
  assert.equal(byId.get('t4')?.name, 'VIP 1');
  assert.equal(byId.get('t1')?.name, '1 号桌');
  assert.equal(byId.get('t3')?.name, '2 号桌');
  assert.equal(byId.get('t5')?.name, '3 号桌');
  assert.equal(byId.get('t6')?.name, '5 号桌');
  for (const t of arranged) {
    assert.ok(t.position && Number.isFinite(t.position.x) && Number.isFinite(t.position.y));
  }
});
