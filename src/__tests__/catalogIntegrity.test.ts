import { describe, expect, it } from 'vitest';
import { CHAPTERS_META } from '../data/chaptersMeta';
import { SEARCH_CATALOG, searchCatalog } from '../data/searchIndex';
import { CH1_PROBLEMS } from '../data/chapter1';
import { CH2_PROBLEMS } from '../data/chapter2';
import { CH3_PROBLEMS } from '../data/chapter3';
import { CH4_PROBLEMS } from '../data/chapter4';
import { CH5_PROBLEMS } from '../data/chapter5';
import ch1Raw from '../data/chapter1.tsx?raw';
import ch2Raw from '../data/chapter2.tsx?raw';
import ch3Raw from '../data/chapter3.tsx?raw';
import ch4Raw from '../data/chapter4.tsx?raw';
import ch5Raw from '../data/chapter5.tsx?raw';
import ch6Raw from '../data/chapter6.tsx?raw';
import lectureNotesRaw from '../data/lectureNotesData.tsx?raw';

describe('目次・検索カタログ整合性', () => {
  it('CHAPTERS_META と SEARCH_CATALOG の ID が重複なく整合している', () => {
    const catalogIds = SEARCH_CATALOG.map((e) => e.id);
    expect(new Set(catalogIds).size).toBe(catalogIds.length);

    const catalogIdSet = new Set(catalogIds);
    for (const ch of CHAPTERS_META) {
      for (const item of [
        ...(ch.toc.notesItems ?? []),
        ...ch.toc.manualItems,
        ...ch.toc.problemItems,
      ]) {
        expect(catalogIdSet.has(item.id)).toBe(true);
      }
    }
  });

  it('全問の目次タイトルと本文タイトルが完全一致している', () => {
    const allProblems = [
      ...CH1_PROBLEMS,
      ...CH2_PROBLEMS,
      ...CH3_PROBLEMS,
      ...CH4_PROBLEMS,
      ...CH5_PROBLEMS,
    ];
    const tocProblems = CHAPTERS_META.flatMap((ch) => ch.toc.problemItems);
    const tocTitleMap = new Map(tocProblems.map((p) => [p.id, p.title]));

    for (const prob of allProblems) {
      expect(tocTitleMap.get(prob.id)).toBe(prob.title);
    }
  });

  it('searchCatalog が本文・用語解説・講義ノートを含めて該当項目を返す', () => {
    expect(searchCatalog('ベンチュリ').some((e) => e.id === 'q2-3')).toBe(true);
    expect(searchCatalog('相似則').some((e) => e.id === 'q4-1')).toBe(true);
    expect(searchCatalog('渦なし').some((e) => e.id === 'q5-1')).toBe(true);
    expect(searchCatalog('流脈線').some((e) => e.id === 'g6-3')).toBe(true);
    expect(searchCatalog('熱').some((e) => e.id === 'g6-2')).toBe(true);
    expect(searchCatalog('サザーランド').some((e) => e.id === 'ch1-notes')).toBe(true);
  });

  it('全章・講義ノートデータに未変換の生テキスト数式（ドル記法）が残っていない', () => {
    const allRaw = [
      ch1Raw,
      ch2Raw,
      ch3Raw,
      ch4Raw,
      ch5Raw,
      ch6Raw,
      lectureNotesRaw,
    ];
    for (const raw of allRaw) {
      const matches = raw.match(/\$(?!\{)[^$\n]+\$/g) ?? [];
      expect(matches).toEqual([]);
    }
  });
});
