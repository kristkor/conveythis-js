export interface ConveyThisOptions {
  /** Public key from the ConveyThis dashboard, starts with "pub_". */
  apiKey: string;
  /** Widget URL. Defaults to the ConveyThis CDN. */
  src?: string;
}
export declare const DEFAULT_SRC: string;
/** Adds the widget script once. Resolves true when loaded, false on the server. */
export declare function loadConveyThis(options: ConveyThisOptions): Promise<boolean>;
export default loadConveyThis;
