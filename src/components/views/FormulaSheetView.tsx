import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  Printer,
  Share2,
  Sigma,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import type { ChapterId } from '../../types/content';
import {
  buildFormulaPrintUrl,
  isIosStandalonePwa,
  parseFormulaPrintParams,
} from '../../utils/printHelper';
import { MathTex } from '../common/MathTex';

export interface FormulaSheetViewProps {
  onSelectChapter: (chapterId: ChapterId) => void;
  onJumpToItem?: (chapterId: ChapterId, itemId: string) => void;
}

/**
 * 全章横断の公式シート（A4印刷対応・章ごと改ページデフォルトON・iOS PWAガイド付き）
 */
const FormulaSheetViewInner: React.FC<FormulaSheetViewProps> = ({
  onSelectChapter,
  onJumpToItem,
}) => {
  const jumpOrSelect = useCallback(
    (chapterId: ChapterId, itemId: string) => {
      if (onJumpToItem) {
        onJumpToItem(chapterId, itemId);
      } else {
        onSelectChapter(chapterId);
      }
    },
    [onJumpToItem, onSelectChapter]
  );
  const initialPrintParams = useMemo(
    () =>
      parseFormulaPrintParams(
        typeof window !== 'undefined' ? window.location.search : ''
      ),
    []
  );
  const [pageBreakPerChapter, setPageBreakPerChapter] = useState(
    initialPrintParams.pageBreak
  );
  const [printFallbackMode, setPrintFallbackMode] = useState<
    null | 'ios-pwa' | 'blocked' | 'autoprint-tap'
  >(null);
  const [copied, setCopied] = useState(false);

  const isIosPwa = useMemo(() => isIosStandalonePwa(), []);
  const canShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const printCheckTimerRef = useRef<number | null>(null);
  const copiedTimerRef = useRef<number | null>(null);
  const beforePrintCleanupRef = useRef<(() => void) | null>(null);

  const printUrl = useMemo(
    () =>
      typeof window !== 'undefined'
        ? buildFormulaPrintUrl(
            `${window.location.origin}${window.location.pathname}`,
            pageBreakPerChapter
          )
        : '#formulas',
    [pageBreakPerChapter]
  );

  useEffect(() => {
    return () => {
      if (printCheckTimerRef.current !== null) {
        window.clearTimeout(printCheckTimerRef.current);
      }
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      beforePrintCleanupRef.current?.();
      beforePrintCleanupRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!initialPrintParams.autoprint || isIosPwa) return;
    if (typeof window === 'undefined') return;

    window.history.replaceState(null, '', `${window.location.pathname}#formulas`);

    let cancelled = false;
    let printTriggered = false;
    let openTimer: number | null = null;
    let fallbackTimer: number | null = null;

    const handleBeforePrint = () => {
      printTriggered = true;
    };
    window.addEventListener('beforeprint', handleBeforePrint);

    const fontsReady =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => undefined)
        : Promise.resolve();

    void fontsReady.then(() => {
      if (cancelled) return;
      openTimer = window.setTimeout(() => {
        if (cancelled) return;
        try {
          window.print();
        } catch {
          setPrintFallbackMode('autoprint-tap');
          return;
        }
        fallbackTimer = window.setTimeout(() => {
          if (!cancelled && !printTriggered && document.hasFocus()) {
            setPrintFallbackMode('autoprint-tap');
          }
        }, 700);
      }, 350);
    });

    return () => {
      cancelled = true;
      window.removeEventListener('beforeprint', handleBeforePrint);
      if (openTimer !== null) window.clearTimeout(openTimer);
      if (fallbackTimer !== null) window.clearTimeout(fallbackTimer);
    };
  }, [initialPrintParams.autoprint, isIosPwa]);

  const handlePrint = useCallback(() => {
    if (printCheckTimerRef.current !== null) {
      window.clearTimeout(printCheckTimerRef.current);
      printCheckTimerRef.current = null;
    }
    beforePrintCleanupRef.current?.();
    beforePrintCleanupRef.current = null;

    if (isIosPwa) {
      setPrintFallbackMode('ios-pwa');
      return;
    }

    setPrintFallbackMode(null);
    let printTriggered = false;

    const handleBeforePrint = () => {
      printTriggered = true;
    };
    window.addEventListener('beforeprint', handleBeforePrint, { once: true });
    beforePrintCleanupRef.current = () => {
      window.removeEventListener('beforeprint', handleBeforePrint);
    };

    try {
      window.print();
    } catch {
      beforePrintCleanupRef.current?.();
      beforePrintCleanupRef.current = null;
      setPrintFallbackMode('blocked');
      return;
    }

    printCheckTimerRef.current = window.setTimeout(() => {
      printCheckTimerRef.current = null;
      beforePrintCleanupRef.current?.();
      beforePrintCleanupRef.current = null;
      if (!printTriggered && document.hasFocus()) {
        setPrintFallbackMode('blocked');
      }
    }, 700);
  }, [isIosPwa]);

  const handleCopyPrintUrl = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(printUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = printUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      copiedTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copiedTimerRef.current = null;
      }, 2500);
    }
  }, [printUrl]);

  const handleSharePrintUrl = useCallback(() => {
    if (typeof navigator === 'undefined' || typeof navigator.share !== 'function') {
      return;
    }
    void navigator
      .share({
        title: SITE_CONFIG.printTitles.formulaSheet,
        url: printUrl,
      })
      .catch(() => undefined);
  }, [printUrl]);

  return (
    <div
      className={`formula-sheet-root space-y-6 print:space-y-3 ${
        pageBreakPerChapter ? 'formula-page-break-chapters' : ''
      }`}
    >
      {/* 印刷時専用タイトルヘッダー */}
      <div className="hidden print:block border-b-2 border-navy-900 pb-2 mb-3">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-lg font-extrabold text-navy-900 leading-tight">
              {SITE_CONFIG.printTitles.formulaSheet}
            </h1>
            <p className="text-[8.5pt] text-slate-600 mt-0.5">
              {SITE_CONFIG.academicYearLabel}
            </p>
          </div>
          <span className="text-[8pt] font-semibold text-slate-500">
            A4縦 印刷用
          </span>
        </div>
      </div>

      {/* 画面用イントロバナー（印刷非表示） */}
      <section className="print:hidden rounded-2xl bg-gradient-to-br from-navy-900 via-sky-950 to-teal-950 text-white p-5 sm:p-8 shadow-md space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-teal-400/20 border border-teal-200/35 text-teal-100">
              <Sigma className="w-3.5 h-3.5" />
              FORMULA SHEET ／ A4印刷対応
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              全章横断 主要公式・基準値シート
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-2xl">
              講義ノート（第2回〜第14回）の記号・表記に完全準拠した全章公式集です。そのままA4で印刷／PDF保存すると、章ごとにページが分かれて見やすく出力できます。
            </p>
          </div>

          <div className="flex flex-col items-stretch lg:items-end gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-navy-900 font-bold text-sm shadow-sm hover:bg-teal-50 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-teal-700" />
              A4印刷 / PDF保存
            </button>
            <label className="inline-flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none px-1">
              <input
                type="checkbox"
                checked={pageBreakPerChapter}
                onChange={(e) => setPageBreakPerChapter(e.target.checked)}
                className="rounded border-slate-300 text-teal-600 focus:ring-teal-500"
              />
              <span>章ごとに改ページして印刷（推奨）</span>
            </label>
            {isIosPwa && (
              <p className="text-[11px] text-teal-200/95 leading-snug lg:text-right px-1">
                ※ホーム画面PWAではiOS仕様によりSafari経由で印刷します
              </p>
            )}
          </div>
        </div>

        {printFallbackMode === 'autoprint-tap' && (
          <div
            role="status"
            className="flex items-start justify-between gap-3 rounded-xl bg-teal-500/20 border border-teal-200/40 px-4 py-3 text-xs text-teal-50"
          >
            <p>
              Safari で印刷用ページを開きました。上の「A4印刷 / PDF保存」ボタンをタップして印刷／PDF保存してください。
            </p>
            <button
              type="button"
              onClick={() => setPrintFallbackMode(null)}
              aria-label="案内を閉じる"
              className="shrink-0 p-1 rounded-lg hover:bg-white/15 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {(printFallbackMode === 'ios-pwa' || printFallbackMode === 'blocked') && (
          <div
            role="alert"
            className="rounded-xl bg-white text-slate-800 border border-amber-300 shadow-md p-4 space-y-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <h3 className="font-bold text-sm text-navy-900">
                  {printFallbackMode === 'ios-pwa'
                    ? 'iPhone / iPad のホーム画面アプリでは印刷ボタンが使えません'
                    : 'お使いの環境では印刷画面を開けませんでした'}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  下のボタンから Safari で開くか URL をコピーして貼り付けると、そのまま A4 印刷・PDF 保存ができます。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrintFallbackMode(null)}
                aria-label="案内を閉じる"
                className="shrink-0 p-1 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopyPrintUrl}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-xs font-bold cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                    <span>コピーしました！Safariに貼り付けて開く</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>印刷用URLをコピー</span>
                  </>
                )}
              </button>
              {canShare && (
                <button
                  type="button"
                  onClick={handleSharePrintUrl}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs font-bold cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>共有メニューを開く</span>
                </button>
              )}
              <a
                href={printUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>別タブ（Safariビュー）で開く</span>
              </a>
            </div>
          </div>
        )}
      </section>

      {/* 第1章 公式 */}
      <section
        id="formulas-ch1"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-sky-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-sky-700 text-white text-xs font-bold">
              第1章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              流体の性質と静止流体（講義ノート 第2〜4回）
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch1')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-sky-700 hover:underline cursor-pointer"
          >
            第1章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">1. ニュートンの粘性法則・動粘性係数</div>
              <button type="button" onClick={() => jumpOrSelect('ch1', 'q1-1')} className="print:hidden text-[11px] font-bold text-sky-700 hover:underline shrink-0 cursor-pointer">問1-1 →</button>
            </div>
            <MathTex tex="\tau = \mu \frac{du}{dy},\qquad \nu = \frac{\mu}{\rho},\qquad \gamma = \rho g" display />
            <p className="text-[11px] text-slate-600">
              <MathTex tex="\mu\,[\text{Pa}\cdot\text{s}],\; \nu\,[\text{m}^2/\text{s}]" />。薄い液膜（厚 <MathTex tex="h" />）では <MathTex tex="\tau = \mu U/h" />。
            </p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">2. 圧縮性・音速・マッハ数</div>
              <button type="button" onClick={() => jumpOrSelect('ch1', 'ch1-notes')} className="print:hidden text-[11px] font-bold text-sky-700 hover:underline shrink-0 cursor-pointer">ノート →</button>
            </div>
            <MathTex tex="E_v = -\frac{dp}{dV/V},\quad \beta = \frac{1}{E_v},\quad C = \sqrt{\frac{E_v}{\rho}},\quad M = \frac{V}{C}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">3. 静水圧・マノメータ（絶対圧・ゲージ圧）</div>
              <button type="button" onClick={() => jumpOrSelect('ch1', 'q1-2')} className="print:hidden text-[11px] font-bold text-sky-700 hover:underline shrink-0 cursor-pointer">問1-2 →</button>
            </div>
            <MathTex tex="p_{\mathrm{abs}} = p_0 + p_{\mathrm{gauge}},\qquad p = p_0 + \rho g h" display />
            <MathTex tex="\text{U字管：}p_1 - p_2 = (\rho' - \rho)gH,\quad \text{傾斜：}\rho g l\!\left(\sin\theta + \frac{a}{A}\right)" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">4. 水門の全水圧・圧力中心・表面張力（メニスカス）</div>
              <div className="print:hidden flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => jumpOrSelect('ch1', 'q1-3')} className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer">問1-3</button>
                <button type="button" onClick={() => jumpOrSelect('ch1', 'q1-5')} className="text-[11px] font-bold text-sky-700 hover:underline cursor-pointer">問1-5 →</button>
              </div>
            </div>
            <MathTex tex="F = \rho g y_G A,\qquad y_c = y_G + \frac{I_x}{A y_G}\;\left(I_x = \frac{b h^3}{12}\right)" display />
            <MathTex tex="\Delta p = \sigma\!\left(\frac{1}{r_1}+\frac{1}{r_2}\right),\qquad h = \frac{4\sigma\cos\theta}{(\rho_w - \rho)gd}" display />
          </div>
        </div>
      </section>

      {/* 第2章 公式 */}
      <section
        id="formulas-ch2"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-blue-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-blue-700 text-white text-xs font-bold">
              第2章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              基礎流体力学：連続・ベルヌーイ・流量計測（第4〜6回）
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch2')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline cursor-pointer"
          >
            第2章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">1. 流線の方程式・連続の式</div>
              <button type="button" onClick={() => jumpOrSelect('ch2', 'q2-4')} className="print:hidden text-[11px] font-bold text-blue-700 hover:underline shrink-0 cursor-pointer">問2-4 →</button>
            </div>
            <MathTex tex="\frac{dx}{u} = \frac{dy}{v} = \frac{dz}{w},\qquad \rho_1 A_1 V_1 = \rho_2 A_2 V_2 = \rho Q" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">2. ベルヌーイの定理（3形式）＆ トリチェリの定理</div>
              <button type="button" onClick={() => jumpOrSelect('ch2', 'ch2-notes')} className="print:hidden text-[11px] font-bold text-blue-700 hover:underline shrink-0 cursor-pointer">ノート →</button>
            </div>
            <MathTex tex="\frac{1}{2}\rho V^2 + \rho g z + p = \text{const.},\qquad \frac{V^2}{2g} + z + \frac{p}{\rho g} = \text{const.}" display />
            <MathTex tex="\text{トリチェリ：}\;v_2 = \sqrt{2gh}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">3. ピトー静圧管＋マノメータ（定期試験 問2）</div>
              <button type="button" onClick={() => jumpOrSelect('ch2', 'q2-1')} className="print:hidden text-[11px] font-bold text-blue-700 hover:underline shrink-0 cursor-pointer">問2-1 →</button>
            </div>
            <MathTex tex="v_2 = \sqrt{\frac{2(p_1 - p_2)}{\rho}} = \sqrt{2 g h \left(\frac{\rho_w}{\rho} - 1\right)}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">4. ベンチュリ管（水平・鉛直共通／定期試験 問4）</div>
              <div className="print:hidden flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => jumpOrSelect('ch2', 'q2-2')} className="text-[11px] font-bold text-blue-700 hover:underline cursor-pointer">問2-2</button>
                <button type="button" onClick={() => jumpOrSelect('ch2', 'q2-3')} className="text-[11px] font-bold text-blue-700 hover:underline cursor-pointer">問2-3 →</button>
              </div>
            </div>
            <MathTex tex="Q = \frac{\pi}{4}\frac{d_2^2}{\sqrt{1 - (d_2/d_1)^4}}\sqrt{2 g h \left(\frac{\rho_w}{\rho} - 1\right)}" display />
          </div>
        </div>
      </section>

      {/* 第3章 公式 */}
      <section
        id="formulas-ch3"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-indigo-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-indigo-700 text-white text-xs font-bold">
              第3章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              運動量保存則・角運動量・揚抗力（第6〜7回）
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch3')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:underline cursor-pointer"
          >
            第3章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="formula-card formula-print-span-2 md:col-span-2 rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">1. 運動量保存則（F：流体が受ける力 ／ F′ = −F：板・管壁が受ける力）</div>
              <button type="button" onClick={() => jumpOrSelect('ch3', 'q3-2')} className="print:hidden text-[11px] font-bold text-indigo-700 hover:underline shrink-0 cursor-pointer">問3-2 →</button>
            </div>
            <MathTex tex="\rho Q (v_{2x} - v_{1x}) = (p_1 A_1)_x - (p_2 A_2)_x + (\tau S)_x + (\rho g V)_x + F_x" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">2. 噴流衝突の定番4公式（定期試験 問3）</div>
              <button type="button" onClick={() => jumpOrSelect('ch3', 'q3-1')} className="print:hidden text-[11px] font-bold text-indigo-700 hover:underline shrink-0 cursor-pointer">問3-1 →</button>
            </div>
            <MathTex tex="\text{垂直板：}\rho QV,\quad \text{半球：}2\rho QV,\quad \text{円錐：}\rho QV(1+\cos\theta),\quad \text{曲板：}\rho QV(1-\cos\theta)" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">3. 角運動量（スプリンクラー）・揚力・抗力</div>
              <div className="print:hidden flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => jumpOrSelect('ch3', 'q3-3')} className="text-[11px] font-bold text-indigo-700 hover:underline cursor-pointer">問3-3</button>
                <button type="button" onClick={() => jumpOrSelect('ch3', 'q3-4')} className="text-[11px] font-bold text-indigo-700 hover:underline cursor-pointer">問3-4 →</button>
              </div>
            </div>
            <MathTex tex="T = \rho Q R (v_{\mathrm{rel}}\cos\beta - R\omega),\qquad D = C_D \frac{1}{2}\rho V^2 S,\quad L = C_L \frac{1}{2}\rho V^2 S" display />
          </div>
        </div>
      </section>

      {/* 第4章 公式 */}
      <section
        id="formulas-ch4"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-teal-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-teal-700 text-white text-xs font-bold">
              第4章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              次元解析・相似則と管路の損失（第8〜11回）
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch4')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline cursor-pointer"
          >
            第4章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">1. 無次元数＆レイノルズの相似則（定期試験 問1）</div>
              <button type="button" onClick={() => jumpOrSelect('ch4', 'q4-1')} className="print:hidden text-[11px] font-bold text-teal-700 hover:underline shrink-0 cursor-pointer">問4-1 →</button>
            </div>
            <MathTex tex="Re = \frac{\rho U L}{\mu} = \frac{U L}{\nu},\qquad Fr = \frac{U^2}{g L}\text{（講義定義）},\qquad \frac{U_1 L_1}{\nu_1} = \frac{U_2 L_2}{\nu_2}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">2. 円管内ポアズイユ流れ（半径 a, 管径 d = 2a）</div>
              <button type="button" onClick={() => jumpOrSelect('ch4', 'q4-2')} className="print:hidden text-[11px] font-bold text-teal-700 hover:underline shrink-0 cursor-pointer">問4-2 →</button>
            </div>
            <MathTex tex="u(r) = \frac{1}{4\mu}\frac{dp}{dx}(r^2 - a^2),\quad Q = \frac{\pi}{8\mu}\frac{\Delta p}{l}a^4,\quad u_m = \frac{1}{2}u_{\max}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">3. ダルシー・ワイズバッハの式＆層流管摩擦係数</div>
              <button type="button" onClick={() => jumpOrSelect('ch4', 'q4-3')} className="print:hidden text-[11px] font-bold text-teal-700 hover:underline shrink-0 cursor-pointer">問4-3 →</button>
            </div>
            <MathTex tex="h_f = \frac{\Delta p}{\rho g} = \lambda \frac{l}{d}\frac{u_m^2}{2g},\qquad \lambda = \frac{64}{Re}\;\text{（層流のみ）}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">4. 各種局所損失（講義ノート p.35〜36 まとめ）</div>
              <button type="button" onClick={() => jumpOrSelect('ch4', 'q4-4')} className="print:hidden text-[11px] font-bold text-teal-700 hover:underline shrink-0 cursor-pointer">問4-4 →</button>
            </div>
            <MathTex tex="h_{\square} = \zeta_{\square}\frac{u^2}{2g},\qquad h_{\mathrm{expansion}} = \zeta\frac{(u_1 - u_2)^2}{2g}\;(\zeta \simeq 1)" display />
          </div>
        </div>
      </section>

      {/* 第5章 公式 */}
      <section
        id="formulas-ch5"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-purple-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-purple-700 text-white text-xs font-bold">
              第5章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              流体運動の記述とポテンシャル流れ（第11〜14回）
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch5')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-purple-700 hover:underline cursor-pointer"
          >
            第5章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">1. ラグランジュ微分・連続式・渦度（定期試験 問5）</div>
              <button type="button" onClick={() => jumpOrSelect('ch5', 'q5-1')} className="print:hidden text-[11px] font-bold text-purple-700 hover:underline shrink-0 cursor-pointer">問5-1 →</button>
            </div>
            <MathTex tex="\frac{D}{Dt} = \frac{\partial}{\partial t} + u\frac{\partial}{\partial x} + v\frac{\partial}{\partial y} + w\frac{\partial}{\partial z},\qquad w_z = \frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">2. コーシー・リーマンの関係・流量・循環・揚力</div>
              <button type="button" onClick={() => jumpOrSelect('ch5', 'q5-2')} className="print:hidden text-[11px] font-bold text-purple-700 hover:underline shrink-0 cursor-pointer">問5-2 →</button>
            </div>
            <MathTex tex="u = \frac{\partial\phi}{\partial x} = \frac{\partial\psi}{\partial y},\quad v = \frac{\partial\phi}{\partial y} = -\frac{\partial\psi}{\partial x},\quad Q = \psi_2 - \psi_1" display />
            <MathTex tex="\Gamma = \oint v_s'\,ds = \iint_A w_z\,dA,\qquad L = -\rho U \Gamma" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">3. 複素速度ポテンシャルと複素速度</div>
              <button type="button" onClick={() => jumpOrSelect('ch5', 'q5-3')} className="print:hidden text-[11px] font-bold text-purple-700 hover:underline shrink-0 cursor-pointer">問5-3 →</button>
            </div>
            <MathTex tex="W(z) = \phi + i\psi,\qquad \frac{dW}{dz} = u - iv,\qquad q = \left|\frac{dW}{dz}\right|" display />
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900 text-xs sm:text-sm">4. 円柱まわりの流れ（半径 a, 循環 −Γ）</div>
              <button type="button" onClick={() => jumpOrSelect('ch5', 'q5-4')} className="print:hidden text-[11px] font-bold text-purple-700 hover:underline shrink-0 cursor-pointer">問5-4 →</button>
            </div>
            <MathTex tex="W = U\!\left(z + \frac{a^2}{z}\right) - \frac{\Gamma}{2\pi i}\ln z,\qquad \sin\theta_{\mathrm{stag}} = -\frac{\Gamma}{4\pi a U}" display />
            <MathTex tex="\Gamma = 0\text{ のとき：}\;v_\theta|_{r=a} = -2U\sin\theta,\quad p_s - p_0 = \frac{1}{2}\rho U^2(1 - 4\sin^2\theta)" display />
          </div>
        </div>
      </section>

      {/* 第6章 頻出用語・記述要点まとめ */}
      <section
        id="formulas-ch6"
        className="formula-chapter-section bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 print:p-3 print:rounded-lg space-y-3"
      >
        <div className="formula-section-heading flex flex-wrap items-center justify-between gap-2 border-b-2 border-amber-700 pb-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded bg-amber-700 text-white text-xs font-bold">
              第6章
            </span>
            <h3 className="font-extrabold text-navy-900 text-base sm:text-lg print:text-sm">
              定期試験 頻出用語・記述要点（最終大問対策）
            </h3>
          </div>
          <button
            type="button"
            onClick={() => onSelectChapter('ch6')}
            className="print:hidden inline-flex items-center gap-1 text-xs font-bold text-amber-700 hover:underline cursor-pointer"
          >
            第6章を開く
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="formula-print-grid grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700 leading-relaxed">
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900">1. 連続体・粘性・流線3種の関係</div>
              <div className="print:hidden flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => jumpOrSelect('ch6', 'g6-1')} className="text-[11px] font-bold text-amber-800 hover:underline cursor-pointer">[6-1]</button>
                <button type="button" onClick={() => jumpOrSelect('ch6', 'g6-3')} className="text-[11px] font-bold text-amber-800 hover:underline cursor-pointer">[6-3] →</button>
              </div>
            </div>
            <p>・<strong>連続体</strong>：物理量が空間的に連続とみなせるかたまり。</p>
            <p>・<strong>流線／流脈線／流跡線</strong>：<strong>定常流れ</strong>では3つが一致する。</p>
          </div>
          <div className="formula-card rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-navy-900">2. 層流・乱流・完全流体・ナビエ・ストークス項</div>
              <div className="print:hidden flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => jumpOrSelect('ch6', 'g6-4')} className="text-[11px] font-bold text-amber-800 hover:underline cursor-pointer">[6-4]</button>
                <button type="button" onClick={() => jumpOrSelect('ch6', 'g6-6')} className="text-[11px] font-bold text-amber-800 hover:underline cursor-pointer">[6-6]</button>
                <button type="button" onClick={() => jumpOrSelect('ch6', 'g6-11')} className="text-[11px] font-bold text-amber-800 hover:underline cursor-pointer">[6-11] →</button>
              </div>
            </div>
            <p>・<strong>層流⇔乱流</strong>：円管の遷移目安 <MathTex tex="Re \approx 2340" />。</p>
            <p>・<strong>完全流体</strong>：粘性無視（せん断応力0、垂直応力 <MathTex tex="-p" /> のみ）→ ダランベールの背理定理（抗力0）。</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export const FormulaSheetView = React.memo(FormulaSheetViewInner);
export default FormulaSheetView;
