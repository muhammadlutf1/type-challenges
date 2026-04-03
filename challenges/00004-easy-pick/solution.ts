export type MyPick<Type, Keys extends keyof Type> = {
  // 'Keys' already part of 'Type' keys
  [K in Keys]: Type[K];
};
