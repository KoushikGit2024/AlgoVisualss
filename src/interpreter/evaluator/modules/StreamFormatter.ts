import type { EvalResult } from "../../types";

export class StreamFormatter {
  public static boolAlpha = false;
  public static fixed = false;
  public static precision: number | null = null;
  public static width = 0;
  public static fillChar = " ";
  public static alignLeft = false;
  public static numBase: 10 | 16 | 8 = 10;

  public static reset(): void {
    StreamFormatter.boolAlpha = false;
    StreamFormatter.fixed = false;
    StreamFormatter.precision = null;
    StreamFormatter.width = 0;
    StreamFormatter.fillChar = " ";
    StreamFormatter.alignLeft = false;
    StreamFormatter.numBase = 10;
  }

  public static applyManipulator(manip: string, arg?: unknown): void {
    switch (manip) {
      case "boolalpha":
        StreamFormatter.boolAlpha = true;
        break;
      case "noboolalpha":
        StreamFormatter.boolAlpha = false;
        break;
      case "fixed":
        StreamFormatter.fixed = true;
        break;
      case "defaultfloat":
        StreamFormatter.fixed = false;
        break;
      case "left":
        StreamFormatter.alignLeft = true;
        break;
      case "right":
        StreamFormatter.alignLeft = false;
        break;
      case "hex":
        StreamFormatter.numBase = 16;
        break;
      case "oct":
        StreamFormatter.numBase = 8;
        break;
      case "dec":
        StreamFormatter.numBase = 10;
        break;
      case "setw": {
        const w = Number(arg);
        StreamFormatter.width = Number.isFinite(w) && w > 0 ? Math.floor(w) : 0;
        break;
      }
      case "setprecision": {
        const p = Number(arg);
        StreamFormatter.precision = Number.isFinite(p) && p >= 0 ? Math.floor(p) : null;
        break;
      }
      case "setfill": {
        if (typeof arg === "number") {
          StreamFormatter.fillChar = String.fromCharCode(arg);
        } else {
          const s = String(arg ?? " ");
          StreamFormatter.fillChar = s.length > 0 ? s[0] : " ";
        }
        break;
      }
    }
  }

  private static applyWidth(text: string): string {
    const w = StreamFormatter.width;
    if (w <= 0 || text === "\n") return text;
    // C++ std::setw is one-shot: applies only to the next formatted output field
    StreamFormatter.width = 0;
    if (text.length >= w) return text;
    const fill = StreamFormatter.fillChar || " ";
    return StreamFormatter.alignLeft ? text.padEnd(w, fill) : text.padStart(w, fill);
  }

  /**
   * Formats a primitive EvalResult for output to cout.
   * Preserves standard C++ I/O formatting rules (char, boolalpha, setw, setfill, left/right, fixed/setprecision, hex/oct/dec).
   */
  public static format(res: EvalResult): string {
    const rawValue = res.value;

    if (rawValue === null || rawValue === undefined) {
      return "";
    }

    if (typeof rawValue === "object" && "__streamManip" in (rawValue as any)) {
      StreamFormatter.applyManipulator(
        String((rawValue as any).__streamManip),
        (rawValue as any).__streamArg,
      );
      return "";
    }

    if (res.type === "char") {
      const ch = typeof rawValue === "number" ? String.fromCharCode(rawValue) : String(rawValue);
      return StreamFormatter.applyWidth(ch);
    }

    if (res.type === "bool" || typeof rawValue === "boolean") {
      const text = StreamFormatter.boolAlpha ? (rawValue ? "true" : "false") : rawValue ? "1" : "0";
      return StreamFormatter.applyWidth(text);
    }

    if (typeof rawValue === "number") {
      const isFloatType =
        res.type === "double" || res.type === "float" || !Number.isInteger(rawValue);

      let text: string;
      if (!isFloatType && StreamFormatter.numBase !== 10) {
        text = Math.trunc(rawValue).toString(StreamFormatter.numBase);
      } else if (isFloatType && StreamFormatter.fixed && StreamFormatter.precision !== null) {
        text = rawValue.toFixed(StreamFormatter.precision);
      } else if (
        isFloatType &&
        StreamFormatter.precision !== null &&
        StreamFormatter.precision > 0
      ) {
        text = Number(rawValue.toPrecision(StreamFormatter.precision)).toString();
      } else {
        text = String(rawValue);
      }
      return StreamFormatter.applyWidth(text);
    }

    return StreamFormatter.applyWidth(String(rawValue));
  }
}
