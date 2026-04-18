"use strict";
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkvue_apollo_user_insights_dashboard"] = self["webpackChunkvue_apollo_user_insights_dashboard"] || []).push([["apps_mf-stats_src_bootstrap_js"],{

/***/ "./apps/mf-stats/src/bootstrap.js"
/*!****************************************!*\
  !*** ./apps/mf-stats/src/bootstrap.js ***!
  \****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"webpack/sharing/consume/default/vue/vue\");\n/* harmony import */ var _vue_apollo_composable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @vue/apollo-composable */ \"webpack/sharing/consume/default/@vue/apollo-composable/@vue/apollo-composable\");\n/* harmony import */ var _StatsWidget_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./StatsWidget.vue */ \"./apps/mf-stats/src/StatsWidget.vue\");\n/* harmony import */ var shell_apolloClient__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! shell/apolloClient */ \"webpack/container/remote/shell/apolloClient\");\n/* harmony import */ var shell_apolloClient__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(shell_apolloClient__WEBPACK_IMPORTED_MODULE_3__);\n\r\n\r\n\r\n\r\n\r\nconst app = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_StatsWidget_vue__WEBPACK_IMPORTED_MODULE_2__[\"default\"])\r\n\r\napp.provide(_vue_apollo_composable__WEBPACK_IMPORTED_MODULE_1__.DefaultApolloClient, shell_apolloClient__WEBPACK_IMPORTED_MODULE_3__.apolloClient)\r\napp.mount('#app')\r\n\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/mf-stats/src/bootstrap.js?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/exportHelper.js"
/*!******************************************************!*\
  !*** ./node_modules/vue-loader/dist/exportHelper.js ***!
  \******************************************************/
(__unused_webpack_module, exports) {

eval("{\nObject.defineProperty(exports, \"__esModule\", ({ value: true }));\n// runtime helper for setting properties on components\n// in a tree-shakable way\nexports[\"default\"] = (sfc, props) => {\n    const target = sfc.__vccOpts || sfc;\n    for (const [key, val] of props) {\n        target[key] = val;\n    }\n    return target;\n};\n\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./node_modules/vue-loader/dist/exportHelper.js?\n}");

/***/ },

/***/ "./apps/mf-stats/src/StatsWidget.vue"
/*!*******************************************!*\
  !*** ./apps/mf-stats/src/StatsWidget.vue ***!
  \*******************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _StatsWidget_vue_vue_type_template_id_749df99a__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./StatsWidget.vue?vue&type=template&id=749df99a */ \"./apps/mf-stats/src/StatsWidget.vue?vue&type=template&id=749df99a\");\n/* harmony import */ var _StatsWidget_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./StatsWidget.vue?vue&type=script&setup=true&lang=js */ \"./apps/mf-stats/src/StatsWidget.vue?vue&type=script&setup=true&lang=js\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n;\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_StatsWidget_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_StatsWidget_vue_vue_type_template_id_749df99a__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"apps/mf-stats/src/StatsWidget.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/mf-stats/src/StatsWidget.vue?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/mf-stats/src/StatsWidget.vue?vue&type=script&setup=true&lang=js"
/*!**************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/mf-stats/src/StatsWidget.vue?vue&type=script&setup=true&lang=js ***!
  \**************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"webpack/sharing/consume/default/vue/vue\");\n/* harmony import */ var _vue_apollo_composable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @vue/apollo-composable */ \"webpack/sharing/consume/default/@vue/apollo-composable/@vue/apollo-composable\");\n/* harmony import */ var graphql_tag__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! graphql-tag */ \"webpack/sharing/consume/default/graphql-tag/graphql-tag\");\n\r\n\r\n\r\n\r\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\n  __name: 'StatsWidget',\n  setup(__props, { expose: __expose }) {\n  __expose();\n\r\nconst STATS_QUERY = (0,graphql_tag__WEBPACK_IMPORTED_MODULE_2__[\"default\"])`\r\n    query GetStats {\r\n        stats {\r\n            postsCount\r\n            commentsCount\r\n            rating\r\n        }\r\n    }\r\n`;\r\n\r\nconst { result, loading, error } = (0,_vue_apollo_composable__WEBPACK_IMPORTED_MODULE_1__.useQuery)(STATS_QUERY);\r\n\r\nconst stats = (0,vue__WEBPACK_IMPORTED_MODULE_0__.computed)(() => result.value?.stats ?? null)\r\n\nconst __returned__ = { STATS_QUERY, result, loading, error, stats, computed: vue__WEBPACK_IMPORTED_MODULE_0__.computed, get useQuery() { return _vue_apollo_composable__WEBPACK_IMPORTED_MODULE_1__.useQuery }, get gql() { return graphql_tag__WEBPACK_IMPORTED_MODULE_2__[\"default\"] } }\nObject.defineProperty(__returned__, '__isScriptSetup', { enumerable: false, value: true })\nreturn __returned__\n}\n\n});\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/mf-stats/src/StatsWidget.vue?./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B2%5D.use%5B0%5D\n}");

/***/ },

/***/ "./apps/mf-stats/src/StatsWidget.vue?vue&type=script&setup=true&lang=js"
/*!******************************************************************************!*\
  !*** ./apps/mf-stats/src/StatsWidget.vue?vue&type=script&setup=true&lang=js ***!
  \******************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_StatsWidget_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_StatsWidget_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./StatsWidget.vue?vue&type=script&setup=true&lang=js */ \"./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/mf-stats/src/StatsWidget.vue?vue&type=script&setup=true&lang=js\");\n \n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/mf-stats/src/StatsWidget.vue?\n}");

/***/ },

/***/ "./apps/mf-stats/src/StatsWidget.vue?vue&type=template&id=749df99a"
/*!*************************************************************************!*\
  !*** ./apps/mf-stats/src/StatsWidget.vue?vue&type=template&id=749df99a ***!
  \*************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_StatsWidget_vue_vue_type_template_id_749df99a__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_StatsWidget_vue_vue_type_template_id_749df99a__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./StatsWidget.vue?vue&type=template&id=749df99a */ \"./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/mf-stats/src/StatsWidget.vue?vue&type=template&id=749df99a\");\n\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/mf-stats/src/StatsWidget.vue?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/mf-stats/src/StatsWidget.vue?vue&type=template&id=749df99a"
/*!*******************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/mf-stats/src/StatsWidget.vue?vue&type=template&id=749df99a ***!
  \*******************************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"webpack/sharing/consume/default/vue/vue\");\n\n\nconst _hoisted_1 = { key: 0 }\nconst _hoisted_2 = { key: 1 }\nconst _hoisted_3 = { key: 2 }\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n  return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"section\", null, [\n    _cache[3] || (_cache[3] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"h2\", null, \"Stats\", -1 /* CACHED */)),\n    ($setup.loading)\n      ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"p\", _hoisted_1, \"Loading stats...\"))\n      : ($setup.error)\n        ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"p\", _hoisted_2, \"Error: \" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.error.message), 1 /* TEXT */))\n        : ($setup.stats)\n          ? ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"div\", _hoisted_3, [\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, [\n                _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, \"Posts:\", -1 /* CACHED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\" \" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.stats.postsCount), 1 /* TEXT */)\n              ]),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, [\n                _cache[1] || (_cache[1] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, \"Comments:\", -1 /* CACHED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\" \" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.stats.commentsCount), 1 /* TEXT */)\n              ]),\n              (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"p\", null, [\n                _cache[2] || (_cache[2] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"strong\", null, \"Rating:\", -1 /* CACHED */)),\n                (0,vue__WEBPACK_IMPORTED_MODULE_0__.createTextVNode)(\" \" + (0,vue__WEBPACK_IMPORTED_MODULE_0__.toDisplayString)($setup.stats.rating), 1 /* TEXT */)\n              ])\n            ]))\n          : (0,vue__WEBPACK_IMPORTED_MODULE_0__.createCommentVNode)(\"v-if\", true)\n  ]))\n}\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/mf-stats/src/StatsWidget.vue?./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B1%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B2%5D.use%5B0%5D\n}");

/***/ }

}]);