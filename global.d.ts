/**
 * Temporary ambient type declarations for development
 * These suppress TypeScript module resolution errors until npm dependencies fully install
 * DELETE THIS FILE once `npm install` completes and proper types are resolved from node_modules
 */

// Prevent "Cannot find module" errors for Next.js
declare module "next/link" {
  const Link: any;
  export default Link;
  export * from "next/dist/client/link";
}

declare module "next" {
  export * from "next";
}

// Suppress lucide-react icon imports
declare module "lucide-react" {
  import React from "react";

  export const ArrowRight: React.ComponentType<any>;
  export const BookOpen: React.ComponentType<any>;
  export const Users: React.ComponentType<any>;
  export const Award: React.ComponentType<any>;
  export const TrendingUp: React.ComponentType<any>;
  export const Play: React.ComponentType<any>;
  export const Sparkles: React.ComponentType<any>;

  export * from "lucide-react";
}

// Ensure React types are available
declare module "react" {
  export * from "react";
}

// JSX namespace for proper JSX element typing
declare namespace JSX {
  interface Element extends React.ReactElement<any, any> {}

  interface ElementClass extends React.Component<any> {
    render(): JSX.Element | null;
  }

  interface ElementAttributesProperty {
    props: {};
  }

  interface ElementChildrenAttribute {
    children: {};
  }

  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
