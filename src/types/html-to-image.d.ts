declare module 'html-to-image' {
  type HtmlToImageOptions = Record<string, unknown>;

  export function toPng(node: Node, options?: HtmlToImageOptions): Promise<string>;
  export function toJpeg(node: Node, options?: HtmlToImageOptions): Promise<string>;
  export function toBlob(node: Node, options?: HtmlToImageOptions): Promise<Blob>;
  export function toCanvas(node: Node, options?: HtmlToImageOptions): Promise<HTMLCanvasElement>;
  export function toSvg(node: Node, options?: HtmlToImageOptions): Promise<string>;
}
