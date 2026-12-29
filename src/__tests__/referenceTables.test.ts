import { describe, expect, it } from 'vitest';
import {
  filterReferenceTable,
  REFERENCE_TABLES,
} from '../data/referenceTablesData';
import referenceTablesRaw from '../data/referenceTablesData.tsx?raw';

describe('頻出表データ整合性・検索検証', () => {
  it('ID重複がなく、各表にヘッダーとデータ行が存在する', () => {
    expect(REFERENCE_TABLES.length).toBeGreaterThan(0);
    const ids = new Set<string>();
    for (const table of REFERENCE_TABLES) {
      expect(ids.has(table.id)).toBe(false);
      ids.add(table.id);
      expect(table.headers.length).toBeGreaterThan(0);
      expect(table.rows.length).toBeGreaterThan(0);
    }
  });

  it('filterReferenceTable がキーワードに一致する行を絞り込む', () => {
    const prepTable = REFERENCE_TABLES.find((t) => t.id === 'ref-prep-status')!;
    expect(filterReferenceTable(prepTable, '物性値').matchedRowIndices).toEqual([0]);
    expect(filterReferenceTable(prepTable, '損失係数').matchedRowIndices).toEqual([1]);

    const siTable = REFERENCE_TABLES.find((t) => t.id === 'ref-si-prefix')!;
    expect(filterReferenceTable(siTable, 'MPa').matchedRowIndices).toEqual([0]);
  });

  it('referenceTablesData.tsx に未変換の生テキスト数式（ドル記法）が残っていない', () => {
    const matches = referenceTablesRaw.match(/\$(?!\{)[^$\n]+\$/g) ?? [];
    expect(matches).toEqual([]);
  });
});
