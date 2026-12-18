// Declarative WebMCP attributes (see the contact form), which React passes
// through to the DOM but doesn't know the types of.
/* eslint-disable @typescript-eslint/no-unused-vars -- the type parameter must match React's own declarations */
import "react";

declare module "react" {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
  }
  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface SelectHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string;
  }
}
