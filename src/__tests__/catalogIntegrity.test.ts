import { describe, expect, it } from 'vitest';
import { CHAPTERS_META } from '../data/chaptersMeta';
import { SEARCH_CATALOG, searchCatalog } from '../data/searchIndex';
import ch1Raw from '../data/chapter1.tsx?raw';
import ch2Raw from '../data/chapter2.tsx?raw';
import ch3Raw from '../data/chapter3.tsx?raw';
import ch4Raw from '../data/chapter4.tsx?raw';
import ch5Raw from '../data/chapter5.tsx?raw';
import ch6Raw from '../data/chapter6.tsx?raw';

describe('目次・検索カタログ整合性', () => {
  it('CHAPTERS_META と SEARCH_CATALOG の ID が重複なく整合している', () => {
    const catalogIds = SEARCH_CATALOG.map((e) => e.id);
    expect(new Set(catalogIds).size).toBe(catalogIds.length);

    const catalogIdSet = new Set(catalogIds);
    for (const ch of CHAPTERS_META) {
      for (const item of [...ch.toc.manualItems, ...ch.toc.problemItems]) {
        expect(catalogIdSet.has(item.id)).toBe(true);
      }
    }
  });

  it('searchCatalog が流体力学の重要キーワードで該当項目を返す', () => {
    expect(searchCatalog('ベンチュリ').some((e) => e.id === 'q2-3')).toBe(true);
    expect(searchCatalog('相似則').some((e) => e.id === 'q4-1')).toBe(true);
    expect(searchCatalog('渦なし').some((e) => e.id === 'q5-1')).toBe(true);
    expect(searchCatalog('流脈線').some((e) => e.id === 'g6-3')).toBe(true);
  });

  it('全章データに未変換の生テキスト数式（ドル記法）が残っていない', () => {
    const allChapters = [ch1Raw, ch2Raw, ch3Raw, ch4Raw, ch5Raw, ch6Raw];
    for (const raw of allChapters) {
      const matches = raw.match(/\$(?!\{)[^$\n]+\$/g) ?? [];
      expect(matches).toEqual([]);
    }
  });
});
