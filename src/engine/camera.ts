import { clamp01, easings, lerp } from "./easing";
import type { CameraState } from "./types";

/**
 * Camera.
 *
 * De camera is een viewBox: middelpunt en breedte. De tijdlijn geeft per
 * stap een gewenst kader; de camera glijdt daar in een vaste tijd naartoe
 * en blijft verder stil. Een gebruiker mag slepen en zoomen; zodra een
 * nieuwe stap begint, neemt de scène de regie weer over, zonder sprong.
 *
 * Bewegen alleen als het helpt: een kader dat vrijwel gelijk is aan het
 * huidige wordt genegeerd, zodat de camera niet bij elke stap "ademt".
 */
export class Camera {
  private from: CameraState;
  private to: CameraState;
  private t0 = 0;
  private duration = 650;
  private current: CameraState;
  private userOffset = { dx: 0, dy: 0, zoom: 1 };

  readonly minW: number;
  readonly maxW: number;
  /** Bovengrens uit de leesbaarheid: breder dan dit worden labels te klein. */
  private legibleMaxW = Infinity;
  /** Breedte van het beeld in pixels (voor een tijdelijk lagere schaal per kader, `minScale`). */
  private legibleWidthPx = 0;
  /** De bovengrens bij het begin van de huidige beweging: een andere `minScale` glijdt mee in plaats van te springen. */
  private capFrom = Infinity;
  /** Ondergrens: dichterbij dan dit wordt een object een close-up zonder reden. */
  private legibleMinW = 0;

  constructor(initial: CameraState, private aspect: number, opts: { minW?: number; maxW?: number } = {}) {
    this.from = { ...initial };
    this.to = { ...initial };
    this.current = { ...initial };
    this.minW = opts.minW ?? 220;
    this.maxW = opts.maxW ?? 2400;
  }

  setAspect(aspect: number) {
    this.aspect = aspect;
  }

  /**
   * Houd tekst leesbaar: bij `widthPx` beeldpixels mag de viewBox hooguit
   * `widthPx / minScale` eenheden breed zijn. Op een telefoon kadert de
   * camera dan strakker en kan de lezer slepen.
   */
  setLegibility(widthPx: number, minScale = 0.8, maxScale = 1.35) {
    this.legibleMaxW = widthPx > 0 ? widthPx / minScale : Infinity;
    this.legibleWidthPx = widthPx;
    this.legibleMinW = widthPx > 0 ? widthPx / maxScale : 0;
  }

  /** De leesbare bovengrens voor een kader: met `minScale` mag dat kader iets verder uitzoomen. */
  private capOf(state: CameraState) {
    return state.minScale && this.legibleWidthPx > 0 ? Math.max(this.legibleMaxW, this.legibleWidthPx / state.minScale) : this.legibleMaxW;
  }

  /** De bovengrens van nu: tussen die van het vorige en het nieuwe kader, in de pas met de beweging. */
  private capAt(p: number) {
    const to = this.capOf(this.to);
    return Number.isFinite(this.capFrom) && Number.isFinite(to) ? lerp(this.capFrom, to, p) : to;
  }

  /** Vraag een nieuw kader. Verwaarloosbare verschillen worden genegeerd. */
  request(target: CameraState, now: number, duration = 650) {
    const dw = Math.abs(target.w - this.to.w) / this.to.w;
    const dc = Math.hypot(target.cx - this.to.cx, target.cy - this.to.cy) / this.to.w;
    // Ook de hoogte telt: die bepaalt of het kader in de breedte moet groeien (een ander podium, bug 01-12-2026).
    const dh = Math.abs((target.h ?? 0) - (this.to.h ?? 0)) / this.to.w;
    if (dw < 0.04 && dc < 0.03 && dh < 0.04 && (target.minScale ?? 0) === (this.to.minScale ?? 0)) return;
    this.capFrom = this.capAt(this.duration <= 0 ? 1 : easings.easeInOutCubic(clamp01((now - this.t0) / this.duration)));
    this.from = { ...this.current };
    this.to = { ...target };
    this.t0 = now;
    this.duration = duration;
    this.userOffset = { dx: 0, dy: 0, zoom: 1 };
  }

  /** Verplaats direct, zonder animatie: bij een sprong tussen stappen of bij voorkeur voor minder beweging. */
  jump(target: CameraState) {
    this.from = { ...target };
    this.to = { ...target };
    this.current = { ...target };
    this.capFrom = this.capOf(target);
    this.userOffset = { dx: 0, dy: 0, zoom: 1 };
  }

  pan(dxScreen: number, dyScreen: number, viewportWidth: number) {
    const scale = this.current.w / viewportWidth;
    this.userOffset.dx -= dxScreen * scale;
    this.userOffset.dy -= dyScreen * scale;
  }

  zoomBy(factor: number) {
    this.userOffset.zoom = Math.min(Math.max(this.userOffset.zoom * factor, 0.5), 2.5);
  }

  resetUser() {
    this.userOffset = { dx: 0, dy: 0, zoom: 1 };
  }

  /** Zoom die de gebruiker zelf koos (1 = passend). */
  get userZoom() {
    return this.userOffset.zoom;
  }

  get isMoving() {
    return this.current.cx !== this.to.cx || this.current.cy !== this.to.cy || this.current.w !== this.to.w;
  }

  /** Werk de camera bij en geef de viewBox-string voor dit frame. */
  update(now: number): string {
    const p = this.duration <= 0 ? 1 : easings.easeInOutCubic(clamp01((now - this.t0) / this.duration));
    this.current = { cx: lerp(this.from.cx, this.to.cx, p), cy: lerp(this.from.cy, this.to.cy, p), w: lerp(this.from.w, this.to.w, p), h: lerp(this.from.h ?? 0, this.to.h ?? 0, p) };
    // Het kader moet in beide richtingen passen: verbreed als de hoogte de maat is.
    const fitW = Math.max(this.current.w, (this.current.h ?? 0) * this.aspect);
    const w = Math.min(Math.max(fitW / this.userOffset.zoom, this.minW, this.legibleMinW / this.userOffset.zoom), this.maxW, this.capAt(p) / this.userOffset.zoom);
    const h = w / this.aspect;
    // Een kaart rechts over het podium: past het kader niet, dan valt het rechterdeel weg, niet het linker.
    const cx = (this.to.left && w < fitW ? this.current.cx - fitW / 2 + w / 2 : this.current.cx) + this.userOffset.dx;
    const cy = this.current.cy + this.userOffset.dy;
    return `${(cx - w / 2).toFixed(2)} ${(cy - h / 2).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)}`;
  }

  get state(): CameraState {
    return { ...this.current };
  }
}
