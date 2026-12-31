import { describe, expect, it } from 'vitest';

describe('流体力学 主要問題の数値検算テスト', () => {
  it('問1-1：斜面滑落平板の終端速度', () => {
    const rho = 0.86 * 1000;
    const mu = rho * 4.6e-6;
    const U = (0.80 * 9.81 * 0.21e-3 * Math.sin(Math.PI / 6)) / (mu * 0.17);
    expect(U).toBeCloseTo(1.225, 2);
  });

  it('問1-3：長方形水門の圧力中心と下端固定力', () => {
    const b = 2.0;
    const h = 3.0;
    const A = b * h;
    const yG = 3.5;
    const Ix = (b * h ** 3) / 12;
    const yc = yG + Ix / (A * yG);
    const Fw = 1000 * 9.81 * yG * A;
    const F = (Fw * (yc - 2.0)) / h;
    expect(yc).toBeCloseTo(3.714, 3);
    expect(F / 1e3).toBeCloseTo(117.7, 1);
  });

  it('問1-5：メニスカス最小管径（教科書P.25 ex6）', () => {
    const dMin = (4 * 7.4e-2) / ((1000 - 1.2) * 9.8 * 3e-3);
    expect(dMin * 1e3).toBeCloseTo(10.08, 2);
  });

  it('問2-1：ピトー管（空気・水柱25mm）と問2-3：鉛直ベンチュリ管（2022定期）', () => {
    const vPitot = Math.sqrt(2 * 9.8 * 0.025 * (1000 / 1.2 - 1));
    expect(vPitot).toBeCloseTo(20.2, 1);

    const v2 =
      Math.sqrt(2 * 9.8 * 0.4 * (13.6 - 1)) / Math.sqrt(1 - (0.2 / 0.3) ** 4);
    const Q = (Math.PI / 4) * 0.2 ** 2 * v2;
    expect(Q).toBeCloseTo(0.349, 3);
  });

  it('問3-4：回転スプリンクラー（固定トルク・自由回転数・摩擦時回転数）', () => {
    const Q = 0.010 / 60;
    const R = 0.10;
    const beta = Math.PI / 6;
    const vRel = (Q / 2) / ((Math.PI / 4) * (4.5e-3) ** 2);
    const T = 1000 * Q * R * vRel * Math.cos(beta);
    const omega0 = (vRel * Math.cos(beta)) / R;
    const n0 = (60 * omega0) / (2 * Math.PI);
    const omegaFric = omega0 - 0.05 / (1000 * Q * R ** 2);
    const nFric = (60 * omegaFric) / (2 * Math.PI);
    expect(T).toBeCloseTo(0.0756, 3);
    expect(n0).toBeCloseTo(433.3, 0);
    expect(nFric).toBeCloseTo(146.8, 0);
  });

  it('問4-1：レイノルズ相似則（2022定期）と問4-3：講義p.41と問4-4：ポンプ揚水', () => {
    const U2 = (90 / 3.6) * 6 * (1.0e-6 / 1.5e-5);
    expect(U2).toBeCloseTo(10.0, 5);

    const u41 = Math.sqrt((2 * 9.8 * 7.0) / (1 + 0.7 + 0.02 * (10 / 0.04)));
    expect(u41).toBeCloseTo(4.525, 3);

    const uPump = 12.5e-3 / ((Math.PI / 4) * 0.10 ** 2);
    const hLoss = (0.025 * (13.0 / 0.10) + 3.5 + 1.2 + 1.0) * (uPump ** 2 / (2 * 9.81));
    const dp = 1000 * 9.81 * (10.0 + hLoss) - 0.5 * 1000 * uPump ** 2;
    const Lt = dp * 12.5e-3;
    expect(dp / 1e3).toBeCloseTo(108.2, 1);
    expect(Lt / 1e3).toBeCloseTo(1.352, 2);
  });
});
