export type Chainable<T extends Record<string, any> = {}> = T & {
    option: <K extends string, V>(key: K extends keyof T ? never : K, value: V) => Chainable<Omit<T, K> & { [P in K]: V }>
    // Omit<T, K> instead of T to enable intentional overwriting 
    // which doesn't make sense for me since we already expecting that to be an error,
    // but the test cases expect the property to actually be overwritten regardless of the error
    get: () => T
}