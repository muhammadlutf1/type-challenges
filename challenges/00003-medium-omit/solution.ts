export type MyOmit<Type, Keys extends keyof Type> = {
  [Key in keyof Type as Key extends Keys ? never : Key]: Type[Key];
};
