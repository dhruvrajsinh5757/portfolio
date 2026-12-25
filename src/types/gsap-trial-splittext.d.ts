declare module "gsap-trial/SplitText" {
  type SplitTextTarget =
    | string
    | Element
    | Array<string | Element>
    | NodeListOf<Element>;

  interface SplitTextOptions {
    type?: string;
    charsClass?: string;
    wordsClass?: string;
    linesClass?: string;
  }

  class SplitText {
    constructor(target: SplitTextTarget, options?: SplitTextOptions);

    chars: Element[];
    words: Element[];
    lines: Element[];

    revert(): void;
  }

  export { SplitText };
}
