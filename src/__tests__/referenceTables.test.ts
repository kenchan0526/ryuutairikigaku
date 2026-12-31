import { describe, expect, it } from 'vitest';
import {
  filterReferenceTable,
  REFERENCE_TABLES,
} from '../data/referenceTablesData';
import referenceTablesRaw from '../data/referenceTablesData.tsx?raw';

describe('頻出表データ整合性・検索検証', () => {
  it('ID重複がなく、各表にヘッダーとデータ行が存在する', () => {
    expect(REFERENCE_TABLES.length).toBeGreaterThanOrEqual(5);
    const ids = new Set<string>();
    for (const table of REFERENCE_TABLES) {
      expect(ids.has(table.id)).toBe(false);
      ids.add(table.id);
      expect(table.headers.length).toBeGreaterThan(0);
      expect(table.rows.length).toBeGreaterThan(0);
    }
  });

  it('filterReferenceTable がキーワードに一致する行を絞り込む', () => {
    const constTable = REFERENCE_TABLES.find((t) => t.id === 'ref-constants')!;
    expect(filterReferenceTable(constTable, '水銀').matchedRowIndices).toEqual([3]);

    const lossTable = REFERENCE_TABLES.find((t) => t.id === 'ref-pipe-losses')!;
    expect(filterReferenceTable(lossTable, 'フルード数').matchedRowIndices).toEqual([6]);

    const potTable = REFERENCE_TABLES.find((t) => t.id === 'ref-potential')!;
    expect(filterReferenceTable(potTable, 'doublet').matchedRowIndices).toEqual([4]);
  });

  it('referenceTablesData.tsx に未変換の生テキスト数式（ドル記法）が残っていない', () => {
    const matches = referenceTablesRaw.match(/\$(?!\{)[^$\n]+\$/g) ?? [];
    expect(matches).toEqual([]);
  });
});
