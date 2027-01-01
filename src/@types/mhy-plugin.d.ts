/** 独立构建时声明由云崽同级插件提供的接口。 */
declare module '*mhy-plugin/api.js' {
  export const handlesOperation: (operation: string) => boolean
  export const legacyGetData: (api: object, type: string, data: object, cached: boolean) => Promise<object | false>
  export const execute: (operation: 'getFp', context: {
    game: 'zzz'
    uid: string
    cookie: string
    server: string
    profile: 'zzz'
  }) => Promise<{ data: { device_fp: string } }>
  export const bindDevice: (userId: string, accountId: string, info: unknown) => Promise<unknown>
  export const unbindDevice: (userId: string, accountId: string) => Promise<void>
}

declare module '*mhy-plugin/dist/lib/fetch.js' {
  const fetch: typeof globalThis.fetch
  export default fetch
}
