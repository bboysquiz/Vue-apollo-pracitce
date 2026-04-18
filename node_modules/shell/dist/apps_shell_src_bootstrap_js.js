"use strict";
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkvue_apollo_user_insights_dashboard"] = self["webpackChunkvue_apollo_user_insights_dashboard"] || []).push([["apps_shell_src_bootstrap_js"],{

/***/ "./apps/shell/src/apollo/client.js"
/*!*****************************************!*\
  !*** ./apps/shell/src/apollo/client.js ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   apolloClient: () => (/* binding */ apolloClient)\n/* harmony export */ });\n/* harmony import */ var _apollo_client_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @apollo/client/core */ \"./node_modules/@apollo/client/core/ApolloClient.js\");\n/* harmony import */ var _apollo_client_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @apollo/client/core */ \"./node_modules/@apollo/client/link/http/createHttpLink.js\");\n/* harmony import */ var _apollo_client_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @apollo/client/core */ \"./node_modules/@apollo/client/cache/inmemory/inMemoryCache.js\");\n\r\n\r\n//link для сетевых запросов\r\nconst httpLink = (0,_apollo_client_core__WEBPACK_IMPORTED_MODULE_1__.createHttpLink)({\r\n  uri: 'http://localhost:4000/',\r\n});\r\n\r\n//cache\r\nconst cache = new _apollo_client_core__WEBPACK_IMPORTED_MODULE_2__.InMemoryCache();\r\n\r\n//создание экземпляра ApolloClient\r\nconst apolloClient = new _apollo_client_core__WEBPACK_IMPORTED_MODULE_0__.ApolloClient({\r\n  link: httpLink,\r\n  cache,\r\n});\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/apollo/client.js?\n}");

/***/ },

/***/ "./apps/shell/src/bootstrap.js"
/*!*************************************!*\
  !*** ./apps/shell/src/bootstrap.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"webpack/sharing/consume/default/vue/vue\");\n/* harmony import */ var _vue_apollo_composable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @vue/apollo-composable */ \"webpack/sharing/consume/default/@vue/apollo-composable/@vue/apollo-composable\");\n/* harmony import */ var _App_vue__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./App.vue */ \"./apps/shell/src/App.vue\");\n/* harmony import */ var _apollo_client__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./apollo/client */ \"./apps/shell/src/apollo/client.js\");\n\r\n\r\n\r\n\r\n\r\nconst app = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createApp)(_App_vue__WEBPACK_IMPORTED_MODULE_2__[\"default\"]);\r\n\r\napp.provide(_vue_apollo_composable__WEBPACK_IMPORTED_MODULE_1__.DefaultApolloClient, _apollo_client__WEBPACK_IMPORTED_MODULE_3__.apolloClient);\r\napp.mount('#app');\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/bootstrap.js?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/exportHelper.js"
/*!******************************************************!*\
  !*** ./node_modules/vue-loader/dist/exportHelper.js ***!
  \******************************************************/
(__unused_webpack_module, exports) {

eval("{\nObject.defineProperty(exports, \"__esModule\", ({ value: true }));\n// runtime helper for setting properties on components\n// in a tree-shakable way\nexports[\"default\"] = (sfc, props) => {\n    const target = sfc.__vccOpts || sfc;\n    for (const [key, val] of props) {\n        target[key] = val;\n    }\n    return target;\n};\n\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./node_modules/vue-loader/dist/exportHelper.js?\n}");

/***/ },

/***/ "./apps/shell/src/App.vue"
/*!********************************!*\
  !*** ./apps/shell/src/App.vue ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _App_vue_vue_type_template_id_4f677aa8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App.vue?vue&type=template&id=4f677aa8 */ \"./apps/shell/src/App.vue?vue&type=template&id=4f677aa8\");\n/* harmony import */ var _App_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./App.vue?vue&type=script&setup=true&lang=js */ \"./apps/shell/src/App.vue?vue&type=script&setup=true&lang=js\");\n/* harmony import */ var _node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../node_modules/vue-loader/dist/exportHelper.js */ \"./node_modules/vue-loader/dist/exportHelper.js\");\n\n\n\n\n;\nconst __exports__ = /*#__PURE__*/(0,_node_modules_vue_loader_dist_exportHelper_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])(_App_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"], [['render',_App_vue_vue_type_template_id_4f677aa8__WEBPACK_IMPORTED_MODULE_0__.render],['__file',\"apps/shell/src/App.vue\"]])\n/* hot reload */\nif (false) // removed by dead control flow\n{}\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (__exports__);\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/App.vue?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/shell/src/App.vue?vue&type=script&setup=true&lang=js"
/*!***************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/shell/src/App.vue?vue&type=script&setup=true&lang=js ***!
  \***************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"webpack/sharing/consume/default/vue/vue\");\n\r\n\r\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ({\n  __name: 'App',\n  setup(__props, { expose: __expose }) {\n  __expose();\n\r\nconst ProfileWidget = (0,vue__WEBPACK_IMPORTED_MODULE_0__.defineAsyncComponent)(() =>\r\n    __webpack_require__.e(/*! import() */ \"webpack_container_remote_mf_profile_ProfileWidget\").then(__webpack_require__.t.bind(__webpack_require__, /*! mf_profile/ProfileWidget */ \"webpack/container/remote/mf_profile/ProfileWidget\", 23))\r\n);\r\n\r\nconst StatsWidget = (0,vue__WEBPACK_IMPORTED_MODULE_0__.defineAsyncComponent)(() => \r\n    __webpack_require__.e(/*! import() */ \"webpack_container_remote_mf_stats_StatsWidget\").then(__webpack_require__.t.bind(__webpack_require__, /*! mf_stats/StatsWidget */ \"webpack/container/remote/mf_stats/StatsWidget\", 23))\r\n)\r\nconst NotesWidget = (0,vue__WEBPACK_IMPORTED_MODULE_0__.defineAsyncComponent)(() => \r\n    __webpack_require__.e(/*! import() */ \"webpack_container_remote_mf_notes_NotesWidget\").then(__webpack_require__.t.bind(__webpack_require__, /*! mf_notes/NotesWidget */ \"webpack/container/remote/mf_notes/NotesWidget\", 23))\r\n)\r\n\nconst __returned__ = { ProfileWidget, StatsWidget, NotesWidget, defineAsyncComponent: vue__WEBPACK_IMPORTED_MODULE_0__.defineAsyncComponent }\nObject.defineProperty(__returned__, '__isScriptSetup', { enumerable: false, value: true })\nreturn __returned__\n}\n\n});\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/App.vue?./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B2%5D.use%5B0%5D\n}");

/***/ },

/***/ "./apps/shell/src/App.vue?vue&type=script&setup=true&lang=js"
/*!*******************************************************************!*\
  !*** ./apps/shell/src/App.vue?vue&type=script&setup=true&lang=js ***!
  \*******************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* reexport safe */ _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_App_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_App_vue_vue_type_script_setup_true_lang_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./App.vue?vue&type=script&setup=true&lang=js */ \"./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/shell/src/App.vue?vue&type=script&setup=true&lang=js\");\n \n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/App.vue?\n}");

/***/ },

/***/ "./apps/shell/src/App.vue?vue&type=template&id=4f677aa8"
/*!**************************************************************!*\
  !*** ./apps/shell/src/App.vue?vue&type=template&id=4f677aa8 ***!
  \**************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* reexport safe */ _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_App_vue_vue_type_template_id_4f677aa8__WEBPACK_IMPORTED_MODULE_0__.render)\n/* harmony export */ });\n/* harmony import */ var _node_modules_vue_loader_dist_templateLoader_js_ruleSet_1_rules_1_node_modules_vue_loader_dist_index_js_ruleSet_1_rules_2_use_0_App_vue_vue_type_template_id_4f677aa8__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!../../../node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./App.vue?vue&type=template&id=4f677aa8 */ \"./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/shell/src/App.vue?vue&type=template&id=4f677aa8\");\n\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/App.vue?\n}");

/***/ },

/***/ "./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/shell/src/App.vue?vue&type=template&id=4f677aa8"
/*!********************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/dist/templateLoader.js??ruleSet[1].rules[1]!./node_modules/vue-loader/dist/index.js??ruleSet[1].rules[2].use[0]!./apps/shell/src/App.vue?vue&type=template&id=4f677aa8 ***!
  \********************************************************************************************************************************************************************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\n/* harmony import */ var vue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vue */ \"webpack/sharing/consume/default/vue/vue\");\n\n\nfunction render(_ctx, _cache, $props, $setup, $data, $options) {\n  return ((0,vue__WEBPACK_IMPORTED_MODULE_0__.openBlock)(), (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementBlock)(\"main\", null, [\n    _cache[0] || (_cache[0] = (0,vue__WEBPACK_IMPORTED_MODULE_0__.createElementVNode)(\"h1\", null, \"User Insights Dashboard\", -1 /* CACHED */)),\n    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup[\"ProfileWidget\"]),\n    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup[\"StatsWidget\"]),\n    (0,vue__WEBPACK_IMPORTED_MODULE_0__.createVNode)($setup[\"NotesWidget\"])\n  ]))\n}\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/App.vue?./node_modules/vue-loader/dist/templateLoader.js??ruleSet%5B1%5D.rules%5B1%5D!./node_modules/vue-loader/dist/index.js??ruleSet%5B1%5D.rules%5B2%5D.use%5B0%5D\n}");

/***/ }

}]);