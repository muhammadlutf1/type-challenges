# [00002-medium-return-type](https://github.com/type-challenges/type-challenges/blob/main/questions/00002-medium-return-type)

Implement the built-in `ReturnType<T>` generic without using it.

For example

```ts
const fn = (v: boolean) => {
  if (v) return 1;
  else return 2;
};

type a = MyReturnType<typeof fn>; // should be "1 | 2"
```
