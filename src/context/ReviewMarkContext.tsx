import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from 'react';
import {
  REVIEW_MARKS_STORAGE_KEY,
  SITE_CONFIG,
} from '../config/siteConfig';

const REVIEW_COMPLETED_STORAGE_KEY = `${SITE_CONFIG.storagePrefix}_review_completed_v1`;

function readStoredStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (
      Array.isArray(parsed) &&
      parsed.every((item): item is string => typeof item === 'string')
    ) {
      return Array.from(new Set(parsed));
    }
    return [];
  } catch {
    return [];
  }
}

function writeStoredStringArray(key: string, ids: string[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // プライベートブラウズ等でストレージ書込不可の場合は無視
  }
}

interface ReviewMarkContextValue {
  markedIds: string[];
  markedCount: number;
  completedIds: string[];
  completedCount: number;
  unreviewedCount: number;
  isMarked: (id: string) => boolean;
  isCompleted: (id: string) => boolean;
  toggleMark: (id: string) => void;
  toggleCompleted: (id: string) => void;
  removeMark: (id: string) => void;
  clearAllMarks: () => void;
}

const ReviewMarkContext = createContext<ReviewMarkContextValue | undefined>(
  undefined
);

export const ReviewMarkProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [markedIds, setMarkedIds] = useState<string[]>(() =>
    readStoredStringArray(REVIEW_MARKS_STORAGE_KEY)
  );
  const [completedIds, setCompletedIds] = useState<string[]>(() =>
    readStoredStringArray(REVIEW_COMPLETED_STORAGE_KEY)
  );

  useEffect(() => {
    writeStoredStringArray(REVIEW_MARKS_STORAGE_KEY, markedIds);
  }, [markedIds]);

  useEffect(() => {
    writeStoredStringArray(REVIEW_COMPLETED_STORAGE_KEY, completedIds);
  }, [completedIds]);

  const markedSet = useMemo(() => new Set(markedIds), [markedIds]);
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const isMarked = useCallback((id: string) => markedSet.has(id), [markedSet]);
  const isCompleted = useCallback(
    (id: string) => completedSet.has(id),
    [completedSet]
  );

  const toggleMark = useCallback((id: string) => {
    setMarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const toggleCompleted = useCallback((id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const removeMark = useCallback((id: string) => {
    setMarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : prev
    );
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : prev
    );
  }, []);

  const clearAllMarks = useCallback(() => {
    setMarkedIds([]);
    setCompletedIds([]);
  }, []);

  const completedMarkedCount = useMemo(
    () => markedIds.filter((id) => completedSet.has(id)).length,
    [markedIds, completedSet]
  );

  const value = useMemo<ReviewMarkContextValue>(
    () => ({
      markedIds,
      markedCount: markedIds.length,
      completedIds,
      completedCount: completedMarkedCount,
      unreviewedCount: markedIds.length - completedMarkedCount,
      isMarked,
      isCompleted,
      toggleMark,
      toggleCompleted,
      removeMark,
      clearAllMarks,
    }),
    [
      markedIds,
      completedIds,
      completedMarkedCount,
      isMarked,
      isCompleted,
      toggleMark,
      toggleCompleted,
      removeMark,
      clearAllMarks,
    ]
  );

  return (
    <ReviewMarkContext.Provider value={value}>
      {children}
    </ReviewMarkContext.Provider>
  );
};

export function useReviewMark(): ReviewMarkContextValue {
  const ctx = useContext(ReviewMarkContext);
  if (!ctx) {
    throw new Error('useReviewMark must be used within a ReviewMarkProvider');
  }
  return ctx;
}
