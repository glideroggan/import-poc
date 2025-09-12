export type DefineReactMfeOptions = {
  styles?: string | string[];
  shadowMode?: ShadowRootMode;
};

export function hoistReactApp(
  tag: string,
  deps: { React: any; App: any; ReactDOM?: any; ReactDOMClient?: any },
  opts?: DefineReactMfeOptions & { cssUrls?: string | string[] }
): void;
