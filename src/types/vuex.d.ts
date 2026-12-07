// MEMO: vuex@4.1.0 does not expose its types via package.json "exports".
//       See: https://github.com/vuejs/vuex/issues/2213
declare module "vuex" {
  export * from "vuex/types/index.d.ts" // eslint-disable-line import-x/extensions -- resolve the types file directly
}
