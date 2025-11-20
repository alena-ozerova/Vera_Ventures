declare module "@21st.dev/react" {
  export { Button, buttonVariants } from "./Button";
  export { Heading, Text } from "./Typography";
  export { Container, Card, Grid } from "./Layout";
}

declare module "@21st.dev/theme" {
  export const theme: {
    colors: {
      transparent: string;
      current: string;
      black: string;
      white: string;
      gray: Record<string, string>;
      blue: Record<string, string>;
      green: Record<string, string>;
      purple: Record<string, string>;
    };
    fontFamily: {
      sans: string[];
      mono: string[];
    };
  };

  export const colors: typeof theme.colors;
  export const fontFamily: typeof theme.fontFamily;
}

declare module "@21st.dev/tailwind-plugin" {
  const plugin: (options?: any) => any;
  export = plugin;
}
