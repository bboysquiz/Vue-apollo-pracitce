"use strict";
/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(self["webpackChunkvue_apollo_user_insights_dashboard"] = self["webpackChunkvue_apollo_user_insights_dashboard"] || []).push([["apps_shell_src_apollo_client_js"],{

/***/ "./apps/shell/src/apollo/client.js"
/*!*****************************************!*\
  !*** ./apps/shell/src/apollo/client.js ***!
  \*****************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   apolloClient: () => (/* binding */ apolloClient)\n/* harmony export */ });\n/* harmony import */ var _apollo_client_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @apollo/client/core */ \"./node_modules/@apollo/client/core/ApolloClient.js\");\n/* harmony import */ var _apollo_client_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @apollo/client/core */ \"./node_modules/@apollo/client/link/http/createHttpLink.js\");\n/* harmony import */ var _apollo_client_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @apollo/client/core */ \"./node_modules/@apollo/client/cache/inmemory/inMemoryCache.js\");\n\r\n\r\n//link для сетевых запросов\r\nconst httpLink = (0,_apollo_client_core__WEBPACK_IMPORTED_MODULE_1__.createHttpLink)({\r\n  uri: 'http://localhost:4000/',\r\n});\r\n\r\n//cache\r\nconst cache = new _apollo_client_core__WEBPACK_IMPORTED_MODULE_2__.InMemoryCache();\r\n\r\n//создание экземпляра ApolloClient\r\nconst apolloClient = new _apollo_client_core__WEBPACK_IMPORTED_MODULE_0__.ApolloClient({\r\n  link: httpLink,\r\n  cache,\r\n});\n\n//# sourceURL=webpack://vue-apollo-user-insights-dashboard/./apps/shell/src/apollo/client.js?\n}");

/***/ }

}]);