import type { ConveyThisOptions } from './index';
export interface ConveyThisProps extends ConveyThisOptions {
  onLoad?: () => void;
  onError?: (error: Error) => void;
}
export declare function ConveyThis(props: ConveyThisProps): null;
export default ConveyThis;
