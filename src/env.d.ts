/// <reference types="astro/client" />

declare module 'qrcode-generator' {
  interface QRCode {
    addData(data: string, mode?: string): void;
    make(): void;
    getModuleCount(): number;
    isDark(row: number, col: number): boolean;
    createSvgTag(opts?: { cellSize?: number; margin?: number; scalable?: boolean }): string;
    createDataURL(cellSize?: number, margin?: number): string;
  }
  interface QrcodeFactory {
    (typeNumber: number, errorCorrectionLevel: string): QRCode;
  }
  const qrcode: QrcodeFactory;
  export default qrcode;
}

declare module 'jsbarcode' {
  function JsBarcode(
    element: Element | string,
    value: string,
    options?: Record<string, unknown>,
  ): void;
  export default JsBarcode;
}
