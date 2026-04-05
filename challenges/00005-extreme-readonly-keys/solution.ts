// export type GetReadonlyKeys<T> = {
//   [P in keyof T as Pick<T, P> extends Readonly<Pick<T, P>> ? P : never]: null;
// };
//
//  ^^^^^^ this fails because typescript doesn't distinguish readonly in 'extends'

// so instead we use what is known as 'deferred generic comparison'
// so now typescript has to compare both type to be identical rather than just being assignable to each other 
export type GetReadonlyKeys<T> = keyof {
  [
    P in keyof T as 
    (<G>() => G extends Pick<T, P> ? 1 : 2) extends
    (<G>() => G extends Readonly<Pick<T,P>> ? 1 : 2)
    ? P : never
  ]: null;
};
// as G doesn't really have a value that forces typescript into a 'deferred' identical types comparison
// which modifiers like 'readonly' matters in


// Reference: https://github.com/type-challenges/type-challenges/discussions/9100#discussioncomment-6896958