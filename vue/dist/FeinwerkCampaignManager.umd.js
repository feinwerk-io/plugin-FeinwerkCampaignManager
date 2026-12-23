(function webpackUniversalModuleDefinition(root, factory) {
	if(typeof exports === 'object' && typeof module === 'object')
		module.exports = factory(require("CoreHome"), require("vue"));
	else if(typeof define === 'function' && define.amd)
		define(["CoreHome", ], factory);
	else if(typeof exports === 'object')
		exports["FeinwerkCampaignManager"] = factory(require("CoreHome"), require("vue"));
	else
		root["FeinwerkCampaignManager"] = factory(root["CoreHome"], root["Vue"]);
})((typeof self !== 'undefined' ? self : this), function(__WEBPACK_EXTERNAL_MODULE__19dc__, __WEBPACK_EXTERNAL_MODULE__8bbf__) {
return /******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "plugins/FeinwerkCampaignManager/vue/dist/";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "fae3");
/******/ })
/************************************************************************/
/******/ ({

/***/ "19dc":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__19dc__;

/***/ }),

/***/ "8bbf":
/***/ (function(module, exports) {

module.exports = __WEBPACK_EXTERNAL_MODULE__8bbf__;

/***/ }),

/***/ "fae3":
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, "LinkBuilder", function() { return /* reexport */ LinkBuilder; });
__webpack_require__.d(__webpack_exports__, "LinkList", function() { return /* reexport */ LinkList; });
__webpack_require__.d(__webpack_exports__, "CampaignOverview", function() { return /* reexport */ CampaignOverview; });
__webpack_require__.d(__webpack_exports__, "DataQuality", function() { return /* reexport */ DataQuality; });
__webpack_require__.d(__webpack_exports__, "PlatformConnection", function() { return /* reexport */ PlatformConnection; });
__webpack_require__.d(__webpack_exports__, "PlatformStatus", function() { return /* reexport */ PlatformStatus; });
__webpack_require__.d(__webpack_exports__, "FeedbackBar", function() { return /* reexport */ FeedbackBar; });

// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/setPublicPath.js
// This file is imported into lib/wc client bundles.

if (typeof window !== 'undefined') {
  var currentScript = window.document.currentScript
  if (false) { var getCurrentScript; }

  var src = currentScript && currentScript.src.match(/(.+\/)[^/]+\.js(\?.*)?$/)
  if (src) {
    __webpack_require__.p = src[1] // eslint-disable-line
  }
}

// Indicate to webpack that this file can be concatenated
/* harmony default export */ var setPublicPath = (null);

// EXTERNAL MODULE: external {"commonjs":"vue","commonjs2":"vue","root":"Vue"}
var external_commonjs_vue_commonjs2_vue_root_Vue_ = __webpack_require__("8bbf");

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/LinkBuilder.vue?vue&type=template&id=1608102a

const _hoisted_1 = {
  class: "fwcmp-builder"
};
const _hoisted_2 = {
  key: 0,
  class: "fwcmp-editing"
};
const _hoisted_3 = {
  class: "fwcmp-editing__title"
};
const _hoisted_4 = {
  key: 0,
  class: "fwcmp-editing__since"
};
const _hoisted_5 = {
  key: 0,
  class: "fwcmp-editing__platform"
};
const _hoisted_6 = {
  class: "fwcmp-shortpill"
};
const _hoisted_7 = ["href", "aria-label"];
const _hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-download",
  "aria-hidden": "true"
}, null, -1);
const _hoisted_9 = ["href", "aria-label"];
const _hoisted_10 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const _hoisted_11 = {
  key: 1,
  class: "fwcmp-hint"
};
const _hoisted_12 = ["disabled", "aria-describedby"];
const _hoisted_13 = {
  key: 0,
  id: "fwcmp-live-first"
};
const _hoisted_14 = {
  key: 2,
  class: "fwcmp-confirm",
  role: "group"
};
const _hoisted_15 = ["disabled"];
const _hoisted_16 = {
  key: 1,
  class: "fwcmp-hint fwcmp-editing__from"
};
const _hoisted_17 = {
  key: 2,
  class: "fwcmp-step fwcmp-livecard"
};
const _hoisted_18 = {
  class: "fwcmp-livecard__values"
};
const _hoisted_19 = {
  class: "fwcmp-row"
};
const _hoisted_20 = {
  class: "fwcmp-col"
};
const _hoisted_21 = {
  class: "fwcmp-label",
  for: "fwcmp-start"
};
const _hoisted_22 = {
  class: "fwcmp-col"
};
const _hoisted_23 = {
  class: "fwcmp-label",
  for: "fwcmp-end"
};
const _hoisted_24 = ["aria-invalid"];
const _hoisted_25 = {
  id: "fwcmp-end-msg",
  class: "fwcmp-msgs"
};
const _hoisted_26 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error"
};
const _hoisted_27 = {
  class: "fwcmp-label",
  for: "fwcmp-note"
};
const _hoisted_28 = ["inert"];
const _hoisted_29 = {
  class: "fwcmp-step"
};
const _hoisted_30 = {
  class: "fwcmp-step__title"
};
const _hoisted_31 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwcmp-step__no",
  "aria-hidden": "true"
}, "1", -1);
const _hoisted_32 = {
  class: "fwcmp-label",
  for: "fwcmp-targetUrl"
};
const _hoisted_33 = ["placeholder", "aria-invalid"];
const _hoisted_34 = {
  id: "fwcmp-targetUrl-msg",
  class: "fwcmp-msgs"
};
const _hoisted_35 = {
  class: "fwcmp-step"
};
const _hoisted_36 = {
  class: "fwcmp-step__title"
};
const _hoisted_37 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwcmp-step__no",
  "aria-hidden": "true"
}, "2", -1);
const _hoisted_38 = {
  key: 0,
  class: "fwcmp-hint fwcmp-tiles__loading",
  role: "status"
};
const _hoisted_39 = {
  key: 0,
  class: "fwcmp-hint fwcmp-tiles__from"
};
const _hoisted_40 = ["aria-label"];
const _hoisted_41 = ["aria-pressed", "onClick"];
const _hoisted_42 = {
  class: "fwcmp-tile__label"
};
const _hoisted_43 = {
  class: "fwcmp-tile__hint"
};
const _hoisted_44 = ["aria-expanded"];
const _hoisted_45 = {
  class: "fwcmp-disclosure__mark",
  "aria-hidden": "true"
};
const _hoisted_46 = ["aria-label"];
const _hoisted_47 = ["aria-pressed", "onClick"];
const _hoisted_48 = {
  class: "fwcmp-tile__label"
};
const _hoisted_49 = {
  class: "fwcmp-tile__hint"
};
const _hoisted_50 = {
  key: 0,
  class: "fwcmp-hint"
};
const _hoisted_51 = {
  class: "fwcmp-row"
};
const _hoisted_52 = ["for"];
const _hoisted_53 = ["id", "onUpdate:modelValue", "aria-invalid", "aria-describedby"];
const _hoisted_54 = {
  key: 0,
  class: "fwcmp-chips"
};
const _hoisted_55 = {
  class: "fwcmp-chips__label"
};
const _hoisted_56 = ["onClick"];
const _hoisted_57 = ["id"];
const _hoisted_58 = ["onClick"];
const _hoisted_59 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--warning"
};
const _hoisted_60 = {
  class: "fwcmp-chips"
};
const _hoisted_61 = ["onClick"];
const _hoisted_62 = {
  key: 0,
  class: "fwcmp-chips__label"
};
const _hoisted_63 = {
  key: 3,
  class: "fwcmp-hint"
};
const _hoisted_64 = {
  class: "fwcmp-step"
};
const _hoisted_65 = {
  class: "fwcmp-step__title"
};
const _hoisted_66 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwcmp-step__no",
  "aria-hidden": "true"
}, "3", -1);
const _hoisted_67 = {
  class: "fwcmp-label",
  for: "fwcmp-campaign"
};
const _hoisted_68 = ["placeholder", "aria-invalid", "aria-describedby", "readonly"];
const _hoisted_69 = {
  class: "fwcmp-chips__label"
};
const _hoisted_70 = ["title", "onClick"];
const _hoisted_71 = {
  key: 0,
  class: "fwcmp-sr-only"
};
const _hoisted_72 = {
  key: 2,
  id: "fwcmp-campaign-msg",
  class: "fwcmp-msgs"
};
const _hoisted_73 = ["onClick"];
const _hoisted_74 = {
  key: 1,
  class: "fwcmp-step fwcmp-platformlink fwcmp-platformlink--locked"
};
const _hoisted_75 = {
  class: "fwcmp-step__title"
};
const _hoisted_76 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwcmp-step__no",
  "aria-hidden": "true"
}, "4", -1);
const _hoisted_77 = {
  class: "fwcmp-platformlink__types"
};
const _hoisted_78 = {
  key: 0,
  class: "fwcmp-hint"
};
const _hoisted_79 = {
  key: 1,
  class: "fwcmp-notice fwcmp-benefits__card"
};
const _hoisted_80 = {
  class: "fwcmp-benefits__previews"
};
const _hoisted_81 = {
  key: 0
};
const _hoisted_82 = {
  class: "fwcmp-benefits__trial"
};
const _hoisted_83 = {
  class: "fwcmp-hint"
};
const _hoisted_84 = ["href"];
const _hoisted_85 = ["href"];
const _hoisted_86 = {
  key: 1,
  class: "fwcmp-hint"
};
const _hoisted_87 = {
  key: 2,
  class: "fwcmp-hint fwcmp-platformlink__off"
};
const _hoisted_88 = ["href"];
const _hoisted_89 = ["open"];
const _hoisted_90 = {
  class: "fwcmp-row"
};
const _hoisted_91 = ["for"];
const _hoisted_92 = ["id", "onUpdate:modelValue", "aria-invalid", "aria-describedby"];
const _hoisted_93 = ["id"];
const _hoisted_94 = ["onClick"];
const _hoisted_95 = {
  key: 0,
  class: "fwcmp-col"
};
const _hoisted_96 = {
  class: "fwcmp-label",
  for: "fwcmp-set"
};
const _hoisted_97 = ["value"];
const _hoisted_98 = {
  class: "fwcmp-row"
};
const _hoisted_99 = {
  class: "fwcmp-col"
};
const _hoisted_100 = {
  class: "fwcmp-label",
  for: "fwcmp-start"
};
const _hoisted_101 = ["readonly"];
const _hoisted_102 = {
  class: "fwcmp-col"
};
const _hoisted_103 = {
  class: "fwcmp-label",
  for: "fwcmp-end"
};
const _hoisted_104 = ["readonly", "aria-invalid"];
const _hoisted_105 = {
  id: "fwcmp-end-msg",
  class: "fwcmp-msgs"
};
const _hoisted_106 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error"
};
const _hoisted_107 = {
  class: "fwcmp-label",
  for: "fwcmp-note"
};
const _hoisted_108 = ["readonly"];
const _hoisted_109 = {
  key: 0,
  class: "fwcmp-hint"
};
const _hoisted_110 = {
  class: "fwcmp-result"
};
const _hoisted_111 = {
  class: "fwcmp-step__title"
};
const _hoisted_112 = {
  class: "fwcmp-sr-only",
  role: "status"
};
const _hoisted_113 = {
  key: 1,
  class: "fwcmp-url"
};
const _hoisted_114 = {
  key: 2,
  class: "fwcmp-placeholder"
};
const _hoisted_115 = {
  key: 3,
  class: "fwcmp-msgs"
};
const _hoisted_116 = {
  key: 4,
  class: "fwcmp-hint"
};
const _hoisted_117 = {
  key: 5,
  class: "fwcmp-hint"
};
const _hoisted_118 = {
  class: "fwcmp-actions"
};
const _hoisted_119 = ["disabled"];
const _hoisted_120 = ["disabled"];
const _hoisted_121 = {
  key: 6,
  class: "fwcmp-msg fwcmp-msg--warning"
};
const _hoisted_122 = {
  key: 7,
  class: "fwcmp-hint fwcmp-sent"
};
const _hoisted_123 = {
  key: 8,
  class: "fwcmp-confirm",
  role: "group"
};
const _hoisted_124 = ["disabled"];
const _hoisted_125 = {
  key: 9,
  class: "fwcmp-hint"
};
function render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_TemplateEditor = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TemplateEditor");
  const _component_PlatformCampaignPicker = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PlatformCampaignPicker");
  const _component_PlatformLinkType = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PlatformLinkType");
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  const _component_PlatformBenefits = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PlatformBenefits");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  const _component_PlatformLinkResult = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PlatformLinkResult");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  const _component_PromoLine = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PromoLine");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.loading
  }, null, 8, ["loading"]), _ctx.loadError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 0,
    severity: "danger"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.loadError) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[0] || (_cache[0] = (...args) => _ctx.load && _ctx.load(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.missingLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 1,
    severity: "warning"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LinkNotFound')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[1] || (_cache[1] = (...args) => _ctx.openList && _ctx.openList(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ToTheLinks')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.ready ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [_ctx.editing ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", _hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('EditingLink', _ctx.editingLabel)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-badge fwcmp-badge--${_ctx.editingStatus}`)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`LinkStatus_${_ctx.editingStatus}`)), 3), _ctx.liveSinceText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.liveSinceText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline fwcmp-editing__new",
    onClick: _cache[2] || (_cache[2] = (...args) => _ctx.startNew && _ctx.startNew(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 1)]), _ctx.editingPlatform ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", _hoisted_5, [_ctx.editingPlatform.shortUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", _hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shortPill(_ctx.editingPlatform.shortUrl)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-action",
    onClick: _cache[3] || (_cache[3] = $event => _ctx.copyShort(_ctx.editingPlatform.shortUrl))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shortCopied ? _ctx.tr('Copied') : _ctx.tr('PlatformLinkCopyShort')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.editingPlatform.qrUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 1,
    class: "fwcmp-action",
    href: `${_ctx.editingPlatform.qrUrl}&format=svg`,
    download: "",
    "aria-label": _ctx.tr('PlatformLinkQrOf', _ctx.editingLabel)
  }, [_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" QR")], 8, _hoisted_7)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.editingPlatform.appUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 2,
    class: "fwcmp-applink",
    href: _ctx.editingPlatform.appUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": _ctx.tr('PlatformOpenLinkOf', _ctx.editingLabel)
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Feinwerk Campaigns"), _hoisted_10], 8, _hoisted_9)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.locked ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('EditHint')) + " ", 1), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-linkbutton fwcmp-editing__live",
    disabled: _ctx.dirty || _ctx.markingLive,
    "aria-describedby": _ctx.dirty ? 'fwcmp-live-first' : undefined,
    onClick: _cache[4] || (_cache[4] = $event => _ctx.askLive('header'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLive')), 9, _hoisted_12), _ctx.dirty ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_13, "(" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLiveSaveFirst')) + ")", 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.locked && _ctx.confirmLiveAt === 'header' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLiveConfirm')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    disabled: _ctx.markingLive,
    onClick: _cache[5] || (_cache[5] = (...args) => _ctx.markLive && _ctx.markLive(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLiveYes')), 9, _hoisted_15), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "confirmHeader",
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[6] || (_cache[6] = $event => _ctx.confirmLiveAt = '')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 513)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.locked ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 3,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])([_ctx.wentLive ? 'fwcmp-msg fwcmp-msg--warning' : 'fwcmp-hint', "fwcmp-editing__lock"]),
    role: "status"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.lockText) + " ", 1), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[7] || (_cache[7] = (...args) => _ctx.saveAsNew && _ctx.saveAsNew(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SaveAsNewLink')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.fromLive ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.fromWorkspace ? 'NewFromLivePlatform' : 'NewFromLive', _ctx.fromLive)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.locked ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", _hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", _hoisted_18, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.liveLines, line => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: line.label
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(line.label), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(line.value), 1)]);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_20, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_21, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StartDate')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcmp-start",
    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => _ctx.form.startDate = $event),
    class: "fwcmp-input",
    type: "date"
  }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.startDate]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('EndDate')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcmp-end",
    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => _ctx.form.endDate = $event),
    class: "fwcmp-input",
    type: "date",
    "aria-invalid": _ctx.datesWrong ? 'true' : 'false',
    "aria-describedby": "fwcmp-end-msg"
  }, null, 8, _hoisted_24), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.endDate]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_25, [_ctx.datesWrong ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", _hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('EndBeforeStart')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Note')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
    id: "fwcmp-note",
    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => _ctx.form.note = $event),
    class: "fwcmp-input fwcmp-note browser-default",
    rows: "2",
    maxlength: "1000"
  }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.note]])])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 3,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-steps", {
      'is-waiting': _ctx.creating
    }]),
    inert: _ctx.creating
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", _hoisted_29, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", _hoisted_30, [_hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StepTarget')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_32, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FieldTargetUrl')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcmp-targetUrl",
    "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => _ctx.form.targetUrl = $event),
    class: "fwcmp-input",
    type: "url",
    inputmode: "url",
    autocomplete: "off",
    spellcheck: "false",
    placeholder: _ctx.targetPlaceholder,
    "aria-invalid": _ctx.hasError('targetUrl') ? 'true' : 'false',
    "aria-describedby": "fwcmp-targetUrl-msg"
  }, null, 8, _hoisted_33), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.targetUrl]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_34, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.messagesFor('targetUrl'), m => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: m.code,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-msg fwcmp-msg--${m.kind}`)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(m.message), 3);
  }), 128))])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", _hoisted_35, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", _hoisted_36, [_hoisted_37, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StepChannel')), 1)]), _ctx.tilesLoading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_38, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TilesLoading')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [_ctx.fromWorkspace && _ctx.shownTiles.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_39, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TilesFromWorkspace')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.mainTiles.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 1,
    class: "fwcmp-tiles",
    role: "group",
    "aria-label": _ctx.tr('StepChannel')
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.mainTiles, t => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: t.key,
      type: "button",
      class: "fwcmp-tile",
      "aria-pressed": _ctx.activeTemplate && _ctx.activeTemplate.key === t.key ? 'true' : 'false',
      onClick: $event => _ctx.applyTemplate(t)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_42, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(t.label), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_43, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.templateHint(t)), 1)], 8, _hoisted_41);
  }), 128))], 8, _hoisted_40)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.adTiles.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-disclosure fwcmp-tiles__toggle",
    "aria-expanded": _ctx.adsOpen ? 'true' : 'false',
    "aria-controls": "fwcmp-adtiles",
    onClick: _cache[12] || (_cache[12] = $event => _ctx.adsOpen = !_ctx.adsOpen)
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_45, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.adsOpen ? '▾' : '▸'), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.adsLabel), 1)], 8, _hoisted_44), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    id: "fwcmp-adtiles",
    class: "fwcmp-tiles",
    role: "group",
    "aria-label": _ctx.tr('TilesAdsLabel')
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.adTiles, t => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: t.key,
      type: "button",
      class: "fwcmp-tile",
      "aria-pressed": _ctx.activeTemplate && _ctx.activeTemplate.key === t.key ? 'true' : 'false',
      onClick: $event => _ctx.applyTemplate(t)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_48, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(t.label), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_49, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.templateHint(t)), 1)], 8, _hoisted_47);
  }), 128))], 8, _hoisted_46), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], _ctx.adsOpen]])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.fromWorkspace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 3
  }, [!_ctx.templates.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_50, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesNoneShown')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.canAdmin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 1,
    type: "button",
    class: "fwcmp-linkbutton fwcmp-tiles__edit",
    onClick: _cache[13] || (_cache[13] = $event => _ctx.templatesOpen = true)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesEdit')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)), _ctx.canAdmin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TemplateEditor, {
    key: 2,
    open: _ctx.templatesOpen,
    "onUpdate:open": _cache[14] || (_cache[14] = $event => _ctx.templatesOpen = $event),
    "id-site": _ctx.idSite,
    onChanged: _cache[15] || (_cache[15] = $event => _ctx.templates = $event)
  }, null, 8, ["open", "id-site"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_51, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.sourceAndMedium, field => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: field,
      class: "fwcmp-col"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", {
      class: "fwcmp-label",
      for: `fwcmp-${field}`
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label(field)), 9, _hoisted_52), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: `fwcmp-${field}`,
      "onUpdate:modelValue": $event => _ctx.form[field] = $event,
      class: "fwcmp-input",
      type: "text",
      autocomplete: "off",
      "aria-invalid": _ctx.hasError(field) ? 'true' : 'false',
      "aria-describedby": `fwcmp-${field}-msg`
    }, null, 8, _hoisted_53), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form[field]]]), _ctx.chips(field).length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_54, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_55, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Suggestions')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.chips(field), value => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: value,
        type: "button",
        class: "fwcmp-chip",
        onClick: $event => _ctx.form[field] = value
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(value), 9, _hoisted_56);
    }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", {
      id: `fwcmp-${field}-msg`,
      class: "fwcmp-msgs"
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.messagesFor(field), m => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: m.code,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-msg fwcmp-msg--${m.kind}`)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(m.message), 1), m.known ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 0,
        type: "button",
        class: "fwcmp-msg__fix",
        onClick: $event => _ctx.useFix(field, m.known)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UseValue', m.known)), 9, _hoisted_58)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
    }), 128)), _ctx.notInList(field) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", _hoisted_59, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkNotInList', _ctx.label(field), _ctx.form[field].trim())) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_60, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.listValues(field), value => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: value,
        type: "button",
        class: "fwcmp-chip",
        onClick: $event => _ctx.form[field] = value
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(value), 9, _hoisted_61);
    }), 128)), _ctx.listRest(field) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_62, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkListRest', `${_ctx.listRest(field)}`)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, _hoisted_57)]);
  }), 128))]), !_ctx.parameterSets.mcrActive ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_63, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('McrHintShort')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", _hoisted_64, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", _hoisted_65, [_hoisted_66, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StepCampaign')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_67, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FieldCampaign')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcmp-campaign",
    "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => _ctx.form.campaign = $event),
    class: "fwcmp-input",
    type: "text",
    autocomplete: "off",
    placeholder: _ctx.tr(_ctx.fromWorkspace ? 'PlatformLinkCampaignSearch' : 'CampaignPlaceholder'),
    "aria-invalid": _ctx.hasError('campaign') ? 'true' : 'false',
    "aria-describedby": _ctx.fromWorkspace ? 'fwcmp-campaign-hint' : 'fwcmp-campaign-msg',
    readonly: _ctx.fromWorkspace && !!_ctx.platformLink && _ctx.platformLink.creatingCampaign,
    onInput: _cache[17] || (_cache[17] = $event => _ctx.fromWorkspace && _ctx.platformLink && _ctx.platformLink.searchSoon()),
    onChange: _cache[18] || (_cache[18] = $event => _ctx.fromWorkspace && _ctx.platformLink && _ctx.platformLink.commit()),
    onKeydown: _cache[19] || (_cache[19] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])($event => _ctx.fromWorkspace && _ctx.platformLink && _ctx.platformLink.commit(), ["enter"]))
  }, null, 40, _hoisted_68), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.campaign]]), _ctx.fromWorkspace && _ctx.platformLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PlatformCampaignPicker, {
    key: 0,
    store: _ctx.platformLink,
    "input-id": "fwcmp-campaign",
    "hint-id": "fwcmp-campaign-hint"
  }, null, 8, ["store"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.campaignChips, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: row.label,
      class: "fwcmp-chips"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", _hoisted_69, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.label), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(row.values, value => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: value,
        type: "button",
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-chip", {
          'fwcmp-chip--counted': _ctx.counted.includes(value)
        }]),
        title: _ctx.counted.includes(value) ? _ctx.tr('SuggestionCounted') : '',
        onClick: $event => _ctx.form.campaign = value
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(value), 1), _ctx.counted.includes(value) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_71, " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SuggestionCounted')) + ")", 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 10, _hoisted_70);
    }), 128))]);
  }), 128)), !_ctx.fromWorkspace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", _hoisted_72, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.messagesFor('campaign'), m => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: m.code,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-msg fwcmp-msg--${m.kind}`)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(m.message), 1), m.known ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "fwcmp-msg__fix",
      onClick: $event => _ctx.useFix('campaign', m.known)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UseValue', m.known)), 9, _hoisted_73)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
  }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.platformLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PlatformLinkType, {
    key: 0,
    store: _ctx.platformLink,
    "app-url": _ctx.platform && _ctx.platform.links.app || '',
    "for-print": _ctx.forPrint,
    "input-id": "fwcmp-campaign"
  }, null, 8, ["store", "app-url", "for-print"])) : _ctx.platform && _ctx.platform.mode === 'standalone' && _ctx.canWrite && !_ctx.editing ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", _hoisted_74, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", _hoisted_75, [_hoisted_76, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkType')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_77, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
    "model-value": "link",
    options: _ctx.lockedTypes,
    label: _ctx.tr('PlatformLinkType')
  }, null, 8, ["options", "label"])]), _ctx.platform.promote && _ctx.forPrint ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_78, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformPrintBenefit')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.platform.promote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_79, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_80, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitShortPreview')), 1), !_ctx.forPrint ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", _hoisted_81, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitQrPreview')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("li", _hoisted_82, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsTrial')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline fwcmp-benefits__open",
    onClick: _cache[20] || (_cache[20] = $event => _ctx.benefitsOpen = true)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsOpen')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_83, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformNeedsConnection')) + " ", 1), _ctx.platform.canConnect && _ctx.platform.connectUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    class: "fwcmp-platformlink__connect",
    href: _ctx.platform.connectUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformConnectShort')), 9, _hoisted_84)) : _ctx.platform.connectUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformWordPress')), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformSuperUserConnects')), 1)], 64))]), _ctx.platform.promote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    key: 2,
    open: _ctx.benefitsOpen,
    title: _ctx.tr('BenefitsTitle'),
    "close-label": _ctx.tr('Close'),
    size: "narrow",
    "scope-class": "fwcmp-builder",
    "onUpdate:open": _cache[21] || (_cache[21] = $event => _ctx.benefitsOpen = $event)
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.platform.canConnect && _ctx.platform.connectUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 0,
      class: "btn fwci-primary",
      href: _ctx.platform.connectUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformConnect')), 9, _hoisted_85)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", _hoisted_86, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformSuperUserConnects')), 1))]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PlatformBenefits, {
      "more-url": _ctx.platform.moreUrl || ''
    }, null, 8, ["more-url"])]),
    _: 1
  }, 8, ["open", "title", "close-label"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.canWrite && _ctx.platform && _ctx.platform.mode === 'connected' && !_ctx.platform.connected && !_ctx.editing ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_87, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.platformReasonText) + " ", 1), _ctx.platform.connectUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.platform.connectUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.canReconnect(_ctx.platform.reason) ? 'PlatformReconnect' : 'PlatformDetails')), 9, _hoisted_88)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("details", {
    class: "fwcmp-more",
    open: _ctx.moreOpen,
    onToggle: _cache[26] || (_cache[26] = (...args) => _ctx.onToggleMore && _ctx.onToggleMore(...args))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("summary", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MoreFields')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_90, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.moreFields, field => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: field,
      class: "fwcmp-col"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", {
      class: "fwcmp-label",
      for: `fwcmp-${field}`
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label(field)), 9, _hoisted_91), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: `fwcmp-${field}`,
      "onUpdate:modelValue": $event => _ctx.form[field] = $event,
      class: "fwcmp-input",
      type: "text",
      autocomplete: "off",
      "aria-invalid": _ctx.hasError(field) ? 'true' : 'false',
      "aria-describedby": `fwcmp-${field}-msg`
    }, null, 8, _hoisted_92), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form[field]]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", {
      id: `fwcmp-${field}-msg`,
      class: "fwcmp-msgs"
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.messagesFor(field), m => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: m.code,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-msg fwcmp-msg--${m.kind}`)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(m.message), 1), m.known ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 0,
        type: "button",
        class: "fwcmp-msg__fix",
        onClick: $event => _ctx.useFix(field, m.known)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UseValue', m.known)), 9, _hoisted_94)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
    }), 128))], 8, _hoisted_93)]);
  }), 128)), !_ctx.fromWorkspace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_95, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_96, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ParameterSet')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
    id: "fwcmp-set",
    "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => _ctx.form.parameterSet = $event),
    class: "fwcmp-input fwcmp-select browser-default"
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.parameterSets.sets, set => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
      key: set.key,
      value: set.key
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.setLabel(set.key)), 9, _hoisted_97);
  }), 128))], 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.form.parameterSet]])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_98, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_99, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_100, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StartDate')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcmp-start",
    "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => _ctx.form.startDate = $event),
    class: "fwcmp-input",
    type: "date",
    readonly: _ctx.createdHere
  }, null, 8, _hoisted_101), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.startDate]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_102, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_103, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('EndDate')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcmp-end",
    "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => _ctx.form.endDate = $event),
    class: "fwcmp-input",
    type: "date",
    readonly: _ctx.createdHere,
    "aria-invalid": _ctx.datesWrong ? 'true' : 'false',
    "aria-describedby": "fwcmp-end-msg"
  }, null, 8, _hoisted_104), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.endDate]]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", _hoisted_105, [_ctx.datesWrong ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", _hoisted_106, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('EndBeforeStart')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", _hoisted_107, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Note')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
    id: "fwcmp-note",
    "onUpdate:modelValue": _cache[25] || (_cache[25] = $event => _ctx.form.note = $event),
    class: "fwcmp-input fwcmp-note browser-default",
    rows: "2",
    maxlength: "1000",
    readonly: _ctx.createdHere
  }, null, 8, _hoisted_108), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.note]]), _ctx.createdHere ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_109, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkNoteLater')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 40, _hoisted_89)], 10, _hoisted_28)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", _hoisted_110, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", _hoisted_111, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('YourLink')), 1), _ctx.fromWorkspace && _ctx.platformLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PlatformLinkResult, {
    key: 0,
    store: _ctx.platformLink,
    onNewLink: _ctx.startNew,
    onOpenList: _ctx.openList
  }, null, 8, ["store", "onNewLink", "onOpenList"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", _hoisted_112, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.statusText), 1), _ctx.previewError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 0,
    severity: "warning"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PreviewFailed')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[27] || (_cache[27] = (...args) => _ctx.runPreview && _ctx.runPreview(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.shownUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("pre", _hoisted_113, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shownUrl), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_114, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LinkAppearsHere')), 1)), _ctx.otherWarnings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", _hoisted_115, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.otherWarnings, m => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: `${m.field}-${m.code}`,
      class: "fwcmp-msg fwcmp-msg--warning"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(m.message), 1);
  }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.result && _ctx.result.campaignIdOnSave ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_116, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LinkIdHint')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.sameLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_117, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SameLinkSaved')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: "",
    onClick: _cache[28] || (_cache[28] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.openList && _ctx.openList(...args), ["prevent"]))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ToTheLinks')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", _hoisted_118, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.canWrite ? 'btn btn-outline' : 'btn fwci-primary'),
    disabled: !_ctx.shownUrl,
    onClick: _cache[29] || (_cache[29] = (...args) => _ctx.copyLink && _ctx.copyLink(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copyLabel), 11, _hoisted_119), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "btn fwci-primary fwcmp-save",
    disabled: _ctx.saving || !_ctx.canSave,
    onClick: _cache[30] || (_cache[30] = (...args) => _ctx.save && _ctx.save(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.editing ? _ctx.tr('SaveChanges') : _ctx.tr('SaveLink')), 9, _hoisted_120)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_ActivityIndicator, {
    key: 1,
    loading: _ctx.saving
  }, null, 8, ["loading"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.copyFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_121, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CopyFailed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.sentHint && !_ctx.locked && _ctx.confirmLiveAt !== 'result' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_122, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SentHint')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[31] || (_cache[31] = $event => _ctx.askLive('result'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLive')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.confirmLiveAt === 'result' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_123, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLiveConfirm')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    disabled: _ctx.markingLive,
    onClick: _cache[32] || (_cache[32] = (...args) => _ctx.markLive && _ctx.markLive(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLiveYes')), 9, _hoisted_124), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "confirmResult",
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[33] || (_cache[33] = $event => _ctx.confirmLiveAt = '')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 513)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", _hoisted_125, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NeedWriteAccess')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.saved ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 10,
    severity: "success"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.saved) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: "",
      onClick: _cache[34] || (_cache[34] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.openList && _ctx.openList(...args), ["prevent"]))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ToTheLinks')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.saveError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 11,
    severity: "danger",
    role: "alert"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.saveError), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64))]), _ctx.feedback ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FeedbackBar, {
    key: 4,
    class: "fwcmp-page-feedback",
    "id-site": _ctx.idSite,
    topic: "link_builder",
    question: _ctx.tr('FeedbackQuestion_link_builder'),
    feedback: _ctx.feedback
  }, null, 8, ["id-site", "question", "feedback"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PromoLine, {
    promo: _ctx.promo,
    "dismiss-label": _ctx.tr('PromoDismiss')
  }, null, 8, ["promo", "dismiss-label"])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/LinkBuilder.vue?vue&type=template&id=1608102a

// EXTERNAL MODULE: external "CoreHome"
var external_CoreHome_ = __webpack_require__("19dc");

// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/api.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/** the API module; every screen uses only these methods (docs: API.php) */
const MODULE = 'FeinwerkCampaignManager';
const FIELDS = ['campaign', 'source', 'medium', 'keyword', 'content', 'campaignId', 'group', 'placement'];
/** the pages show their own error, so no Matomo error notification on top */
const QUIET = {
  createErrorNotification: false
};
/** Matomo cuts every plain list an HTTP API request answers to 100 rows unless it is told not to */
const ALL_ROWS = {
  filter_limit: -1
};
function linkParams(form) {
  const params = {
    targetUrl: form.targetUrl,
    parameterSet: form.parameterSet
  };
  FIELDS.forEach(field => {
    params[field] = form[field];
  });
  return params;
}
function fetchParameterSets(idSite) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getParameterSets`,
    idSite
  }, QUIET);
}
/** values that passed through a PHP array key may arrive as numbers: they are text here */
function templateText(t) {
  return Object.assign(Object.assign({}, t), {}, {
    label: `${t.label}`,
    source: `${t.source}`,
    medium: `${t.medium}`,
    sources: (t.sources || []).map(v => `${v}`)
  });
}
function fetchTemplates(idSite, includeHidden = false) {
  return external_CoreHome_["AjaxHelper"].fetch(Object.assign({
    method: `${MODULE}.getTemplates`,
    idSite,
    includeHidden: includeHidden ? 1 : 0
  }, ALL_ROWS), QUIET).then(rows => (rows || []).map(templateText));
}
/** a value left out is not sent: the API keeps it */
function templateParams(t) {
  const params = {};
  ['label', 'source', 'medium'].forEach(key => {
    const value = t[key];
    if (value !== undefined) {
      params[key] = value;
    }
  });
  if (t.sources) {
    params.sources = t.sources.join(',');
  }
  return params;
}
function templatesOf(answer) {
  return (answer.templates || []).map(templateText);
}
function addTemplate(idSite, t) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.addTemplate`,
    idSite
  }, templateParams(t), QUIET).then(templatesOf);
}
function updateTemplate(idSite, key, t) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.updateTemplate`,
    idSite
  }, Object.assign({
    key
  }, templateParams(t)), QUIET).then(templatesOf);
}
function setTemplateHidden(idSite, key, hidden) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.updateTemplate`,
    idSite
  }, {
    key,
    hidden: hidden ? 1 : 0
  }, QUIET).then(templatesOf);
}
function deleteTemplate(idSite, key) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.deleteTemplate`,
    idSite
  }, {
    key
  }, QUIET).then(templatesOf);
}
function resetTemplates(idSite) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.resetTemplates`,
    idSite
  }, {}, QUIET).then(templatesOf);
}
function fetchSuggestions(idSite, field) {
  return external_CoreHome_["AjaxHelper"].fetch(Object.assign({
    method: `${MODULE}.getSuggestions`,
    idSite,
    field,
    limit: 100
  }, ALL_ROWS), QUIET).then(rows => (rows || []).map(s => Object.assign(Object.assign({}, s), {}, {
    value: `${s.value}`
  })));
}
/**
 * the dry run of addLink (of updateLink with the edited link's idLink); errors come back in the
 * answer, so no Matomo error notification
 */
function preview(idSite, form, abort, idLink = 0) {
  return external_CoreHome_["AjaxHelper"].post(Object.assign({
    method: `${MODULE}.previewLink`,
    idSite
  }, idLink > 0 ? {
    idLink
  } : {}), linkParams(form), {
    createErrorNotification: false,
    abortController: abort
  });
}
function addLink(idSite, form) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.addLink`,
    idSite
  }, Object.assign(Object.assign({}, linkParams(form)), {}, {
    startDate: form.startDate,
    endDate: form.endDate,
    note: form.note
  }), QUIET);
}
/** every field is sent: '' clears it, which is what the form shows */
function updateLink(idSite, idLink, form) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.updateLink`,
    idSite,
    idLink
  }, Object.assign(Object.assign({}, linkParams(form)), {}, {
    startDate: form.startDate,
    endDate: form.endDate,
    note: form.note
  }), QUIET);
}
/** a live link: only its note and dates change (sending the values back is fine, but not needed) */
function updateLinkDetails(idSite, idLink, form) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.updateLink`,
    idSite,
    idLink
  }, {
    startDate: form.startDate,
    endDate: form.endDate,
    note: form.note
  }, QUIET);
}
function markLinkLive(idSite, idLink) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.markLinkLive`,
    idSite,
    idLink
  }, {}, QUIET);
}
/** one saved link, or null when it is not there (getLinks answers an empty list, not a 404) */
function fetchLink(idSite, idLink) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getLinks`,
    idSite,
    idLink,
    status: 'all',
    limit: 1
  }, QUIET).then(page => page.links.length ? page.links[0] : null);
}
function fetchLinks(idSite, status, search, limit, offset) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getLinks`,
    idSite,
    status,
    search,
    limit,
    offset
  }, QUIET);
}
/** the numbers of exactly the links of one list page (same filters and paging as fetchLinks) */
function fetchLinkResults(idSite, period, date, segment, status, search, limit, offset) {
  return external_CoreHome_["AjaxHelper"].fetch(Object.assign(Object.assign({}, ALL_ROWS), {}, {
    method: `${MODULE}.getLinkResults`,
    idSite,
    period,
    date,
    segment,
    status,
    search,
    limit,
    offset
  }), QUIET);
}
function archiveLink(idSite, idLink, archived) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.${archived ? 'archiveLink' : 'restoreLink'}`,
    idSite,
    idLink
  }, {}, QUIET);
}
function fetchCampaigns(idSite, period, date, segment, status) {
  return external_CoreHome_["AjaxHelper"].fetch(Object.assign({
    method: `${MODULE}.getCampaigns`,
    idSite,
    period,
    date,
    segment,
    status
  }, ALL_ROWS), QUIET);
}
function fetchChecklist(idSite) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getSetupChecklist`,
    idSite
  }, QUIET);
}
function fetchGoals(idSite) {
  return external_CoreHome_["AjaxHelper"].fetch(Object.assign({
    method: 'Goals.getGoals',
    idSite
  }, ALL_ROWS), QUIET).then(goals => Object.values(goals || {}));
}
function detailsParams(form) {
  return {
    name: form.name,
    startDate: form.startDate,
    endDate: form.endDate,
    goalMetric: form.goalMetric,
    goalTarget: form.goalTarget,
    idGoal: form.idGoal,
    notes: form.notes
  };
}
function addCampaign(idSite, form) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.addCampaign`,
    idSite
  }, Object.assign({
    campaign: form.campaign
  }, detailsParams(form)), QUIET);
}
/** every field is sent: '' clears it, which is what the form shows */
function updateCampaign(idSite, form) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.updateCampaign`,
    idSite
  }, Object.assign({
    campaign: form.campaign
  }, detailsParams(form)), QUIET);
}
function archiveCampaign(idSite, campaign, archived) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.${archived ? 'archiveCampaign' : 'restoreCampaign'}`,
    idSite
  }, {
    campaign
  }, QUIET);
}
function fetchQualityIssues(idSite, period, date, segment) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getQualityIssues`,
    idSite,
    period,
    date,
    segment
  }, QUIET);
}
/** counts further spellings of a campaign value together with it (undone by the next call) */
function addCampaignSpellings(idSite, campaign, spellings) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.addCampaignSpellings`,
    idSite
  }, {
    campaign,
    spellings
  }, QUIET);
}
function removeCampaignSpelling(idSite, campaign, spelling) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.removeCampaignSpellings`,
    idSite
  }, {
    campaign,
    spelling
  }, QUIET);
}
function fetchCampaignResults(idSite, campaign, segment) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getCampaignResults`,
    idSite,
    campaign,
    segment
  }, QUIET);
}
let statusOnce = null;
/**
 * read once per session of Matomo's page: the status line, the builder and the panels share
 * it; with usage (the admin page) a request of its own that also counts the platform links
 * in use
 */
function fetchConnectionStatus(withUsage = false) {
  if (withUsage) {
    return external_CoreHome_["AjaxHelper"].fetch({
      method: `${MODULE}.getConnectionStatus`,
      withUsage: 1
    }, QUIET);
  }
  if (!statusOnce) {
    statusOnce = external_CoreHome_["AjaxHelper"].fetch({
      method: `${MODULE}.getConnectionStatus`
    }, QUIET);
    statusOnce.catch(() => {
      statusOnce = null;
    });
  }
  return statusOnce;
}
function fetchPlatformWebsites(limit, offset) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getPlatformWebsites`,
    limit,
    offset
  }, QUIET);
}
/** the status afterwards, and whether the platform confirmed that it revoked the connection */
function disconnectPlatform() {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.disconnectPlatform`
  }, {}, QUIET);
}
function fetchPlatformConvention(idSite) {
  return external_CoreHome_["AjaxHelper"].fetch({
    method: `${MODULE}.getPlatformConvention`,
    idSite
  }, QUIET).then(answer => {
    // a value of digits only may come as a number: the builder compares and shows text
    answer.convention.fields.forEach(f => {
      f.values = (f.values || []).map(v => {
        var _v$value;
        return Object.assign(Object.assign({}, v), {}, {
          value: `${(_v$value = v.value) !== null && _v$value !== void 0 ? _v$value : ''}`
        });
      }).filter(v => v.value !== '');
    });
    return answer;
  });
}
function fetchPlatformCampaigns(idSite, query, limit) {
  return external_CoreHome_["AjaxHelper"].fetch(Object.assign({
    method: `${MODULE}.getPlatformCampaigns`,
    idSite,
    query,
    limit
  }, ALL_ROWS), QUIET).then(rows => rows.map(c => {
    var _c$name, _c$parameter;
    return Object.assign(Object.assign({}, c), {}, {
      name: `${(_c$name = c.name) !== null && _c$name !== void 0 ? _c$name : ''}`,
      parameter: `${(_c$parameter = c.parameter) !== null && _c$parameter !== void 0 ? _c$parameter : ''}`
    });
  }));
}
function addPlatformCampaign(idSite, name, parameter = '', startDate = '', endDate = '') {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.addPlatformCampaign`,
    idSite
  }, {
    name,
    parameter,
    startDate,
    endDate
  }, QUIET);
}
function previewPlatformLink(idSite, input) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.previewPlatformLink`,
    idSite
  }, {
    targetUrl: input.targetUrl,
    platformCampaignId: input.platformCampaignId,
    source: input.source,
    medium: input.medium,
    content: input.content,
    keyword: input.keyword,
    channel: input.channel,
    placement: input.placement,
    shortLink: input.shortLink ? '1' : '0',
    dynamicQr: input.dynamicQr ? '1' : '0'
  }, QUIET);
}
function addPlatformLink(idSite, input) {
  return external_CoreHome_["AjaxHelper"].post({
    method: `${MODULE}.addPlatformLink`,
    idSite
  }, Object.assign(Object.assign({}, input), {}, {
    shortLink: input.shortLink ? '1' : '0',
    dynamicQr: input.dynamicQr ? '1' : '0'
  }), QUIET);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/clipboard.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * Copies text: through the clipboard API where the page may use it, otherwise through a selected
 * text field. Rejects when neither works, so the caller can say so.
 */
function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'absolute';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } finally {
    document.body.removeChild(area);
  }
  return copied ? Promise.resolve() : Promise.reject(new Error('copy refused'));
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/plainText.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * An API error message as plain text: Matomo's JSON answers carry messages HTML-escaped
 * (&quot; for "), and the pages show them as text. A textarea decodes entities without running
 * anything.
 */
function plainText(message) {
  const area = document.createElement('textarea');
  area.innerHTML = message;
  return area.value;
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/platformReason.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * The reasons a connection to Feinwerk Campaigns does not work now (getConnectionStatus.reason),
 * one meaning in every place that shows them: the header status line,
 * the admin page, the builder and the connected panel.
 */
/** the admin page's sentence for a reason (translation key without the plugin prefix) */
const REASON_TEXT = {
  trial_ended: 'PlatformExpired',
  connection_lost: 'PlatformLost',
  access_lost: 'PlatformLost',
  blocked: 'PlatformBlocked',
  unreachable: 'PlatformUnreachable',
  internet_disabled: 'PlatformInternetDisabled'
};
/** the header status line's few words for a reason */
const REASON_SHORT = {
  trial_ended: 'PlatformStatusTrialEnded',
  connection_lost: 'PlatformStatusLost',
  access_lost: 'PlatformStatusLost',
  blocked: 'PlatformStatusBlocked',
  unreachable: 'PlatformStatusUnreachable',
  internet_disabled: 'PlatformStatusUnreachable'
};
/** only a revoked or lost connection is mended by connecting again */
function canReconnect(reason) {
  return reason === 'connection_lost' || reason === 'access_lost';
}
/**
 * The API's platform errors lead with their code word ("no_website: ..."), for scripts and AI
 * clients; the pages show the sentence and decide by the code word.
 */
function splitPlatformError(message) {
  const m = /^([a-z_]+): ([\s\S]*)$/.exec(message);
  return m ? {
    reason: m[1],
    text: m[2]
  } : {
    reason: '',
    text: message
  };
}
/** errors a second try can mend (the platform was busy or did not answer) */
function isPassing(reason) {
  return ['', 'unreachable', 'rate_limited', 'server_error', 'unavailable', 'bad_answer', 'no_answer'].includes(reason);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/platformLink.ts
function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */





const PREFIX = 'FeinwerkCampaignManager_';
/** a pause in typing, not every keystroke: the connection shares 120 requests per minute */
const SEARCH_PAUSE = 500;
const PREVIEW_PAUSE = 800;
/** campaigns shown; one more is asked for, to know that there are more */
const SHOWN = 8;
/** Matomo's AjaxHelper never answers when the connection drops, so nothing waits longer */
const PATIENCE = 30000;
const PATIENCE_WRITING = 60000;
/** a platform field key as the builder names the field */
const FIELD_LABELS = {
  target_url: 'FieldTargetUrl',
  source: 'FieldSource',
  medium: 'FieldMedium',
  campaign: 'FieldCampaign',
  campaign_id: 'FieldCampaign',
  content: 'FieldContent',
  term: 'FieldKeyword',
  keyword: 'FieldKeyword',
  placement: 'FieldPlacement',
  id: 'FieldCampaignId'
};
const FORM_FIELDS = {
  source: 'source',
  medium: 'medium',
  content: 'content',
  term: 'keyword'
};
function platformLink_tr(key, ...args) {
  return Object(external_CoreHome_["translate"])(PREFIX + key, ...args);
}
/** the sentence of an error, its code word kept apart (platformReason) */
function explain(e, fallback) {
  const {
    reason,
    text
  } = splitPlatformError(e && e.message ? plainText(e.message) : '');
  return {
    reason,
    text: text || platformLink_tr(fallback)
  };
}
/** the call, or an error "no_answer" when it does not answer within the limit */
function within(call, limit = PATIENCE) {
  return Promise.race([call, new Promise((resolve, reject) => {
    window.setTimeout(() => reject(new Error('no_answer: ')), limit);
  })]);
}
/** a value as the lists are compared: the platform normalises case, umlauts and separators */
function fold(value) {
  return value.trim().toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s_-]+/g, '-');
}
/** a value the ad platform fills in ({gclid}, {{ad.name}}, __CID_NAME__) */
const PLACEHOLDER = /\{[^}]*\}|__[A-Z0-9_]+__/;
/** the fields that can hold one */
const PLACEHOLDER_FIELDS = ['source', 'medium', 'content', 'keyword', 'placement'];
/**
 * The builder's tiles while the website is in the workspace: its channel cards, then its ad
 * networks. A card whose medium (or source, or every platform) the workspace's lists no longer
 * hold is left out, as the platform would refuse its links.
 */
function workspaceTiles(conv) {
  const list = key => {
    const field = conv.fields.find(f => f.key === key && f.type === 'list' && f.values.length);
    return field ? field.values.map(v => fold(`${v.value}`)) : null;
  };
  const mediums = list('medium');
  const sources = list('source');
  const tiles = [];
  (conv.channels || []).forEach(c => {
    const medium = `${c.medium || ''}`;
    const source = c.source === null || c.source === undefined ? '' : `${c.source}`;
    let platforms = (c.platforms || []).map(p => `${p.source}`).filter(v => v !== '');
    if (medium === '' || mediums && !mediums.includes(fold(medium))) {
      return;
    }
    if (sources) {
      platforms = platforms.filter(v => sources.includes(fold(v)));
      if (source !== '' ? !sources.includes(fold(source)) : !platforms.length) {
        return;
      }
    }
    tiles.push({
      key: c.key,
      label: c.label,
      source,
      medium,
      sources: platforms,
      kind: 'channel'
    });
  });
  (conv.networks || []).forEach(n => {
    const values = n.values || {};
    const medium = `${values.medium || ''}`;
    if (medium === '') {
      return;
    }
    tiles.push({
      key: n.key,
      label: n.label,
      source: `${values.source || ''}`,
      medium,
      sources: [],
      kind: 'network',
      // none (also emptied in the workspace) leaves the person's own value alone
      content: values.content ? `${values.content}` : undefined,
      term: values.term ? `${values.term}` : undefined
    });
  });
  return tiles;
}
/**
 * The connected link builder's state and calls, without any DOM: the workspace's campaign for the
 * link, the link type, the platform's preview and the created link. The builder's parts (step 3:
 * PlatformCampaignPicker, step 4: PlatformLinkType, "Your link": PlatformLinkResult) show it; each
 * moves the focus itself when the state it shows changes. The builder's campaign field is the
 * search: its text finds the workspace's campaigns, a chosen campaign writes its value there.
 * It lives while this Matomo is connected, the user may write and no saved link is edited;
 * dispose() ends it: watchers, timers and late answers.
 */
class platformLink_PlatformLink {
  constructor(source) {
    _defineProperty(this, "source", void 0);
    _defineProperty(this, "convention", null);
    _defineProperty(this, "website", null);
    _defineProperty(this, "loading", false);
    /** the convention could not be read: this website or the platform cannot be used now */
    _defineProperty(this, "error", '');
    /** the code word of the error (no_website, lost, ...), '' for other errors */
    _defineProperty(this, "reason", '');
    /** a failed search or a campaign that could not be made, shown in step 3 */
    _defineProperty(this, "campaignError", '');
    /** the failed search may work at a second try */
    _defineProperty(this, "campaignRetry", false);
    /** text was typed and its answer is not there yet */
    _defineProperty(this, "searching", false);
    /** the text the list of campaigns answers, null while none was answered */
    _defineProperty(this, "answeredFor", null);
    /** the field was left or Enter pressed before the search answered: choose an exact match then */
    _defineProperty(this, "commitWanted", false);
    /** up to one more than shown */
    _defineProperty(this, "campaigns", []);
    _defineProperty(this, "chosen", null);
    _defineProperty(this, "linkType", 'short');
    /** the type the person chose: back once ad placeholders no longer forbid it */
    _defineProperty(this, "wantedType", 'short');
    /** the inline question before a new workspace campaign, and while it is made */
    _defineProperty(this, "confirmingCampaign", false);
    _defineProperty(this, "creatingCampaign", false);
    /** the inline question before creating the link, and while it is made */
    _defineProperty(this, "confirming", false);
    _defineProperty(this, "creating", false);
    /** the platform's preview of the link, '' while there is none */
    _defineProperty(this, "preview", '');
    /** the platform refuses the link as it is */
    _defineProperty(this, "previewErrors", []);
    _defineProperty(this, "previewWarnings", []);
    /** the preview answered for the values as they are now */
    _defineProperty(this, "previewAnswered", false);
    /** the preview could not be read (the link may be created all the same) */
    _defineProperty(this, "previewFailed", '');
    /**
     * the values (addressKey) and channel whose preview held an ad placeholder the form does not
     * show. Kept apart from the preview: the type it forces asks for a new preview, which must not
     * free the type again
     */
    _defineProperty(this, "placeholderFor", null);
    /** the preview shows the values before the last change until the platform has answered */
    _defineProperty(this, "previewPending", false);
    _defineProperty(this, "created", null);
    _defineProperty(this, "createdExisted", false);
    /** the last created link: it stays in sight when a value is changed after creating */
    _defineProperty(this, "lastCreated", null);
    /** a failed create, shown next to its button */
    _defineProperty(this, "createError", '');
    _defineProperty(this, "disposed", false);
    _defineProperty(this, "stops", []);
    _defineProperty(this, "searchTimer", 0);
    _defineProperty(this, "searchSeq", 0);
    _defineProperty(this, "previewTimer", 0);
    _defineProperty(this, "previewSeq", 0);
    this.source = source;
  }
  /** called on the reactive object, so the watchers and answers below change what is shown */
  start() {
    this.fitType();
    this.stops = [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["watch"])(() => this.usableTypes.join(), () => this.fitType()), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["watch"])(() => this.form.campaign, value => this.campaignChanged(value)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["watch"])(() => this.previewKey, () => this.valuesChanged()),
    // a question that can no longer be answered with "Create" closes, whatever the reason
    Object(external_commonjs_vue_commonjs2_vue_root_Vue_["watch"])(() => this.canCreate, can => {
      if (!can && !this.creating) {
        this.confirming = false;
      }
    })];
    this.load();
  }
  dispose() {
    this.disposed = true;
    this.stops.forEach(stop => stop());
    this.stops = [];
    window.clearTimeout(this.searchTimer);
    window.clearTimeout(this.previewTimer);
  }
  get form() {
    return this.source.form();
  }
  /** the workspace has this website: the builder's own Save gives way, links are made there */
  get ready() {
    return !!this.convention;
  }
  get types() {
    const features = this.source.features();
    const out = ['link'];
    if (features.shortLinks) {
      out.push('short');
      if (features.qrCodes) {
        out.push('qr');
      }
    }
    return out;
  }
  /** the tiles of step 2 from the workspace */
  get tiles() {
    return this.convention ? workspaceTiles(this.convention) : [];
  }
  /**
   * the link carries ad placeholders, in its values or in a parameter the platform's preview
   * added to them: the platform makes it a full link only
   */
  get placeholderOnly() {
    return this.placeholderInForm || this.placeholderAdded;
  }
  get placeholderInForm() {
    return PLACEHOLDER_FIELDS.some(f => PLACEHOLDER.test(`${this.form[f] || ''}`));
  }
  /** empties the fields that hold one */
  removePlaceholders() {
    PLACEHOLDER_FIELDS.filter(f => PLACEHOLDER.test(`${this.form[f] || ''}`)).forEach(f => {
      this.form[f] = '';
    });
  }
  /**
   * the platform added one for these values, or for this channel's last ones while it is asked
   * again: so the type does not jump with every change
   */
  get placeholderAdded() {
    const known = this.placeholderFor;
    return !!known && (known.address === this.addressKey || this.previewPending && known.channel === this.channel);
  }
  /** the types this link can have now */
  get usableTypes() {
    return this.placeholderOnly ? ['link'] : this.types;
  }
  get passing() {
    return isPassing(this.reason);
  }
  /** the campaign field's text: the search, or the chosen campaign's value */
  get typed() {
    return `${this.form.campaign || ''}`.trim();
  }
  get shown() {
    return this.campaigns.slice(0, SHOWN);
  }
  get more() {
    return this.campaigns.length > SHOWN;
  }
  /** the campaigns called exactly what is typed, by name or value, in any case */
  get exact() {
    const q = this.typed.toLowerCase();
    return q === '' ? [] : this.campaigns.filter(c => c.name.toLowerCase() === q || c.parameter.toLowerCase() === q);
  }
  /** a new campaign is offered once the search for this very text answered without one of it */
  get offersNew() {
    return this.typed !== '' && !this.chosen && !this.searching && this.answeredFor === this.typed && !this.exact.length;
  }
  /** the one line under the campaign field: what to do there, and what happens */
  get campaignHint() {
    if (this.creatingCampaign) {
      return platformLink_tr('PlatformCampaignCreating');
    }
    if (this.chosen) {
      return platformLink_tr('PlatformLinkChosen', this.chosen.name);
    }
    if (this.campaignError) {
      return '';
    }
    if (this.typed === '') {
      return this.answeredFor === '' && !this.campaigns.length && this.website ? platformLink_tr('PlatformLinkNoCampaigns', this.website.name) : platformLink_tr('PlatformLinkCampaignHint');
    }
    if (this.searching || this.answeredFor !== this.typed) {
      return platformLink_tr('PlatformLinkSearching');
    }
    if (!this.campaigns.length) {
      return platformLink_tr('PlatformLinkNoMatch');
    }
    return platformLink_tr(this.more && !this.exact.length ? 'PlatformLinkMore' : 'PlatformLinkChoose');
  }
  /**
   * list fields whose current value matches none of the workspace's list: a hint, the platform's
   * preview decides, and once it has accepted the value the hint is gone
   */
  get listFields() {
    if (!this.convention) {
      return [];
    }
    return this.convention.fields.filter(f => f.type === 'list' && f.values.length && ['source', 'medium'].includes(f.key) && this.value(f.key) !== ''
    // an ad network's placeholder ({{site_source_name}}) is the platform's to judge
    && !/[{[]/.test(this.value(f.key)) && !f.values.some(v => fold(v.value) === fold(this.value(f.key))) && (!this.previewAnswered || this.previewErrors.some(e => e.field === f.key)));
  }
  /** the preview's errors that no field explains already (step 2 does, with the allowed values) */
  get shownErrors() {
    return this.previewErrors.filter(e => !this.notInList(e.field));
  }
  get targetOk() {
    return /^https?:\/\//i.test(this.form.targetUrl.trim());
  }
  /** all the platform needs for a link is there (and for its preview) */
  get complete() {
    return !!this.chosen && this.targetOk && this.form.source.trim() !== '' && this.form.medium.trim() !== '';
  }
  /** the platform refuses it; while it is asked, a value that matches no list waits for it */
  get refused() {
    return this.previewErrors.length > 0 || this.previewPending && this.listFields.length > 0;
  }
  /** a preview that could not be read does not block, one with errors does */
  get canCreate() {
    return this.complete && this.source.blocked() === '' && !this.refused;
  }
  /** why Create is not possible yet, one reason at a time */
  get missing() {
    if (!this.targetOk) {
      return platformLink_tr('PlatformLinkMissingTarget');
    }
    if (!this.chosen) {
      return platformLink_tr('PlatformLinkMissingCampaign');
    }
    if (this.form.source.trim() === '' || this.form.medium.trim() === '') {
      return platformLink_tr('PlatformLinkMissingSource');
    }
    return this.source.blocked() || (this.refused ? platformLink_tr('PlatformLinkMissingFix') : '');
  }
  /** what a screen reader is told about "Your link" while there is no created link */
  get status() {
    if (this.creating) {
      return platformLink_tr('PlatformLinkCreating');
    }
    if (this.previewFailed) {
      return this.previewFailed;
    }
    if (this.previewPending) {
      return '';
    }
    if (this.previewErrors.length) {
      return platformLink_tr('PlatformLinkPreviewHasErrors', this.previewErrors.map(e => e.text).join(' '));
    }
    return this.preview ? platformLink_tr('PlatformLinkPreviewReady') : '';
  }
  /** the workspace tile the link is made for: a channel card or an ad network key */
  get channel() {
    const key = this.source.channelKey();
    return key !== '' && this.tiles.some(t => t.key === key) ? key : '';
  }
  /** what the platform's preview depends on */
  get previewKey() {
    return JSON.stringify([this.addressKey, this.linkType]);
  }
  /** what the link's address depends on: all but the link type */
  get addressKey() {
    const f = this.form;
    return JSON.stringify([f.targetUrl, f.source, f.medium, f.content, f.keyword, f.placement, this.chosen ? this.chosen.id : '', this.channel]);
  }
  /** the list field of this key whose current value is not in the workspace's list, if any */
  notInList(key) {
    return this.listFields.find(f => f.key === key) || null;
  }
  value(key) {
    const field = FORM_FIELDS[key];
    return field ? `${this.form[field] || ''}`.trim() : '';
  }
  /** resolves to true when the workspace has this website */
  load() {
    this.loading = true;
    this.error = '';
    this.reason = '';
    return within(fetchPlatformConvention(this.source.idSite)).then(answer => {
      if (this.disposed) {
        return false;
      }
      this.website = answer.website;
      this.convention = answer.convention;
      this.search();
      return true;
    }).catch(e => {
      const {
        reason,
        text
      } = explain(e, 'LoadFailed');
      this.reason = reason;
      this.error = text;
      return false;
    }).finally(() => {
      this.loading = false;
    });
  }
  /** step 3's value and the chosen campaign never disagree */
  campaignChanged(value) {
    const typed = `${value || ''}`.trim();
    if (this.chosen && this.chosen.parameter !== typed) {
      this.chosen = null;
    }
    this.chooseSame(typed);
  }
  /** the one campaign of the list that has this value, if none is chosen yet */
  chooseSame(typed) {
    if (this.chosen || !typed) {
      return;
    }
    const same = this.campaigns.filter(c => c.parameter === typed);
    if (same.length === 1) {
      [this.chosen] = same;
      this.confirmingCampaign = false;
    }
  }
  /** Enter, or the field is left: the one campaign called exactly that, in any case */
  commit() {
    if (this.chosen || this.typed === '' || this.confirmingCampaign) {
      return;
    }
    if (this.answeredFor === this.typed) {
      this.chooseExact();
    } else if (this.searching) {
      if (this.searchTimer) {
        this.search();
      }
      this.commitWanted = true;
    }
  }
  chooseExact() {
    if (!this.chosen && this.exact.length === 1) {
      this.choose(this.exact[0]);
    }
  }
  valuesChanged() {
    this.created = null;
    this.createError = '';
    if (!this.creating) {
      this.confirming = false;
    }
    this.previewSoon();
  }
  /** the person typed in the campaign field */
  searchSoon() {
    this.endSearch();
    this.confirmingCampaign = false;
    this.campaignError = '';
    this.campaignRetry = false;
    this.searching = true;
    this.searchTimer = window.setTimeout(() => this.search(), SEARCH_PAUSE);
  }
  /** no search of earlier text answers any more (text typed, a campaign chosen, a new search) */
  endSearch() {
    window.clearTimeout(this.searchTimer);
    this.searchTimer = 0;
    this.searchSeq += 1;
    this.searching = false;
    this.commitWanted = false;
  }
  /** resolves to true when the list answers the field's text */
  search() {
    this.endSearch();
    this.confirmingCampaign = false;
    this.searching = true;
    const seq = this.searchSeq;
    const asked = this.typed;
    const call = fetchPlatformCampaigns(this.source.idSite, asked, SHOWN + 1);
    return within(call).then(rows => {
      if (this.disposed || seq !== this.searchSeq) {
        return false;
      }
      this.searching = false;
      this.campaigns = rows;
      this.answeredFor = asked;
      this.campaignError = '';
      this.campaignRetry = false;
      this.chooseSame(this.typed);
      if (this.commitWanted) {
        this.commitWanted = false;
        this.chooseExact();
      }
      return true;
    }).catch(e => {
      if (this.disposed || seq !== this.searchSeq) {
        return false;
      }
      const {
        reason,
        text
      } = explain(e, 'LoadFailed');
      this.searching = false;
      this.campaignError = text;
      this.campaignRetry = isPassing(reason);
      return false;
    });
  }
  askCampaign(open) {
    this.confirmingCampaign = open;
  }
  askCreate(open) {
    this.confirming = open;
  }
  /** the chosen type where the link allows it, else the full link */
  fitType() {
    this.linkType = this.usableTypes.includes(this.wantedType) ? this.wantedType : 'link';
  }
  setLinkType(type) {
    this.linkType = type;
    this.wantedType = type;
  }
  /** choosing writes the campaign's value and does not search: the list stays as it was */
  choose(c) {
    this.endSearch();
    this.campaignError = '';
    this.campaignRetry = false;
    this.confirmingCampaign = false;
    this.chosen = c;
    this.source.setField('campaign', c.parameter);
  }
  /** the form was emptied ("New link"): all campaigns again */
  restart() {
    this.chosen = null;
    this.created = null;
    this.lastCreated = null;
    this.confirmingCampaign = false;
    this.search();
  }
  /** resolves to true when the campaign exists and is chosen */
  createCampaign() {
    const name = this.typed;
    this.creatingCampaign = true;
    this.campaignError = '';
    this.campaignRetry = false;
    const call = addPlatformCampaign(this.source.idSite, name);
    return within(call, PATIENCE_WRITING).then(answer => {
      if (this.disposed) {
        return false;
      }
      const others = this.campaigns.filter(c => c.id !== answer.campaign.id);
      this.campaigns = [answer.campaign, ...others];
      // another text meanwhile: the campaign is in the list, the text stays
      if (this.typed !== name) {
        return false;
      }
      this.choose(answer.campaign);
      return true;
    }).catch(e => {
      this.campaignError = explain(e, 'PlatformCampaignNoAnswer').text;
      return false;
    }).finally(() => {
      this.creatingCampaign = false;
      this.confirmingCampaign = false;
    });
  }
  input() {
    const {
      form
    } = this;
    return {
      targetUrl: form.targetUrl.trim(),
      platformCampaignId: this.chosen ? this.chosen.id : '',
      source: form.source,
      medium: form.medium,
      content: form.content,
      keyword: form.keyword,
      channel: this.channel,
      placement: form.placement,
      shortLink: this.linkType !== 'link',
      dynamicQr: this.linkType === 'qr',
      note: form.note,
      startDate: form.startDate,
      endDate: form.endDate
    };
  }
  /** the platform's preview after a pause, so "Your link" shows the link that gets created */
  previewSoon(pause = PREVIEW_PAUSE) {
    window.clearTimeout(this.previewTimer);
    // an answer still on its way belongs to the values before this change
    this.previewSeq += 1;
    this.previewErrors = [];
    this.previewWarnings = [];
    this.previewFailed = '';
    this.previewAnswered = false;
    this.previewPending = this.complete;
    if (!this.complete) {
      this.preview = '';
      return;
    }
    const seq = this.previewSeq;
    this.previewTimer = window.setTimeout(() => {
      within(previewPlatformLink(this.source.idSite, this.input())).then(answer => {
        if (this.disposed || seq !== this.previewSeq) {
          return;
        }
        this.previewPending = false;
        this.previewAnswered = true;
        this.preview = answer.url || '';
        // only the parameters the platform adds: braces in the target's own address do no harm
        // one the form shows is the person's to remove: only the platform's own is remembered
        this.placeholderFor = !this.placeholderInForm && (answer.params || []).some(p => PLACEHOLDER.test(`${p.value || ''}`)) ? {
          address: this.addressKey,
          channel: this.channel
        } : null;
        this.previewErrors = this.explainErrors(answer.errors || {});
        this.previewWarnings = answer.warnings || [];
      }).catch(e => {
        if (this.disposed || seq !== this.previewSeq) {
          return;
        }
        this.previewPending = false;
        this.preview = '';
        const {
          text
        } = explain(e, 'PlatformNoAnswer');
        this.previewFailed = `${platformLink_tr('PreviewFailed')} ${text}`;
      });
    }, pause);
  }
  /** the platform's errors with the builder's own field names */
  explainErrors(errors) {
    return Object.keys(errors).map(k => {
      // a value's error comes as "values.source"
      const field = k.replace(/^values\./, '');
      const said = [].concat(errors[k]).join(' ');
      // another website's address: the platform's sentence ("... mark the target as external")
      // names controls the builder does not have
      if (field === 'target_url' && /extern/i.test(said) && this.source.foreignTarget() && this.website) {
        return {
          field,
          text: platformLink_tr('PlatformLinkForeignTarget', this.website.name)
        };
      }
      const label = FIELD_LABELS[field] ? platformLink_tr(FIELD_LABELS[field]) : field;
      return {
        field,
        text: platformLink_tr('PlatformLinkFieldError', label, said)
      };
    });
  }
  create() {
    if (!this.canCreate || this.creating) {
      return;
    }
    this.creating = true;
    this.createError = '';
    this.created = null;
    const sent = this.previewKey;
    const call = addPlatformLink(this.source.idSite, this.input()).then(answer => {
      // also when the answer comes after the limit: the link exists, so it is shown
      if (!this.disposed) {
        this.lastCreated = answer.link;
      }
      return answer;
    });
    within(call, PATIENCE_WRITING).then(answer => {
      // other values meanwhile: the link exists, but it is not the one on the screen
      if (sent === this.previewKey) {
        this.created = answer.link;
        this.createdExisted = answer.existed;
      }
    }).catch(e => {
      const {
        reason,
        text
      } = explain(e, 'SaveFailed');
      this.createError = reason === 'no_answer' ? platformLink_tr('PlatformLinkNoAnswer') : text;
    }).finally(() => {
      this.creating = false;
      this.confirming = false;
    });
  }
}
function createPlatformLink(source) {
  const store = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["reactive"])(new platformLink_PlatformLink(source));
  store.start();
  return store;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformCampaignPicker.vue?vue&type=template&id=0dbdec71

const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_1 = {
  ref: "root",
  class: "fwcmp-platformlink__campaign"
};
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_2 = ["id"];
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_3 = {
  key: 0,
  ref: "error",
  class: "fwcmp-msg fwcmp-msg--error fwcmp-platformlink__error",
  role: "alert",
  tabindex: "-1"
};
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_4 = ["aria-label"];
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_5 = ["disabled", "aria-pressed", "onClick"];
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_6 = {
  class: "fwcmp-chip__hint"
};
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "+ ", -1);
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_8 = ["aria-label"];
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_9 = ["aria-disabled"];
const PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_10 = {
  key: 3,
  class: "fwcmp-hint"
};
function PlatformCampaignPickervue_type_template_id_0dbdec71_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    id: _ctx.hintId,
    class: "fwcmp-hint fwcmp-platformlink__hint",
    role: "status"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.campaignHint), 9, PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_2), _ctx.store.campaignError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.campaignError) + " ", 1), _ctx.store.campaignRetry ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcmp-linkbutton fwcmp-retry",
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.retry && _ctx.retry(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.listed && (_ctx.store.campaigns.length || _ctx.offers) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 1,
    class: "fwcmp-chips fwcmp-platformlink__matches",
    role: "group",
    "aria-label": _ctx.tr('PlatformLinkMatches')
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.store.shown, c => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: c.id,
      type: "button",
      class: "fwcmp-chip",
      disabled: _ctx.store.creatingCampaign,
      "aria-pressed": _ctx.store.chosen && _ctx.store.chosen.id === c.id ? 'true' : 'false',
      onClick: $event => _ctx.store.choose(c)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(c.name) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(c.parameter), 1)], 8, PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_5);
  }), 128)), _ctx.offers ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    ref: "ask",
    type: "button",
    class: "fwcmp-chip fwcmp-chip--new",
    onClick: _cache[1] || (_cache[1] = (...args) => _ctx.ask && _ctx.ask(...args))
  }, [PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkNewCampaign', _ctx.store.typed)), 1)], 512)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_4)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.store.confirmingCampaign ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 2,
    class: "fwcmp-confirm",
    role: "group",
    "aria-label": _ctx.tr('PlatformLinkNewCampaign', _ctx.store.typed),
    onKeydown: _cache[4] || (_cache[4] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.cancel && _ctx.cancel(...args), ["stop", "prevent"]), ["esc"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformCampaignConfirm', _ctx.store.typed)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "yes",
    type: "button",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["btn fwci-primary", {
      'fwcmp-btn--busy': _ctx.store.creatingCampaign
    }]),
    "aria-disabled": _ctx.store.creatingCampaign ? 'true' : 'false',
    onClick: _cache[2] || (_cache[2] = (...args) => _ctx.create && _ctx.create(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.store.creatingCampaign ? 'PlatformCampaignCreating' : 'PlatformCampaignConfirmYes')), 11, PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_9), !_ctx.store.creatingCampaign ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[3] || (_cache[3] = (...args) => _ctx.cancel && _ctx.cancel(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 40, PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_8)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.store.website ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformCampaignPickervue_type_template_id_0dbdec71_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkWebsite', _ctx.store.website.name)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformCampaignPicker.vue?vue&type=template&id=0dbdec71

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformCampaignPicker.vue?vue&type=script&lang=ts


const PlatformCampaignPickervue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
/* harmony default export */ var PlatformCampaignPickervue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    store: {
      type: Object,
      required: true
    },
    /** the builder's campaign field: it gets the focus once a new campaign is chosen */
    inputId: {
      type: String,
      required: true
    },
    /** the id of the line under the field (the field's aria-describedby) */
    hintId: {
      type: String,
      required: true
    }
  },
  computed: {
    /** after a failed search the list answers another text: it is not shown as its answer */
    listed() {
      return !this.store.campaignError || this.store.answeredFor === this.store.typed;
    },
    offers() {
      return this.store.offersNew && !this.store.confirmingCampaign;
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(PlatformCampaignPickervue_type_script_lang_ts_PREFIX + key, ...args);
    },
    ask() {
      this.store.askCampaign(true);
      this.focusRef('yes');
    },
    cancel() {
      if (!this.store.creatingCampaign) {
        this.store.askCampaign(false);
        this.focusRef('ask');
      }
    },
    create() {
      if (this.store.creatingCampaign) {
        return;
      }
      this.store.createCampaign().then(chosen => {
        // whoever went on working elsewhere meanwhile keeps the focus there
        if (!this.focusIsHere()) {
          return;
        }
        if (chosen) {
          this.focusInput();
        } else if (this.store.campaignError) {
          this.focusRef('error');
        }
      });
    },
    retry() {
      this.focusInput();
      this.store.search();
    },
    focusIsHere() {
      const root = this.$refs.root;
      const active = document.activeElement;
      return !active || active === document.body || !!root && root.contains(active);
    },
    focusInput() {
      const input = document.getElementById(this.inputId);
      if (input) {
        input.focus();
      }
    },
    focusRef(name) {
      this.$nextTick(() => {
        const el = this.$refs[name];
        if (el) {
          el.focus();
        }
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformCampaignPicker.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformCampaignPicker.vue



PlatformCampaignPickervue_type_script_lang_ts.render = PlatformCampaignPickervue_type_template_id_0dbdec71_render

/* harmony default export */ var PlatformCampaignPicker = (PlatformCampaignPickervue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkResult.vue?vue&type=template&id=0c2b4a4a

const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_1 = {
  key: 0,
  class: "fwcmp-platformlink__result"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_2 = {
  ref: "result",
  class: "fwcmp-platformlink__done",
  tabindex: "-1"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_3 = {
  key: 0,
  class: "fwcmp-platformlink__short"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_4 = {
  class: "fwcmp-shortpill"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_5 = {
  class: "fwcmp-url"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_6 = {
  class: "fwcmp-actions"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_7 = {
  key: 1,
  class: "fwcmp-msg fwcmp-msg--warning"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_8 = {
  class: "fwcmp-sr-only",
  role: "status"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_9 = {
  key: 2,
  class: "fwcmp-platformlink__qr"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_10 = ["href"];
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_11 = {
  key: 3,
  class: "fwcmp-hint"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_12 = ["href"];
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_13 = {
  class: "fwcmp-actions"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_14 = {
  key: 1
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_15 = {
  class: "fwcmp-sr-only",
  role: "status"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_16 = {
  key: 0,
  class: "fwcmp-notice fwcmp-platformlink__last"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_17 = {
  class: "fwcmp-shortpill"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_18 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--warning"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_19 = ["aria-busy"];
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_20 = {
  key: 2,
  class: "fwcmp-placeholder"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_21 = {
  key: 3,
  class: "fwcmp-hint"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_22 = {
  key: 4,
  class: "fwcmp-msg fwcmp-msg--warning"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_23 = {
  key: 5,
  class: "fwcmp-msgs"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_24 = {
  key: 6,
  class: "fwcmp-actions"
};
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_25 = ["disabled"];
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_26 = ["aria-label"];
const PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_27 = ["aria-disabled"];
function PlatformLinkResultvue_type_template_id_0c2b4a4a_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  return _ctx.created ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_Alert, {
    severity: "success"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.createdExisted ? _ctx.tr('PlatformLinkExisted') : _ctx.tr('PlatformLinkCreated')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: "",
      onClick: _cache[0] || (_cache[0] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.$emit('open-list'), ["prevent"]))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ToTheLinks')), 1)]),
    _: 1
  })], 512), _ctx.part && _ctx.part.shortUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkShortUrl')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shortPill), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    onClick: _cache[1] || (_cache[1] = $event => _ctx.copy(_ctx.part.shortUrl, 'short'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copied === 'short' ? _ctx.tr('Copied') : _ctx.tr('PlatformLinkCopyShort')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("pre", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.created.url), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(_ctx.part && _ctx.part.shortUrl ? 'btn btn-outline' : 'btn fwci-primary'),
    onClick: _cache[2] || (_cache[2] = $event => _ctx.copy(_ctx.created.url, 'full'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copied === 'full' ? _ctx.tr('Copied') : _ctx.copyFullLabel), 3)]), _ctx.copyFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CopyFailed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copied ? _ctx.tr('Copied') : ''), 1), _ctx.part && _ctx.part.qrUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkQrDownload')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(['svg', 'png', 'pdf', 'eps'], f => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      key: f,
      href: `${_ctx.part.qrUrl}&format=${f}`,
      download: ""
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(f.toUpperCase()), 9, PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_10);
  }), 64))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.part && _ctx.part.appUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.part.appUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformOpenLink')), 9, PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_12)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_13, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[3] || (_cache[3] = $event => _ctx.$emit('new-link'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 1)])])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.status), 1), _ctx.store.lastCreated ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_16, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkLastCreated')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.lastPill), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[4] || (_cache[4] = $event => _ctx.copy(_ctx.lastUrl, 'last'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copied === 'last' ? _ctx.tr('Copied') : _ctx.tr('CopyLinkShort')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: "",
    onClick: _cache[5] || (_cache[5] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.$emit('open-list'), ["prevent"]))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ToTheLinks')), 1), _ctx.copyFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CopyFailed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.store.preview ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("pre", {
    key: 1,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-url", {
      'fwcmp-url--pending': _ctx.store.previewPending
    }]),
    "aria-busy": _ctx.store.previewPending ? 'true' : 'false'
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.preview), 11, PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_19)) : _ctx.store.previewPending ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkPreviewLoading')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.store.preview ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_21, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkPreviewHint')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.store.previewFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.previewFailed) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-linkbutton fwcmp-retry",
    onClick: _cache[6] || (_cache[6] = (...args) => _ctx.retryPreview && _ctx.retryPreview(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.messages.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_23, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.messages, m => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: m.text,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-msg fwcmp-msg--${m.kind}`)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(m.text), 3);
  }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.store.confirming ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_24, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "createButton",
    type: "button",
    class: "btn fwci-primary",
    disabled: !_ctx.store.canCreate,
    "aria-describedby": "fwcmp-create-missing",
    onClick: _cache[7] || (_cache[7] = (...args) => _ctx.ask && _ctx.ask(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkCreate')), 9, PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_25), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    id: "fwcmp-create-missing",
    ref: "missing",
    class: "fwcmp-hint",
    tabindex: "-1"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.missing), 513)])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 7,
    class: "fwcmp-confirm",
    role: "group",
    "aria-label": _ctx.tr('PlatformLinkCreate'),
    onKeydown: _cache[10] || (_cache[10] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.cancel && _ctx.cancel(...args), ["stop", "prevent"]), ["esc"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`PlatformLinkConfirm_${_ctx.store.linkType}`)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "confirmButton",
    type: "button",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["btn fwci-primary", {
      'fwcmp-btn--busy': _ctx.store.creating
    }]),
    "aria-disabled": _ctx.store.creating ? 'true' : 'false',
    onClick: _cache[8] || (_cache[8] = $event => _ctx.store.create())
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.store.creating ? 'PlatformLinkCreating' : 'PlatformLinkConfirmYes')), 11, PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_27), !_ctx.store.creating ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[9] || (_cache[9] = (...args) => _ctx.cancel && _ctx.cancel(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 40, PlatformLinkResultvue_type_template_id_0c2b4a4a_hoisted_26)), _ctx.store.createError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 8,
    ref: "createError",
    class: "fwcmp-msg fwcmp-msg--error",
    role: "alert",
    tabindex: "-1"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.createError), 513)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]));
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkResult.vue?vue&type=template&id=0c2b4a4a

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkResult.vue?vue&type=script&lang=ts



const PlatformLinkResultvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
/* harmony default export */ var PlatformLinkResultvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    Alert: external_CoreHome_["Alert"]
  },
  props: {
    store: {
      type: Object,
      required: true
    }
  },
  emits: ['new-link', 'open-list'],
  data() {
    return {
      copied: '',
      copyFailed: false
    };
  },
  watch: {
    'store.created': function createdChanged(created) {
      this.copied = '';
      this.copyFailed = false;
      if (created && this.focusIsHere()) {
        this.focusFirst('result');
      }
    },
    'store.createError': function createErrorChanged(error) {
      if (error && this.focusIsHere()) {
        this.focusFirst('createError');
      }
    },
    /** the question closed under the focus: to Create, or to the reason why it is off */
    'store.confirming': function confirmingChanged(open) {
      if (!open && !this.store.created && !this.store.createError && this.focusIsHere()) {
        this.focusFirst('createButton', 'missing');
      }
    }
  },
  computed: {
    created() {
      return this.store.created;
    },
    /** the created link's part made in Feinwerk Campaigns */
    part() {
      return this.created ? this.created.platform || null : null;
    },
    /** beside a short link the full link is said to be that */
    copyFullLabel() {
      return this.tr(this.part && this.part.shortUrl ? 'CopyLink' : 'CopyLinkShort');
    },
    shortPill() {
      return this.part && this.part.shortUrl ? this.part.shortUrl.replace(/^https?:\/\//i, '') : '';
    },
    /** the link created before a value was changed: what people share of it */
    lastUrl() {
      const last = this.store.lastCreated;
      if (!last) {
        return '';
      }
      return last.platform && last.platform.shortUrl ? last.platform.shortUrl : last.url;
    },
    lastPill() {
      return this.lastUrl.replace(/^https?:\/\//i, '');
    },
    messages() {
      return this.store.shownErrors.map(e => ({
        kind: 'error',
        text: e.text
      })).concat(this.store.previewWarnings.map(text => ({
        kind: 'warning',
        text
      })));
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(PlatformLinkResultvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    ask() {
      this.store.askCreate(true);
      this.focusFirst('confirmButton');
    },
    cancel() {
      if (!this.store.creating) {
        this.store.askCreate(false);
        this.focusFirst('createButton', 'missing');
      }
    },
    retryPreview() {
      this.store.previewSoon(0);
      this.focusFirst('confirmButton', 'createButton', 'missing');
    },
    /** in "Your link", or nowhere: whoever went elsewhere meanwhile keeps the focus there */
    focusIsHere() {
      const active = document.activeElement;
      return !active || active === document.body || !!active.closest('.fwcmp-result');
    },
    /** the first of these that is there and can take the focus */
    focusFirst(...names) {
      this.$nextTick(() => {
        const el = names.map(name => this.$refs[name]).find(e => !!e && !e.disabled);
        if (el) {
          el.focus();
        }
      });
    },
    copy(text, which) {
      copyText(text).then(() => {
        this.copied = which;
        this.copyFailed = false;
        window.setTimeout(() => {
          this.copied = '';
        }, 2000);
      }).catch(() => {
        this.copied = '';
        this.copyFailed = true;
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkResult.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkResult.vue



PlatformLinkResultvue_type_script_lang_ts.render = PlatformLinkResultvue_type_template_id_0c2b4a4a_render

/* harmony default export */ var PlatformLinkResult = (PlatformLinkResultvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkType.vue?vue&type=template&id=b21b62c2

const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_1 = {
  key: 0,
  class: "fwcmp-step fwcmp-platformlink"
};
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_2 = {
  class: "fwcmp-step__title"
};
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_3 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwcmp-step__no",
  "aria-hidden": "true"
}, "4", -1);
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_4 = {
  class: "fwcmp-platformlink__types"
};
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_5 = {
  key: 0,
  class: "fwcmp-hint"
};
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_6 = {
  key: 1,
  class: "fwcmp-hint",
  role: "status"
};
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_7 = {
  key: 1,
  class: "fwcmp-platformlink__off"
};
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_8 = {
  key: 2,
  class: "fwcmp-hint fwcmp-platformlink__off"
};
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_9 = ["href"];
const PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_10 = {
  key: 3,
  class: "fwcmp-hint fwcmp-platformlink__off fwcmp-platformlink__failed",
  role: "status"
};
function PlatformLinkTypevue_type_template_id_b21b62c2_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  return _ctx.store.ready && _ctx.store.types.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_2, [PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkType')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_SegmentedSwitch, {
    "model-value": _ctx.store.linkType,
    options: _ctx.options,
    label: _ctx.tr('PlatformLinkType'),
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.store.setLinkType($event))
  }, null, 8, ["model-value", "options", "label"])]), _ctx.forPrint && _ctx.store.linkType !== 'qr' && _ctx.store.usableTypes.includes('qr') ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformPrintBenefit')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.store.placeholderOnly ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformLinkPlaceholderOnly')) + " ", 1), _ctx.store.placeholderInForm ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[1] || (_cache[1] = (...args) => _ctx.removePlaceholders && _ctx.removePlaceholders(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlaceholdersRemove')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.store.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: true
  })])) : _ctx.store.reason === 'no_website' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.error) + " ", 1), _ctx.appUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.appUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformOpen')), 9, PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_9)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.store.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformLinkTypevue_type_template_id_b21b62c2_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.error) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.store.reason === 'trial_ended' ? '' : _ctx.tr('PlatformLinkMeanwhile')) + " ", 1), _ctx.store.passing ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcmp-linkbutton fwcmp-retry",
    onClick: _cache[2] || (_cache[2] = (...args) => _ctx.retry && _ctx.retry(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkType.vue?vue&type=template&id=b21b62c2

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/SegmentedSwitch.vue?vue&type=template&id=602e14b2

const SegmentedSwitchvue_type_template_id_602e14b2_hoisted_1 = ["aria-label"];
const SegmentedSwitchvue_type_template_id_602e14b2_hoisted_2 = ["aria-checked", "tabindex", "disabled", "title", "onClick"];
function SegmentedSwitchvue_type_template_id_602e14b2_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: "fwcmp-segmented",
    role: "radiogroup",
    tabindex: "-1",
    "aria-label": _ctx.label,
    onKeydown: _cache[0] || (_cache[0] = (...args) => _ctx.onKey && _ctx.onKey(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.options, (option, i) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: option.value,
      type: "button",
      role: "radio",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-segmented__option", {
        'fwcmp-segmented__option--active': option.value === _ctx.modelValue,
        'fwcmp-segmented__option--disabled': !!option.disabled
      }]),
      "aria-checked": option.value === _ctx.modelValue ? 'true' : 'false',
      tabindex: i === _ctx.activeIndex ? 0 : -1,
      disabled: !!option.disabled,
      title: option.title || option.label,
      onClick: $event => _ctx.choose(i)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(option.label), 11, SegmentedSwitchvue_type_template_id_602e14b2_hoisted_2);
  }), 128))], 40, SegmentedSwitchvue_type_template_id_602e14b2_hoisted_1);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SegmentedSwitch.vue?vue&type=template&id=602e14b2

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/SegmentedSwitch.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * A radio group, the chosen option filled. Tab reaches the chosen option; the arrow keys (around
 * the ends), Home and End choose another one that is not disabled.
 */
/* harmony default export */ var SegmentedSwitchvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    options: {
      type: Array,
      required: true
    },
    modelValue: {
      type: String,
      required: true
    },
    label: {
      type: String,
      required: true
    }
  },
  emits: ['update:modelValue'],
  computed: {
    /** the chosen option, else the first that can be chosen (so Tab still reaches the group) */
    activeIndex() {
      const chosen = this.options.findIndex(o => o.value === this.modelValue);
      if (chosen >= 0) {
        return chosen;
      }
      return Math.max(0, this.options.findIndex(o => !o.disabled));
    }
  },
  methods: {
    choose(index) {
      const option = this.options[index];
      // the chosen one again is no change (an arrow key with every other option disabled)
      if (option && !option.disabled && option.value !== this.modelValue) {
        this.$emit('update:modelValue', option.value);
      }
    },
    /** the next option to choose from index in direction step (1 or -1), around the ends */
    nextEnabled(index, step) {
      const count = this.options.length;
      for (let n = 1; n <= count; n += 1) {
        const i = (index + step * n + count * n) % count;
        if (!this.options[i].disabled) {
          return i;
        }
      }
      return index;
    },
    onKey(event) {
      const forward = this.nextEnabled(this.activeIndex, 1);
      const back = this.nextEnabled(this.activeIndex, -1);
      const moves = {
        ArrowRight: forward,
        ArrowDown: forward,
        ArrowLeft: back,
        ArrowUp: back,
        Home: this.nextEnabled(this.options.length - 1, 1),
        End: this.nextEnabled(0, -1)
      };
      const next = moves[event.key];
      if (next === undefined) {
        return;
      }
      event.preventDefault();
      this.choose(next);
      // from the DOM: Vue does not promise the order of refs collected in a v-for
      const group = event.currentTarget;
      const option = group ? group.querySelectorAll('button')[next] : undefined;
      if (option) {
        option.focus();
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SegmentedSwitch.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SegmentedSwitch.vue



SegmentedSwitchvue_type_script_lang_ts.render = SegmentedSwitchvue_type_template_id_602e14b2_render

/* harmony default export */ var SegmentedSwitch = (SegmentedSwitchvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkType.vue?vue&type=script&lang=ts



const PlatformLinkTypevue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
/* harmony default export */ var PlatformLinkTypevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    SegmentedSwitch: SegmentedSwitch
  },
  props: {
    store: {
      type: Object,
      required: true
    },
    /** the workspace in the app (status links.app): a website gets its address there */
    appUrl: {
      type: String,
      default: ''
    },
    /** the chosen channel is one people print links for */
    forPrint: {
      type: Boolean,
      default: false
    },
    /** the builder's campaign field: it takes the focus of a Retry that goes */
    inputId: {
      type: String,
      required: true
    }
  },
  computed: {
    options() {
      return this.store.types.map(t => ({
        value: t,
        label: this.tr(`PlatformLinkType_${t}`),
        disabled: !this.store.usableTypes.includes(t)
      }));
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(PlatformLinkTypevue_type_script_lang_ts_PREFIX + key, ...args);
    },
    /** the values the ad platform fills in go, the other types are free; the focus stays here */
    removePlaceholders() {
      this.store.removePlaceholders();
      this.$nextTick(() => {
        const chosen = (this.$el.parentElement || document).querySelector('.fwcmp-platformlink__types [aria-checked="true"]');
        if (chosen) {
          chosen.focus();
        }
      });
    },
    retry() {
      const input = document.getElementById(this.inputId);
      if (input) {
        input.focus();
      }
      this.store.load();
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkType.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformLinkType.vue



PlatformLinkTypevue_type_script_lang_ts.render = PlatformLinkTypevue_type_template_id_b21b62c2_render

/* harmony default export */ var PlatformLinkType = (PlatformLinkTypevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/SidePanel.vue?vue&type=template&id=46116c16

const SidePanelvue_type_template_id_46116c16_hoisted_1 = ["aria-labelledby"];
const SidePanelvue_type_template_id_46116c16_hoisted_2 = {
  class: "fwcmp-sidepanel__header"
};
const SidePanelvue_type_template_id_46116c16_hoisted_3 = ["id"];
const SidePanelvue_type_template_id_46116c16_hoisted_4 = ["aria-label", "title"];
const SidePanelvue_type_template_id_46116c16_hoisted_5 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "×", -1);
const SidePanelvue_type_template_id_46116c16_hoisted_6 = [SidePanelvue_type_template_id_46116c16_hoisted_5];
const SidePanelvue_type_template_id_46116c16_hoisted_7 = {
  class: "fwcmp-sidepanel__body"
};
const SidePanelvue_type_template_id_46116c16_hoisted_8 = {
  key: 0,
  class: "fwcmp-sidepanel__footer"
};
function SidePanelvue_type_template_id_46116c16_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Teleport"], {
    to: "body"
  }, [_ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-sidepanel__backdrop", _ctx.scopeClass]),
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.requestClose && _ctx.requestClose(...args))
  }, null, 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Transition"], {
    name: "fwcmp-sidepanel"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
      key: 0,
      ref: "panel",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-sidepanel", [_ctx.scopeClass, {
        'fwcmp-sidepanel--narrow': _ctx.size === 'narrow'
      }]]),
      role: "dialog",
      "aria-modal": "true",
      tabindex: "-1",
      "aria-labelledby": _ctx.titleId,
      onKeydown: _cache[2] || (_cache[2] = (...args) => _ctx.onKeydown && _ctx.onKeydown(...args))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("header", SidePanelvue_type_template_id_46116c16_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", {
      id: _ctx.titleId,
      class: "fwcmp-sidepanel__title"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.title), 9, SidePanelvue_type_template_id_46116c16_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-sidepanel__close",
      "aria-label": _ctx.closeLabel,
      title: _ctx.closeLabel,
      onClick: _cache[1] || (_cache[1] = (...args) => _ctx.requestClose && _ctx.requestClose(...args))
    }, SidePanelvue_type_template_id_46116c16_hoisted_6, 8, SidePanelvue_type_template_id_46116c16_hoisted_4)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", SidePanelvue_type_template_id_46116c16_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "default")]), _ctx.$slots.footer ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("footer", SidePanelvue_type_template_id_46116c16_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderSlot"])(_ctx.$slots, "footer")])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 42, SidePanelvue_type_template_id_46116c16_hoisted_1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    _: 3
  })]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SidePanel.vue?vue&type=template&id=46116c16

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/SidePanel.vue?vue&type=script&lang=ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), ' + 'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
/** the class on <html> that locks the page scroll while any panel is open */
const OPEN_CLASS = 'fwcmp-sidepanel-open';
let openPanels = 0;
let lastId = 0;
/* harmony default export */ var SidePanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    open: {
      type: Boolean,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    /** the close button's label (aria-label and tooltip) */
    closeLabel: {
      type: String,
      required: true
    },
    /** classes for the panel and the backdrop, e.g. the page's scope for its own styles */
    scopeClass: {
      type: String,
      default: ''
    },
    /** 'default' (about two thirds of the page) or 'narrow' (at most 560 px, short forms) */
    size: {
      type: String,
      default: 'default'
    }
  },
  emits: ['update:open'],
  data() {
    lastId += 1;
    return {
      titleId: `fwcmp-sidepanel-title-${lastId}`,
      opener: null,
      locked: false
    };
  },
  watch: {
    open(isOpen) {
      if (isOpen) {
        this.onOpen();
      } else {
        this.onClose();
      }
    }
  },
  mounted() {
    if (this.open) {
      this.onOpen();
    }
  },
  beforeUnmount() {
    if (this.open) {
      this.onClose();
    }
  },
  methods: {
    requestClose() {
      this.$emit('update:open', false);
    },
    onOpen() {
      const active = document.activeElement;
      this.opener = active instanceof HTMLElement && active !== document.body ? active : null;
      this.lock();
      document.addEventListener('keydown', this.onDocumentKeydown, true);
      this.$nextTick(() => {
        const panel = this.$refs.panel;
        const first = this.focusables(true)[0];
        if (first) {
          first.focus();
        } else if (panel) {
          panel.focus();
        }
      });
    },
    onClose() {
      this.unlock();
      document.removeEventListener('keydown', this.onDocumentKeydown, true);
      const {
        opener
      } = this;
      this.opener = null;
      if (opener && document.contains(opener)) {
        opener.focus();
      }
    },
    lock() {
      if (!this.locked) {
        this.locked = true;
        openPanels += 1;
        document.documentElement.classList.add(OPEN_CLASS);
      }
    },
    unlock() {
      if (this.locked) {
        this.locked = false;
        openPanels = Math.max(0, openPanels - 1);
        if (openPanels === 0) {
          document.documentElement.classList.remove(OPEN_CLASS);
        }
      }
    },
    /** the panel's focusable elements; bodyFirst: those of the body, else all (the close button) */
    focusables(bodyFirst) {
      const panel = this.$refs.panel;
      if (!panel) {
        return [];
      }
      // tab stops only: not a switch's other options (tabindex -1), nothing hidden
      const all = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(el => el.tabIndex >= 0 && !el.closest('[hidden]'));
      if (!bodyFirst) {
        return all;
      }
      const body = all.filter(el => el.closest('.fwcmp-sidepanel__body'));
      return body.length ? body : all;
    },
    /**
     * Keys while the focus is outside the panel, e.g. on <body> after the focused control was
     * removed (a filter row, a button swapped for its confirmation): Escape still closes, Tab comes
     * back into the panel.
     */
    onDocumentKeydown(event) {
      const panel = this.$refs.panel;
      if (!panel || panel.contains(event.target)) {
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        this.requestClose();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        const items = this.focusables(false);
        const target = event.shiftKey ? items[items.length - 1] : items[0];
        (target || panel).focus();
      }
    },
    onKeydown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        this.requestClose();
        return;
      }
      if (event.key !== 'Tab') {
        return;
      }
      const items = this.focusables(false);
      if (!items.length) {
        event.preventDefault();
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const panel = this.$refs.panel;
      if (event.shiftKey && (active === first || active === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SidePanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SidePanel.vue



SidePanelvue_type_script_lang_ts.render = SidePanelvue_type_template_id_46116c16_render

/* harmony default export */ var SidePanel = (SidePanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformBenefits.vue?vue&type=template&id=bf082150

const PlatformBenefitsvue_type_template_id_bf082150_hoisted_1 = {
  class: "fwcmp-benefits"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_2 = {
  class: "fwcmp-benefits__table"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_3 = {
  scope: "col"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_4 = {
  class: "fwcmp-sr-only"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_5 = {
  scope: "col"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_6 = {
  scope: "col"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_7 = {
  scope: "row"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_8 = {
  class: "fwcmp-benefits__mark"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_9 = {
  "aria-hidden": "true"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_10 = {
  class: "fwcmp-sr-only"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_11 = {
  class: "fwcmp-benefits__mark fwcmp-benefits__mark--yes"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_12 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "✓", -1);
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_13 = {
  class: "fwcmp-sr-only"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_14 = {
  class: "fwcmp-benefits__trial"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_15 = {
  class: "fwcmp-hint fwcmp-benefits__steps"
};
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_16 = ["href"];
const PlatformBenefitsvue_type_template_id_bf082150_hoisted_17 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
function PlatformBenefitsvue_type_template_id_bf082150_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformBenefitsvue_type_template_id_bf082150_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", PlatformBenefitsvue_type_template_id_bf082150_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", PlatformBenefitsvue_type_template_id_bf082150_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformBenefitsvue_type_template_id_bf082150_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsFeature')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", PlatformBenefitsvue_type_template_id_bf082150_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsColMatomo')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", PlatformBenefitsvue_type_template_id_bf082150_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsColPlatform')), 1)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.rows, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: row.key
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", PlatformBenefitsvue_type_template_id_bf082150_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`Benefit_${row.key}`)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", PlatformBenefitsvue_type_template_id_bf082150_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformBenefitsvue_type_template_id_bf082150_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.matomo ? '✓' : ''), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformBenefitsvue_type_template_id_bf082150_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.matomo ? _ctx.tr('BenefitYes') : _ctx.tr('BenefitNo')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", PlatformBenefitsvue_type_template_id_bf082150_hoisted_11, [PlatformBenefitsvue_type_template_id_bf082150_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformBenefitsvue_type_template_id_bf082150_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitYes')), 1)])]);
  }), 128))])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformBenefitsvue_type_template_id_bf082150_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsTrial')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformBenefitsvue_type_template_id_bf082150_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsSteps')), 1), _ctx.moreUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    class: "fwcmp-applink fwcmp-benefits__more",
    href: _ctx.moreUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsMore')), 1), PlatformBenefitsvue_type_template_id_bf082150_hoisted_17], 8, PlatformBenefitsvue_type_template_id_bf082150_hoisted_16)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformBenefits.vue?vue&type=template&id=bf082150

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformBenefits.vue?vue&type=script&lang=ts


const PlatformBenefitsvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
/** the rows: what this Matomo does on its own, then what the platform adds */
const ROWS = [{
  key: 'links',
  matomo: true
}, {
  key: 'short',
  matomo: false
}, {
  key: 'qr',
  matomo: false
}, {
  key: 'counts',
  matomo: false
}, {
  key: 'convention',
  matomo: false
}, {
  key: 'checks',
  matomo: false
}, {
  key: 'calendar',
  matomo: false
}];
/* harmony default export */ var PlatformBenefitsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** the platform's page about it (getConnectionStatus moreUrl) */
    moreUrl: {
      type: String,
      default: ''
    }
  },
  computed: {
    rows() {
      return ROWS;
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(PlatformBenefitsvue_type_script_lang_ts_PREFIX + key, ...args);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformBenefits.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformBenefits.vue



PlatformBenefitsvue_type_script_lang_ts.render = PlatformBenefitsvue_type_template_id_bf082150_render

/* harmony default export */ var PlatformBenefits = (PlatformBenefitsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/TemplateEditor.vue?vue&type=template&id=75fd91cc

const TemplateEditorvue_type_template_id_75fd91cc_hoisted_1 = {
  class: "fwcmp-hint"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_2 = {
  class: "fwcmp-sr-only",
  role: "status"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_3 = {
  key: 0,
  class: "fwcmp-hint",
  role: "status"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_4 = {
  key: 1,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_5 = {
  key: 1,
  class: "fwcmp-hint"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_6 = ["disabled"];
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_7 = {
  class: "fwcmp-tpl__list"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_8 = {
  class: "fwcmp-tpl__row"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_9 = {
  class: "fwcmp-tpl__text"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_10 = {
  class: "fwcmp-tpl__head"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_11 = {
  class: "fwcmp-tpl__label"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_12 = {
  key: 0,
  class: "fwcmp-badge"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_13 = {
  key: 1,
  class: "fwcmp-badge"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_14 = {
  key: 2,
  class: "fwcmp-badge"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_15 = {
  class: "fwcmp-tpl__values"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_16 = {
  key: 0,
  class: "fwcmp-tpl__actions"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_17 = ["id", "aria-label", "disabled", "onClick"];
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_18 = ["id", "aria-label", "disabled", "onClick"];
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_19 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_20 = ["disabled"];
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_21 = ["disabled"];
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_22 = ["disabled"];
const TemplateEditorvue_type_template_id_75fd91cc_hoisted_23 = {
  key: 2,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
function TemplateEditorvue_type_template_id_75fd91cc_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_TemplateForm = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TemplateForm");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.open,
    title: _ctx.tr('TemplatesTitle'),
    "close-label": _ctx.tr('Close'),
    size: "narrow",
    "scope-class": "fwcmp-builder",
    "onUpdate:open": _ctx.close
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [_ctx.question === 'reset' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: 0,
      class: "fwcmp-confirm",
      role: "group",
      onKeydown: _cache[8] || (_cache[8] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])((...args) => _ctx.onEscape && _ctx.onEscape(...args), ["esc"]))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesResetConfirm')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      disabled: _ctx.busy,
      onClick: _cache[6] || (_cache[6] = (...args) => _ctx.reset && _ctx.reset(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesResetYes')), 9, TemplateEditorvue_type_template_id_75fd91cc_hoisted_20), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-confirm__no",
      disabled: _ctx.busy,
      onClick: _cache[7] || (_cache[7] = $event => _ctx.answer(false))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 9, TemplateEditorvue_type_template_id_75fd91cc_hoisted_21)], 32)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [_ctx.anyChange && !_ctx.loadError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "btn btn-outline fwcmp-tpl__reset",
      disabled: _ctx.locked || _ctx.loading,
      onClick: _cache[9] || (_cache[9] = $event => _ctx.ask('reset'))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesReset')), 9, TemplateEditorvue_type_template_id_75fd91cc_hoisted_22)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[10] || (_cache[10] = (...args) => _ctx.close && _ctx.close(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Close')), 1)], 64)), _ctx.resetError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.resetError), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      class: "fwcmp-tpl",
      onKeydown: _cache[5] || (_cache[5] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])((...args) => _ctx.onEscape && _ctx.onEscape(...args), ["esc"]))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", TemplateEditorvue_type_template_id_75fd91cc_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", TemplateEditorvue_type_template_id_75fd91cc_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.announcement), 1), _ctx.loading ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesLoading')), 1)) : _ctx.loadError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.loadError) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[0] || (_cache[0] = (...args) => _ctx.load && _ctx.load(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 2
    }, [_ctx.editing === _ctx.NEW ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TemplateForm, {
      key: 0,
      modelValue: _ctx.draft,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.draft = $event),
      class: "fwcmp-tpl__new",
      errors: _ctx.errors,
      "save-error": _ctx.saveError,
      busy: _ctx.busy,
      question: _ctx.formQuestion,
      "is-new": "",
      "id-prefix": "fwcmp-tpl-new",
      onSave: _ctx.save,
      onCancel: _ctx.cancelEdit,
      onAnswer: _ctx.answer
    }, null, 8, ["modelValue", "errors", "save-error", "busy", "question", "onSave", "onCancel", "onAnswer"])) : _ctx.ownCount >= _ctx.maxOwn ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplatesFull', `${_ctx.maxOwn}`)), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 2,
      type: "button",
      class: "btn btn-outline fwcmp-tpl__add",
      disabled: _ctx.locked,
      onClick: _cache[2] || (_cache[2] = (...args) => _ctx.startNew && _ctx.startNew(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplateAddOwn')), 9, TemplateEditorvue_type_template_id_75fd91cc_hoisted_6)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", TemplateEditorvue_type_template_id_75fd91cc_hoisted_7, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.templates, t => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: t.key,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-tpl__item", {
          'is-hidden': t.hidden
        }])
      }, [_ctx.editing === t.key ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_TemplateForm, {
        key: 0,
        modelValue: _ctx.draft,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.draft = $event),
        errors: _ctx.errors,
        "save-error": _ctx.saveError,
        busy: _ctx.busy,
        question: _ctx.formQuestion,
        name: t.label,
        deletable: !t.builtIn,
        "shipped-label": t.builtIn ? _ctx.shippedLabel(t) : '',
        "id-prefix": `fwcmp-tpl-${t.key}`,
        onSave: _ctx.save,
        onCancel: _ctx.cancelEdit,
        onAskDelete: _cache[4] || (_cache[4] = $event => _ctx.ask('delete')),
        onAnswer: _ctx.answer
      }, null, 8, ["modelValue", "errors", "save-error", "busy", "question", "name", "deletable", "shipped-label", "id-prefix", "onSave", "onCancel", "onAnswer"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 1
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", TemplateEditorvue_type_template_id_75fd91cc_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(t.label), 1), t.hidden ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", TemplateEditorvue_type_template_id_75fd91cc_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplateHidden')), 1)) : !t.builtIn ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", TemplateEditorvue_type_template_id_75fd91cc_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplateOwn')), 1)) : t.changed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", TemplateEditorvue_type_template_id_75fd91cc_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplateChanged')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.hint(t)), 1)]), _ctx.editing === '' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_16, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        id: `fwcmp-tpl-${t.key}-edit`,
        type: "button",
        class: "fwcmp-action",
        "aria-label": _ctx.tr('TemplateEditOf', t.label),
        disabled: _ctx.locked,
        onClick: $event => _ctx.startEdit(t)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Edit')), 9, TemplateEditorvue_type_template_id_75fd91cc_hoisted_17), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        id: `fwcmp-tpl-${t.key}-hide`,
        type: "button",
        class: "fwcmp-action",
        "aria-label": _ctx.tr(t.hidden ? 'TemplateShowOf' : 'TemplateHideOf', t.label),
        disabled: _ctx.locked,
        onClick: $event => _ctx.toggleHidden(t)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(t.hidden ? 'TemplateShow' : 'TemplateHide')), 9, TemplateEditorvue_type_template_id_75fd91cc_hoisted_18)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.rowError.key === t.key ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateEditorvue_type_template_id_75fd91cc_hoisted_19, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.rowError.text), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64))], 2);
    }), 128))])], 64))], 32)]),
    _: 1
  }, 8, ["open", "title", "close-label", "onUpdate:open"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateEditor.vue?vue&type=template&id=75fd91cc

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/TemplateForm.vue?vue&type=template&id=09991995

const TemplateFormvue_type_template_id_09991995_hoisted_1 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
const TemplateFormvue_type_template_id_09991995_hoisted_2 = {
  key: 1,
  class: "fwcmp-confirm",
  role: "group"
};
const TemplateFormvue_type_template_id_09991995_hoisted_3 = ["disabled"];
const TemplateFormvue_type_template_id_09991995_hoisted_4 = ["disabled"];
const TemplateFormvue_type_template_id_09991995_hoisted_5 = {
  key: 2,
  class: "fwcmp-tpl__formactions"
};
const TemplateFormvue_type_template_id_09991995_hoisted_6 = ["disabled"];
const TemplateFormvue_type_template_id_09991995_hoisted_7 = ["disabled"];
const TemplateFormvue_type_template_id_09991995_hoisted_8 = ["disabled"];
function TemplateFormvue_type_template_id_09991995_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_TemplateFields = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("TemplateFields");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    class: "fwcmp-tpl__form",
    novalidate: "",
    onSubmit: _cache[5] || (_cache[5] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.$emit('save'), ["prevent"]))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_TemplateFields, {
    "model-value": _ctx.modelValue,
    errors: _ctx.errors,
    "shipped-label": _ctx.shippedLabel,
    "id-prefix": _ctx.idPrefix,
    busy: _ctx.busy,
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.$emit('update:modelValue', $event))
  }, null, 8, ["model-value", "errors", "shipped-label", "id-prefix", "busy"]), _ctx.saveError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateFormvue_type_template_id_09991995_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.saveError), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.question ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateFormvue_type_template_id_09991995_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.questionText), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    disabled: _ctx.busy,
    onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('answer', true))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.question === 'delete' ? 'TemplateDelete' : 'TemplateDiscardYes')), 9, TemplateFormvue_type_template_id_09991995_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline fwcmp-confirm__no",
    disabled: _ctx.busy,
    onClick: _cache[2] || (_cache[2] = $event => _ctx.$emit('answer', false))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.question === 'delete' ? 'Cancel' : 'TemplateKeepEditing')), 9, TemplateFormvue_type_template_id_09991995_hoisted_4)])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateFormvue_type_template_id_09991995_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "submit",
    class: "btn fwci-primary",
    disabled: _ctx.busy
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.isNew ? 'TemplateAdd' : 'TemplateSave')), 9, TemplateFormvue_type_template_id_09991995_hoisted_6), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    disabled: _ctx.busy,
    onClick: _cache[3] || (_cache[3] = $event => _ctx.$emit('cancel'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 9, TemplateFormvue_type_template_id_09991995_hoisted_7), _ctx.deletable ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcmp-linkbutton fwcmp-tpl__delete",
    disabled: _ctx.busy,
    onClick: _cache[4] || (_cache[4] = $event => _ctx.$emit('ask-delete'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TemplateDeleteThis')), 9, TemplateFormvue_type_template_id_09991995_hoisted_8)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]))], 32);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateForm.vue?vue&type=template&id=09991995

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/TemplateFields.vue?vue&type=template&id=09c14752

const TemplateFieldsvue_type_template_id_09c14752_hoisted_1 = {
  class: "fwcmp-tpl__fields"
};
const TemplateFieldsvue_type_template_id_09c14752_hoisted_2 = ["for"];
const TemplateFieldsvue_type_template_id_09c14752_hoisted_3 = ["id", "value", "placeholder", "readonly", "aria-invalid", "aria-required", "aria-describedby", "onInput"];
const TemplateFieldsvue_type_template_id_09c14752_hoisted_4 = ["id"];
const TemplateFieldsvue_type_template_id_09c14752_hoisted_5 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error"
};
const TemplateFieldsvue_type_template_id_09c14752_hoisted_6 = {
  key: 1,
  class: "fwcmp-hint"
};
function TemplateFieldsvue_type_template_id_09c14752_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateFieldsvue_type_template_id_09c14752_hoisted_1, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.fields, f => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: f.key,
      class: "fwcmp-tpl__field"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", {
      class: "fwcmp-label",
      for: `${_ctx.idPrefix}-${f.key}`
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(f.label), 9, TemplateFieldsvue_type_template_id_09c14752_hoisted_2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: `${_ctx.idPrefix}-${f.key}`,
      class: "fwcmp-input",
      type: "text",
      autocomplete: "off",
      value: f.key === 'sources' ? _ctx.sourcesText : _ctx.modelValue[f.key],
      placeholder: f.placeholder,
      readonly: _ctx.busy,
      "aria-invalid": _ctx.errors[f.key] ? 'true' : 'false',
      "aria-required": f.required ? 'true' : 'false',
      "aria-describedby": `${_ctx.idPrefix}-${f.key}-hint`,
      onInput: $event => _ctx.onInput(f.key, $event)
    }, null, 40, TemplateFieldsvue_type_template_id_09c14752_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      id: `${_ctx.idPrefix}-${f.key}-hint`,
      class: "fwcmp-tpl__under"
    }, [_ctx.errors[f.key] ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateFieldsvue_type_template_id_09c14752_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.errors[f.key]), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), f.hint ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", TemplateFieldsvue_type_template_id_09c14752_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(f.hint), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, TemplateFieldsvue_type_template_id_09c14752_hoisted_4)]);
  }), 128))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateFields.vue?vue&type=template&id=09c14752

// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/templateRules.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** the same limits the API checks (Link/TemplateSet), so the person learns it at the field */
const MAX_LABEL = 40;
const MAX_VALUE = 100;
const MAX_SUGGESTIONS = 12;
/** trimmed, white space runs as one space, as the API stores it */
function cleanValue(value) {
  return `${value}`.replace(/\s+/g, ' ').trim();
}
/** the suggestions field's text as a list: split at commas and line breaks, no empty or repeat */
function splitSources(text) {
  const seen = Object.create(null);
  return `${text}`.split(/[,\r\n]+/).map(cleanValue).filter(v => {
    const lower = v.toLowerCase();
    if (v === '' || seen[lower]) {
      return false;
    }
    seen[lower] = true;
    return true;
  });
}
/**
 * The shown template that already sets this source and medium, null when there is none. Two shown
 * templates never set the same ones: the builder tells its tiles apart by them.
 */
function sameValues(t, key, templates) {
  const medium = cleanValue(t.medium).toLowerCase();
  const source = cleanValue(t.source).toLowerCase();
  return templates.find(x => x.key !== key && !x.hidden && x.medium.toLowerCase() === medium && x.source.toLowerCase() === source) || null;
}
/** the stored template holds what the form held; an empty name stands for the shipped one */
function sameTemplate(t, draft, shipped = '') {
  return t.label === (cleanValue(draft.label) || shipped) && t.source === cleanValue(draft.source) && t.medium === cleanValue(draft.medium) && t.sources.join() === draft.sources.join();
}
/**
 * What keeps the template from being saved, per field. key '' = a new (own) template.
 */
function checkTemplate(draft, key, templates, tr) {
  const errors = {};
  const own = key === '' || !(templates.find(t => t.key === key) || {
    builtIn: false
  }).builtIn;
  const label = cleanValue(draft.label);
  const medium = cleanValue(draft.medium);
  const source = cleanValue(draft.source);
  if (own && label === '') {
    errors.label = tr('ErrorRequired', tr('TemplateName'));
  } else if (label.length > MAX_LABEL) {
    errors.label = tr('ErrorTooLong', tr('TemplateName'), `${MAX_LABEL}`);
  }
  if (medium === '') {
    errors.medium = tr('ErrorRequired', tr('FieldMedium'));
  } else if (medium.length > MAX_VALUE) {
    errors.medium = tr('ErrorTooLong', tr('FieldMedium'), `${MAX_VALUE}`);
  }
  if (source.length > MAX_VALUE) {
    errors.source = tr('ErrorTooLong', tr('FieldSource'), `${MAX_VALUE}`);
  }
  if (draft.sources.length > MAX_SUGGESTIONS) {
    errors.sources = tr('TemplateTooManySuggestions', `${MAX_SUGGESTIONS}`);
  } else if (draft.sources.some(v => v.length > MAX_VALUE)) {
    errors.sources = tr('ErrorTooLong', tr('TemplateSuggestions'), `${MAX_VALUE}`);
  }
  const self = templates.find(t => t.key === key);
  if (!errors.medium && !(self && self.hidden)) {
    const other = sameValues(draft, key, templates);
    if (other) {
      errors.medium = tr('TemplateSameValues', other.label);
    }
  }
  return errors;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/TemplateFields.vue?vue&type=script&lang=ts



const TemplateFieldsvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
/* harmony default export */ var TemplateFieldsvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    modelValue: {
      type: Object,
      required: true
    },
    errors: {
      type: Object,
      required: true
    },
    /** a shipped template's own name ('' for an own template, which needs a name) */
    shippedLabel: {
      type: String,
      default: ''
    },
    idPrefix: {
      type: String,
      required: true
    },
    /** the values are being saved: what is typed now would be lost */
    busy: {
      type: Boolean,
      default: false
    }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      sourcesText: this.modelValue.sources.join(', ')
    };
  },
  computed: {
    fields() {
      return [{
        key: 'label',
        label: this.tr('TemplateName'),
        hint: '',
        placeholder: this.shippedLabel,
        required: !this.shippedLabel
      }, {
        key: 'source',
        label: this.tr('FieldSource'),
        hint: this.tr('TemplateSourceHint'),
        placeholder: '',
        required: false
      }, {
        key: 'medium',
        label: this.tr('FieldMedium'),
        hint: '',
        placeholder: '',
        required: true
      }, {
        key: 'sources',
        label: this.tr('TemplateSuggestions'),
        hint: this.tr('TemplateSuggestionsHint', `${MAX_SUGGESTIONS}`),
        placeholder: '',
        required: false
      }];
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(TemplateFieldsvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    onInput(key, event) {
      const {
        value
      } = event.target;
      if (key === 'sources') {
        this.sourcesText = value;
        this.$emit('update:modelValue', Object.assign(Object.assign({}, this.modelValue), {}, {
          sources: splitSources(value)
        }));
        return;
      }
      this.$emit('update:modelValue', Object.assign(Object.assign({}, this.modelValue), {}, {
        [key]: value
      }));
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateFields.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateFields.vue



TemplateFieldsvue_type_script_lang_ts.render = TemplateFieldsvue_type_template_id_09c14752_render

/* harmony default export */ var TemplateFields = (TemplateFieldsvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/TemplateForm.vue?vue&type=script&lang=ts



const TemplateFormvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
/* harmony default export */ var TemplateFormvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    TemplateFields: TemplateFields
  },
  props: {
    modelValue: {
      type: Object,
      required: true
    },
    errors: {
      type: Object,
      required: true
    },
    saveError: {
      type: String,
      default: ''
    },
    /** a shipped template's own name ('' for an own template, which needs a name) */
    shippedLabel: {
      type: String,
      default: ''
    },
    idPrefix: {
      type: String,
      required: true
    },
    /** the saved name of the template, for the delete question */
    name: {
      type: String,
      default: ''
    },
    isNew: {
      type: Boolean,
      default: false
    },
    deletable: {
      type: Boolean,
      default: false
    },
    busy: {
      type: Boolean,
      default: false
    },
    question: {
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue', 'save', 'cancel', 'ask-delete', 'answer'],
  computed: {
    questionText() {
      return this.question === 'delete' ? this.tr('TemplateDeleteConfirm', this.name) : this.tr('TemplateDiscard');
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(TemplateFormvue_type_script_lang_ts_PREFIX + key, ...args);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateForm.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateForm.vue



TemplateFormvue_type_script_lang_ts.render = TemplateFormvue_type_template_id_09991995_render

/* harmony default export */ var TemplateForm = (TemplateFormvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/TemplateEditor.vue?vue&type=script&lang=ts
const _excluded = ["label"];
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }








const TemplateEditorvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
const NEW = '#new';
const MAX_OWN = 12;
function emptyDraft() {
  return {
    label: '',
    source: '',
    medium: '',
    sources: []
  };
}
/** no answer within the time limit, or one without a sentence */
function isLost(e) {
  const text = plainText(e && e.message ? e.message : '').trim();
  return text === '' || /^no_answer\b/.test(text);
}
/** differs from the shipped set */
function isChanged(t) {
  return !t.builtIn || !!t.hidden || !!t.changed;
}
/* harmony default export */ var TemplateEditorvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    SidePanel: SidePanel,
    TemplateForm: TemplateForm
  },
  props: {
    open: {
      type: Boolean,
      required: true
    },
    idSite: {
      type: Number,
      required: true
    }
  },
  emits: ['update:open', 'changed'],
  data() {
    return {
      templates: [],
      loading: false,
      loadError: '',
      editing: '',
      draft: emptyDraft(),
      opened: '',
      errors: {},
      saveError: '',
      rowError: {
        key: '',
        text: ''
      },
      busy: false,
      seq: 0,
      question: '',
      closing: false,
      resetError: '',
      announcement: '',
      NEW,
      maxOwn: MAX_OWN
    };
  },
  computed: {
    ownCount() {
      return this.templates.filter(t => !t.builtIn).length;
    },
    /** one open form or question at a time: the other actions wait */
    locked() {
      return this.busy || this.editing !== '' || this.question !== '';
    },
    formQuestion() {
      return this.question === 'reset' ? '' : this.question;
    },
    /** not behind the loading line or a failed load */
    formInSight() {
      return !this.loading && this.loadError === '';
    },
    dirty() {
      return this.editing !== '' && this.formInSight && JSON.stringify(this.draft) !== this.opened;
    },
    /** something differs from the shipped set: only then is there anything to reset */
    anyChange() {
      return this.templates.some(isChanged);
    }
  },
  watch: {
    /** a corrected field loses its error; source and medium are checked together */
    draft(now, before) {
      const errors = Object.assign({}, this.errors);
      if (now.label !== before.label) {
        delete errors.label;
      }
      if (now.source !== before.source || now.medium !== before.medium) {
        delete errors.source;
        delete errors.medium;
      }
      if (now.sources.join() !== before.sources.join()) {
        delete errors.sources;
      }
      this.errors = errors;
    },
    open(isOpen) {
      if (isOpen) {
        this.load();
      } else if (!this.busy && this.formInSight) {
        // while a change is on its way its form stays: if it fails, it is there with its error;
        // so does one behind the loading line or a failed load, which nobody could see or leave
        this.leaveForm();
        this.rowError = {
          key: '',
          text: ''
        };
        this.resetError = '';
      }
    }
  },
  mounted() {
    if (this.open) {
      this.load();
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(TemplateEditorvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    /** the close button, the dimmed page, Escape with nothing open */
    close() {
      if (this.dirty && !this.busy) {
        this.closing = true;
        this.ask('discard');
        return;
      }
      this.$emit('update:open', false);
    },
    onEscape(event) {
      if (!this.formInSight || this.question === '' && this.editing === '') {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (this.busy) {
        return;
      }
      if (this.question !== '') {
        this.answer(false);
      } else if (this.dirty) {
        this.closing = false;
        this.ask('discard');
      } else {
        this.cancelEdit();
      }
    },
    load() {
      this.loading = true;
      this.loadError = '';
      this.seq += 1;
      const {
        seq
      } = this;
      within(fetchTemplates(this.idSite, true)).then(templates => {
        if (seq === this.seq) {
          this.templates = templates;
          this.loading = false;
          this.dropGoneForm();
        }
      }).catch(() => {
        if (seq === this.seq) {
          this.loadError = this.tr('LoadFailed');
          this.loading = false;
        }
      });
    },
    hint(t) {
      return t.source === '' ? this.tr('TemplateMediumOnly', t.medium) : [t.source, t.medium].join(' / ');
    },
    shippedLabel(t) {
      return this.tr(`Template_${t.key}`);
    },
    focus(selector) {
      this.$nextTick(() => {
        const el = document.querySelector(`.fwcmp-sidepanel ${selector}`);
        if (el) {
          el.focus();
        }
      });
    },
    startEdit(t) {
      this.openForm(t.key, {
        label: t.label,
        source: t.source,
        medium: t.medium,
        sources: [...t.sources]
      });
      this.focus(`#fwcmp-tpl-${t.key}-label`);
    },
    startNew() {
      this.openForm(NEW, emptyDraft());
      this.focus('#fwcmp-tpl-new-label');
    },
    openForm(key, draft) {
      this.editing = key;
      this.draft = draft;
      this.opened = JSON.stringify(draft);
      this.errors = {};
      this.saveError = '';
      this.rowError = {
        key: '',
        text: ''
      };
    },
    leaveForm() {
      this.editing = '';
      this.question = '';
      this.errors = {};
      this.saveError = '';
    },
    cancelEdit() {
      const was = this.editing;
      this.leaveForm();
      this.focus(was === NEW ? '.fwcmp-tpl__add' : `#fwcmp-tpl-${was}-edit`);
    },
    /** the question takes the place of the actions, the focus goes to the safe answer */
    ask(question) {
      this.resetError = '';
      this.question = question;
      this.focus('.fwcmp-confirm__no');
    },
    answer(yes) {
      const {
        question
      } = this;
      if (yes && question === 'delete') {
        this.remove();
        return;
      }
      this.question = '';
      if (yes && this.closing) {
        this.leaveForm();
        this.$emit('update:open', false);
      } else if (yes) {
        this.cancelEdit();
      } else if (question === 'reset') {
        this.focus('.fwcmp-tpl__reset');
      } else if (question === 'delete') {
        this.focus('.fwcmp-tpl__delete');
      } else {
        this.focus('.fwcmp-tpl__form input');
      }
    },
    /**
     * A change and its answer. When the answer is lost (a dropped connection), the list read again
     * tells whether the change arrived all the same; the editor stays busy until then, so nothing
     * else can happen in between.
     */
    change(call, arrived) {
      return within(call, PATIENCE_WRITING).catch(e => {
        if (!isLost(e)) {
          throw e;
        }
        return within(fetchTemplates(this.idSite, true)).then(templates => {
          if (!arrived(templates)) {
            throw e;
          }
          return templates;
        });
      });
    },
    /** the server's sentence, the general one when there was no answer */
    failed(e) {
      return isLost(e) ? this.tr('TemplateSaveFailed') : plainText(e.message).trim();
    },
    /** the template whose form is open is no longer there (deleted elsewhere or after all) */
    dropGoneForm() {
      if (this.editing !== '' && this.editing !== NEW && !this.templates.some(t => t.key === this.editing)) {
        this.leaveForm();
      }
    },
    applied(templates, message) {
      this.seq += 1;
      this.loading = false;
      this.loadError = '';
      this.templates = templates;
      this.announcement = message;
      this.$emit('changed', templates.filter(t => !t.hidden));
    },
    /** a disabled button takes no focus: free the buttons first */
    done(selector) {
      this.busy = false;
      this.focus(selector);
    },
    save() {
      const key = this.editing === NEW ? '' : this.editing;
      this.errors = checkTemplate(this.draft, key, this.templates, (k, ...a) => this.tr(k, ...a));
      if (Object.keys(this.errors).length) {
        const order = ['label', 'source', 'medium', 'sources'];
        const first = order.find(f => this.errors[f]);
        this.focus(`#fwcmp-tpl-${key || 'new'}-${first}`);
        return;
      }
      const {
        draft
      } = this;
      const known = this.templates.map(t => t.key);
      // the saved one when the answer is lost: the same values under this key, or a new key
      const edited = this.templates.find(t => t.key === key);
      const shipped = edited && edited.builtIn ? this.shippedLabel(edited) : '';
      const arrived = templates => templates.some(t => sameTemplate(t, draft, shipped) && (key ? t.key === key : !known.includes(t.key)));
      this.busy = true;
      this.saveError = '';
      const call = key ? updateTemplate(this.idSite, key, this.changes(key)) : addTemplate(this.idSite, draft);
      this.change(call, arrived).then(templates => {
        this.applied(templates, this.tr('TemplateSaved'));
        this.leaveForm();
        const added = templates.find(t => !known.includes(t.key));
        this.done(`#fwcmp-tpl-${key || (added ? added.key : '')}-edit`);
      }).catch(e => {
        this.saveError = this.failed(e);
        this.done('.fwcmp-tpl__form button[type="submit"]');
      });
    },
    /**
     * What to send for a template: its name only when it was changed, and the shipped name as ''.
     * So a shipped template keeps its translated name in every language.
     */
    changes(key) {
      const _this$draft = this.draft,
        {
          label
        } = _this$draft,
        values = _objectWithoutProperties(_this$draft, _excluded);
      const t = this.templates.find(x => x.key === key);
      if (t && t.label === label) {
        return values;
      }
      const shipped = !!t && !!t.builtIn && cleanValue(label) === this.shippedLabel(t);
      return Object.assign(Object.assign({}, values), {}, {
        label: shipped ? '' : label
      });
    },
    toggleHidden(t) {
      const button = `#fwcmp-tpl-${t.key}-hide`;
      this.rowError = {
        key: '',
        text: ''
      };
      const other = t.hidden ? sameValues(t, t.key, this.templates) : null;
      if (other) {
        this.rowError = {
          key: t.key,
          text: this.tr('TemplateSameValues', other.label)
        };
        return;
      }
      this.busy = true;
      const call = setTemplateHidden(this.idSite, t.key, !t.hidden);
      const arrived = templates => templates.some(x => x.key === t.key && x.hidden !== t.hidden);
      this.change(call, arrived).then(templates => {
        this.applied(templates, this.tr(t.hidden ? 'TemplateShown' : 'TemplateHiddenDone', t.label));
      }).catch(e => {
        this.rowError = {
          key: t.key,
          text: this.failed(e)
        };
      }).finally(() => {
        this.done(button);
      });
    },
    /** the own template whose form is open */
    remove() {
      const key = this.editing;
      const t = this.templates.find(x => x.key === key);
      this.busy = true;
      this.saveError = '';
      this.change(deleteTemplate(this.idSite, key), templates => !templates.some(x => x.key === key)).then(templates => {
        this.applied(templates, this.tr('TemplateDeleted', t ? t.label : key));
        this.leaveForm();
        this.done('.fwcmp-tpl__add');
      }).catch(e => {
        this.question = '';
        this.saveError = this.failed(e);
        this.done('.fwcmp-tpl__delete');
      });
    },
    reset() {
      this.busy = true;
      this.rowError = {
        key: '',
        text: ''
      };
      this.change(resetTemplates(this.idSite), templates => !templates.some(isChanged)).then(templates => {
        this.applied(templates, this.tr('TemplatesResetDone'));
        this.leaveForm();
        this.done('.fwcmp-tpl__add');
      }).catch(e => {
        this.question = '';
        this.resetError = this.failed(e);
        this.done('.fwcmp-tpl__reset');
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateEditor.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/TemplateEditor.vue



TemplateEditorvue_type_script_lang_ts.render = TemplateEditorvue_type_template_id_75fd91cc_render

/* harmony default export */ var TemplateEditor = (TemplateEditorvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/FeedbackBar.vue?vue&type=template&id=4bbf2228

const FeedbackBarvue_type_template_id_4bbf2228_hoisted_1 = ["title"];
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_2 = ["title"];
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_3 = ["title", "aria-label", "aria-pressed", "disabled", "onClick"];
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_4 = ["d"];
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_5 = ["title"];
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_6 = ["href", "title"];
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_7 = {
  viewBox: "0 0 24 24",
  width: "14",
  height: "14",
  "aria-hidden": "true",
  focusable: "false"
};
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  cx: "12",
  cy: "12",
  r: "9"
}, null, -1);
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_9 = ["d"];
const FeedbackBarvue_type_template_id_4bbf2228_hoisted_10 = {
  class: "fwcmp-feedback__word"
};
function FeedbackBarvue_type_template_id_4bbf2228_render(_ctx, _cache, $props, $setup, $data, $options) {
  return !_ctx.embedded && (_ctx.feedback.enabled || _ctx.feedback.supportUrl) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    ref: "row",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-feedback", {
      'is-voted': _ctx.vote !== ''
    }])
  }, [_ctx.feedback.enabled ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwcmp-feedback__question",
    ref: "question",
    title: _ctx.question
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.question), 9, FeedbackBarvue_type_template_id_4bbf2228_hoisted_1), _ctx.shortQuestion ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
    key: 0,
    class: "fwcmp-feedback__short",
    title: _ctx.question,
    "aria-hidden": "true"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shortQuestion), 9, FeedbackBarvue_type_template_id_4bbf2228_hoisted_2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.choices, choice => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: choice,
      type: "button",
      class: "fwcmp-feedback__thumb",
      title: _ctx.label(choice),
      "aria-label": _ctx.label(choice),
      "aria-pressed": _ctx.vote === choice ? 'true' : 'false',
      disabled: _ctx.vote !== '',
      onClick: $event => _ctx.send(choice, $event)
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", {
      viewBox: "0 0 24 24",
      width: "14",
      height: "14",
      "aria-hidden": "true",
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-feedback__icon--${choice}`)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
      d: _ctx.thumbPath
    }, null, 8, FeedbackBarvue_type_template_id_4bbf2228_hoisted_4)], 2))], 8, FeedbackBarvue_type_template_id_4bbf2228_hoisted_3);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    ref: "thanks",
    class: "fwcmp-feedback__thanks",
    role: "status",
    title: _ctx.thanks || undefined
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.thanks), 9, FeedbackBarvue_type_template_id_4bbf2228_hoisted_5)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.feedback.supportUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 1,
    ref: "support",
    class: "fwcmp-feedback__support",
    href: _ctx.feedback.supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('SupportTitle')
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", FeedbackBarvue_type_template_id_4bbf2228_hoisted_7, [FeedbackBarvue_type_template_id_4bbf2228_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("path", {
    d: _ctx.helpPath
  }, null, 8, FeedbackBarvue_type_template_id_4bbf2228_hoisted_9)])), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", FeedbackBarvue_type_template_id_4bbf2228_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Support')), 1)], 8, FeedbackBarvue_type_template_id_4bbf2228_hoisted_6)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/FeedbackBar.vue?vue&type=template&id=4bbf2228

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/FeedbackBar.vue?vue&type=script&lang=ts


const PLUGIN = 'FeinwerkCampaignManager';
/** a thumb outline (24 x 24); the down thumb is the same, rotated */
const THUMB_PATH = 'M3 10h4v10H3zM7 10l4-7c1.3 0 2.2 1.1 2 2.4L12.4 9H19a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7';
/** a question with less room than this and cut is only a scrap: the short one shows instead */
const ROOM = 160;
/** localStorage: this browser's vote per question and plugin version (a convenience only) */
function storageKey(topic) {
  return `${PLUGIN}.feedback.${topic}`;
}
function storedVote(topic, version) {
  try {
    const stored = JSON.parse(window.localStorage.getItem(storageKey(topic)) || '{}');
    return stored.version === version && (stored.vote === 'up' || stored.vote === 'down') ? stored.vote : '';
  } catch (e) {
    return '';
  }
}
/* harmony default export */ var FeedbackBarvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    /** the store "topic": one of the plugin's PluginFeedback::TOPICS */
    topic: {
      type: String,
      required: true
    },
    /** the question, already translated */
    question: {
      type: String,
      required: true
    },
    /** asks the same in 12 to 14 characters; only for a row that can stand in a narrow widget */
    shortQuestion: {
      type: String,
      default: ''
    },
    feedback: {
      type: Object,
      default: () => ({
        enabled: false,
        supportUrl: '',
        version: ''
      })
    }
  },
  data() {
    return {
      vote: storedVote(this.topic, this.feedback.version),
      resized: null
    };
  },
  computed: {
    /**
     * a widget on an embedded dashboard: the server leaves the row out of a single embedded widget,
     * but a dashboard's widgets are loaded by a request that does not tell; no row in embeds
     */
    embedded() {
      return external_CoreHome_["MatomoUrl"].urlParsed.value.module === 'Widgetize';
    },
    choices() {
      return ['up', 'down'];
    },
    thumbPath() {
      return THUMB_PATH;
    },
    helpPath() {
      return 'M9.6 9.3a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01';
    },
    thanks() {
      if (this.vote === '') {
        return '';
      }
      return this.vote === 'up' ? this.tr('FeedbackThanks') : this.tr('FeedbackThanksDown');
    }
  },
  watch: {
    vote: {
      handler: 'fit',
      flush: 'post'
    }
  },
  mounted() {
    this.fit();
    const row = this.$refs.row;
    if (row && typeof window.ResizeObserver === 'function') {
      // a hidden row has no width: it is measured when it appears
      this.resized = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["markRaw"])(new window.ResizeObserver(() => this.fit()));
      this.resized.observe(row);
    }
  },
  beforeUnmount() {
    if (this.resized) {
      this.resized.disconnect();
    }
  },
  methods: {
    /**
     * is-narrow on a row that leaves the question only a scrap, or cuts the thanks: that has no
     * short form, and after a thumb down its end points to the support. Measured without the class.
     */
    fit() {
      const row = this.$refs.row;
      if (!row) {
        return;
      }
      row.classList.remove('is-narrow');
      const text = this.vote ? this.$refs.thanks : this.$refs.question;
      const scrap = !!text && (this.vote !== '' || !!this.shortQuestion && text.clientWidth < ROOM);
      if (text && scrap && text.scrollWidth > text.clientWidth + 1) {
        row.classList.add('is-narrow');
      }
    },
    tr(key) {
      return Object(external_CoreHome_["translate"])(`${PLUGIN}_${key}`);
    },
    label(choice) {
      return choice === 'up' ? this.tr('FeedbackYes') : this.tr('FeedbackNo');
    },
    send(vote, event) {
      this.vote = vote;
      // the thumb goes: whoever voted by keyboard (no mouse click counted) or with a screen reader
      // (no pointer named) goes on at the support link, not at the top of the page
      const support = this.$refs.support;
      if (support && (event.detail === 0 || event.pointerType === '')) {
        support.focus({
          preventScroll: true
        });
      }
      try {
        const stored = {
          version: this.feedback.version,
          vote
        };
        window.localStorage.setItem(storageKey(this.topic), JSON.stringify(stored));
      } catch (e) {
        // private mode or blocked storage: the thanks is shown anyway
      }
      // Best effort: the vote is a hint for Feinwerk, a failed request needs no error message.
      external_CoreHome_["AjaxHelper"].post({
        method: `${PLUGIN}.sendFeedback`,
        idSite: this.idSite
      }, {
        topic: this.topic,
        vote
      }, {
        createErrorNotification: false
      }).catch(() => undefined);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/FeedbackBar.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/FeedbackBar.vue



FeedbackBarvue_type_script_lang_ts.render = FeedbackBarvue_type_template_id_4bbf2228_render

/* harmony default export */ var FeedbackBar = (FeedbackBarvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PromoLine.vue?vue&type=template&id=1fe930ea

const PromoLinevue_type_template_id_1fe930ea_hoisted_1 = ["data-fwpromo-id", "data-fwpromo-days", "data-fwpromo-demo"];
const PromoLinevue_type_template_id_1fe930ea_hoisted_2 = ["title"];
const PromoLinevue_type_template_id_1fe930ea_hoisted_3 = {
  class: "fwpromo-line__trial-price"
};
const PromoLinevue_type_template_id_1fe930ea_hoisted_4 = ["href", "target", "rel", "title"];
const PromoLinevue_type_template_id_1fe930ea_hoisted_5 = {
  class: "fwpromo-line__link-full"
};
const PromoLinevue_type_template_id_1fe930ea_hoisted_6 = {
  class: "fwpromo-line__link-short"
};
const PromoLinevue_type_template_id_1fe930ea_hoisted_7 = ["title", "aria-label"];
const PromoLinevue_type_template_id_1fe930ea_hoisted_8 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "×", -1);
const PromoLinevue_type_template_id_1fe930ea_hoisted_9 = [PromoLinevue_type_template_id_1fe930ea_hoisted_8];
function PromoLinevue_type_template_id_1fe930ea_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_FeinwerkLogo = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeinwerkLogo");
  return _ctx.promo ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    class: "fwpromo-line",
    "data-fwpromo-id": _ctx.promo.id,
    "data-fwpromo-placement": "line",
    "data-fwpromo-days": _ctx.promo.dismissDays,
    "data-fwpromo-demo": _ctx.promo.demo ? '1' : undefined
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_FeinwerkLogo), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwpromo-line__text",
    title: _ctx.title
  }, [_ctx.trial && _ctx.forAdmin ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(`${_ctx.promo.text} `), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.trial ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("b", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trial), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("small", PromoLinevue_type_template_id_1fe930ea_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trialPrice), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.forAdmin ? '.' : '. '), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !(_ctx.trial && _ctx.forAdmin) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.promo.text), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, PromoLinevue_type_template_id_1fe930ea_hoisted_2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    class: "fwpromo-line__link",
    href: _ctx.promo.url,
    target: _ctx.promo.external === false ? undefined : '_blank',
    rel: _ctx.promo.external === false ? undefined : 'noopener',
    title: _ctx.linkTitle || undefined
  }, [_ctx.promo.linkShort ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PromoLinevue_type_template_id_1fe930ea_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.promo.link), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PromoLinevue_type_template_id_1fe930ea_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.promo.linkShort), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.promo.link), 1)], 64))], 8, PromoLinevue_type_template_id_1fe930ea_hoisted_4), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwpromo-line__dismiss fwpromo-dismiss",
    title: _ctx.dismissLabel,
    "aria-label": _ctx.dismissLabel
  }, PromoLinevue_type_template_id_1fe930ea_hoisted_9, 8, PromoLinevue_type_template_id_1fe930ea_hoisted_7)], 8, PromoLinevue_type_template_id_1fe930ea_hoisted_1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PromoLine.vue?vue&type=template&id=1fe930ea

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/FeinwerkLogo.vue?vue&type=template&id=5d282292

const FeinwerkLogovue_type_template_id_5d282292_hoisted_1 = {
  class: "fwlogo",
  "aria-hidden": "true"
};
const FeinwerkLogovue_type_template_id_5d282292_hoisted_2 = {
  class: "fwlogo__mark",
  viewBox: "0 0 48 48",
  width: "18",
  height: "18",
  focusable: "false"
};
const FeinwerkLogovue_type_template_id_5d282292_hoisted_3 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("circle", {
  class: "fwlogo__core",
  cx: "24",
  cy: "24",
  r: "5.4"
}, null, -1);
const FeinwerkLogovue_type_template_id_5d282292_hoisted_4 = ["opacity"];
const FeinwerkLogovue_type_template_id_5d282292_hoisted_5 = ["cx", "cy", "r"];
const FeinwerkLogovue_type_template_id_5d282292_hoisted_6 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwlogo__word"
}, [/*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("feinwerk"), /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwlogo__sub"
}, " plugins")], -1);
function FeinwerkLogovue_type_template_id_5d282292_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", FeinwerkLogovue_type_template_id_5d282292_hoisted_1, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("svg", FeinwerkLogovue_type_template_id_5d282292_hoisted_2, [FeinwerkLogovue_type_template_id_5d282292_hoisted_3, (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.LOGO_RINGS, ring => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("g", {
      key: ring.opacity,
      class: "fwlogo__dots",
      opacity: ring.opacity
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(ring.dots, ([cx, cy], n) => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("circle", {
        key: n,
        cx: cx,
        cy: cy,
        r: ring.r
      }, null, 8, FeinwerkLogovue_type_template_id_5d282292_hoisted_5);
    }), 128))], 8, FeinwerkLogovue_type_template_id_5d282292_hoisted_4);
  }), 128))])), FeinwerkLogovue_type_template_id_5d282292_hoisted_6]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/FeinwerkLogo.vue?vue&type=template&id=5d282292

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/FeinwerkLogo.vue?vue&type=script&lang=ts

/** the dots of the store's feinwerk-plugins-mark.svg, as in the kit's _feinwerkLogo.twig */
const LOGO_RINGS = [{
  opacity: '0.9',
  r: '2.9',
  dots: [[16, 24], [32, 24], [24, 16], [24, 32]]
}, {
  opacity: '0.55',
  r: '2.5',
  dots: [[16, 16], [32, 16], [16, 32], [32, 32]]
}, {
  opacity: '0.35',
  r: '2.1',
  dots: [[8, 24], [40, 24], [24, 8], [24, 40]]
}];
/* harmony default export */ var FeinwerkLogovue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  data() {
    return {
      LOGO_RINGS
    };
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/FeinwerkLogo.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/FeinwerkLogo.vue



FeinwerkLogovue_type_script_lang_ts.render = FeinwerkLogovue_type_template_id_5d282292_render

/* harmony default export */ var FeinwerkLogo = (FeinwerkLogovue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PromoLine.vue?vue&type=script&lang=ts



/* harmony default export */ var PromoLinevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    FeinwerkLogo: FeinwerkLogo
  },
  props: {
    promo: {
      type: Object,
      default: null
    },
    dismissLabel: {
      type: String,
      required: true
    }
  },
  computed: {
    /** a link to the store: this reader cannot start the trial */
    forAdmin() {
      return !!this.promo && this.promo.external !== false;
    },
    /** the whole line, in the same order */
    title() {
      const text = this.promo ? this.promo.text : '';
      if (!this.trial) {
        return text;
      }
      const trial = `${this.trial}${this.trialPrice}.`;
      return this.forAdmin ? `${text} ${trial}` : `${trial} ${text}`;
    },
    /** the free trial without its full stop: the price follows, then the tip's own sentence */
    trial() {
      if (!this.promo || !this.promo.trialDays) {
        return '';
      }
      const key = this.forAdmin ? 'PremiumTrialAdmin' : 'PremiumTrial';
      return Object(external_CoreHome_["translate"])(`FeinwerkCampaignManager_${key}`, this.promo.trialDays).replace(/\.+$/, '');
    },
    trialPrice() {
      return this.promo && this.promo.price ? ` (${this.promo.price})` : '';
    },
    /** the admin note; with a short form the full link text first (kit _promo.twig, v6) */
    linkTitle() {
      if (!this.promo) {
        return '';
      }
      const note = this.promo.note || '';
      if (!this.promo.linkShort) {
        return note;
      }
      return note ? `${this.promo.link}. ${note}` : this.promo.link;
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PromoLine.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PromoLine.vue



PromoLinevue_type_script_lang_ts.render = PromoLinevue_type_template_id_1fe930ea_render

/* harmony default export */ var PromoLine = (PromoLinevue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/shortDay.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * a website day (YYYY-MM-DD) as day and month in the page's language: "12.11.", "11/12"; with the
 * year when it is not this year ("15.1.2027"), so a future start never reads like a past one
 */
function shortDay(day) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!m) {
    return day;
  }
  const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  const otherYear = date.getFullYear() !== new Date().getFullYear();
  return date.toLocaleDateString(document.documentElement.lang || undefined, otherYear ? {
    day: 'numeric',
    month: 'numeric',
    year: 'numeric'
  } : {
    day: 'numeric',
    month: 'numeric'
  });
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/LinkBuilder.vue?vue&type=script&lang=ts

















/** values of a workspace list offered under a value that is not in it */
const LIST_SHOWN = 30;
const LinkBuildervue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
const CATEGORY = 'FeinwerkCampaignManager_Campaigns';
const LinkBuildervue_type_script_lang_ts_FIELD_LABELS = {
  campaign: 'FieldCampaign',
  source: 'FieldSource',
  medium: 'FieldMedium',
  keyword: 'FieldKeyword',
  content: 'FieldContent',
  campaignId: 'FieldCampaignId',
  group: 'FieldGroup',
  placement: 'FieldPlacement'
};
function emptyForm(parameterSet) {
  return {
    targetUrl: '',
    campaign: '',
    source: '',
    medium: '',
    keyword: '',
    content: '',
    campaignId: '',
    group: '',
    placement: '',
    parameterSet,
    startDate: '',
    endDate: '',
    note: ''
  };
}
function formOf(link) {
  return Object.assign(Object.assign({}, link.values), {}, {
    targetUrl: link.targetUrl,
    parameterSet: link.parameterSet,
    startDate: link.startDate || '',
    endDate: link.endDate || '',
    note: link.note || ''
  });
}
function idLinkInHash() {
  const value = Number(external_CoreHome_["MatomoUrl"].hashParsed.value.idLink || 0);
  return Number.isInteger(value) && value > 0 ? value : 0;
}
/** how long the tiles wait for the connection status before the website's own ones show */
const STATUS_PATIENCE = 3000;
/** the value an ad network's tile gives this field, undefined when it gives none */
function networkValue(t, field) {
  if (field === 'content') {
    return t.content;
  }
  return field === 'keyword' ? t.term : undefined;
}
/* harmony default export */ var LinkBuildervue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    canWrite: {
      type: Boolean,
      default: false
    },
    /** admin access to the website: may change the builder's templates */
    canAdmin: {
      type: Boolean,
      default: false
    },
    siteUrl: {
      type: String,
      default: ''
    },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: {
      type: Object,
      default: null
    },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: {
      type: Object,
      default: null
    }
  },
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    FeedbackBar: FeedbackBar,
    PlatformCampaignPicker: PlatformCampaignPicker,
    PlatformLinkResult: PlatformLinkResult,
    PlatformLinkType: PlatformLinkType,
    PromoLine: PromoLine,
    SegmentedSwitch: SegmentedSwitch,
    SidePanel: SidePanel,
    PlatformBenefits: PlatformBenefits,
    TemplateEditor: TemplateEditor
  },
  data() {
    return {
      loading: true,
      loadError: '',
      missingLink: false,
      platform: null,
      platformLink: null,
      benefitsOpen: false,
      templatesOpen: false,
      chosenTile: '',
      tileWrote: {},
      adsOpen: false,
      platformKnown: false,
      platformTimer: 0,
      ready: false,
      parameterSets: {
        sets: [],
        defaultSet: 'utm',
        fields: FIELDS,
        mcrOnlyFields: [],
        mcrActive: false,
        lowercaseValues: true
      },
      templates: [],
      suggestions: {},
      planned: [],
      counted: [],
      form: emptyForm('utm'),
      savedForm: '',
      editing: 0,
      editingLabel: '',
      editingStatus: '',
      editingUrl: '',
      editingPlatform: null,
      shortCopied: false,
      editingGenerated: false,
      wentLive: false,
      fromLive: '',
      markingLive: false,
      confirmLiveAt: '',
      sentHint: false,
      editingLiveSince: '',
      editingLiveReason: '',
      result: null,
      previewError: false,
      abort: null,
      timer: null,
      moreOpen: false,
      saving: false,
      saved: '',
      saveError: '',
      copied: false,
      copyFailed: false
    };
  },
  created() {
    this.load();
    // makes no outbound call while not connected; a failed read leaves the builder as it is
    fetchConnectionStatus().then(status => {
      this.platform = status;
    }).catch(() => {
      this.platform = null;
    }).finally(() => {
      this.platformKnown = true;
    });
    // a slow answer does not hold the tiles back for long
    this.platformTimer = window.setTimeout(() => {
      this.platformKnown = true;
    }, STATUS_PATIENCE);
  },
  beforeUnmount() {
    window.clearTimeout(this.platformTimer);
    if (this.timer) {
      window.clearTimeout(this.timer);
    }
    if (this.abort) {
      this.abort.abort();
    }
    if (this.platformLink) {
      this.platformLink.dispose();
    }
  },
  watch: {
    /** values of an ad network (also restored ones) show the ad network tiles */
    activeTemplate(t) {
      if (t && t.kind === 'network') {
        this.adsOpen = true;
      }
    },
    /** a fresh store each time, so nothing of an earlier link stays (as the panel's v-if did) */
    platformActive(active) {
      if (this.platformLink) {
        this.platformLink.dispose();
      }
      this.platformLink = active ? createPlatformLink({
        idSite: this.idSite,
        form: () => this.form,
        features: () => this.platform ? this.platform.features : {
          shortLinks: false,
          qrCodes: false
        },
        channelKey: () => this.activeTemplate ? this.activeTemplate.key : '',
        setField: this.setField,
        blocked: () => this.blockedText,
        foreignTarget: () => !!this.result && this.result.warnings.some(m => m.field === 'targetUrl' && m.code === 'host_not_in_site')
      }) : null;
    },
    form: {
      deep: true,
      handler() {
        this.saved = '';
        this.saveError = '';
        this.copied = false;
        this.copyFailed = false;
        this.schedulePreview();
      }
    }
  },
  computed: {
    /** this Matomo is connected and a new link can be made there */
    platformActive() {
      return this.ready && !!this.platform && this.platform.connected && this.canWrite && !this.editing;
    },
    /** the workspace has this website: campaign, link type and link come from there */
    fromWorkspace() {
      return !!this.platformLink && this.platformLink.ready;
    },
    sourceAndMedium() {
      return ['source', 'medium'];
    },
    creating() {
      return !!this.platformLink && this.platformLink.creating;
    },
    /** the link exists: its note and days change in the saved link, no longer here */
    createdHere() {
      return !!this.platformLink && !!this.platformLink.created;
    },
    /** why the fields do not allow a link in the workspace yet ('' when they do) */
    blockedText() {
      if (this.datesWrong) {
        return this.tr('EndBeforeStart');
      }
      return this.hasError('targetUrl') ? this.tr('PlatformLinkMissingFix') : '';
    },
    /** not connected: the link types shown locked */
    lockedTypes() {
      return ['link', 'short', 'qr'].map(t => ({
        value: t,
        label: this.tr(`PlatformLinkType_${t}`),
        disabled: t !== 'link',
        title: t !== 'link' ? this.tr('PlatformNeedsConnection') : undefined
      }));
    },
    /** connected but not usable now: the admin page's sentence for the reason */
    platformReasonText() {
      const key = this.platform ? REASON_TEXT[this.platform.reason] : '';
      return this.tr(key || 'PlatformUnavailableHere');
    },
    targetPlaceholder() {
      return this.siteUrl ? `${this.siteUrl.replace(/\/+$/, '')}/` : '';
    },
    moreFields() {
      const fields = ['keyword', 'content'];
      if (this.fromWorkspace) {
        // the link ID is the platform's, a group it does not know
        return this.parameterSets.mcrActive ? [...fields, 'placement'] : fields;
      }
      if (this.parameterSets.mcrActive) {
        fields.push('campaignId', 'group', 'placement');
      }
      return fields;
    },
    /** the channel whose values the form carries, so the tile follows the fields */
    /** the tile the values belong to: the one clicked while they still fit, else a matching one */
    activeTemplate() {
      const medium = this.form.medium.trim().toLowerCase();
      const source = this.form.source.trim().toLowerCase();
      if (medium === '') {
        return null;
      }
      const tiles = this.shownTiles;
      const fits = t => t.medium.toLowerCase() === medium;
      const chosen = tiles.find(t => t.key === this.chosenTile);
      if (chosen && fits(chosen) && (chosen.source === '' || chosen.source.toLowerCase() === source)) {
        return chosen;
      }
      const exact = tiles.find(t => fits(t) && t.source.toLowerCase() === source);
      return exact || tiles.find(t => fits(t) && t.source === '') || null;
    },
    /** step 2's tiles: the workspace's channels and ad networks while it has this website */
    shownTiles() {
      return this.fromWorkspace && this.platformLink ? this.platformLink.tiles : this.templates;
    },
    mainTiles() {
      return this.shownTiles.filter(t => t.kind !== 'network');
    },
    adTiles() {
      return this.shownTiles.filter(t => t.kind === 'network');
    },
    /** folded, the line names the chosen ad platform: no tile in sight shows it */
    adsLabel() {
      const text = this.tr('TilesAds', `${this.adTiles.length}`);
      const chosen = this.activeTemplate;
      return !this.adsOpen && chosen && chosen.kind === 'network' ? this.tr('LabelValue', text, chosen.label) : text;
    },
    /** until the connection status is known, and while the workspace is asked for its channels */
    tilesLoading() {
      if (!this.platformKnown) {
        // only who may create links there, and for a new link, gets the workspace's tiles
        return this.canWrite && !this.editing;
      }
      return this.platformActive && !!this.platformLink && this.platformLink.loading && !this.platformLink.ready;
    },
    /** warnings without a place of their own (not_read of hidden fields) */
    otherWarnings() {
      const shown = ['targetUrl', 'campaign', 'source', 'medium', ...this.moreFields];
      return (this.result ? this.result.warnings : []).filter(m => !shown.includes(m.field) && !this.isMcrNotice(m));
    },
    dirty() {
      return JSON.stringify(this.form) !== this.savedForm;
    },
    /** the API refuses it too; checked here so the person sees it at the field */
    datesWrong() {
      return this.form.startDate !== '' && this.form.endDate !== '' && this.form.endDate < this.form.startDate;
    },
    /** why the values are locked; behind a short link the target can change in the app */
    lockText() {
      if (this.wentLive) {
        return this.tr('LinkWentLive');
      }
      const short = this.editingPlatform && this.editingPlatform.shortUrl;
      return this.tr(short ? 'LinkIsLivePlatform' : 'LinkIsLive');
    },
    /** a live or ended link: target and values stay, note and dates change */
    locked() {
      return this.editing > 0 && this.editingStatus !== '' && this.editingStatus !== 'draft';
    },
    /** the link as it is: the saved one while locked, else the preview */
    shownUrl() {
      if (this.locked) {
        return this.editingUrl;
      }
      return this.result && this.result.url ? this.result.url : '';
    },
    /** a channel people print links for: flyers and posters, or an event */
    forPrint() {
      return !!this.activeTemplate && ['print', 'event'].includes(this.activeTemplate.key);
    },
    /** the campaign suggestions in two rows, at most six together: campaigns with details first */
    campaignChips() {
      const all = this.matching('campaign', this.suggestions.campaign || []);
      const planned = all.filter(v => this.planned.includes(v)).slice(0, 4);
      const used = all.filter(v => !this.planned.includes(v)).slice(0, 6 - planned.length);
      return [{
        label: this.tr('YourCampaigns'),
        values: planned
      }, {
        label: this.tr('AlreadyUsed'),
        values: used
      }].filter(row => row.values.length > 0);
    },
    /** "since 12.11., first visit counted" for a live or ended link */
    liveSinceText() {
      if (!this.locked || !this.editingLiveSince || !this.editingLiveReason) {
        return '';
      }
      return this.tr('LiveSince', shortDay(this.editingLiveSince), this.tr(`LiveReason_${this.editingLiveReason}`));
    },
    /** the saved values of a locked link, as label and value lines */
    liveLines() {
      if (!this.savedForm) {
        return [];
      }
      const saved = JSON.parse(this.savedForm);
      const lines = [{
        label: this.tr('FieldTargetUrl'),
        value: saved.targetUrl
      }, {
        label: this.tr('SourceMedium'),
        value: [saved.source, saved.medium].filter(v => v).join(' / ')
      }, {
        label: this.tr('FieldCampaign'),
        value: saved.campaign
      }];
      this.moreFields.forEach(field => {
        if (saved[field]) {
          lines.push({
            label: this.label(field),
            value: saved[field]
          });
        }
      });
      lines.push({
        label: this.tr('ParameterSet'),
        value: this.setLabel(saved.parameterSet)
      });
      return lines.filter(l => l.value !== '');
    },
    /** target, parameter set or a value differs from the saved link */
    valuesChanged() {
      if (!this.savedForm) {
        return false;
      }
      const saved = JSON.parse(this.savedForm);
      const keys = ['targetUrl', 'parameterSet', ...FIELDS];
      return keys.some(k => saved[k] !== this.form[k]);
    },
    canSave() {
      if (this.locked) {
        return !this.saving && this.dirty && !this.valuesChanged && !this.datesWrong;
      }
      return !!this.result && this.result.valid && !this.saving && !this.sameLink && !this.previewError && this.dirty && !this.datesWrong;
    },
    sameLink() {
      if (!this.result || !this.result.existingIdLink) {
        return 0;
      }
      return this.result.existingIdLink === this.editing ? 0 : this.result.existingIdLink;
    },
    statusText() {
      if (!this.result) {
        return '';
      }
      return this.result.valid ? this.tr('LinkReady') : this.tr('LinkHasErrors');
    },
    copyLabel() {
      return this.copied ? this.tr('Copied') : this.tr('CopyLinkShort');
    }
  },
  methods: {
    shortPill(url) {
      return url.replace(/^https?:\/\//i, '');
    },
    copyShort(url) {
      copyText(url).then(() => {
        this.shortCopied = true;
        window.setTimeout(() => {
          this.shortCopied = false;
        }, 2000);
      }).catch(() => undefined);
    },
    canReconnect: canReconnect,
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(LinkBuildervue_type_script_lang_ts_PREFIX + key, ...args);
    },
    label(field) {
      return this.tr(LinkBuildervue_type_script_lang_ts_FIELD_LABELS[field]);
    },
    setLabel(key) {
      if (key === 'own') {
        return this.tr('ParameterSetOwn');
      }
      return this.tr('ParameterSetNamed', key);
    },
    templateHint(t) {
      return [t.source, t.medium].filter(v => v !== '').join(' / ');
    },
    /** a value from the workspace: the chosen campaign's */
    setField(field, value) {
      if (field === 'campaign') {
        this.form.campaign = value;
      }
    },
    /** the workspace's list for this field when its value is not in it */
    notInList(field) {
      return this.fromWorkspace && this.platformLink ? this.platformLink.notInList(field) : null;
    },
    /** the list's values, what contains the typed text first */
    listValues(field) {
      const list = this.notInList(field);
      const typed = this.form[field].trim().toLowerCase();
      const values = (list ? list.values : []).map(v => v.value);
      const near = values.filter(v => v.toLowerCase().includes(typed) || typed.includes(v.toLowerCase()));
      return near.concat(values.filter(v => !near.includes(v))).slice(0, LIST_SHOWN);
    },
    /** how many values of the list are not shown */
    listRest(field) {
      const list = this.notInList(field);
      return list ? Math.max(0, list.values.length - LIST_SHOWN) : 0;
    },
    load() {
      this.loading = true;
      this.loadError = '';
      this.missingLink = false;
      const idLink = idLinkInHash();
      Promise.all([fetchParameterSets(this.idSite), fetchTemplates(this.idSite),
      // suggestions are a help: without them the form still works
      Promise.all(['campaign', 'source', 'medium'].map(field => fetchSuggestions(this.idSite, field).catch(() => []))),
      // a link that is not there (another website, an old bookmark) is no reason to fail
      idLink ? fetchLink(this.idSite, idLink) : Promise.resolve(null)]).then(([sets, templates, suggestions, link]) => {
        this.parameterSets = sets;
        this.templates = templates;
        this.planned = suggestions[0].filter(s => s.source === 'campaign').map(s => s.value);
        this.counted = suggestions[0].filter(s => s.source === 'report').map(s => s.value);
        this.suggestions = {
          campaign: suggestions[0].map(s => s.value),
          source: suggestions[1].map(s => s.value),
          medium: suggestions[2].map(s => s.value)
        };
        if (link) {
          this.edit(link);
          this.moreOpen = true;
        } else {
          this.missingLink = idLink > 0;
          this.form = emptyForm(sets.defaultSet);
          // "New link" of a campaign in the overview
          const {
            campaign
          } = external_CoreHome_["MatomoUrl"].hashParsed.value;
          if (typeof campaign === 'string') {
            this.form.campaign = campaign;
          }
          this.savedForm = '';
        }
        this.ready = true;
      }).catch(e => {
        this.loadError = e && e.message ? plainText(e.message) : this.tr('LoadFailed');
      }).finally(() => {
        this.loading = false;
      });
    },
    edit(link) {
      this.editing = link.idLink;
      this.fromLive = '';
      this.editingStatus = link.status || 'draft';
      this.editingUrl = link.url;
      this.editingPlatform = link.platform || null;
      this.editingLiveSince = link.liveSince || '';
      this.editingLiveReason = link.liveReason || '';
      this.confirmLiveAt = '';
      this.sentHint = false;
      this.editingGenerated = link.campaignIdGenerated;
      const sourceMedium = [link.values.source, link.values.medium].filter(v => v !== '');
      this.editingLabel = sourceMedium.length ? `${link.values.campaign} (${sourceMedium.join(' / ')})` : link.values.campaign;
      this.forgetTile();
      this.form = formOf(link);
      this.savedForm = JSON.stringify(this.form);
    },
    /** another link in the form: no tile wrote its values */
    forgetTile() {
      this.chosenTile = '';
      this.tileWrote = {};
    },
    startNew() {
      // the browser's own dialog: accessible, and Matomo 5.0 has no confirm component to reuse
      // eslint-disable-next-line no-alert
      if (this.editing && this.dirty && !window.confirm(this.tr('DiscardChanges'))) {
        return;
      }
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: CATEGORY,
        idLink: null,
        campaign: null
      }));
      this.missingLink = false;
      this.editing = 0;
      this.editingLabel = '';
      this.editingStatus = '';
      this.editingUrl = '';
      this.editingPlatform = null;
      this.wentLive = false;
      this.fromLive = '';
      this.forgetTile();
      this.form = emptyForm(this.parameterSets.defaultSet);
      this.savedForm = '';
      this.result = null;
      if (this.platformLink) {
        this.platformLink.restart();
      }
      // the button that started it is gone
      this.$nextTick(() => {
        const target = document.getElementById('fwcmp-targetUrl');
        if (target) {
          target.focus();
        }
      });
    },
    applyTemplate(t) {
      const before = this.activeTemplate;
      ['content', 'keyword'].forEach(field => {
        const wrote = this.tileWrote[field];
        const left = before && before.kind === 'network' ? networkValue(before, field) : undefined;
        // what the last ad network wrote goes with it, and what stood there before comes back;
        // without that memory (restored values) the value of the matching network goes
        if (wrote && this.form[field] === wrote.value) {
          this.form[field] = wrote.before;
        } else if (!wrote && left !== undefined && this.form[field] === left) {
          this.form[field] = '';
        }
        delete this.tileWrote[field];
        const value = networkValue(t, field);
        if (value !== undefined) {
          this.tileWrote[field] = {
            value,
            before: this.form[field]
          };
          this.form[field] = value;
          // the values the network sets stay in sight
          this.moreOpen = true;
        }
      });
      this.chosenTile = t.key;
      this.form.medium = t.medium;
      this.form.source = t.source;
      window.setTimeout(() => {
        const next = document.getElementById(t.source === '' ? 'fwcmp-source' : 'fwcmp-campaign');
        if (next) {
          next.focus();
        }
      }, 0);
    },
    /** values worth one click: the channel's sources first, then what the website uses */
    chips(field) {
      const sources = field === 'source' && this.activeTemplate ? this.activeTemplate.sources : [];
      // a channel shows every source it suggests, at most twelve
      return this.matching(field, sources.concat(this.suggestions[field] || [])).slice(0, Math.max(6, sources.length));
    },
    /** the values that hold what is typed, each once, without the typed one */
    matching(field, values) {
      const typed = this.form[field].trim().toLowerCase();
      return values.filter((v, i) => values.indexOf(v) === i && v.toLowerCase() !== typed && (typed === '' || v.toLowerCase().includes(typed)));
    },
    isMcrNotice(m) {
      return m.code === 'not_read' && m.details.needs === 'MarketingCampaignsReporting';
    },
    hasError(field) {
      // connected, the campaign field is the workspace's: the local checks say nothing there
      if (field === 'campaign' && this.fromWorkspace) {
        return false;
      }
      return !!this.result && this.result.errors.some(m => m.field === field);
    },
    messagesFor(field) {
      if (!this.result || field === 'campaign' && this.fromWorkspace) {
        return [];
      }
      // before a value is typed, "required" would only scold
      const typed = field === 'targetUrl' ? this.form.targetUrl : this.form[field];
      const out = [];
      this.result.errors.forEach(m => {
        if (m.field === field && !(m.code === 'required' && !typed)) {
          out.push({
            code: m.code,
            kind: 'error',
            message: m.message,
            known: ''
          });
        }
      });
      this.result.warnings.forEach(m => {
        // no hyphen hint where the workspace's naming convention decides the spelling, nor for the
        // campaign the overview handed over: changing it would split a running campaign
        const keepSpelling = m.code === 'not_clean' && (this.fromWorkspace || this.handedOver(m.field, `${m.details.value || ''}`));
        if (m.field === field && !this.isMcrNotice(m) && !keepSpelling) {
          // the value the fix button sets: a known spelling, or the value with hyphens
          const fix = [m.details.known, m.details.clean].find(v => typeof v === 'string');
          out.push({
            code: m.code,
            kind: 'warning',
            // the hyphen hint names only the reason: its button carries the value
            message: m.code === 'not_clean' ? this.tr('HintNotClean') : m.message,
            known: typeof fix === 'string' ? fix : ''
          });
        }
      });
      return out;
    },
    /** a fix button: takes its value, and the focus goes back to the field (the button goes) */
    useFix(field, value) {
      this.form[field] = value;
      this.$nextTick(() => {
        const input = document.getElementById(`fwcmp-${field}`);
        if (input) {
          input.focus();
        }
      });
    },
    /** the campaign value "New link" of the overview brought along */
    handedOver(field, value) {
      const campaign = `${external_CoreHome_["MatomoUrl"].hashParsed.value.campaign || ''}`.trim().toLowerCase();
      return field === 'campaign' && value !== '' && value.toLowerCase() === campaign;
    },
    schedulePreview() {
      if (this.timer) {
        window.clearTimeout(this.timer);
      }
      this.timer = window.setTimeout(() => this.runPreview(), 300);
    },
    runPreview() {
      if (this.locked) {
        // nothing to build: the saved link stays as it is
        this.result = null;
        this.previewError = false;
        return;
      }
      if (this.form.targetUrl.trim() === '' && this.form.campaign.trim() === '') {
        this.result = null;
        this.previewError = false;
        return;
      }
      if (this.abort) {
        this.abort.abort();
      }
      const abort = new AbortController();
      this.abort = abort;
      within(preview(this.idSite, this.form, abort, this.editing)).then(result => {
        if (this.abort === abort) {
          this.result = result;
          this.previewError = false;
        }
      }).catch(() => {
        // a newer preview replaced this one: nothing to say; otherwise the shown link is outdated
        if (this.abort === abort) {
          this.result = null;
          this.previewError = true;
        }
      });
    },
    copyLink() {
      if (!this.shownUrl) {
        return;
      }
      copyText(this.shownUrl).then(() => {
        this.copied = true;
        this.copyFailed = false;
        this.sentHint = this.canWrite && this.editing > 0 && this.editingStatus === 'draft' && !this.dirty;
        window.setTimeout(() => {
          this.copied = false;
        }, 2000);
      }).catch(() => {
        this.copyFailed = true;
      });
    },
    save() {
      if (!this.canSave) {
        return;
      }
      this.saving = true;
      this.saveError = '';
      let request;
      if (this.locked) {
        request = updateLinkDetails(this.idSite, this.editing, this.form).then(r => Object.assign(Object.assign({}, r), {}, {
          existed: false
        }));
      } else if (this.editing) {
        request = updateLink(this.idSite, this.editing, this.form).then(r => Object.assign(Object.assign({}, r), {}, {
          existed: false
        }));
      } else {
        request = addLink(this.idSite, this.form);
      }
      request.then(r => {
        const message = r.existed ? this.tr('LinkExisted') : this.tr('LinkSaved');
        this.suggest(r.link);
        if (!this.editing) {
          external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
            idLink: r.link.idLink
          }));
        }
        this.edit(r.link);
        if (this.result) {
          this.result = Object.assign(Object.assign({}, this.result), {}, {
            url: r.link.url,
            existingIdLink: r.link.idLink,
            campaignIdOnSave: false
          });
        }
        // after the form watcher has run for the reloaded values
        this.$nextTick(() => {
          this.saved = message;
        });
      }).catch(e => {
        this.saveError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
        this.checkWentLive();
      }).finally(() => {
        this.saving = false;
      });
    },
    /** a draft refused as it went live meanwhile: lock it, keep the typed values for a new link */
    checkWentLive() {
      if (!this.editing || this.locked) {
        return;
      }
      const idLink = this.editing;
      fetchLink(this.idSite, idLink).then(link => {
        if (link && link.idLink === this.editing && link.status !== 'draft') {
          this.editingStatus = link.status;
          this.editingUrl = link.url;
          this.wentLive = true;
          this.saveError = '';
        }
      }).catch(() => {
        // the save error stays as it is
      });
    },
    /** "Als live markieren" asks first: it cannot be undone, so the focus goes to Cancel */
    askLive(at) {
      if (!this.editing || this.dirty) {
        return;
      }
      this.confirmLiveAt = at;
      this.$nextTick(() => {
        const button = this.$refs[at === 'header' ? 'confirmHeader' : 'confirmResult'];
        if (button) {
          button.focus();
        }
      });
    },
    markLive() {
      if (!this.editing || this.dirty) {
        return;
      }
      this.markingLive = true;
      markLinkLive(this.idSite, this.editing).then(link => {
        this.edit(link);
        this.result = null;
      }).catch(e => {
        this.saveError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
      }).finally(() => {
        this.markingLive = false;
      });
    },
    /** the live link's values as a new draft; a generated link ID goes, the new one gets its own */
    saveAsNew() {
      const form = Object.assign({}, this.form);
      if (this.editingGenerated) {
        form.campaignId = '';
      }
      const from = this.editingLabel;
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: CATEGORY,
        idLink: null,
        campaign: null
      }));
      this.editing = 0;
      this.editingLabel = '';
      this.editingStatus = '';
      this.editingUrl = '';
      this.editingPlatform = null;
      this.editingGenerated = false;
      this.wentLive = false;
      this.fromLive = from;
      this.saved = '';
      this.saveError = '';
      this.forgetTile();
      this.form = form;
      this.savedForm = '';
      this.result = null;
      this.runPreview();
      this.$nextTick(() => {
        const target = document.getElementById('fwcmp-campaign');
        if (target) {
          target.focus();
        }
      });
    },
    suggest(link) {
      ['campaign', 'source', 'medium'].forEach(field => {
        const value = link.values[field];
        const list = this.suggestions[field] || [];
        if (value && !list.includes(value)) {
          this.suggestions[field] = [value, ...list];
        }
      });
    },
    openList() {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: CATEGORY,
        subcategory: 'FeinwerkCampaignManager_Links',
        idLink: null,
        // the campaign the builder was opened with stays behind, not in the next "New link"
        campaign: null
      }));
    },
    onToggleMore(event) {
      this.moreOpen = event.target.open;
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/LinkBuilder.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/LinkBuilder.vue



LinkBuildervue_type_script_lang_ts.render = render

/* harmony default export */ var LinkBuilder = (LinkBuildervue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/LinkList.vue?vue&type=template&id=85b1577e

const LinkListvue_type_template_id_85b1577e_hoisted_1 = {
  class: "fwcmp-list"
};
const LinkListvue_type_template_id_85b1577e_hoisted_2 = {
  key: 0,
  class: "fwcmp-toolbar"
};
const LinkListvue_type_template_id_85b1577e_hoisted_3 = {
  class: "fwcmp-col"
};
const LinkListvue_type_template_id_85b1577e_hoisted_4 = {
  class: "fwcmp-label",
  for: "fwcmp-search"
};
const LinkListvue_type_template_id_85b1577e_hoisted_5 = ["placeholder"];
const LinkListvue_type_template_id_85b1577e_hoisted_6 = {
  class: "fwcmp-col fwcmp-col--narrow"
};
const LinkListvue_type_template_id_85b1577e_hoisted_7 = {
  class: "fwcmp-label",
  for: "fwcmp-status"
};
const LinkListvue_type_template_id_85b1577e_hoisted_8 = {
  value: "active"
};
const LinkListvue_type_template_id_85b1577e_hoisted_9 = {
  value: "archived"
};
const LinkListvue_type_template_id_85b1577e_hoisted_10 = {
  value: "all"
};
const LinkListvue_type_template_id_85b1577e_hoisted_11 = {
  class: "fwcmp-toolbar__new"
};
const LinkListvue_type_template_id_85b1577e_hoisted_12 = {
  key: 2,
  class: "fwcmp-notice",
  role: "status"
};
const LinkListvue_type_template_id_85b1577e_hoisted_13 = {
  key: 4,
  class: "fwcmp-empty"
};
const LinkListvue_type_template_id_85b1577e_hoisted_14 = {
  key: 5
};
const LinkListvue_type_template_id_85b1577e_hoisted_15 = {
  key: 0,
  class: "fwcmp-hint fwcmp-list__scope"
};
const LinkListvue_type_template_id_85b1577e_hoisted_16 = {
  key: 1,
  class: "fwcmp-hint"
};
const LinkListvue_type_template_id_85b1577e_hoisted_17 = {
  class: "fwcmp-hint"
};
const LinkListvue_type_template_id_85b1577e_hoisted_18 = ["href"];
const LinkListvue_type_template_id_85b1577e_hoisted_19 = ["href"];
const LinkListvue_type_template_id_85b1577e_hoisted_20 = {
  class: "fwcmp-hint fwcmp-list__perlink"
};
const LinkListvue_type_template_id_85b1577e_hoisted_21 = ["href"];
const LinkListvue_type_template_id_85b1577e_hoisted_22 = {
  key: 4,
  class: "fwcmp-msg fwcmp-msg--warning fwcmp-list__failed",
  role: "status"
};
const LinkListvue_type_template_id_85b1577e_hoisted_23 = {
  class: "fwcmp-tablewrap"
};
const LinkListvue_type_template_id_85b1577e_hoisted_24 = {
  class: "entityTable dataTable fwcmp-table"
};
const LinkListvue_type_template_id_85b1577e_hoisted_25 = {
  class: "fwcmp-table__num"
};
const LinkListvue_type_template_id_85b1577e_hoisted_26 = {
  class: "fwcmp-table__num"
};
const LinkListvue_type_template_id_85b1577e_hoisted_27 = {
  class: "fwcmp-table__actions"
};
const LinkListvue_type_template_id_85b1577e_hoisted_28 = {
  class: "fwcmp-table__main"
};
const LinkListvue_type_template_id_85b1577e_hoisted_29 = ["href"];
const LinkListvue_type_template_id_85b1577e_hoisted_30 = {
  key: 0,
  class: "fwcmp-badge"
};
const LinkListvue_type_template_id_85b1577e_hoisted_31 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_32 = {
  key: 0,
  class: "fwcmp-sr-only"
};
const LinkListvue_type_template_id_85b1577e_hoisted_33 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_34 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_35 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_36 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_37 = {
  class: "fwcmp-table__sm"
};
const LinkListvue_type_template_id_85b1577e_hoisted_38 = {
  class: "fwcmp-table__target"
};
const LinkListvue_type_template_id_85b1577e_hoisted_39 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_40 = {
  class: "fwcmp-table__numlabel"
};
const LinkListvue_type_template_id_85b1577e_hoisted_41 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "-", -1);
const LinkListvue_type_template_id_85b1577e_hoisted_42 = {
  class: "fwcmp-sr-only"
};
const LinkListvue_type_template_id_85b1577e_hoisted_43 = {
  class: "fwcmp-table__count"
};
const LinkListvue_type_template_id_85b1577e_hoisted_44 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_45 = {
  class: "fwcmp-sr-only"
};
const LinkListvue_type_template_id_85b1577e_hoisted_46 = ["title"];
const LinkListvue_type_template_id_85b1577e_hoisted_47 = {
  class: "fwcmp-sr-only"
};
const LinkListvue_type_template_id_85b1577e_hoisted_48 = {
  key: 3,
  class: "fwcmp-table__loading",
  "aria-hidden": "true"
};
const LinkListvue_type_template_id_85b1577e_hoisted_49 = {
  class: "fwcmp-table__numlabel"
};
const LinkListvue_type_template_id_85b1577e_hoisted_50 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "-", -1);
const LinkListvue_type_template_id_85b1577e_hoisted_51 = {
  class: "fwcmp-sr-only"
};
const LinkListvue_type_template_id_85b1577e_hoisted_52 = {
  key: 1,
  class: "fwcmp-table__count"
};
const LinkListvue_type_template_id_85b1577e_hoisted_53 = {
  key: 2
};
const LinkListvue_type_template_id_85b1577e_hoisted_54 = {
  key: 3,
  class: "fwcmp-table__loading",
  "aria-hidden": "true"
};
const LinkListvue_type_template_id_85b1577e_hoisted_55 = {
  class: "fwcmp-table__actions"
};
const LinkListvue_type_template_id_85b1577e_hoisted_56 = ["title", "aria-label", "onClick"];
const LinkListvue_type_template_id_85b1577e_hoisted_57 = ["aria-label", "onClick"];
const LinkListvue_type_template_id_85b1577e_hoisted_58 = ["href", "title", "aria-label"];
const LinkListvue_type_template_id_85b1577e_hoisted_59 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-download",
  "aria-hidden": "true"
}, null, -1);
const LinkListvue_type_template_id_85b1577e_hoisted_60 = ["href", "title", "aria-label"];
const LinkListvue_type_template_id_85b1577e_hoisted_61 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const LinkListvue_type_template_id_85b1577e_hoisted_62 = [LinkListvue_type_template_id_85b1577e_hoisted_61];
const LinkListvue_type_template_id_85b1577e_hoisted_63 = ["disabled", "aria-label", "onClick"];
const LinkListvue_type_template_id_85b1577e_hoisted_64 = {
  key: 0,
  class: "fwcmp-sentrow"
};
const LinkListvue_type_template_id_85b1577e_hoisted_65 = {
  colspan: "7"
};
const LinkListvue_type_template_id_85b1577e_hoisted_66 = {
  class: "fwcmp-notice",
  role: "status"
};
const LinkListvue_type_template_id_85b1577e_hoisted_67 = ["disabled"];
const LinkListvue_type_template_id_85b1577e_hoisted_68 = {
  key: 5,
  class: "fwcmp-pager"
};
const LinkListvue_type_template_id_85b1577e_hoisted_69 = ["disabled"];
const LinkListvue_type_template_id_85b1577e_hoisted_70 = ["disabled"];
const LinkListvue_type_template_id_85b1577e_hoisted_71 = {
  key: 6,
  class: "fwcmp-hint"
};
const LinkListvue_type_template_id_85b1577e_hoisted_72 = ["href"];
const LinkListvue_type_template_id_85b1577e_hoisted_73 = ["href"];
function LinkListvue_type_template_id_85b1577e_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_PerLinkHint = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PerLinkHint");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  const _component_PromoLine = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PromoLine");
  const _directive_content_table = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDirective"])("content-table");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [!_ctx.nothingYet ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LinkListvue_type_template_id_85b1577e_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", LinkListvue_type_template_id_85b1577e_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Search')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    id: "fwcmp-search",
    "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.search = $event),
    class: "fwcmp-input",
    type: "search",
    autocomplete: "off",
    placeholder: _ctx.tr('SearchPlaceholder')
  }, null, 8, LinkListvue_type_template_id_85b1577e_hoisted_5), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.search]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LinkListvue_type_template_id_85b1577e_hoisted_6, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", LinkListvue_type_template_id_85b1577e_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Show')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
    id: "fwcmp-status",
    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => _ctx.status = $event),
    class: "fwcmp-input browser-default"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", LinkListvue_type_template_id_85b1577e_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StatusActive')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", LinkListvue_type_template_id_85b1577e_hoisted_9, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StatusArchived')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", LinkListvue_type_template_id_85b1577e_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StatusAll')), 1)], 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.status]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LinkListvue_type_template_id_85b1577e_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    onClick: _cache[2] || (_cache[2] = $event => _ctx.openBuilder(0))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 1)])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.loading
  }, null, 8, ["loading"]), _ctx.actionError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 1,
    severity: "danger",
    role: "alert"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.actionError), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.notice ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_12, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.notice.text) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "undo",
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[3] || (_cache[3] = (...args) => _ctx.undoArchive && _ctx.undoArchive(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Undo')), 513)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 3,
    severity: "danger"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[4] || (_cache[4] = $event => _ctx.load())
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)]),
    _: 1
  })) : !_ctx.loading && _ctx.page && _ctx.page.total === 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_13, [_ctx.search || _ctx.status !== 'active' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NoLinksFound')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[5] || (_cache[5] = (...args) => _ctx.resetFilters && _ctx.resetFilters(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ResetFilters')), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NoLinksYet')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    onClick: _cache[6] || (_cache[6] = $event => _ctx.openBuilder(0))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OpenBuilder')), 1)], 64))])) : _ctx.page ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_14, [_ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.scopeText), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.countsLinks && _ctx.segmentWaits ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ResultsSegmentNotProcessed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LinkListvue_type_template_id_85b1577e_hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ListCountedAtCampaign')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.overviewUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignsOverview')), 9, LinkListvue_type_template_id_85b1577e_hoisted_18), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", "), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.campaignReportUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MatomoCampaignReport')), 9, LinkListvue_type_template_id_85b1577e_hoisted_19)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LinkListvue_type_template_id_85b1577e_hoisted_20, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.newLinksText) + " ", 1), !_ctx.mcrActive && _ctx.marketplaceUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.marketplaceUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ChecklistMcrAction')), 9, LinkListvue_type_template_id_85b1577e_hoisted_21)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 64)) : _ctx.linksWithout ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PerLinkHint, {
    key: 3,
    class: "fwcmp-list__perlink",
    "mcr-active": _ctx.mcrActive,
    "marketplace-url": _ctx.marketplaceUrl,
    without: _ctx.linksWithout,
    total: _ctx.page.links.length,
    paged: _ctx.page.total > _ctx.page.links.length
  }, null, 8, ["mcr-active", "marketplace-url", "without", "total", "paged"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.resultsFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ResultsUnavailable')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[7] || (_cache[7] = (...args) => _ctx.retryResults && _ctx.retryResults(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LinkListvue_type_template_id_85b1577e_hoisted_23, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("table", LinkListvue_type_template_id_85b1577e_hoisted_24, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FieldCampaign')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SourceMedium')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FieldTargetUrl')), 1), _ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", LinkListvue_type_template_id_85b1577e_hoisted_25, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Visits')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", LinkListvue_type_template_id_85b1577e_hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Conversions')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", LinkListvue_type_template_id_85b1577e_hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Actions')), 1)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.page.links, link => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: link.idLink
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
        'is-archived': link.archived
      })
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", LinkListvue_type_template_id_85b1577e_hoisted_28, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      class: "fwcmp-table__campaign",
      href: _ctx.campaignPageUrl(link.values.campaign)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(link.values.campaign), 9, LinkListvue_type_template_id_85b1577e_hoisted_29), link.archived ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LinkListvue_type_template_id_85b1577e_hoisted_30, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StatusArchivedOne')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 1,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-badge fwcmp-badge--${link.status}`),
      title: link.liveReason ? _ctx.tr(`LiveReason_${link.liveReason}`) : ''
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.statusText(link)), 1), link.liveReason ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LinkListvue_type_template_id_85b1577e_hoisted_32, ", " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`LiveReason_${link.liveReason}`)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 10, LinkListvue_type_template_id_85b1577e_hoisted_31)), _ctx.details(link) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 2,
      class: "fwcmp-table__note",
      title: _ctx.details(link)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.details(link)), 9, LinkListvue_type_template_id_85b1577e_hoisted_33)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), link.note ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 3,
      class: "fwcmp-table__note",
      title: link.note
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(link.note), 9, LinkListvue_type_template_id_85b1577e_hoisted_34)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), link.platform && link.platform.shortUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", {
      key: 4,
      class: "fwcmp-shortpill",
      title: link.platform.shortUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shortPill(link.platform.shortUrl)), 9, LinkListvue_type_template_id_85b1577e_hoisted_35)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      class: "fwcmp-table__by",
      title: _ctx.dateTime(link.updatedAt)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.date(link.updatedAt)) + " · " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(link.updatedBy), 9, LinkListvue_type_template_id_85b1577e_hoisted_36)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", LinkListvue_type_template_id_85b1577e_hoisted_37, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sourceMedium(link)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", LinkListvue_type_template_id_85b1577e_hoisted_38, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      title: link.url
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shortTarget(link.targetUrl)), 9, LinkListvue_type_template_id_85b1577e_hoisted_39)]), _ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-table__num", {
        'is-none': _ctx.campaignOnly(link)
      }])
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LinkListvue_type_template_id_85b1577e_hoisted_40, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Visits')), 1), _ctx.campaignOnly(link) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [LinkListvue_type_template_id_85b1577e_hoisted_41, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LinkListvue_type_template_id_85b1577e_hoisted_42, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LastVisitNotPerLink')), 1)], 64)) : _ctx.resultOf(link) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LinkListvue_type_template_id_85b1577e_hoisted_43, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.count(link, 'visits')), 1), _ctx.basisShort(link) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 0,
      class: "fwcmp-table__basis",
      title: _ctx.basisText(link)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.basisShort(link)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LinkListvue_type_template_id_85b1577e_hoisted_45, ": " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.basisText(link)), 1)], 8, LinkListvue_type_template_id_85b1577e_hoisted_44)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : _ctx.resultsFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
      key: 2,
      title: _ctx.tr('ResultsUnavailable')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("-"), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LinkListvue_type_template_id_85b1577e_hoisted_47, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ResultsUnavailable')), 1)], 8, LinkListvue_type_template_id_85b1577e_hoisted_46)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LinkListvue_type_template_id_85b1577e_hoisted_48, "…"))], 2), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-table__num", {
        'is-none': _ctx.campaignOnly(link)
      }])
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LinkListvue_type_template_id_85b1577e_hoisted_49, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Conversions')), 1), _ctx.campaignOnly(link) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [LinkListvue_type_template_id_85b1577e_hoisted_50, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", LinkListvue_type_template_id_85b1577e_hoisted_51, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LastVisitNotPerLink')), 1)], 64)) : _ctx.resultOf(link) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LinkListvue_type_template_id_85b1577e_hoisted_52, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.count(link, 'conversions')), 1)) : _ctx.resultsFailed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LinkListvue_type_template_id_85b1577e_hoisted_53, "-")) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", LinkListvue_type_template_id_85b1577e_hoisted_54, "…"))], 2)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", LinkListvue_type_template_id_85b1577e_hoisted_55, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-action",
      title: _ctx.copyFailed === link.idLink ? _ctx.tr('CopyFailed') : _ctx.copyTitle(link),
      "aria-label": _ctx.tr('CopyLinkOf', link.values.campaign),
      onClick: $event => _ctx.copy(link)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copyLabel(link)), 9, LinkListvue_type_template_id_85b1577e_hoisted_56), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "fwcmp-action",
      "aria-label": _ctx.tr('EditLinkOf', link.values.campaign),
      onClick: $event => _ctx.openBuilder(link.idLink)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Edit')), 9, LinkListvue_type_template_id_85b1577e_hoisted_57)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), link.platform && link.platform.qrUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 1,
      class: "fwcmp-action fwcmp-action--icon",
      href: `${link.platform.qrUrl}&format=svg`,
      download: "",
      title: _ctx.tr('PlatformLinkQrOf', link.values.campaign),
      "aria-label": _ctx.tr('PlatformLinkQrOf', link.values.campaign)
    }, [LinkListvue_type_template_id_85b1577e_hoisted_59, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" QR")], 8, LinkListvue_type_template_id_85b1577e_hoisted_58)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), link.platform && link.platform.appUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 2,
      class: "fwcmp-action fwcmp-action--icon",
      href: link.platform.appUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      title: _ctx.tr('PlatformOpenLink'),
      "aria-label": _ctx.tr('PlatformOpenLinkOf', link.values.campaign)
    }, LinkListvue_type_template_id_85b1577e_hoisted_62, 8, LinkListvue_type_template_id_85b1577e_hoisted_60)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 3,
      type: "button",
      class: "fwcmp-action",
      disabled: _ctx.busy === link.idLink,
      "aria-label": _ctx.archiveLabel(link),
      onClick: $event => _ctx.toggleArchived(link)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(link.archived ? _ctx.tr('Restore') : _ctx.tr('Archive')), 9, LinkListvue_type_template_id_85b1577e_hoisted_63)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 2), _ctx.sent && _ctx.sent.idLink === link.idLink ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", LinkListvue_type_template_id_85b1577e_hoisted_64, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", LinkListvue_type_template_id_85b1577e_hoisted_65, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", LinkListvue_type_template_id_85b1577e_hoisted_66, [!_ctx.sent.confirming ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SentHint')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("strong", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sent.label), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-linkbutton",
      onClick: _cache[8] || (_cache[8] = (...args) => _ctx.confirmSent && _ctx.confirmSent(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLive')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-linkbutton",
      onClick: _cache[9] || (_cache[9] = $event => _ctx.sent = null)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Close')), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLiveConfirm')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      disabled: _ctx.busy === _ctx.sent.idLink,
      onClick: _cache[10] || (_cache[10] = $event => _ctx.markLive(_ctx.sent.idLink))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MarkLiveYes')), 9, LinkListvue_type_template_id_85b1577e_hoisted_67), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      ref_for: true,
      ref: "sentCancel",
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[11] || (_cache[11] = $event => _ctx.sent = null)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 513)], 64))])])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64);
  }), 128))])])), [[_directive_content_table]])]), _ctx.page.total > _ctx.limit ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_68, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Showing', `${_ctx.page.offset + 1}`, `${_ctx.lastShown}`, `${_ctx.page.total}`)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    disabled: _ctx.page.offset === 0,
    onClick: _cache[12] || (_cache[12] = $event => _ctx.goTo(_ctx.page.offset - _ctx.limit))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Previous')), 9, LinkListvue_type_template_id_85b1577e_hoisted_69), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    disabled: _ctx.lastShown >= _ctx.page.total,
    onClick: _cache[13] || (_cache[13] = $event => _ctx.goTo(_ctx.page.offset + _ctx.limit))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Next')), 9, LinkListvue_type_template_id_85b1577e_hoisted_70)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", LinkListvue_type_template_id_85b1577e_hoisted_71, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ResultsWhere')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.overviewUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignsOverview')), 9, LinkListvue_type_template_id_85b1577e_hoisted_72), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", "), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.campaignReportUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MatomoCampaignReport')), 9, LinkListvue_type_template_id_85b1577e_hoisted_73)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.feedback ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FeedbackBar, {
    key: 6,
    class: "fwcmp-page-feedback",
    "id-site": _ctx.idSite,
    topic: "saved_links",
    question: _ctx.tr('FeedbackQuestion_saved_links'),
    feedback: _ctx.feedback
  }, null, 8, ["id-site", "question", "feedback"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PromoLine, {
    promo: _ctx.promo,
    "dismiss-label": _ctx.tr('PromoDismiss')
  }, null, 8, ["promo", "dismiss-label"])])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/LinkList.vue?vue&type=template&id=85b1577e

// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/campaignPage.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */


const campaignPage_CATEGORY = 'FeinwerkCampaignManager_Campaigns';
/** the one Campaigns page: the cards or the table, and with campaignPage one campaign's page */
const OVERVIEW = 'FeinwerkCampaignManager_Overview';
/** the view of the campaign list in the hash; cards when it is missing */
const VIEW_PARAM = 'campaignsView';
/** Data quality: the spelling whose card the page opens at. Other plugins link with this name. */
const VALUE_PARAM = 'qualityValue';
/** the last view chosen in this browser, for a visit without the hash parameter */
const VIEW_STORAGE_KEY = 'fwcmp-campaigns-view';
/** a campaign's page, or the list again with '' (the chosen view stays in the hash) */
function campaignPageUrl(campaign) {
  return `#?${external_CoreHome_["MatomoUrl"].stringify(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
    category: campaignPage_CATEGORY,
    subcategory: OVERVIEW,
    campaignPage: campaign || null,
    campaignTab: null
  }))}`;
}
/**
 * The spelling the address names, or ''. It leaves the address with that, without a step in the
 * browser's history: Matomo's selectors for period, segment and website keep every parameter, and
 * the page would jump to the card again after each choice.
 */
function takeNamedValue() {
  const value = `${external_CoreHome_["MatomoUrl"].hashParsed.value[VALUE_PARAM] || ''}`;
  if (value) {
    const oldURL = window.location.href;
    const hash = external_CoreHome_["MatomoUrl"].stringify(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
      [VALUE_PARAM]: null
    }));
    window.history.replaceState(window.history.state, '', `#?${hash}`);
    // replaceState tells nobody, and Matomo reads the address when this event comes
    window.dispatchEvent(new HashChangeEvent('hashchange', {
      newURL: window.location.href,
      oldURL
    }));
  }
  return value;
}
function storedView() {
  try {
    return window.localStorage.getItem(VIEW_STORAGE_KEY) === 'table' ? 'table' : 'cards';
  } catch (e) {
    // storage blocked: the default
    return 'cards';
  }
}
/**
 * The view this browser chose last, as reactive state: a choice must show at once even where the
 * hash text stays the same (cards remove the parameter a hash without it never had).
 */
const chosenView = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["ref"])(storedView());
/** the view of the hash, else the one this browser chose last, else cards */
function currentView() {
  const hashed = `${external_CoreHome_["MatomoUrl"].hashParsed.value[VIEW_PARAM] || ''}`;
  if (hashed === 'table' || hashed === 'cards') {
    return hashed;
  }
  return chosenView.value;
}
/** remembers the view in this browser and puts it into the hash */
function chooseView(view) {
  chosenView.value = view;
  try {
    window.localStorage.setItem(VIEW_STORAGE_KEY, view);
  } catch (e) {
    // storage blocked: the state and the hash still carry it
  }
  external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
    [VIEW_PARAM]: view === 'table' ? 'table' : null
  }));
}
/** the table's sort, kept while a campaign's page is open ('' keeps the API's order) */
const tableSort = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["reactive"])({
  key: '',
  desc: false
});
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/spellings.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */



/** spellings named in one line; more are counted ("and 4 more") */
const NAMED = 3;
/** lines in Matomo's graph: the campaign and its first further spellings */
const GRAPH_LINES = 10;
/**
 * Matomo's segment for the visits of a campaign, further spellings included: with the campaign
 * referrer type, because a website or search engine could carry the same name. "," is Matomo's
 * OR and binds before ";" (AND); each value is encoded, so its own commas stay part of it.
 */
function campaignSegment(campaign, spellings = []) {
  const names = [campaign, ...spellings].map(v => `referrerName==${encodeURIComponent(v)}`);
  return `referrerType==campaign;${names.join(',')}`;
}
/** "a, b and c", or "a, b, c and 4 more" */
function nameList(all, tr) {
  // a single one left over is named, not counted
  if (all.length > NAMED + 1) {
    return tr('ListAndMore', all.slice(0, NAMED).join(', '), `${all.length - NAMED}`);
  }
  return all.length < 2 ? all.join('') : tr('ListAnd', all.slice(0, -1).join(', '), all[all.length - 1]);
}
/** "also counts newsletter_november and newsleter-november" ('' without further spellings) */
function countsAlso(spellings, tr) {
  return spellings && spellings.length ? tr('CountsAlso', nameList(spellings, tr)) : '';
}
/**
 * A value as Matomo's reports show it, decoded once more: "summer+sale" is "summer sale". A "%"
 * that encodes nothing stays, as in "50% sale".
 */
function reported(value) {
  return value.replace(/\+/g, ' ').replace(/(%[0-9a-f]{2})+/gi, encoded => {
    try {
      return decodeURIComponent(encoded);
    } catch (e) {
      return encoded;
    }
  }).trim();
}
/** the row of Matomo's reports a value is in: no difference in case, entities or double spaces */
function reportRow(value) {
  const text = value.includes('&') ? plainText(value) : value;
  return reported(text).replace(/\s+/g, ' ').toLowerCase();
}
/** two values Matomo's reports show in one row */
function sameSpelling(a, b) {
  return reportRow(a) === reportRow(b);
}
/**
 * The label parameter of Matomo's evolution graph: one line per spelling. As in Matomo's own row
 * evolution each label is encoded on its own, so its "," and "&" stay part of it.
 */
function graphLabel(campaign, spellings) {
  const lines = [campaign, ...spellings].map(reported);
  return lines.filter((v, i) => lines.indexOf(v) === i).slice(0, GRAPH_LINES).map(encodeURIComponent).join(',');
}
/**
 * Campaigns > Data quality, where spellings are counted together or separately again.
 *
 * @param spelling the page opens at the card with it. For a campaign with further spellings one of
 *                 these: its own value can also stand on a card that is still open.
 */
function qualityUrl(spelling = '') {
  return `#?${external_CoreHome_["MatomoUrl"].stringify(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
    category: campaignPage_CATEGORY,
    subcategory: 'FeinwerkCampaignManager_DataQuality',
    campaignPage: null,
    campaignTab: null,
    [VALUE_PARAM]: spelling || null
  }))}`;
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/linkBasis.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

/**
 * Matomo counts the link only with its whole campaign: it has no keyword, and no link ID that
 * Marketing Campaigns Reporting counts. The rule of Link\LinkBasis on the server, for pages that
 * have no results of the link (yet): a value that is blank in Matomo's reports ("+") is none.
 */
function countedWithCampaign(link, mcrActive) {
  const {
    campaignId,
    keyword
  } = link.values;
  return !(mcrActive && reported(campaignId || '')) && !reported(keyword || '');
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PerLinkHint.vue?vue&type=template&id=3f584d10

const PerLinkHintvue_type_template_id_3f584d10_hoisted_1 = {
  class: "fwcmp-hint"
};
const PerLinkHintvue_type_template_id_3f584d10_hoisted_2 = ["href"];
function PerLinkHintvue_type_template_id_3f584d10_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PerLinkHintvue_type_template_id_3f584d10_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.reason) + " ", 1), !_ctx.mcrActive && _ctx.marketplaceUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.marketplaceUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ChecklistMcrAction')), 9, PerLinkHintvue_type_template_id_3f584d10_hoisted_2)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PerLinkHint.vue?vue&type=template&id=3f584d10

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PerLinkHint.vue?vue&type=script&lang=ts


/* harmony default export */ var PerLinkHintvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** Marketing Campaigns Reporting is active: it counts link IDs */
    mcrActive: {
      type: Boolean,
      default: false
    },
    /** the plugin's page in Matomo's Marketplace for super users ('' for everyone else) */
    marketplaceUrl: {
      type: String,
      default: ''
    },
    /** links without numbers of their own next to links with them, of all; 0: no link has them */
    without: {
      type: Number,
      default: 0
    },
    total: {
      type: Number,
      default: 0
    },
    /** the list has more pages: the two counts are those of the page shown */
    paged: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    reason() {
      const why = this.without ? [this.tr(this.paged ? 'PerLinkSomeHere' : 'PerLinkSome', this.without, this.total), this.tr(this.mcrActive ? 'PerLinkSomeNoIds' : 'PerLinkSomeNoPlugin')] : [this.tr(this.mcrActive ? 'PerLinkNoIds' : 'PerLinkCampaignOnly')];
      if (!this.mcrActive && !this.marketplaceUrl) {
        why.push(this.tr('ChecklistMcrAskSuperUser'));
      }
      return why.join(' ');
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(`FeinwerkCampaignManager_${key}`, ...args.map(String));
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PerLinkHint.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PerLinkHint.vue



PerLinkHintvue_type_script_lang_ts.render = PerLinkHintvue_type_template_id_3f584d10_render

/* harmony default export */ var PerLinkHint = (PerLinkHintvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/scope.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */

function shortDate(day) {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString(document.documentElement.lang || undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
/** "Numbers for <the period selected above>", with Matomo's own wording of the period */
function scopeText(tr) {
  const url = external_CoreHome_["MatomoUrl"].parsed.value;
  let period = `${url.date || ''}`;
  try {
    if (`${url.period}` === 'range' && /^\d{4}-\d{2}-\d{2},\d{4}-\d{2}-\d{2}$/.test(period)) {
      // Matomo's range string starts with "From": the sentence names the two days itself
      const [from, to] = period.split(',');
      period = tr('PeriodRange', shortDate(from), shortDate(to));
    } else {
      period = external_CoreHome_["Periods"].parse(`${url.period || 'day'}`, `${url.date || 'today'}`).getPrettyString();
    }
  } catch (e) {
    // the raw date then
  }
  return url.segment ? tr('NumbersForSegment', period) : tr('NumbersFor', period);
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/LinkList.vue?vue&type=script&lang=ts












const LinkListvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
function lang() {
  return document.documentElement.lang || undefined;
}
const LIMIT = 50;
/* harmony default export */ var LinkListvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    canWrite: {
      type: Boolean,
      default: false
    },
    /** whether Matomo archives a segment on request; otherwise its numbers wait for archiving */
    segmentReports: {
      type: Boolean,
      default: false
    },
    /** Marketing Campaigns Reporting is active: it counts links with a link ID one by one */
    mcrActive: {
      type: Boolean,
      default: false
    },
    /** its page in Matomo's Marketplace for super users ('' for everyone else) */
    marketplaceUrl: {
      type: String,
      default: ''
    },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: {
      type: Object,
      default: null
    },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: {
      type: Object,
      default: null
    }
  },
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    FeedbackBar: FeedbackBar,
    PerLinkHint: PerLinkHint,
    PromoLine: PromoLine
  },
  directives: {
    ContentTable: external_CoreHome_["ContentTable"]
  },
  data() {
    const hash = external_CoreHome_["MatomoUrl"].hashParsed.value;
    const status = `${hash.status || ''}`;
    return {
      loads: 0,
      // kept in the hash, so a link (data quality page) or a reload opens the same list
      search: typeof hash.search === 'string' ? hash.search : '',
      status: ['active', 'archived', 'all'].includes(status) ? status : 'active',
      page: null,
      loading: false,
      error: '',
      busy: 0,
      copied: 0,
      copyFailed: 0,
      actionError: '',
      notice: null,
      sent: null,
      timer: null,
      results: null,
      resultsFailed: false
    };
  },
  created() {
    this.load();
  },
  beforeUnmount() {
    if (this.timer) {
      window.clearTimeout(this.timer);
    }
  },
  watch: {
    search() {
      if (this.timer) {
        window.clearTimeout(this.timer);
      }
      this.timer = window.setTimeout(() => {
        this.keepFilters();
        this.load(0);
      }, 300);
    },
    status() {
      this.notice = null;
      this.keepFilters();
      this.load(0);
    }
  },
  computed: {
    overviewUrl() {
      return this.pageUrl('FeinwerkCampaignManager_Campaigns', 'FeinwerkCampaignManager_Overview');
    },
    /** Matomo's campaign report (Marketing Campaigns Reporting uses the same page) */
    campaignReportUrl() {
      return this.pageUrl('Referrers_Referrers', 'Referrers_Campaigns');
    },
    limit() {
      return LIMIT;
    },
    /** a segment is chosen that Matomo only processes in its archiving run */
    segmentWaits() {
      return !this.segmentReports && `${external_CoreHome_["MatomoUrl"].parsed.value.segment || ''}` !== '';
    },
    scopeText() {
      return scopeText(this.tr);
    },
    /** links of the page shown that Matomo counts only with the whole campaign */
    linksWithout() {
      return this.page ? this.page.links.filter(l => this.campaignOnly(l)).length : 0;
    },
    /** at least one link of the page shown is counted apart from its campaign */
    countsLinks() {
      return !!this.page && this.linksWithout < this.page.links.length;
    },
    /** how links get numbers of their own: links saved from now on, not the ones listed */
    newLinksText() {
      if (this.mcrActive) {
        return this.tr('ListNewLinksIds');
      }
      return this.marketplaceUrl ? this.tr('ListNewLinksPlugin') : `${this.tr('ListNewLinksPlugin')} ${this.tr('ChecklistMcrAskSuperUser')}`;
    },
    /** no link at all yet (not a search without hits): the empty state alone, no toolbar */
    nothingYet() {
      return !!this.page && this.page.total === 0 && this.search === '' && this.status === 'active' && !this.loading;
    },
    lastShown() {
      return this.page ? this.page.offset + this.page.links.length : 0;
    }
  },
  methods: {
    campaignPageUrl: campaignPageUrl,
    /**
     * Matomo counts the link only with its whole campaign. Known from its values, as on the
     * server, so the columns stand before the numbers arrive.
     */
    campaignOnly(link) {
      const result = this.resultOf(link);
      return result ? result.basis === 'campaign' : countedWithCampaign(link, this.mcrActive);
    },
    resetFilters() {
      this.search = '';
      this.status = 'active';
    },
    /** a short link without its scheme, as a pill: "fw.ink/abc" */
    shortPill(url) {
      return url.replace(/^https?:\/\//i, '');
    },
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(LinkListvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    load(offset) {
      this.loading = true;
      this.error = '';
      this.actionError = '';
      let from = this.page ? this.page.offset : 0;
      if (typeof offset === 'number') {
        from = offset;
      }
      this.loads += 1;
      const current = this.loads;
      this.results = null;
      this.resultsFailed = false;
      fetchLinks(this.idSite, this.status, this.search, LIMIT, Math.max(0, from)).then(page => {
        if (current !== this.loads) {
          return;
        }
        // the last page emptied (its last link archived here or elsewhere): show the page left
        const last = Math.floor(Math.max(0, page.total - 1) / LIMIT) * LIMIT;
        if (page.links.length === 0 && page.offset > last) {
          this.load(last);
          return;
        }
        this.page = page;
        this.loadResults(current, page);
      }).catch(e => {
        if (current === this.loads) {
          this.error = e && e.message ? plainText(e.message) : this.tr('LoadFailed');
        }
      }).finally(() => {
        if (current === this.loads) {
          this.loading = false;
        }
      });
    },
    /** the numbers come after the rows and fail soft: a dash, no error box */
    loadResults(current, page) {
      // nothing to ask for where Matomo counts no link of the page apart
      if (!page.links.some(l => !countedWithCampaign(l, this.mcrActive))) {
        return;
      }
      const url = external_CoreHome_["MatomoUrl"].parsed.value;
      fetchLinkResults(this.idSite, `${url.period || 'day'}`, `${url.date || 'today'}`, `${url.segment || ''}`, this.status, this.search, LIMIT, page.offset).then(rows => {
        if (current !== this.loads) {
          return;
        }
        const byLink = {};
        rows.forEach(r => {
          byLink[r.idLink] = r;
        });
        this.results = byLink;
      }).catch(() => {
        if (current === this.loads) {
          this.resultsFailed = true;
        }
      });
    },
    /** reads the numbers of the page shown again */
    retryResults() {
      if (!this.page) {
        return;
      }
      this.resultsFailed = false;
      this.loadResults(this.loads, this.page);
    },
    resultOf(link) {
      return this.results ? this.results[link.idLink] || null : null;
    },
    basisText(link) {
      const result = this.resultOf(link);
      if (!result) {
        return '';
      }
      if (result.basis === 'link_id') {
        return this.tr(result.sharedWith > 1 ? 'ResultsBasis_link_id_shared' : 'ResultsBasis_link_id');
      }
      const text = this.tr(`ResultsBasis_${result.basis}`);
      return result.sharedWith > 1 ? `${text} ${this.tr('ResultsSharedHelp')}` : text;
    },
    /** visible under the visits unless the link is counted by a link ID it has alone */
    basisShort(link) {
      const result = this.resultOf(link);
      if (!result || result.basis === 'link_id' && result.sharedWith <= 1) {
        return '';
      }
      const short = this.tr(`ResultsBasisShort_${result.basis}`);
      return result.sharedWith > 1 ? `${short}, ${this.tr('ResultsShared', this.number(result.sharedWith))}` : short;
    },
    number(n) {
      return new Intl.NumberFormat(lang()).format(n);
    },
    /** visits or conversions of a link, formatted; empty while its results are not there */
    count(link, metric) {
      const result = this.resultOf(link);
      return result ? this.number(result[metric]) : '';
    },
    /** search and status in the hash; empty or default values leave it */
    keepFilters() {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        search: this.search.trim() === '' ? null : this.search,
        status: this.status === 'active' ? null : this.status
      }));
    },
    goTo(offset) {
      this.load(offset);
    },
    sourceMedium(link) {
      return [link.values.source, link.values.medium].filter(v => v !== '').join(' / ');
    },
    shortTarget(url) {
      return url.replace(/^https?:\/\//, '');
    },
    /** keyword and content: they tell links of the same campaign and channel apart */
    details(link) {
      const parts = [];
      if (link.values.keyword) {
        parts.push(this.tr('LabelValue', this.tr('FieldKeyword'), link.values.keyword));
      }
      if (link.values.content) {
        parts.push(this.tr('LabelValue', this.tr('FieldContent'), link.values.content));
      }
      return parts.join(', ');
    },
    date(iso) {
      const parsed = new Date(iso);
      if (Number.isNaN(parsed.getTime())) {
        return iso;
      }
      // the page's language (Matomo sets it on <html>), so dates read as elsewhere in Matomo
      return parsed.toLocaleDateString(document.documentElement.lang || undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    },
    dateTime(iso) {
      const parsed = new Date(iso);
      return Number.isNaN(parsed.getTime()) ? iso : parsed.toLocaleString(document.documentElement.lang || undefined);
    },
    archiveLabel(link) {
      return this.tr(link.archived ? 'RestoreLinkOf' : 'ArchiveLinkOf', link.values.campaign);
    },
    copyLabel(link) {
      if (this.copied === link.idLink) {
        return this.tr('Copied');
      }
      return this.copyFailed === link.idLink ? this.tr('CopyFailedShort') : this.tr('Copy');
    },
    /** a link made in Feinwerk Campaigns is shared by its short link */
    copyTarget(link) {
      return link.platform && link.platform.shortUrl ? link.platform.shortUrl : link.url;
    },
    copyTitle(link) {
      return link.platform && link.platform.shortUrl ? this.tr('PlatformLinkCopyShort') : this.tr('CopyLink');
    },
    copy(link) {
      copyText(this.copyTarget(link)).then(() => {
        this.copied = link.idLink;
        this.copyFailed = 0;
        this.sent = this.canWrite && !link.archived && link.status === 'draft' ? {
          idLink: link.idLink,
          label: link.values.campaign,
          confirming: false
        } : null;
        window.setTimeout(() => {
          if (this.copied === link.idLink) {
            this.copied = 0;
          }
        }, 2000);
      }).catch(() => {
        // said at the row: the button reads "Not copied", its title the way out
        this.copyFailed = link.idLink;
      });
    },
    confirmSent() {
      if (!this.sent) {
        return;
      }
      this.sent.confirming = true;
      this.$nextTick(() => {
        // a ref inside v-for is a list
        const ref = this.$refs.sentCancel;
        const button = Array.isArray(ref) ? ref[0] : ref;
        if (button && typeof button.focus === 'function') {
          button.focus();
        }
      });
    },
    markLive(idLink) {
      this.busy = idLink;
      this.actionError = '';
      markLinkLive(this.idSite, idLink).then(() => {
        this.sent = null;
        this.load();
      }).catch(e => {
        this.actionError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
      }).finally(() => {
        this.busy = 0;
      });
    },
    /** draft, "live since 12.11." or ended */
    statusText(link) {
      if (link.status === 'live' && link.liveSince) {
        return this.tr('LiveSinceBadge', shortDay(link.liveSince));
      }
      return this.tr(`LinkStatus_${link.status}`);
    },
    toggleArchived(link) {
      this.setArchived(link.idLink, link.values.campaign, !link.archived);
    },
    undoArchive() {
      if (this.notice) {
        const {
          idLink,
          archived
        } = this.notice;
        this.setArchived(idLink, '', !archived, true);
      }
    },
    /** archives or restores, then says so with an Undo that takes the focus (the row is gone) */
    setArchived(idLink, label, archived, isUndo = false) {
      this.busy = idLink;
      this.actionError = '';
      this.notice = null;
      archiveLink(this.idSite, idLink, archived).then(() => {
        if (!isUndo) {
          this.notice = {
            text: this.tr(archived ? 'LinkArchived' : 'LinkRestored', label),
            idLink,
            archived
          };
        }
        this.load();
        this.$nextTick(() => {
          const undo = this.$refs.undo;
          if (undo) {
            undo.focus();
          }
        });
      }).catch(e => {
        this.actionError = e && e.message ? plainText(e.message) : this.tr('SaveFailed');
      }).finally(() => {
        this.busy = 0;
      });
    },
    /** a reporting page of this website and period (the overview, Matomo's campaign report) */
    pageUrl(category, subcategory) {
      const hash = Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category,
        subcategory,
        idLink: null,
        campaign: null,
        // a campaign page left in the hash would open instead of the list
        campaignPage: null,
        campaignTab: null
      });
      return `#?${external_CoreHome_["MatomoUrl"].stringify(hash)}`;
    },
    openBuilder(idLink) {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: 'FeinwerkCampaignManager_Campaigns',
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink: idLink || null,
        // a campaign handed over earlier (overview "New link") must not fill an unrelated new link
        campaign: null
      }));
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/LinkList.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/LinkList.vue



LinkListvue_type_script_lang_ts.render = LinkListvue_type_template_id_85b1577e_render

/* harmony default export */ var LinkList = (LinkListvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignOverview.vue?vue&type=template&id=0ee45af0

const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_1 = {
  class: "fwcmp-overview"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_2 = {
  key: 0,
  class: "fwcmp-overview__bar"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_3 = {
  class: "fwcmp-overview__actions"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_4 = ["aria-label"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_5 = {
  key: 0,
  class: "fwcmp-step__title"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_6 = {
  class: "fwcmp-checklist__items"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_7 = {
  class: "fwcmp-checklist__mark",
  "aria-hidden": "true"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_8 = {
  class: "fwcmp-sr-only"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_9 = {
  class: "fwcmp-checklist__text"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_10 = {
  key: 0,
  class: "fwcmp-badge fwcmp-badge--live"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_11 = ["href"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_12 = ["href"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_13 = {
  class: "fwcmp-overview__scopeline"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_14 = {
  class: "fwcmp-hint fwcmp-overview__scope"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_15 = {
  key: 2,
  class: "fwcmp-hint fwcmp-overview__segment"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_16 = {
  key: 3,
  class: "fwcmp-hint fwcmp-overview__spellings"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_17 = ["href"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_18 = {
  key: 6,
  class: "fwcmp-notice",
  role: "status"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_19 = {
  key: 7,
  class: "fwcmp-empty"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_20 = {
  key: 0,
  class: "fwcmp-empty__actions"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_21 = {
  key: 0,
  class: "fwcmp-step__title"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_22 = {
  class: "fwcmp-step__title"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_23 = ["aria-expanded"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_24 = {
  class: "fwcmp-disclosure__mark",
  "aria-hidden": "true"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_25 = {
  class: "fwcmp-hint"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_26 = ["id", "data-phase"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_27 = {
  class: "fwcmp-card__head"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_28 = {
  class: "fwcmp-card__name"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_29 = ["href"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_30 = {
  key: 0,
  class: "fwcmp-card__value"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_31 = ["href", "title", "aria-label"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_32 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_33 = ["title"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_34 = {
  key: 0,
  class: "fwcmp-card__meta fwcmp-spellings"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_35 = ["href", "aria-label"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_36 = {
  class: "fwcmp-card__meta"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_37 = {
  class: "fwcmp-card__numbers"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_38 = {
  key: 2,
  class: "fwcmp-goal"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_39 = {
  class: "fwcmp-goal__label"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_40 = ["aria-valuenow", "aria-label"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_41 = {
  key: 0,
  class: "fwcmp-hint"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_42 = {
  key: 3,
  class: "fwcmp-goal__label"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_43 = ["title"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_44 = {
  class: "fwcmp-card__actions"
};
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_45 = ["aria-label", "onClick"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_46 = ["aria-label", "onClick"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_47 = ["href", "aria-label"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_48 = ["href", "aria-label"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_49 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_50 = ["disabled", "aria-label", "onClick"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_51 = ["aria-label", "onClick"];
const CampaignOverviewvue_type_template_id_0ee45af0_hoisted_52 = {
  class: "fwcmp-overview__archived"
};
function CampaignOverviewvue_type_template_id_0ee45af0_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_CampaignPage = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CampaignPage");
  const _component_SegmentedSwitch = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SegmentedSwitch");
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_CampaignTable = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CampaignTable");
  const _component_SpellingOffer = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SpellingOffer");
  const _component_CampaignDetailsPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CampaignDetailsPanel");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  const _component_PromoLine = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PromoLine");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_1, [_ctx.campaignPage ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_CampaignPage, {
    key: 0,
    "id-site": _ctx.idSite,
    "can-write": _ctx.canWrite,
    "evolution-api-method": _ctx.evolutionApiMethod,
    "segment-reports": _ctx.segmentReports,
    "mcr-active": _ctx.mcrActive,
    "marketplace-url": _ctx.marketplaceUrl,
    currency: _ctx.currency,
    "site-name": _ctx.siteName,
    feedback: _ctx.feedback,
    promo: _ctx.promo,
    "ad-promo": _ctx.adPromo
  }, null, 8, ["id-site", "can-write", "evolution-api-method", "segment-reports", "mcr-active", "marketplace-url", "currency", "site-name", "feedback", "promo", "ad-promo"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [_ctx.rows.length > 0 || _ctx.showArchived ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_3, [_ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "btn fwci-primary",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.openPanel(null))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewCampaign')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[1] || (_cache[1] = $event => _ctx.openBuilder(''))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 1)])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.checklistItems.length > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    key: 1,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-checklist", {
      'fwcmp-checklist--compact': _ctx.checklist && _ctx.checklist.complete
    }]),
    "aria-label": _ctx.tr('ChecklistTitle')
  }, [_ctx.checklist && !_ctx.checklist.complete ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("h3", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ChecklistTitle')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_6, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.checklistItems, item => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: item.key,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
        'is-done': item.done
      })
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.done ? '✓' : '○'), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.done ? _ctx.tr('Done') : _ctx.tr('Open')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_9, [!item.required && !item.done ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Recommended')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.done ? _ctx.tr(`Checklist_${item.key}`) : _ctx.tr(`ChecklistTodo_${item.key}`)) + " ", 1), !item.done && item.key === 'goals' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 1,
      href: _ctx.goalsUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ChecklistGoalsAction')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_11)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !item.done && item.key === 'marketing_campaigns_reporting' && _ctx.marketplaceUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 2,
      href: _ctx.marketplaceUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ChecklistMcrAction')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_12)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !item.done && item.key === 'marketing_campaigns_reporting' && !_ctx.marketplaceUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 3
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ChecklistMcrAskSuperUser')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !item.done && item.key === 'saved_link' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 4,
      type: "button",
      class: "fwcmp-linkbutton",
      onClick: _cache[2] || (_cache[2] = $event => _ctx.openBuilder(''))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OpenBuilder')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !item.done && item.key === 'campaign_details' && _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 5,
      type: "button",
      class: "fwcmp-linkbutton",
      onClick: _cache[3] || (_cache[3] = $event => _ctx.openPanel(null))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewCampaign')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 2);
  }), 128))])], 10, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_4)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_13, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.scopeText), 1), _ctx.rows.length > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SegmentedSwitch, {
    key: 0,
    class: "fwcmp-overview__view",
    "model-value": _ctx.view,
    options: _ctx.viewOptions,
    label: _ctx.tr('ViewSwitch'),
    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.setView($event))
  }, null, 8, ["model-value", "options", "label"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.segmentWaits ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SegmentNotProcessed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.openFindings.length > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_16, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.openFindings.length === 1 ? _ctx.tr('SpellingsOpenOne') : _ctx.tr('SpellingsOpenMany', _ctx.number(_ctx.openFindings.length))) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.qualityUrl()
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SpellingsOpenLink')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_17)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.loading && _ctx.joining === ''
  }, null, 8, ["loading"]), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 4,
    severity: "danger"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[5] || (_cache[5] = $event => _ctx.load())
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.actionError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 5,
    severity: "danger",
    role: "alert"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.actionError), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.notice ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_18, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.notice.text) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "undo",
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[6] || (_cache[6] = (...args) => _ctx.undoArchive && _ctx.undoArchive(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Undo')), 513)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.loading && !_ctx.error && _ctx.rows.length === 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.emptyText), 1), !_ctx.showArchived ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_20, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    onClick: _cache[7] || (_cache[7] = $event => _ctx.openBuilder(''))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OpenBuilder')), 1), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[8] || (_cache[8] = $event => _ctx.openPanel(null))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewCampaign')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.view === 'table' && _ctx.rows.length > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_CampaignTable, {
    key: 8,
    rows: _ctx.rows,
    currency: _ctx.currency,
    "can-write": _ctx.canWrite,
    busy: _ctx.busy,
    "report-open": _ctx.reportOnlyOpen,
    "analyse-url": _ctx.analyseUrl,
    onNewLink: _cache[9] || (_cache[9] = $event => _ctx.openBuilder($event.campaign)),
    onDetails: _cache[10] || (_cache[10] = $event => _ctx.openPanel($event)),
    onArchive: _cache[11] || (_cache[11] = $event => _ctx.toggleArchived($event)),
    onToggleReport: _cache[12] || (_cache[12] = $event => _ctx.reportOnlyToggled = !_ctx.reportOnlyOpen)
  }, null, 8, ["rows", "currency", "can-write", "busy", "report-open", "analyse-url"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.view === 'table' ? [] : _ctx.groups, group => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
      key: group.phase,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-phase", {
        'fwcmp-phase--reportonly': group.phase === 'report'
      }])
    }, [group.phase !== 'report' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("h3", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_21, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`Phase_${group.phase}`)) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.rows.length) + ") ", 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-disclosure",
      "aria-expanded": _ctx.reportOnlyOpen ? 'true' : 'false',
      "aria-controls": "fwcmp-reportonly-cards",
      onClick: _cache[13] || (_cache[13] = $event => _ctx.reportOnlyToggled = !_ctx.reportOnlyOpen)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_24, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.reportOnlyOpen ? '▾' : '▸'), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OnlyCountedGroup')) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.rows.length) + ") ", 1)], 8, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_23)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_25, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OnlyCountedHelp')), 1)], 64)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", {
      id: group.phase === 'report' ? 'fwcmp-reportonly-cards' : undefined,
      "data-phase": group.phase,
      class: "fwcmp-cards"
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.shownRows(group), row => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: row.campaign,
        class: "fwcmp-card"
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_27, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_28, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
        href: _ctx.campaignPageUrl(row.campaign)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.name || row.campaign), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_29)]), row.name ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_30, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.campaign), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.platform && row.platform.appUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 1,
        class: "fwcmp-applink",
        href: row.platform.appUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        title: _ctx.tr('PlatformOpenCampaignTooltip'),
        "aria-label": _ctx.tr('PlatformOpenCampaignOf', _ctx.label(row))
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Feinwerk Campaigns"), CampaignOverviewvue_type_template_id_0ee45af0_hoisted_32], 8, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_31)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.platform ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", {
        key: 2,
        class: "fwcmp-badge",
        title: _ctx.tr('PlatformStatusInWorkspace')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.statusKey(row))), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_33)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), row.spellings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_34, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countsAlso(row.spellings, _ctx.tr)) + " ", 1), _ctx.canWrite && !_ctx.isJoined(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 0,
        href: _ctx.qualityUrl(row.spellings[0]),
        "aria-label": _ctx.tr('LabelValue', _ctx.tr('SpellingsChange'), _ctx.label(row))
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SpellingsChange')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_35)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_36, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.cardMeta(row)), 1), row.activeLinks > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 0
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.linksText(row)), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_37, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Visits')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(row.period.visits)), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Conversions')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(row.period.conversions)), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Revenue')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.money(row.period.revenue)), 1)])]), _ctx.offers[row.campaign] || _ctx.isJoined(row) || _ctx.isSaving(row) || _ctx.failedOn(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SpellingOffer, {
        key: 1,
        "data-offer": row.campaign,
        campaign: row.campaign,
        spellings: _ctx.offers[row.campaign] ? _ctx.offers[row.campaign].spellings : [],
        visits: _ctx.offers[row.campaign] ? _ctx.offers[row.campaign].visits : 0,
        joined: _ctx.isJoined(row),
        busy: _ctx.joining !== '',
        saving: _ctx.isSaving(row),
        failed: _ctx.failedOn(row),
        onJoin: $event => _ctx.countTogether(row),
        onUndo: _ctx.undoTogether
      }, null, 8, ["data-offer", "campaign", "spellings", "visits", "joined", "busy", "saving", "failed", "onJoin", "onUndo"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.goal ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_38, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_39, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalText(row)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
        class: "fwcmp-goal__bar",
        role: "progressbar",
        "aria-valuenow": Math.min(100, _ctx.percent(row)),
        "aria-valuemin": "0",
        "aria-valuemax": "100",
        "aria-label": _ctx.goalText(row)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
        class: "fwcmp-goal__fill",
        style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({
          width: `${Math.min(100, _ctx.percent(row))}%`
        })
      }, null, 4)], 8, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_40), !row.goal.complete ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_41, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('GoalPartial', _ctx.day(row.goal.from))), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : _ctx.goalSet(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_42, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalLine(row)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.warningsOf(row), w => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          key: w,
          class: "fwcmp-msg fwcmp-msg--warning"
        }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`Warning_${w}`)), 1);
      }), 128)), row.notes ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
        key: 4,
        class: "fwcmp-card__notes",
        title: row.notes
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.notes), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_43)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_44, [_ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 0,
        type: "button",
        class: "fwcmp-action",
        "aria-label": _ctx.tr(row.hasDetails ? 'EditDetailsOf' : 'AddDetailsOf', _ctx.label(row)),
        onClick: $event => _ctx.openPanel(row)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.hasDetails ? _ctx.tr('EditDetails') : _ctx.tr('AddDetails')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_45)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcmp-action",
        "aria-label": _ctx.tr('NewLinkFor', _ctx.label(row)),
        onClick: $event => _ctx.openBuilder(row.campaign)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_46), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
        class: "fwcmp-action",
        href: _ctx.analyseUrl(row),
        "aria-label": _ctx.tr('AnalyseInMatomoOf', _ctx.label(row))
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('AnalyseInMatomo')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_47), _ctx.startUrl(row) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 1,
        class: "fwcmp-action",
        href: _ctx.startUrl(row),
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": _ctx.tr('PlatformStartCampaignOf', _ctx.label(row))
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformStartCampaign')), 1), CampaignOverviewvue_type_template_id_0ee45af0_hoisted_49], 8, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_48)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.canWrite && row.hasDetails ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 2,
        type: "button",
        class: "fwcmp-action",
        disabled: _ctx.busy === row.campaign,
        "aria-label": _ctx.archiveLabel(row),
        onClick: $event => _ctx.toggleArchived(row)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.phase === 'archived' ? _ctx.tr('Restore') : _ctx.tr('Archive')), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_50)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]);
    }), 128))], 8, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_26), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], group.phase !== 'report' || _ctx.reportOnlyOpen]]), _ctx.shownRows(group).length < group.rows.length && (group.phase !== 'report' || _ctx.reportOnlyOpen) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 2,
      type: "button",
      class: "btn btn-outline fwcmp-phase__more",
      "aria-label": _ctx.showAllLabel(group),
      onClick: $event => _ctx.showAll(group.phase)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ShowAllCount', `${group.rows.length}`)), 9, CampaignOverviewvue_type_template_id_0ee45af0_hoisted_51)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
  }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignOverviewvue_type_template_id_0ee45af0_hoisted_52, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[14] || (_cache[14] = (...args) => _ctx.toggleShowArchived && _ctx.toggleShowArchived(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.showArchived ? _ctx.tr('ShowActiveCampaigns') : _ctx.tr('ShowArchivedCampaigns')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CampaignDetailsPanel, {
    open: _ctx.panelOpen,
    "id-site": _ctx.idSite,
    row: _ctx.panelRow,
    rows: _ctx.rows,
    currency: _ctx.currency,
    "scope-class": "fwcmp-overview",
    "onUpdate:open": _cache[15] || (_cache[15] = $event => _ctx.panelOpen = $event),
    onChanged: _cache[16] || (_cache[16] = $event => _ctx.load())
  }, null, 8, ["open", "id-site", "row", "rows", "currency"]), _ctx.feedback ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FeedbackBar, {
    key: 9,
    class: "fwcmp-page-feedback",
    "id-site": _ctx.idSite,
    topic: "overview",
    question: _ctx.tr('FeedbackQuestion_overview'),
    feedback: _ctx.feedback
  }, null, 8, ["id-site", "question", "feedback"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PromoLine, {
    promo: _ctx.promo,
    "dismiss-label": _ctx.tr('PromoDismiss')
  }, null, 8, ["promo", "dismiss-label"])], 64))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignOverview.vue?vue&type=template&id=0ee45af0

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignDetailsPanel.vue?vue&type=template&id=88a44d2c

const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_1 = {
  key: 0,
  class: "fwcmp-hint",
  role: "status"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_2 = {
  key: 1,
  class: "fwcmp-notice fwcmp-details__workspace"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_3 = {
  key: 2,
  class: "fwcmp-hint fwcmp-details__workspace",
  role: "status"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_4 = {
  key: 3,
  class: "fwcmp-hint fwcmp-details__localonly"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_5 = ["href", "title"];
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_6 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_7 = {
  class: "fwcmp-label",
  for: "fwcmp-d-name"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_8 = ["aria-required"];
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_9 = {
  key: 4,
  class: "fwcmp-details__value"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_10 = {
  class: "fwcmp-label"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_11 = {
  class: "fwcmp-card__value"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_12 = {
  key: 0,
  class: "fwcmp-hint fwcmp-details__fromname"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_13 = {
  class: "fwcmp-label",
  for: "fwcmp-d-campaign"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_14 = ["readonly", "aria-required", "aria-invalid"];
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_15 = {
  id: "fwcmp-d-campaign-help",
  class: "fwcmp-hint"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_16 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_17 = {
  key: 1,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_18 = {
  class: "fwcmp-row"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_19 = {
  class: "fwcmp-col"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_20 = {
  class: "fwcmp-label",
  for: "fwcmp-d-start"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_21 = {
  class: "fwcmp-col"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_22 = {
  class: "fwcmp-label",
  for: "fwcmp-d-end"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_23 = {
  key: 6,
  class: "fwcmp-msg fwcmp-msg--error"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_24 = {
  class: "fwcmp-row"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_25 = {
  class: "fwcmp-col"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_26 = {
  class: "fwcmp-label",
  for: "fwcmp-d-metric"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_27 = ["value"];
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_28 = {
  key: 0,
  class: "fwcmp-col"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_29 = {
  class: "fwcmp-label",
  for: "fwcmp-d-target"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_30 = {
  class: "fwcmp-label",
  for: "fwcmp-d-goal"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_31 = {
  value: ""
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_32 = ["value"];
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_33 = {
  class: "fwcmp-label",
  for: "fwcmp-d-notes"
};
const CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_34 = ["disabled"];
function CampaignDetailsPanelvue_type_template_id_88a44d2c_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_SidePanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("SidePanel");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_SidePanel, {
    open: _ctx.open,
    title: _ctx.panelTitle,
    "close-label": _ctx.tr('Close'),
    size: "narrow",
    "scope-class": _ctx.scopeClass,
    "onUpdate:open": _cache[13] || (_cache[13] = $event => _ctx.$emit('update:open', $event))
  }, {
    footer: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline",
      onClick: _cache[11] || (_cache[11] = $event => _ctx.$emit('update:open', false))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn fwci-primary",
      disabled: _ctx.saving || _ctx.checkingWorkspace || _ctx.datesWrong || !!_ctx.existingDetails,
      onClick: _cache[12] || (_cache[12] = (...args) => _ctx.saveDetails && _ctx.saveDetails(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.toWorkspace ? _ctx.tr('PlatformLinkCreate') : _ctx.tr('SaveDetails')), 9, CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_34)]),
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("form", {
      class: "fwcmp-details",
      onSubmit: _cache[10] || (_cache[10] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])((...args) => _ctx.saveDetails && _ctx.saveDetails(...args), ["prevent"]))
    }, [_ctx.checkingWorkspace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_1, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignCheckingWorkspace')), 1)) : _ctx.toWorkspace && _ctx.workspace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignAlsoInWorkspace', _ctx.workspace.workspace, _ctx.workspace.website)), 1)) : _ctx.workspaceError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.workspaceError), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.rowAppUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignDetailsLocalOnly')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      class: "fwcmp-applink",
      href: _ctx.rowAppUrl,
      target: "_blank",
      rel: "noopener noreferrer",
      title: _ctx.tr('PlatformOpenCampaignTooltip')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Feinwerk Campaigns"), CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_6], 8, CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_5)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.toWorkspace ? _ctx.tr('CampaignNameLabel') : _ctx.tr('DisplayName')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: "fwcmp-d-name",
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => _ctx.form.name = $event),
      class: "fwcmp-input",
      type: "text",
      maxlength: "255",
      autocomplete: "off",
      "aria-required": _ctx.toWorkspace ? 'true' : 'false'
    }, null, 8, CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_8), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.name]])]), _ctx.fixedValue ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignValue')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.fixedValue), 1)])) : !_ctx.editingCampaign ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 5
    }, [_ctx.toWorkspace && !_ctx.ownValue ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_12, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignValueFromName')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-linkbutton",
      onClick: _cache[1] || (_cache[1] = (...args) => _ctx.setOwnValue && _ctx.setOwnValue(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignValueSetOwn')), 1)])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_13, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.toWorkspace ? _ctx.tr('CampaignValueOptional') : _ctx.tr('FieldCampaign')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: "fwcmp-d-campaign",
      "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => _ctx.form.campaign = $event),
      class: "fwcmp-input",
      type: "text",
      autocomplete: "off",
      readonly: !!_ctx.createdParameter,
      "aria-required": _ctx.toWorkspace ? 'false' : 'true',
      "aria-invalid": _ctx.campaignMissing || _ctx.valueError ? 'true' : 'false',
      "aria-describedby": "fwcmp-d-campaign-help"
    }, null, 8, CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_14), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.campaign]])], 64)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_15, [_ctx.campaignMissing ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.toWorkspace ? 'CampaignNameOrValueMissing' : 'CampaignValueMissing')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.valueError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_17, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.valueError), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.toWorkspace && _ctx.ownValue && !_ctx.valueError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 2
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignValueWorkspaceHelp')), 1)], 64)) : !_ctx.toWorkspace ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 3
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignValueHelp')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_18, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignStart')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: "fwcmp-d-start",
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => _ctx.form.startDate = $event),
      class: "fwcmp-input",
      type: "date"
    }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.startDate]])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_21, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_22, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignEnd')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: "fwcmp-d-end",
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => _ctx.form.endDate = $event),
      class: "fwcmp-input",
      type: "date"
    }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.endDate]])])]), _ctx.datesWrong ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignEndBeforeStart')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_24, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('GoalMetric')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: "fwcmp-d-metric",
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => _ctx.form.goalMetric = $event),
      class: "fwcmp-input fwcmp-select browser-default"
    }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.metrics, m => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
        key: m,
        value: m
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`GoalMetric_${m}`)), 9, CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_27);
    }), 128))], 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.form.goalMetric]])]), _ctx.form.goalMetric !== 'none' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_28, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_29, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.targetLabel), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
      id: "fwcmp-d-target",
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => _ctx.form.goalTarget = $event),
      class: "fwcmp-input",
      type: "number",
      min: "0",
      step: "any",
      inputmode: "decimal"
    }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.goalTarget]])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.form.goalMetric === 'conversions' || _ctx.form.goalMetric === 'revenue' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 7
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_30, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('MatomoGoal')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("select", {
      id: "fwcmp-d-goal",
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => _ctx.form.idGoal = $event),
      class: "fwcmp-input fwcmp-select browser-default"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("option", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('AllGoals')), 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.goals, g => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("option", {
        key: g.idgoal,
        value: `${g.idgoal}`
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(g.name), 9, CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_32);
    }), 128))], 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelSelect"], _ctx.form.idGoal]])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("label", CampaignDetailsPanelvue_type_template_id_88a44d2c_hoisted_33, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Note')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("textarea", {
      id: "fwcmp-d-notes",
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => _ctx.form.notes = $event),
      class: "fwcmp-input fwcmp-note browser-default",
      rows: "3",
      maxlength: "2000"
    }, null, 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vModelText"], _ctx.form.notes]]), _ctx.existingDetails ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
      key: 8,
      severity: "warning"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignHasDetails', _ctx.existingDetails.campaign)) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "btn btn-outline fwcmp-retry",
        onClick: _cache[9] || (_cache[9] = (...args) => _ctx.editExisting && _ctx.editExisting(...args))
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.existingDetails.archived ? _ctx.tr('RestoreAndEdit') : _ctx.tr('EditExistingDetails')), 1)]),
      _: 1
    })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.panelError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
      key: 9,
      severity: "danger",
      role: "alert"
    }, {
      default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.panelError), 1)]),
      _: 1
    })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 32)]),
    _: 1
  }, 8, ["open", "title", "close-label", "scope-class"]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignDetailsPanel.vue?vue&type=template&id=88a44d2c

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignDetailsPanel.vue?vue&type=script&lang=ts






const CampaignDetailsPanelvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
const METRICS = ['none', 'visits', 'conversions', 'revenue'];
function emptyDetails() {
  return {
    campaign: '',
    name: '',
    startDate: '',
    endDate: '',
    goalMetric: 'none',
    goalTarget: '',
    idGoal: '',
    notes: ''
  };
}
/* harmony default export */ var CampaignDetailsPanelvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    open: {
      type: Boolean,
      required: true
    },
    /** the campaign to edit or to start from (its value prefilled); null for an empty new one */
    row: {
      type: Object,
      default: null
    },
    /** the campaigns on the page, to point out a value that has details already */
    rows: {
      type: Array,
      default: () => []
    },
    /** the website's currency code (ISO 4217), for a revenue goal */
    currency: {
      type: String,
      default: ''
    },
    /** the page's class, so its styles reach the panel (it is rendered at the end of <body>) */
    scopeClass: {
      type: String,
      default: ''
    }
  },
  emits: ['update:open', 'changed'],
  components: {
    Alert: external_CoreHome_["Alert"],
    SidePanel: SidePanel
  },
  data() {
    return {
      goals: [],
      editingCampaign: '',
      editingName: '',
      form: emptyDetails(),
      panelError: '',
      saving: false,
      campaignMissing: false,
      existingSaved: null,
      workspace: null,
      checkingWorkspace: false,
      checkSeq: 0,
      openSeq: 0,
      workspaceError: '',
      createdParameter: '',
      valueError: '',
      ownValue: false,
      fixedValue: '',
      rowAppUrl: ''
    };
  },
  watch: {
    open(isOpen) {
      if (isOpen) {
        this.start(this.row);
      }
    },
    'form.campaign': function onCampaignTyped() {
      this.valueError = '';
      const typed = this.form.campaign.trim().toLowerCase();
      if (this.existingSaved && typed !== this.existingSaved.campaign) {
        this.existingSaved = null;
      }
    }
  },
  mounted() {
    if (this.open) {
      this.start(this.row);
    }
  },
  computed: {
    /** a new campaign that is also created in the workspace */
    toWorkspace() {
      return !!this.workspace && !this.editingCampaign && !this.fixedValue;
    },
    metrics() {
      return METRICS;
    },
    datesWrong() {
      return this.form.startDate !== '' && this.form.endDate !== '' && this.form.endDate < this.form.startDate;
    },
    panelTitle() {
      if (this.editingCampaign) {
        return this.tr('DetailsOf', this.editingName || this.editingCampaign);
      }
      return this.fixedValue ? this.tr('DetailsOf', this.form.name || this.fixedValue) : this.tr('NewCampaign');
    },
    /** saved details for the value typed into "New campaign", from the page or from the save */
    existingDetails() {
      if (this.editingCampaign) {
        return null;
      }
      if (this.existingSaved) {
        return {
          campaign: this.existingSaved.campaign,
          archived: this.existingSaved.archived
        };
      }
      const key = this.form.campaign.trim().replace(/\s+/g, ' ').toLowerCase();
      const row = key === '' ? undefined : this.rows.find(r => r.campaign === key && r.hasDetails);
      return row ? {
        campaign: row.campaign,
        archived: row.phase === 'archived'
      } : null;
    },
    targetLabel() {
      return this.form.goalMetric === 'revenue' && this.currency ? this.tr('GoalTargetIn', this.currency) : this.tr('GoalTarget');
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(CampaignDetailsPanelvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    start(row) {
      this.openSeq += 1;
      this.saving = false;
      this.panelError = '';
      this.campaignMissing = false;
      this.existingSaved = null;
      this.workspace = null;
      this.workspaceError = '';
      this.createdParameter = '';
      this.valueError = '';
      this.ownValue = false;
      this.checkSeq += 1;
      this.checkingWorkspace = false;
      this.editingCampaign = row && row.hasDetails ? row.campaign : '';
      this.fixedValue = row && !row.hasDetails ? row.campaign : '';
      this.rowAppUrl = row && row.platform && row.platform.appUrl ? row.platform.appUrl : '';
      this.editingName = row && row.hasDetails ? row.name || '' : '';
      this.form = emptyDetails();
      if (row) {
        this.form.campaign = row.campaign;
        this.form.name = row.name || '';
        this.form.startDate = row.startDate || '';
        this.form.endDate = row.endDate || '';
        this.form.notes = row.notes || '';
        // the saved goal, not its progress: that is empty before the start, and saving the form
        // would then clear the goal
        const goal = row.savedGoal;
        if (goal) {
          this.form.goalMetric = goal.metric;
          this.form.goalTarget = goal.target === null ? '' : `${goal.target}`;
          this.form.idGoal = goal.idGoal === null ? '' : `${goal.idGoal}`;
        }
      }
      if (this.goals.length === 0) {
        fetchGoals(this.idSite).then(goals => {
          this.goals = goals;
        }).catch(() => undefined);
      }
      // only "New campaign" goes to the workspace; "Add details" of a value
      // Matomo counts or links already stays in this Matomo
      if (row === null) {
        this.checkWorkspace();
      }
    },
    /** connected: open the value field (the workspace would form the value from the name) */
    setOwnValue() {
      this.ownValue = true;
      this.$nextTick(() => {
        const field = document.getElementById('fwcmp-d-campaign');
        if (field) {
          field.focus();
        }
      });
    },
    checkWorkspace() {
      const seq = this.checkSeq;
      this.checkingWorkspace = true;
      fetchConnectionStatus().then(status => {
        if (status.mode !== 'connected' || !status.connected) {
          return undefined;
        }
        const workspace = status.workspace ? status.workspace.name : '';
        return fetchPlatformConvention(this.idSite).then(answer => {
          if (seq === this.checkSeq && !this.editingCampaign) {
            this.workspace = {
              workspace,
              website: answer.website.name
            };
            // a value typed while the check ran stays in sight
            this.ownValue = this.form.campaign.trim() !== '';
          }
        }).catch(e => {
          // a website the workspace does not have: details only, as without a connection
          const {
            reason
          } = splitPlatformError(e && e.message ? plainText(e.message) : '');
          if (seq === this.checkSeq && reason !== 'no_website') {
            this.workspaceError = this.tr('CampaignWorkspaceUnavailable');
          }
        });
      }).catch(() => undefined).finally(() => {
        if (seq === this.checkSeq) {
          this.checkingWorkspace = false;
        }
      });
    },
    saveDetails() {
      if (this.saving || this.checkingWorkspace || this.datesWrong) {
        return;
      }
      // with the workspace the value may stay empty: Feinwerk Campaigns forms it from the name
      const nameOnly = this.toWorkspace && this.form.name.trim() !== '';
      if (!this.editingCampaign && !this.fixedValue && this.form.campaign.trim() === '' && !nameOnly) {
        this.campaignMissing = true;
        const field = document.getElementById(this.toWorkspace ? 'fwcmp-d-name' : 'fwcmp-d-campaign');
        if (field) {
          field.focus();
        }
        return;
      }
      this.campaignMissing = false;
      this.saving = true;
      const seq = this.openSeq;
      // the form as it is now: closing and opening the panel while this save runs replaces it
      const form = Object.assign({}, this.form);
      this.panelError = '';
      this.valueError = '';
      let request;
      if (this.editingCampaign) {
        request = updateCampaign(this.idSite, form).then(campaign => ({
          campaign,
          existed: false
        }));
      } else if (this.toWorkspace) {
        // first in the workspace, then the details here under the value the workspace gave it;
        // after a half-finished save only the details are tried again
        const value = form.campaign.trim();
        const created = this.createdParameter ? Promise.resolve(this.createdParameter) : addPlatformCampaign(this.idSite, form.name.trim() || value, value, form.startDate, form.endDate).then(answer => {
          if (seq === this.openSeq) {
            this.createdParameter = answer.campaign.parameter;
            this.form.campaign = answer.campaign.parameter;
          }
          return answer.campaign.parameter;
        });
        request = created.then(parameter => addCampaign(this.idSite, Object.assign(Object.assign({}, form), {}, {
          campaign: parameter
        })));
      } else {
        request = addCampaign(this.idSite, form);
      }
      request.then(r => {
        if (seq !== this.openSeq) {
          // the panel was closed and opened again meanwhile: only the list learns of the save
          if (!r.existed) {
            this.$emit('changed');
          }
          return;
        }
        if (r.existed) {
          // nothing was saved: the value has details already; the panel stays with what was typed
          this.existingSaved = r.campaign;
          return;
        }
        this.$emit('update:open', false);
        this.$emit('changed');
      }).catch(e => {
        if (seq !== this.openSeq) {
          return;
        }
        const {
          reason,
          text
        } = splitPlatformError(e && e.message ? plainText(e.message) : '');
        if (this.toWorkspace && this.createdParameter) {
          this.panelError = this.tr('CampaignCreatedInWorkspaceOnly', this.createdParameter, text);
        } else if (this.toWorkspace && reason === 'validation' && this.form.campaign.trim() !== '') {
          // the typed value does not fit the workspace's naming convention: said at the field
          this.valueError = this.tr('CampaignValueNotInConvention');
          const field = document.getElementById('fwcmp-d-campaign');
          if (field) {
            field.focus();
          }
        } else {
          this.panelError = text || this.tr('CampaignSaveFailed');
        }
      }).finally(() => {
        if (seq === this.openSeq) {
          this.saving = false;
        }
      });
    },
    /** switches the panel to the saved details of the typed value (restored first if archived) */
    editExisting() {
      const existing = this.existingDetails;
      if (!existing) {
        return;
      }
      const row = this.rows.find(r => r.campaign === existing.campaign);
      const restore = existing.archived ? archiveCampaign(this.idSite, existing.campaign, false) : Promise.resolve(null);
      restore.then(() => {
        const saved = this.existingSaved;
        if (row && !saved) {
          this.start(row);
        } else if (saved) {
          this.fillFromDetails(saved);
        }
        if (existing.archived) {
          this.$emit('changed');
        }
      }).catch(e => {
        this.panelError = e && e.message ? plainText(e.message) : this.tr('CampaignRestoreFailed');
      });
    },
    fillFromDetails(d) {
      this.existingSaved = null;
      this.editingCampaign = d.campaign;
      this.editingName = d.name || '';
      this.form = {
        campaign: d.campaign,
        name: d.name || '',
        startDate: d.startDate || '',
        endDate: d.endDate || '',
        goalMetric: d.goal ? d.goal.metric : 'none',
        goalTarget: d.goal && d.goal.target !== null ? `${d.goal.target}` : '',
        idGoal: d.goal && d.goal.idGoal !== null ? `${d.goal.idGoal}` : '',
        notes: d.notes || ''
      };
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignDetailsPanel.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignDetailsPanel.vue



CampaignDetailsPanelvue_type_script_lang_ts.render = CampaignDetailsPanelvue_type_template_id_88a44d2c_render

/* harmony default export */ var CampaignDetailsPanel = (CampaignDetailsPanelvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignPage.vue?vue&type=template&id=4b9cec9a

const CampaignPagevue_type_template_id_4b9cec9a_hoisted_1 = ["aria-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_2 = ["href"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_3 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, " › ", -1);
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_4 = {
  class: "fwcmp-campaign__head"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_5 = {
  class: "fwcmp-campaign__name"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_6 = ["href"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_7 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "fwcmp-campaign__sep",
  "aria-hidden": "true"
}, "›", -1);
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_8 = {
  key: 0,
  class: "fwcmp-card__value"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_9 = ["href", "title", "aria-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_10 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_11 = {
  class: "fwcmp-badge"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_12 = ["href", "aria-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_13 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_14 = {
  class: "fwcmp-campaign__when"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_15 = {
  key: 0,
  class: "fwcmp-hint fwcmp-spellings fwcmp-campaign__spellings"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_16 = ["href", "aria-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_17 = {
  class: "fwcmp-campaign__kpis"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_18 = {
  class: "fwcmp-hint fwcmp-campaign__window"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_19 = {
  ref: "actions",
  class: "fwcmp-campaign__actions"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_20 = {
  key: 1,
  class: "fwcmp-hint fwcmp-campaign__segment"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_21 = ["aria-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_22 = ["id", "aria-selected", "aria-controls", "tabindex", "onClick"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_23 = {
  id: "fwcmp-panel-prepare",
  role: "tabpanel",
  "aria-labelledby": "fwcmp-tab-prepare",
  class: "fwcmp-tabpanel"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_24 = {
  class: "fwcmp-step__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_25 = {
  class: "fwcmp-livecard__values"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_26 = {
  key: 0
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_27 = {
  class: "fwcmp-step__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_28 = {
  class: "fwcmp-checklist__items fwcmp-campaign__checks"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_29 = {
  class: "fwcmp-checklist__mark",
  "aria-hidden": "true"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_30 = {
  class: "fwcmp-sr-only"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_31 = {
  class: "fwcmp-checklist__text"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_32 = {
  class: "fwcmp-step__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_33 = {
  key: 0,
  class: "fwcmp-quality__none"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_34 = {
  key: 1,
  class: "fwcmp-tablewrap"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_35 = {
  class: "entityTable dataTable fwcmp-table"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_36 = {
  class: "fwcmp-table__actions"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_37 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_38 = ["title"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_39 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_40 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_41 = ["title"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_42 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_43 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_44 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_45 = ["aria-label", "onClick"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_46 = ["aria-label", "onClick"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_47 = {
  id: "fwcmp-panel-progress",
  role: "tabpanel",
  "aria-labelledby": "fwcmp-tab-progress",
  class: "fwcmp-tabpanel"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_48 = {
  key: 0,
  class: "fwcmp-goal"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_49 = {
  class: "fwcmp-goal__label"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_50 = ["aria-valuenow", "aria-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_51 = {
  key: 1,
  class: "fwcmp-hint"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_52 = {
  key: 2,
  class: "fwcmp-campaign__chart"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_53 = {
  key: 0,
  class: "fwcmp-hint"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_54 = {
  class: "fwcmp-step__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_55 = {
  key: 0,
  class: "fwcmp-quality__none"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_56 = {
  key: 2,
  class: "fwcmp-tablewrap"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_57 = {
  class: "entityTable dataTable fwcmp-table fwcmp-campaign__links"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_58 = {
  class: "fwcmp-table__num"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_59 = {
  class: "fwcmp-table__num"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_60 = {
  key: 1
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_61 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_62 = {
  class: "fwcmp-table__mainvalue"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_63 = {
  key: 0,
  class: "fwcmp-table__note"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_64 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_65 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_66 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_67 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "-", -1);
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_68 = {
  class: "fwcmp-sr-only"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_69 = {
  key: 1,
  class: "fwcmp-table__value"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_70 = {
  key: 0,
  class: "fwcmp-table__basis"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_71 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_72 = ["data-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_73 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  "aria-hidden": "true"
}, "-", -1);
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_74 = {
  class: "fwcmp-sr-only"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_75 = {
  key: 2,
  class: "fwcmp-table__note"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_76 = {
  id: "fwcmp-panel-result",
  role: "tabpanel",
  "aria-labelledby": "fwcmp-tab-result",
  class: "fwcmp-tabpanel"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_77 = {
  class: "fwcmp-campaign__verdict"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_78 = {
  class: "fwcmp-hint"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_79 = {
  class: "fwcmp-campaign__verdict"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_80 = {
  class: "fwcmp-hint"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_81 = {
  key: 2,
  class: "fwcmp-hint fwcmp-campaign__nogoal"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_82 = {
  class: "fwcmp-campaign__best"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_83 = {
  class: "fwcmp-campaign__best"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_84 = {
  key: 5,
  class: "fwcmp-hint"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_85 = {
  class: "fwcmp-step__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_86 = {
  key: 6,
  class: "fwcmp-campaign__notes"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_87 = {
  key: 7,
  class: "fwcmp-quality__none"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_88 = {
  class: "fwcmp-step__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_89 = {
  class: "fwcmp-campaign__analyse"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_90 = ["href"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_91 = ["aria-label"];
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_92 = {
  class: "fwcmp-summary__bar"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_93 = {
  class: "fwcmp-summary__kicker"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_94 = {
  class: "fwcmp-summary__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_95 = {
  class: "fwcmp-summary__lead"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_96 = {
  class: "fwcmp-quality__tiles"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_97 = {
  class: "fwcmp-quality__tile"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_98 = {
  class: "fwcmp-quality__big"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_99 = {
  class: "fwcmp-quality__tile"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_100 = {
  class: "fwcmp-quality__big"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_101 = {
  class: "fwcmp-quality__tile"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_102 = {
  class: "fwcmp-quality__big"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_103 = {
  class: "fwcmp-step__title"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_104 = {
  class: "fwcmp-campaign__notes"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_105 = {
  class: "fwcmp-summary__footer"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_106 = {
  key: "ad-line"
};
const CampaignPagevue_type_template_id_4b9cec9a_hoisted_107 = {
  key: "page-line"
};
function CampaignPagevue_type_template_id_4b9cec9a_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_ActionMenu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActionMenu");
  const _component_WidgetLoader = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("WidgetLoader");
  const _component_PerLinkHint = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PerLinkHint");
  const _component_CampaignDetailsPanel = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("CampaignDetailsPanel");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  const _component_PromoLine = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PromoLine");
  const _directive_content_table = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDirective"])("content-table");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-pages", {
      'is-summary': _ctx.summary
    }])
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.loading
  }, null, 8, ["loading"]), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 0,
    severity: "danger"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[0] || (_cache[0] = (...args) => _ctx.load && _ctx.load(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.campaign && !_ctx.results ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("nav", {
    key: 1,
    class: "fwcmp-crumbs",
    "aria-label": _ctx.tr('Overview')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.pageUrl('')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Overview')), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_2), CampaignPagevue_type_template_id_4b9cec9a_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.campaign), 1)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.campaign && _ctx.results ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", CampaignPagevue_type_template_id_4b9cec9a_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    class: "fwcmp-campaign__back",
    href: _ctx.pageUrl('')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Overview')), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_6), CampaignPagevue_type_template_id_4b9cec9a_hoisted_7, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label(_ctx.results.campaign)), 1)]), _ctx.results.campaign.name ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", CampaignPagevue_type_template_id_4b9cec9a_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.results.campaign.campaign), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.results.campaign.platform && _ctx.results.campaign.platform.appUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 1,
    class: "fwcmp-applink",
    href: _ctx.results.campaign.platform.appUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('PlatformOpenCampaignTooltip'),
    "aria-label": _ctx.tr('PlatformOpenCampaignOf', _ctx.label(_ctx.results.campaign))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Feinwerk Campaigns"), CampaignPagevue_type_template_id_4b9cec9a_hoisted_10], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_9)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.statusKey(_ctx.results.campaign))), 1), _ctx.startUrl(_ctx.results.campaign) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 2,
    class: "fwcmp-applink fwcmp-startlink",
    href: _ctx.startUrl(_ctx.results.campaign),
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": _ctx.tr('PlatformStartCampaignOf', _ctx.label(_ctx.results.campaign))
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformStartCampaign')), 1), CampaignPagevue_type_template_id_4b9cec9a_hoisted_13], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_12)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.periodText(_ctx.results.campaign)), 1), _ctx.dayOf ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.dayOf), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), _ctx.results.campaign.spellings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_15, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countsAlso(_ctx.results.campaign.spellings, _ctx.tr)) + " ", 1), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.qualityUrl(_ctx.results.campaign.spellings[0]),
    "aria-label": _ctx.tr('LabelValue', _ctx.tr('SpellingsChange'), _ctx.label(_ctx.results.campaign))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SpellingsChange')), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_16)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", CampaignPagevue_type_template_id_4b9cec9a_hoisted_17, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Visits')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(_ctx.results.totals.visits)), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Conversions')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(_ctx.results.totals.conversions)), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Revenue')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.money(_ctx.results.totals.revenue)), 1)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.windowText), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    onClick: _cache[1] || (_cache[1] = $event => _ctx.openBuilder(_ctx.results.campaign.campaign))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActionMenu, {
    items: _ctx.menuItems,
    label: _ctx.tr('MoreActionsOf', _ctx.label(_ctx.results.campaign)),
    onSelect: _ctx.menuSelect
  }, null, 8, ["items", "label", "onSelect"])], 512), _ctx.segmentWaits ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SegmentNotProcessed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: "fwcmp-tabs",
    role: "tablist",
    "aria-label": _ctx.label(_ctx.results.campaign)
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.tabs, t => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      id: `fwcmp-tab-${t}`,
      key: t,
      type: "button",
      role: "tab",
      class: "fwcmp-tab",
      "aria-selected": _ctx.tab === t ? 'true' : 'false',
      "aria-controls": `fwcmp-panel-${t}`,
      tabindex: _ctx.tab === t ? 0 : -1,
      onClick: $event => _ctx.selectTab(t),
      onKeydown: [_cache[2] || (_cache[2] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.moveTab(1), ["prevent"]), ["right"])), _cache[3] || (_cache[3] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.moveTab(-1), ["prevent"]), ["left"]))]
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`Tab_${t}`)), 41, CampaignPagevue_type_template_id_4b9cec9a_hoisted_22);
  }), 128))], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_21), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", CampaignPagevue_type_template_id_4b9cec9a_hoisted_23, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_24, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('KeyData')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", CampaignPagevue_type_template_id_4b9cec9a_hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignPeriod')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.periodText(_ctx.results.campaign)), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignValue')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.results.campaign.campaign), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('GoalMetric')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalTargetText), 1)]), _ctx.results.campaign.notes ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_26, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Note')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.results.campaign.notes), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StartChecklist')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", CampaignPagevue_type_template_id_4b9cec9a_hoisted_28, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.checks, c => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: c.key,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
        'is-done': c.done
      })
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_29, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(c.done ? '✓' : '○'), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_30, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(c.done ? _ctx.tr('Done') : _ctx.tr('Open')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(c.done ? _ctx.tr(`Check_${c.key}`) : _ctx.tr(`Check_${c.key}_todo`)), 1)], 2);
  }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_32, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignLinks')) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.results.links.length) + ")", 1), !_ctx.results.links.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_33, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NoCampaignLinks')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_34, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("table", CampaignPagevue_type_template_id_4b9cec9a_hoisted_35, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Channel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FieldContent')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('FieldTargetUrl')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StartDate')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LinkStatusHead')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", CampaignPagevue_type_template_id_4b9cec9a_hoisted_36, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Actions')), 1)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.results.links, item => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: item.link.idLink
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('Channel')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.channel(item.link)) + " ", 1), item.link.platform && item.link.platform.shortUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", {
      key: 0,
      class: "fwcmp-shortpill",
      title: item.link.platform.shortUrl
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.link.platform.shortUrl.replace(/^https?:\/\//i, '')), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_38)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_37), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('FieldContent')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.detail(item.link)), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_39), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: "fwcmp-table__target",
      "data-label": _ctx.tr('FieldTargetUrl')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      title: item.link.url
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.shortTarget(item.link.targetUrl)), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_41)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_40), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('StartDate')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.link.startDate ? _ctx.day(item.link.startDate) : ''), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_42), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('LinkStatusHead')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-badge fwcmp-badge--${item.link.status}`)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`LinkStatus_${item.link.status}`)), 3)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_43), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: "fwcmp-table__actions",
      "data-label": _ctx.tr('Actions')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-action",
      "aria-label": _ctx.tr('CopyLinkOf', item.link.values.campaign),
      onClick: $event => _ctx.copyLink(item.link)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.copiedLink === item.link.idLink ? _ctx.tr('Copied') : _ctx.tr('Copy')), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_45), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "fwcmp-action",
      "aria-label": _ctx.tr('EditLinkOf', item.link.values.campaign),
      onClick: $event => _ctx.openLink(item.link.idLink)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Edit')), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_46)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_44)]);
  }), 128))])])), [[_directive_content_table]])]))], 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], _ctx.tab === 'prepare']]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", CampaignPagevue_type_template_id_4b9cec9a_hoisted_47, [_ctx.results.campaign.goal ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_48, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_49, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalText), 1), _ctx.timeShare !== null ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TimePassed', `${_ctx.timeShare} %`)), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
    class: "fwcmp-goal__bar",
    role: "progressbar",
    "aria-valuenow": Math.min(100, _ctx.percent(_ctx.results.campaign)),
    "aria-valuemin": "0",
    "aria-valuemax": "100",
    "aria-label": _ctx.goalText
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
    class: "fwcmp-goal__fill",
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])({
      width: `${Math.min(100, _ctx.percent(_ctx.results.campaign))}%`
    })
  }, null, 4)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_50)])) : _ctx.goalSet ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_51, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalLine), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.warnings, w => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
      key: w,
      class: "fwcmp-msg fwcmp-msg--warning"
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(w), 1);
  }), 128)), _ctx.chartSeen && _ctx.chartParams ? Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_52, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_WidgetLoader, {
    "widget-params": _ctx.chartParams,
    "widget-name": _ctx.tr('VisitsPerDay')
  }, null, 8, ["widget-params", "widget-name"]), _ctx.spellingsBeyondGraph ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_53, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.spellingsBeyondGraph), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512)), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], _ctx.tab === 'progress']]) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.showsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 3
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_54, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PerLink')), 1), !_ctx.results.links.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_55, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NoCampaignLinks')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.linksWithout && _ctx.results.links.length > 1 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PerLinkHint, {
    key: 1,
    class: "fwcmp-campaign__perlink",
    "mcr-active": _ctx.mcrActive,
    "marketplace-url": _ctx.marketplaceUrl,
    without: _ctx.countsLinks ? _ctx.linksWithout : 0,
    total: _ctx.results.links.length
  }, null, 8, ["mcr-active", "marketplace-url", "without", "total"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.results.links.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_56, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("table", CampaignPagevue_type_template_id_4b9cec9a_hoisted_57, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Channel')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LinkStatusHead')), 1), _ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", CampaignPagevue_type_template_id_4b9cec9a_hoisted_58, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Visits')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", CampaignPagevue_type_template_id_4b9cec9a_hoisted_59, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Conversions')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LastVisit')), 1)], 64)) : _ctx.linksHaveStart ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", CampaignPagevue_type_template_id_4b9cec9a_hoisted_60, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('StartDate')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.results.links, item => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: item.link.idLink
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('Channel')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_62, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.channel(item.link)) + " ", 1), _ctx.detail(item.link) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_63, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.detail(item.link)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_61), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('LinkStatusHead')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-badge fwcmp-badge--${item.link.status}`)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`LinkStatus_${item.link.status}`)), 3)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_64), !_ctx.countsLinks && _ctx.linksHaveStart ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", {
      key: 0,
      "data-label": _ctx.tr('StartDate')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.link.startDate ? _ctx.day(item.link.startDate) : ''), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_65)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: "fwcmp-table__num",
      "data-label": _ctx.tr('Visits')
    }, [_ctx.campaignOnly(item) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [CampaignPagevue_type_template_id_4b9cec9a_hoisted_67, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_68, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LastVisitNotPerLink')), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_69, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.results ? _ctx.number(item.results.visits) : '-') + " ", 1), item.results && !_ctx.ownNumbers(item) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_70, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.basisText(item)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]))], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_66), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      class: "fwcmp-table__num",
      "data-label": _ctx.tr('Conversions')
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.results && !_ctx.campaignOnly(item) ? _ctx.number(item.results.conversions) : '-'), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_71), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('LastVisit')
    }, [item.lastVisitDay ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.day(item.lastVisitDay)), 1)], 64)) : _ctx.campaignOnly(item) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 1
    }, [CampaignPagevue_type_template_id_4b9cec9a_hoisted_73, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_74, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LastVisitNotPerLink')), 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", CampaignPagevue_type_template_id_4b9cec9a_hoisted_75, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.neverVisited(item) ? 'NoVisitYet' : 'LastVisitNotPerLink')), 1))], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_72)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
  }), 128))])])), [[_directive_content_table]])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], _ctx.tab === 'progress']]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("section", CampaignPagevue_type_template_id_4b9cec9a_hoisted_76, [_ctx.results.campaign.goal ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_77, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.verdict), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_78, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalText), 1)], 64)) : _ctx.goalSet ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_79, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalSet), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_80, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalNote) + " ", 1), _ctx.canWrite && !_ctx.results.campaign.startDate ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[4] || (_cache[4] = $event => _ctx.panelOpen = true)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('EditDetails')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_81, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ResultGoalHint')) + " ", 1), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 0,
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[5] || (_cache[5] = $event => _ctx.panelOpen = true)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SetGoal')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])), _ctx.rankLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 3
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_82, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BestLink', _ctx.linkSummary(_ctx.ownLinks[0]))), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_83, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('WeakestLink', _ctx.linkSummary(_ctx.ownLinks[_ctx.ownLinks.length - 1]))), 1)], 64)) : _ctx.results.links.length > 1 && !_ctx.countsLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PerLinkHint, {
    key: 4,
    "mcr-active": _ctx.mcrActive,
    "marketplace-url": _ctx.marketplaceUrl
  }, null, 8, ["mcr-active", "marketplace-url"])) : _ctx.results.links.length > 1 && _ctx.ownIdLinks < 2 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_84, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('RankNeedsLinkIds')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_85, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NotesAndLearnings')), 1), _ctx.results.campaign.notes ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_86, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.results.campaign.notes), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_87, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NoNotes')), 1)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_88, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('AnalyseInMatomo')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", CampaignPagevue_type_template_id_4b9cec9a_hoisted_89, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.analyseLinks, a => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: a.text
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: _ctx.analyseUrl(a.category, a.subcategory)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(a.text)), 9, CampaignPagevue_type_template_id_4b9cec9a_hoisted_90)]);
  }), 128))])], 512), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], _ctx.tab === 'result']]), _ctx.summary ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    key: 2,
    ref: "summary",
    class: "fwcmp-summary",
    "aria-label": _ctx.tr('Summary')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_92, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "printButton",
    type: "button",
    class: "btn fwci-primary",
    onClick: _cache[6] || (_cache[6] = (...args) => _ctx.print && _ctx.print(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PrintOrPdf')), 513), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[7] || (_cache[7] = (...args) => _ctx.closeSummary && _ctx.closeSummary(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Close')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_93, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SummaryTitle', _ctx.periodText(_ctx.results.campaign))), 1), _ctx.siteName ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.siteName), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", CampaignPagevue_type_template_id_4b9cec9a_hoisted_94, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalSet ? _ctx.label(_ctx.results.campaign) : _ctx.tr('LabelValue', _ctx.label(_ctx.results.campaign), _ctx.verdict)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_95, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.summaryLead), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", CampaignPagevue_type_template_id_4b9cec9a_hoisted_96, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_97, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Visits')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", CampaignPagevue_type_template_id_4b9cec9a_hoisted_98, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(_ctx.results.totals.visits)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalOf('visits')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_99, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Conversions')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", CampaignPagevue_type_template_id_4b9cec9a_hoisted_100, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(_ctx.results.totals.conversions)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalOf('conversions')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_101, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Revenue')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", CampaignPagevue_type_template_id_4b9cec9a_hoisted_102, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.money(_ctx.results.totals.revenue)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalOf('revenue')), 1)])]), _ctx.rankLinks ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BestLink', _ctx.linkSummary(_ctx.ownLinks[0]))), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('WeakestLink', _ctx.linkSummary(_ctx.ownLinks[_ctx.ownLinks.length - 1]))), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", CampaignPagevue_type_template_id_4b9cec9a_hoisted_103, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NotesAndLearnings')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_104, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.results.campaign.notes || _ctx.tr('NoNotes')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_105, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SummaryFooter', _ctx.today)), 1)], 8, CampaignPagevue_type_template_id_4b9cec9a_hoisted_91)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_CampaignDetailsPanel, {
    open: _ctx.panelOpen,
    "id-site": _ctx.idSite,
    row: _ctx.results.campaign,
    currency: _ctx.currency,
    "scope-class": "fwcmp-pages",
    "onUpdate:open": _cache[8] || (_cache[8] = $event => _ctx.panelOpen = $event),
    onChanged: _ctx.load
  }, null, 8, ["open", "id-site", "row", "currency", "onChanged"])], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.feedback ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FeedbackBar, {
    key: 3,
    class: "fwcmp-page-feedback",
    "id-site": _ctx.idSite,
    topic: "campaign_pages",
    question: _ctx.tr('FeedbackQuestion_campaign_pages'),
    feedback: _ctx.feedback
  }, null, 8, ["id-site", "question", "feedback"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.showsAdLine ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_106, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PromoLine, {
    promo: _ctx.adPromo,
    "dismiss-label": _ctx.tr('PromoDismiss')
  }, null, 8, ["promo", "dismiss-label"])])) : _ctx.results || _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignPagevue_type_template_id_4b9cec9a_hoisted_107, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PromoLine, {
    promo: _ctx.promo,
    "dismiss-label": _ctx.tr('PromoDismiss')
  }, null, 8, ["promo", "dismiss-label"])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 2);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignPage.vue?vue&type=template&id=4b9cec9a

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/ActionMenu.vue?vue&type=template&id=3b200741

const ActionMenuvue_type_template_id_3b200741_hoisted_1 = {
  ref: "root",
  class: "fwcmp-menu"
};
const ActionMenuvue_type_template_id_3b200741_hoisted_2 = ["aria-expanded", "aria-label"];
const ActionMenuvue_type_template_id_3b200741_hoisted_3 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-more-horiz",
  "aria-hidden": "true"
}, null, -1);
const ActionMenuvue_type_template_id_3b200741_hoisted_4 = [ActionMenuvue_type_template_id_3b200741_hoisted_3];
const ActionMenuvue_type_template_id_3b200741_hoisted_5 = ["aria-label"];
const ActionMenuvue_type_template_id_3b200741_hoisted_6 = ["href", "target", "rel", "onClick"];
const ActionMenuvue_type_template_id_3b200741_hoisted_7 = {
  key: 0,
  class: "icon-outlink",
  "aria-hidden": "true"
};
const ActionMenuvue_type_template_id_3b200741_hoisted_8 = ["onClick"];
function ActionMenuvue_type_template_id_3b200741_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", ActionMenuvue_type_template_id_3b200741_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "toggle",
    type: "button",
    class: "fwcmp-action fwcmp-menu__toggle",
    "aria-haspopup": "true",
    "aria-expanded": _ctx.open ? 'true' : 'false',
    "aria-label": _ctx.label,
    onClick: _cache[0] || (_cache[0] = (...args) => _ctx.toggle && _ctx.toggle(...args)),
    onKeydown: _cache[1] || (_cache[1] = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withKeys"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withModifiers"])($event => _ctx.openAt(0), ["prevent"]), ["down"]))
  }, ActionMenuvue_type_template_id_3b200741_hoisted_4, 40, ActionMenuvue_type_template_id_3b200741_hoisted_2), _ctx.open ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", {
    key: 0,
    ref: "list",
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-menu__list", {
      'fwcmp-menu__list--floating': _ctx.floating
    }]),
    style: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeStyle"])(_ctx.floating && _ctx.place ? {
      top: `${_ctx.place.top}px`,
      right: `${_ctx.place.right}px`
    } : undefined),
    role: "menu",
    "aria-label": _ctx.label,
    onKeydown: _cache[2] || (_cache[2] = (...args) => _ctx.onKey && _ctx.onKey(...args))
  }, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.items, item => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: item.key,
      role: "none"
    }, [item.href ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 0,
      class: "fwcmp-menu__item",
      role: "menuitem",
      tabindex: "-1",
      href: item.href,
      target: item.external ? '_blank' : undefined,
      rel: item.external ? 'noopener noreferrer' : undefined,
      onClick: $event => _ctx.close(!!item.external)
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.label), 1), item.external ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", ActionMenuvue_type_template_id_3b200741_hoisted_7)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, ActionMenuvue_type_template_id_3b200741_hoisted_6)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 1,
      type: "button",
      class: "fwcmp-menu__item",
      role: "menuitem",
      tabindex: "-1",
      onClick: $event => _ctx.choose(item.key)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(item.label), 9, ActionMenuvue_type_template_id_3b200741_hoisted_8))]);
  }), 128))], 46, ActionMenuvue_type_template_id_3b200741_hoisted_5)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/ActionMenu.vue?vue&type=template&id=3b200741

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/ActionMenu.vue?vue&type=script&lang=ts

/* harmony default export */ var ActionMenuvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    items: {
      type: Array,
      required: true
    },
    /** the button's accessible name, e.g. "More actions for autumn-deals" */
    label: {
      type: String,
      required: true
    },
    /**
     * the list floats above the page, right-aligned to the button, upwards where the space below
     * ends: for a menu inside a scrolling table, whose box would cut it; a scroll or resize closes
     * it
     */
    floating: {
      type: Boolean,
      default: false
    }
  },
  emits: ['select'],
  data() {
    return {
      open: false,
      place: null
    };
  },
  beforeUnmount() {
    this.unlisten();
  },
  methods: {
    toggle() {
      if (this.open) {
        this.close(true);
      } else {
        this.openAt(0);
      }
    },
    openAt(index) {
      this.open = true;
      document.addEventListener('mousedown', this.outside, true);
      if (this.floating) {
        this.placeBelow();
        window.addEventListener('scroll', this.closeQuietly, true);
        window.addEventListener('resize', this.closeQuietly);
      }
      this.$nextTick(() => {
        if (this.floating) {
          this.placeUpwardsIfNeeded();
        }
        this.focusItem(index);
      });
    },
    /** under the button, its right edge on the button's */
    placeBelow() {
      const toggle = this.$refs.toggle;
      if (!toggle) {
        return;
      }
      const box = toggle.getBoundingClientRect();
      // the width without a classic scroll bar: a fixed element's right counts from there
      const width = document.documentElement.clientWidth;
      this.place = {
        top: box.bottom + 4,
        right: Math.max(8, width - box.right)
      };
    },
    /** where the list would end below the window, it opens above the button */
    placeUpwardsIfNeeded() {
      const toggle = this.$refs.toggle;
      const list = this.$refs.list;
      if (!toggle || !list || !this.place) {
        return;
      }
      const box = toggle.getBoundingClientRect();
      const {
        height
      } = list.getBoundingClientRect();
      if (box.bottom + 4 + height > window.innerHeight - 8) {
        this.place = Object.assign(Object.assign({}, this.place), {}, {
          top: Math.max(8, box.top - 4 - height)
        });
      }
    },
    /** a scroll or resize: the focus goes back to the button only when it was in the list */
    closeQuietly() {
      const list = this.$refs.list;
      const focused = !!list && list.contains(document.activeElement);
      this.close(focused);
    },
    unlisten() {
      document.removeEventListener('mousedown', this.outside, true);
      window.removeEventListener('scroll', this.closeQuietly, true);
      window.removeEventListener('resize', this.closeQuietly);
    },
    close(focusToggle) {
      this.open = false;
      this.unlisten();
      if (focusToggle) {
        const toggle = this.$refs.toggle;
        if (toggle) {
          toggle.focus({
            preventScroll: this.floating
          });
        }
      }
    },
    choose(key) {
      this.close(true);
      this.$emit('select', key);
    },
    outside(event) {
      const root = this.$refs.root;
      if (root && !root.contains(event.target)) {
        this.close(false);
      }
    },
    itemsInDom() {
      const root = this.$refs.root;
      return root ? Array.from(root.querySelectorAll('.fwcmp-menu__item')) : [];
    },
    focusItem(index) {
      const all = this.itemsInDom();
      if (all.length) {
        // a floating list would read the focus's scrolling as a scroll and close
        all[(index + all.length) % all.length].focus({
          preventScroll: this.floating
        });
      }
    },
    onKey(event) {
      const all = this.itemsInDom();
      const current = all.indexOf(document.activeElement);
      const moves = {
        ArrowDown: current + 1,
        ArrowUp: current - 1,
        Home: 0,
        End: all.length - 1
      };
      if (event.key === 'Escape' || event.key === 'Tab') {
        if (event.key === 'Escape') {
          // the menu's Escape is not the page's
          event.preventDefault();
          event.stopPropagation();
        }
        this.close(event.key === 'Escape');
        return;
      }
      if (moves[event.key] !== undefined) {
        event.preventDefault();
        this.focusItem(moves[event.key]);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/ActionMenu.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/ActionMenu.vue



ActionMenuvue_type_script_lang_ts.render = ActionMenuvue_type_template_id_3b200741_render

/* harmony default export */ var ActionMenu = (ActionMenuvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/paidMedium.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * cpc, ppc, paid, sem, display, retargeting and the like, alone or as a word of the medium
 * (paid_social, social-paid, google-ads), but not non-paid
 */
// eslint-disable-next-line max-len
const PAID = /^(?!no[nt]?[-_ .+])((.*[-_ .+])?(cp[acmv]|ppc|ads?)([-_ .+].*)?|(.*[-_ .+])?paid.*|sem|sea|display|retargeting|remarketing)$/i;
/** whether one of the media is an ad's */
function hasPaidMedium(media) {
  return media.some(medium => PAID.test(medium.trim()));
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/goal.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/** whole per cent; a goal just missed never reads 100 % */
function goalPercent(goal) {
  if (!goal || goal.progress === null) {
    return 0;
  }
  const percent = Math.round(goal.progress * 100);
  return goal.value < goal.target ? Math.min(99, percent) : percent;
}
/** the translation key of the verdict, by the numbers and not by the rounded per cent */
function goalVerdict(goal, over) {
  if (goal.progress !== null && goal.value >= goal.target) {
    return goalPercent(goal) > 100 ? 'Result_exceeded' : 'Result_reached';
  }
  return over ? 'Result_missed' : 'Result_interim';
}
/** the saved goal of a campaign that has no progress yet ("Goal: 500 visits"), '' without one */
function goalSetText(row, f) {
  const goal = row.savedGoal;
  if (row.goal || !goal || goal.target === null) {
    return '';
  }
  return f.tr(`GoalSet_${goal.metric}`, goal.metric === 'revenue' ? f.money(goal.target) : f.number(goal.target));
}
/**
 * Without progress a campaign's end lies at least 92 days back or is still to come, so any number
 * of days in between tells the two apart, whatever the time zone.
 */
function endedLongAgo(row) {
  return !!row.endDate && Date.now() - Date.parse(`${row.endDate}T00:00:00Z`) > 60 * 86400000;
}
/**
 * Why there is no progress, by the dates and not by the phase (a campaign can be archived or live
 * before its first day): the start is missing or to come, or the campaign ended too long ago.
 *
 * @param longAgo the text for the last case: the overview reads 92 days, a campaign's page its own
 */
function goalSetNote(row, f, longAgo = 'GoalTooLongAgo') {
  if (!row.startDate) {
    return f.tr('GoalNeedsStart');
  }
  if (endedLongAgo(row)) {
    return f.tr(longAgo);
  }
  return row.phase === 'archived' ? '' : f.tr('GoalCountsFrom', f.day(row.startDate));
}
/** both in one line: "Goal: 500 visits. Progress counts from 12/28." */
function goalSetLine(row, f, longAgo) {
  const text = goalSetText(row, f);
  const note = text ? goalSetNote(row, f, longAgo) : '';
  return note ? `${text}. ${note}` : text;
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/workspaceStatus.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */
/**
 * A workspace campaign shows its real status in Feinwerk Campaigns, and while it is not live a
 * way to start it there. Starting stays in the app, with its start checklist.
 */
const WORKSPACE_STATUSES = ['draft', 'preparing', 'ready', 'live', 'paused', 'ended', 'archived'];
const STARTABLE = ['draft', 'preparing', 'ready', 'paused'];
/** the translation key of the row's status: the workspace's, else the phase */
function statusKey(row) {
  const status = row.platform ? row.platform.status : '';
  return WORKSPACE_STATUSES.includes(status) ? `WorkspaceStatus_${status}` : `CampaignPhase_${row.phase}`;
}
/** the app link where the campaign is started, '' when it is live, ended or not in the workspace */
function startUrl(row) {
  const p = row.platform;
  return p && p.appUrl && STARTABLE.includes(p.status) ? p.appUrl : '';
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignPage.vue?vue&type=script&lang=ts

















const CampaignPagevue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
const TABS = ['prepare', 'progress', 'result'];
/** the class on <html> while the summary is open: only then the print rules apply */
const PRINT_CLASS = 'fwcmp-printing';
/** the top-level copy of the summary that is printed */
const PRINT_ROOT = 'fwcmp-print-root';
function CampaignPagevue_type_script_lang_ts_lang() {
  return document.documentElement.lang || undefined;
}
function utcDay(day) {
  return Date.UTC(Number(day.slice(0, 4)), Number(day.slice(5, 7)) - 1, Number(day.slice(8, 10)));
}
function daysBetween(from, to) {
  return Math.round((utcDay(to) - utcDay(from)) / 86400000);
}
const ANALYSE_LINKS = [{
  category: 'General_Visitors',
  subcategory: 'Live_VisitorLog',
  text: 'AnalyseVisitorLog'
}, {
  category: 'General_Visitors',
  subcategory: 'DevicesDetection_Devices',
  text: 'AnalyseDevices'
}, {
  category: 'General_Actions',
  subcategory: 'General_Pages',
  text: 'AnalysePages'
}, {
  category: 'Goals_Goals',
  subcategory: 'General_Overview',
  text: 'AnalyseGoals'
}];
/* harmony default export */ var CampaignPagevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    canWrite: {
      type: Boolean,
      default: false
    },
    /** the evolution graph's report (MarketingCampaignsReporting.getName while it is active) */
    evolutionApiMethod: {
      type: String,
      default: 'Referrers.getCampaigns'
    },
    /**
     * whether Matomo archives a segment on request here: then the result also links segmented
     * reports (devices, pages, goals), otherwise only the visitor log (needs no archiving)
     */
    segmentReports: {
      type: Boolean,
      default: false
    },
    /** Marketing Campaigns Reporting is active: links with a link ID are counted apart */
    mcrActive: {
      type: Boolean,
      default: false
    },
    /** that plugin's page in Matomo's Marketplace for super users ('' for everyone else) */
    marketplaceUrl: {
      type: String,
      default: ''
    },
    /** the website's currency code (ISO 4217), for revenue */
    currency: {
      type: String,
      default: ''
    },
    siteName: {
      type: String,
      default: ''
    },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: {
      type: Object,
      default: null
    },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: {
      type: Object,
      default: null
    },
    /** the line in its place on the result of an ad campaign; null: none */
    adPromo: {
      type: Object,
      default: null
    }
  },
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    CampaignDetailsPanel: CampaignDetailsPanel,
    FeedbackBar: FeedbackBar,
    PerLinkHint: PerLinkHint,
    PromoLine: PromoLine,
    WidgetLoader: external_CoreHome_["WidgetLoader"],
    ActionMenu: ActionMenu
  },
  directives: {
    ContentTable: external_CoreHome_["ContentTable"]
  },
  data() {
    return {
      loads: 0,
      copiedLink: 0,
      results: null,
      loading: false,
      error: '',
      panelOpen: false,
      summary: false,
      chartSeen: false
    };
  },
  created() {
    this.load();
  },
  beforeUnmount() {
    this.closeSummary();
  },
  watch: {
    campaign() {
      this.closeSummary();
      // another campaign (or back to the list): the old page goes; a reload of the same one keeps
      // it until the answer comes
      this.results = null;
      this.chartSeen = false;
      this.load();
    },
    tab(tab) {
      this.markChartSeen();
      if (tab === 'progress' && this.chartSeen) {
        // a graph kept while hidden keeps the old width: Matomo plots it again on a window resize
        this.$nextTick(() => window.dispatchEvent(new Event('resize')));
      }
    },
    results() {
      this.markChartSeen();
    }
  },
  computed: {
    /** the campaign page's further actions */
    menuItems() {
      if (!this.results) {
        return [];
      }
      const items = [];
      if (this.canWrite) {
        items.push({
          key: 'details',
          label: this.results.campaign.hasDetails ? this.tr('EditDetails') : this.tr('AddDetails')
        });
      }
      items.push({
        key: 'analyse',
        label: this.tr('AnalyseInMatomo'),
        href: this.analyseUrl('General_Visitors', 'Live_VisitorLog')
      });
      items.push({
        key: 'summary',
        label: this.tr('Summary')
      });
      return items;
    },
    /** the campaign value of the open page ('' for the table) */
    campaign() {
      const value = external_CoreHome_["MatomoUrl"].hashParsed.value.campaignPage;
      return typeof value === 'string' ? value : '';
    },
    tabs() {
      return TABS;
    },
    /** a segment is chosen that Matomo only processes in its archiving run */
    segmentWaits() {
      return !this.segmentReports && `${external_CoreHome_["MatomoUrl"].parsed.value.segment || ''}` !== '';
    },
    /** the visitor log always; segmented reports only where Matomo archives a segment on request */
    analyseLinks() {
      return this.segmentReports ? ANALYSE_LINKS : ANALYSE_LINKS.slice(0, 1);
    },
    checks() {
      return this.results ? this.checksFor(this.results) : [];
    },
    /** the result of an ad campaign: the line about its conversions in the tip line's place */
    showsAdLine() {
      return this.tab === 'result' && !!this.adPromo && !!this.results && hasPaidMedium(this.results.links.map(l => l.link.values.medium));
    },
    /** the tab in the hash, else by phase: preparing, running, ended or archived */
    tab() {
      const value = `${external_CoreHome_["MatomoUrl"].hashParsed.value.campaignTab || ''}`;
      if (TABS.includes(value)) {
        return value;
      }
      const phase = this.results ? this.results.campaign.phase : 'running';
      if (phase === 'preparing') {
        return 'prepare';
      }
      return phase === 'running' ? 'progress' : 'result';
    },
    today() {
      return new Date().toLocaleDateString(CampaignPagevue_type_script_lang_ts_lang());
    },
    dayOf() {
      const c = this.results ? this.results.campaign : null;
      if (!c || c.phase !== 'running' || !c.startDate || !c.endDate) {
        return '';
      }
      const total = daysBetween(c.startDate, c.endDate) + 1;
      const done = Math.min(total, daysBetween(c.startDate, this.results.window.to) + 1);
      return this.tr('DayOf', `${done}`, `${total}`);
    },
    /** the share of the campaign's days passed, for the goal line */
    timeShare() {
      const c = this.results ? this.results.campaign : null;
      if (!c || !c.startDate || !c.endDate || c.phase !== 'running') {
        return null;
      }
      const total = daysBetween(c.startDate, c.endDate) + 1;
      const done = daysBetween(c.startDate, this.results.window.to) + 1;
      return Math.max(0, Math.min(100, Math.round(done / total * 100)));
    },
    windowText() {
      if (!this.results) {
        return '';
      }
      const {
        from,
        to,
        complete
      } = this.results.window;
      const c = this.results.campaign;
      if (c.phase === 'preparing' && c.startDate && c.startDate === from && from === to && this.results.series.length === 0) {
        return this.tr('NotStarted', this.day(from));
      }
      const text = this.tr('DaysOfCampaign', this.day(from), this.day(to));
      return complete ? text : `${text} ${this.tr('WindowIncomplete', this.day(from))}`;
    },
    summaryLead() {
      const goal = this.goalText || this.goalLine;
      return goal ? `${this.summaryDaysText} ${goal}` : this.summaryDaysText;
    },
    /** the summary is read without the period selector: only the days it counts */
    summaryDaysText() {
      if (!this.results) {
        return '';
      }
      const {
        from,
        to,
        complete
      } = this.results.window;
      const c = this.results.campaign;
      if (c.phase === 'preparing' && c.startDate && c.startDate === from && from === to && this.results.series.length === 0) {
        return this.tr('NotStarted', this.day(from));
      }
      const text = this.tr('SummaryDays', this.day(from), this.day(to));
      return complete ? text : `${text} ${this.tr('WindowIncomplete', this.day(from))}`;
    },
    goalTargetText() {
      const goal = this.results ? this.results.campaign.savedGoal : null;
      if (!goal || goal.target === null) {
        return this.tr('GoalMetric_none');
      }
      const target = goal.metric === 'revenue' ? this.money(goal.target) : this.number(goal.target);
      return this.tr('LabelValue', this.tr(`GoalMetric_${goal.metric}`), target);
    },
    /** the saved goal while it has no progress yet, and why */
    goalSet() {
      return this.results ? goalSetText(this.results.campaign, this) : '';
    },
    goalLine() {
      return this.results ? goalSetLine(this.results.campaign, this) : '';
    },
    goalNote() {
      return this.results ? goalSetNote(this.results.campaign, this) : '';
    },
    goalText() {
      const c = this.results ? this.results.campaign : null;
      if (!c || !c.goal) {
        return '';
      }
      const {
        metric
      } = c.goal;
      const value = metric === 'revenue' ? this.money(c.goal.value) : this.number(c.goal.value);
      const target = metric === 'revenue' ? this.money(c.goal.target) : this.number(c.goal.target);
      const share = `${this.percent(c)}`;
      return this.tr(`GoalProgress_${metric}`, value, target, share, this.day(c.goal.from));
    },
    /** reached, exceeded, missed, still running, or no goal */
    verdict() {
      const c = this.results ? this.results.campaign : null;
      if (!c || !c.goal) {
        return this.tr('Result_nogoal');
      }
      return this.tr(goalVerdict(c.goal, c.phase === 'ended' || c.phase === 'archived'));
    },
    warnings() {
      if (!this.results) {
        return [];
      }
      const out = this.results.campaign.warnings.map(w => this.tr(`Warning_${w}`));
      this.results.warnings.forEach(w => {
        const item = this.results.links.find(l => l.link.idLink === w.idLink);
        if (item) {
          const name = this.channel(item.link);
          out.push(this.tr('Warning_link_quiet', name, this.day(w.lastVisitDay)));
        }
      });
      return out;
    },
    /**
     * The links under the graph. A single one Matomo does not count apart has the campaign's
     * numbers, which stand above, and is on the preparation tab: it is left out, but not before
     * the campaign has a day to show, or the tab would be empty.
     */
    showsLinks() {
      return !this.results || this.results.links.length !== 1 || this.countsLinks || !this.chartParams;
    },
    /** at least one link is counted apart from the campaign (by its link ID or its keyword) */
    countsLinks() {
      return !!this.results && this.results.links.some(l => !this.campaignOnly(l));
    },
    /** links Matomo counts only with the whole campaign */
    linksWithout() {
      return !this.results ? 0 : this.results.links.filter(l => this.campaignOnly(l)).length;
    },
    /** links with a link ID of their own, also before the campaign starts and has results */
    ownIdLinks() {
      return !this.results ? 0 : this.results.links.filter(l => l.results ? this.ownNumbers(l) : this.mcrActive && !!l.link.values.campaignId).length;
    },
    linksHaveStart() {
      return !!this.results && this.results.links.some(l => !!l.link.startDate);
    },
    /** links counted by their own link ID, most conversions (then visits) first */
    ownLinks() {
      if (!this.results) {
        return [];
      }
      return this.results.links.filter(l => l.results && l.results.basis === 'link_id' && l.results.sharedWith === 1).sort((a, b) => b.results.conversions - a.results.conversions || b.results.visits - a.results.visits);
    },
    /** best and weakest link only when the best has visits and the two differ */
    rankLinks() {
      const links = this.ownLinks;
      if (links.length < 2) {
        return false;
      }
      const best = links[0].results;
      const weakest = links[links.length - 1].results;
      return best.visits > 0 && (best.conversions !== weakest.conversions || best.visits !== weakest.visits);
    },
    /** the graph draws the first spellings only, the numbers count all of them */
    spellingsBeyondGraph() {
      const all = this.results ? this.results.campaign.spellings.length + 1 : 0;
      return all > GRAPH_LINES ? this.tr('GraphSpellingsShown', `${GRAPH_LINES}`, `${all}`) : '';
    },
    /** Matomo's own evolution graph of the campaign row (report: evolutionApiMethod) */
    chartParams() {
      if (!this.results || this.results.series.length === 0) {
        return null;
      }
      return {
        module: 'CoreHome',
        action: 'getRowEvolutionGraph',
        apiMethod: this.evolutionApiMethod,
        label: graphLabel(this.results.campaign.campaign, this.results.campaign.spellings),
        idSite: this.idSite,
        period: 'day',
        date: this.results.window.to,
        // the same days as the numbers above (Matomo's graph reads it, also at 5.0)
        evolution_day_last_n: Math.max(2, daysBetween(this.results.window.from, this.results.window.to) + 1),
        column: 'nb_visits',
        widget: 1
      };
    }
  },
  methods: {
    /** the graph loads the first time the Verlauf tab shows a loaded campaign page */
    markChartSeen() {
      if (this.results && this.tab === 'progress') {
        this.chartSeen = true;
      }
    },
    statusKey: statusKey,
    startUrl: startUrl,
    countsAlso: countsAlso,
    qualityUrl: qualityUrl,
    copyLink(link) {
      const url = link.platform && link.platform.shortUrl ? link.platform.shortUrl : link.url;
      copyText(url).then(() => {
        this.copiedLink = link.idLink;
        window.setTimeout(() => {
          this.copiedLink = 0;
        }, 2000);
      }).catch(() => undefined);
    },
    menuSelect(key) {
      if (key === 'details') {
        this.panelOpen = true;
      } else if (key === 'summary') {
        this.openSummary();
      }
    },
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(CampaignPagevue_type_script_lang_ts_PREFIX + key, ...args);
    },
    load() {
      this.loads += 1;
      const current = this.loads;
      this.loading = true;
      this.error = '';
      const url = external_CoreHome_["MatomoUrl"].parsed.value;
      const segment = `${url.segment || ''}`;
      if (!this.campaign) {
        this.loading = false;
        return;
      }
      const request = fetchCampaignResults(this.idSite, this.campaign, segment).then(r => {
        if (current === this.loads) {
          this.results = r;
        }
      });
      request.catch(e => {
        if (current === this.loads) {
          this.error = e && e.message ? plainText(e.message) : this.tr('LoadFailed');
        }
      }).finally(() => {
        if (current === this.loads) {
          this.loading = false;
        }
      });
    },
    label(row) {
      return row.name || row.campaign;
    },
    number(value) {
      return new Intl.NumberFormat(CampaignPagevue_type_script_lang_ts_lang()).format(value);
    },
    /** as Matomo shows money: no decimals for whole amounts, exactly two otherwise */
    money(value) {
      const digits = Number.isInteger(Math.round(value * 100) / 100) ? 0 : 2;
      if (this.currency) {
        try {
          return new Intl.NumberFormat(CampaignPagevue_type_script_lang_ts_lang(), {
            style: 'currency',
            currency: this.currency,
            minimumFractionDigits: digits,
            maximumFractionDigits: digits
          }).format(value);
        } catch (e) {
          // an unknown currency code: the number alone
        }
      }
      return new Intl.NumberFormat(CampaignPagevue_type_script_lang_ts_lang(), {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      }).format(value);
    },
    day(iso) {
      return shortDay(iso);
    },
    periodText(row) {
      if (row.startDate && row.endDate) {
        return this.tr('FromTo', this.day(row.startDate), this.day(row.endDate));
      }
      if (row.startDate) {
        // a start still to come reads "from", not "since"
        return this.tr(row.phase === 'preparing' ? 'StartsOn' : 'Since', this.day(row.startDate));
      }
      if (row.endDate) {
        return this.tr('Until', this.day(row.endDate));
      }
      return this.tr('NoDates');
    },
    percent(row) {
      return goalPercent(row.goal);
    },
    goalOf(metric) {
      const goal = this.results ? this.results.campaign.goal : null;
      if (!goal || goal.metric !== metric) {
        return '';
      }
      const target = metric === 'revenue' ? this.money(goal.target) : this.number(goal.target);
      return this.tr('OfGoal', target);
    },
    channel(link) {
      return [link.values.source, link.values.medium].filter(v => v !== '').join(' / ') || link.values.campaign;
    },
    detail(link) {
      return [link.values.content, link.values.placement, link.values.keyword].filter(v => v !== '').join(', ');
    },
    shortTarget(url) {
      return url.replace(/^https?:\/\//, '');
    },
    linkSummary(item) {
      const r = item.results;
      const visits = r.visits === 1 ? this.tr('OneVisit') : this.tr('VisitsCount', this.number(r.visits));
      const conversions = r.conversions === 1 ? this.tr('OneConversion') : this.tr('ConversionsCount', this.number(r.conversions));
      return `${this.channel(item.link)} (${visits}, ${conversions})`;
    },
    checksFor(r) {
      const c = r.campaign;
      return [{
        key: 'period',
        done: !!(c.startDate && c.endDate)
      }, {
        key: 'goal',
        done: !!c.savedGoal && c.savedGoal.target !== null
      }, {
        key: 'links',
        done: r.links.length > 0
      }];
    },
    /**
     * Matomo counts the link only with the whole campaign. A campaign that has not started has no
     * results yet: then the link's values say how it will be counted, as on the server.
     */
    campaignOnly(item) {
      if (item.results) {
        return item.results.basis === 'campaign';
      }
      return countedWithCampaign(item.link, this.mcrActive);
    },
    /** what a number counts, and for how many saved links together, as in the saved links */
    basisText(item) {
      const {
        basis,
        sharedWith
      } = item.results;
      const short = this.tr(`ResultsBasisShort_${basis}`);
      return sharedWith > 1 ? `${short}, ${this.tr('ResultsShared', this.number(sharedWith))}` : short;
    },
    /** the link is counted by a link ID of its own that no other saved link carries */
    ownNumbers(item) {
      return !!item.results && item.results.basis === 'link_id' && item.results.sharedWith <= 1;
    },
    /**
     * No visit yet, for a link without a last day: sure only for a link counted on its own, or
     * when nothing at all was counted. A segment takes visits out of the numbers, not of the days.
     */
    neverVisited(item) {
      return !item.results || this.ownNumbers(item) || !item.results.visits && `${external_CoreHome_["MatomoUrl"].parsed.value.segment || ''}` === '';
    },
    pageUrl(campaign) {
      return campaignPageUrl(campaign);
    },
    selectTab(t) {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        campaignTab: t
      }));
    },
    moveTab(step) {
      const next = TABS[(TABS.indexOf(this.tab) + step + TABS.length) % TABS.length];
      this.selectTab(next);
      this.$nextTick(() => {
        const button = document.getElementById(`fwcmp-tab-${next}`);
        if (button) {
          button.focus();
        }
      });
    },
    /** a Matomo report page with the campaign as segment (with the campaign referrer type) */
    analyseUrl(category, subcategory) {
      const c = this.results ? this.results.campaign : null;
      const segment = campaignSegment(c ? c.campaign : '', c ? c.spellings : []);
      const url = external_CoreHome_["MatomoUrl"].parsed.value;
      const base = `idSite=${this.idSite}&period=${encodeURIComponent(`${url.period || 'day'}`)}` + `&date=${encodeURIComponent(`${url.date || 'today'}`)}`;
      return `?module=CoreHome&action=index&${base}#?${base}&category=${category}` + `&subcategory=${subcategory}&segment=${encodeURIComponent(segment)}`;
    },
    openBuilder(campaign) {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: campaignPage_CATEGORY,
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink: null,
        campaign,
        campaignPage: null,
        campaignTab: null
      }));
    },
    openLink(idLink) {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: campaignPage_CATEGORY,
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink,
        campaign: null,
        campaignPage: null,
        campaignTab: null
      }));
    },
    openSummary() {
      this.summary = true;
      document.documentElement.classList.add(PRINT_CLASS);
      window.addEventListener('beforeprint', this.beforePrint);
      window.addEventListener('afterprint', this.afterPrint);
      window.addEventListener('keydown', this.closeOnEscape);
      this.$nextTick(() => {
        const button = this.$refs.printButton;
        if (button) {
          button.focus();
        }
      });
    },
    closeSummary() {
      const wasOpen = this.summary;
      this.summary = false;
      document.documentElement.classList.remove(PRINT_CLASS);
      window.removeEventListener('beforeprint', this.beforePrint);
      window.removeEventListener('afterprint', this.afterPrint);
      window.removeEventListener('keydown', this.closeOnEscape);
      this.afterPrint();
      if (wasOpen) {
        // back to the menu the summary was opened from
        this.$nextTick(() => {
          const actions = this.$refs.actions;
          const button = actions ? actions.querySelector('.fwcmp-menu__toggle') : null;
          if (button) {
            button.focus();
          }
        });
      }
    },
    /** Escape closes the summary wherever the focus is */
    closeOnEscape(event) {
      if (event.key === 'Escape' || event.key === 'Esc') {
        this.closeSummary();
      }
    },
    /** prints a copy of the summary at the page's top level, so Matomo's layout takes no pages */
    beforePrint() {
      this.afterPrint();
      const summary = this.$refs.summary;
      if (!summary) {
        return;
      }
      const root = document.createElement('div');
      root.className = `${PRINT_ROOT} fwcmp-pages`;
      root.appendChild(summary.cloneNode(true));
      document.body.appendChild(root);
    },
    afterPrint() {
      document.querySelectorAll(`.${PRINT_ROOT}`).forEach(node => node.remove());
    },
    print() {
      window.print();
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignPage.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignPage.vue



CampaignPagevue_type_script_lang_ts.render = CampaignPagevue_type_template_id_4b9cec9a_render

/* harmony default export */ var CampaignPage = (CampaignPagevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignTable.vue?vue&type=template&id=54650578

const CampaignTablevue_type_template_id_54650578_hoisted_1 = {
  class: "fwcmp-pages"
};
const CampaignTablevue_type_template_id_54650578_hoisted_2 = {
  class: "fwcmp-step__title fwcmp-pages__group"
};
const CampaignTablevue_type_template_id_54650578_hoisted_3 = ["aria-expanded"];
const CampaignTablevue_type_template_id_54650578_hoisted_4 = {
  class: "fwcmp-disclosure__mark",
  "aria-hidden": "true"
};
const CampaignTablevue_type_template_id_54650578_hoisted_5 = {
  class: "fwcmp-hint"
};
const CampaignTablevue_type_template_id_54650578_hoisted_6 = ["id"];
const CampaignTablevue_type_template_id_54650578_hoisted_7 = {
  class: "entityTable dataTable fwcmp-table fwcmp-pages__table"
};
const CampaignTablevue_type_template_id_54650578_hoisted_8 = ["aria-sort"];
const CampaignTablevue_type_template_id_54650578_hoisted_9 = ["onClick"];
const CampaignTablevue_type_template_id_54650578_hoisted_10 = {
  class: "fwcmp-sort__mark",
  "aria-hidden": "true"
};
const CampaignTablevue_type_template_id_54650578_hoisted_11 = {
  class: "fwcmp-table__rowactions"
};
const CampaignTablevue_type_template_id_54650578_hoisted_12 = {
  class: "fwcmp-sr-only"
};
const CampaignTablevue_type_template_id_54650578_hoisted_13 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_14 = {
  class: "fwcmp-table__mainvalue"
};
const CampaignTablevue_type_template_id_54650578_hoisted_15 = ["href", "aria-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_16 = {
  key: 0,
  class: "fwcmp-card__value"
};
const CampaignTablevue_type_template_id_54650578_hoisted_17 = ["href", "title", "aria-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_18 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const CampaignTablevue_type_template_id_54650578_hoisted_19 = {
  key: 2,
  class: "fwcmp-table__note fwcmp-spellings"
};
const CampaignTablevue_type_template_id_54650578_hoisted_20 = ["href", "aria-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_21 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_22 = {
  class: "fwcmp-table__mainvalue"
};
const CampaignTablevue_type_template_id_54650578_hoisted_23 = {
  "aria-hidden": "true"
};
const CampaignTablevue_type_template_id_54650578_hoisted_24 = {
  class: "fwcmp-sr-only"
};
const CampaignTablevue_type_template_id_54650578_hoisted_25 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_26 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_27 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_28 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_29 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_30 = {
  key: 1,
  class: "fwcmp-table__note"
};
const CampaignTablevue_type_template_id_54650578_hoisted_31 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_32 = ["data-label"];
const CampaignTablevue_type_template_id_54650578_hoisted_33 = {
  class: "fwcmp-table__rowactionsbox"
};
const CampaignTablevue_type_template_id_54650578_hoisted_34 = ["aria-label", "onClick"];
function CampaignTablevue_type_template_id_54650578_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ActionMenu = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActionMenu");
  const _directive_content_table = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveDirective"])("content-table");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", CampaignTablevue_type_template_id_54650578_hoisted_1, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.tableGroups, group => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: group.key
    }, [group.key === 'report' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: 0
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", CampaignTablevue_type_template_id_54650578_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-disclosure",
      "aria-expanded": _ctx.reportOpen ? 'true' : 'false',
      "aria-controls": "fwcmp-pages-reportonly",
      onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('toggle-report'))
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignTablevue_type_template_id_54650578_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.reportOpen ? '▾' : '▸'), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(" " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OnlyCountedGroup')) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.rows.length) + ") ", 1)], 8, CampaignTablevue_type_template_id_54650578_hoisted_3)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignTablevue_type_template_id_54650578_hoisted_5, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OnlyCountedHelp')), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", {
      id: group.key === 'report' ? 'fwcmp-pages-reportonly' : undefined,
      class: "fwcmp-tablewrap"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withDirectives"])((Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("table", CampaignTablevue_type_template_id_54650578_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.columns, col => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("th", {
        key: col.key,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(col.num ? 'fwcmp-table__num' : ''),
        "aria-sort": _ctx.ariaSort(col.key)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcmp-sort",
        onClick: $event => _ctx.sortBy(col.key)
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(col.label), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignTablevue_type_template_id_54650578_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sortKey === col.key ? _ctx.sortDesc ? ' ▾' : ' ▴' : ''), 1)], 8, CampaignTablevue_type_template_id_54650578_hoisted_9)], 10, CampaignTablevue_type_template_id_54650578_hoisted_8);
    }), 128)), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", CampaignTablevue_type_template_id_54650578_hoisted_11, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignTablevue_type_template_id_54650578_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Actions')), 1)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(group.rows, row => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
        key: row.campaign
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwcmp-table__main",
        "data-label": _ctx.tr('FieldCampaign')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignTablevue_type_template_id_54650578_hoisted_14, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
        href: _ctx.pageUrl(row.campaign),
        class: "fwcmp-table__campaign",
        "aria-label": _ctx.tr('OpenCampaign', _ctx.label(row))
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.label(row)), 9, CampaignTablevue_type_template_id_54650578_hoisted_15), row.name ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("code", CampaignTablevue_type_template_id_54650578_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.campaign), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.platform && row.platform.appUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 1,
        class: "fwcmp-applink",
        href: row.platform.appUrl,
        target: "_blank",
        rel: "noopener noreferrer",
        title: _ctx.tr('PlatformOpenCampaignTooltip'),
        "aria-label": _ctx.tr('PlatformOpenCampaignOf', _ctx.label(row))
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Feinwerk Campaigns"), CampaignTablevue_type_template_id_54650578_hoisted_18], 8, CampaignTablevue_type_template_id_54650578_hoisted_17)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), row.spellings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", CampaignTablevue_type_template_id_54650578_hoisted_19, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countsAlso(row.spellings, _ctx.tr)) + " ", 1), _ctx.canWrite ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
        key: 0,
        href: _ctx.qualityUrl(row.spellings[0]),
        "aria-label": _ctx.tr('LabelValue', _ctx.tr('SpellingsChange'), _ctx.label(row))
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SpellingsChange')), 9, CampaignTablevue_type_template_id_54650578_hoisted_20)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 8, CampaignTablevue_type_template_id_54650578_hoisted_13), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        "data-label": _ctx.tr('LinkStatusHead')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignTablevue_type_template_id_54650578_hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.statusKey(row))) + " ", 1), (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(row.warnings, w => {
        return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
          key: w,
          class: "fwcmp-msg fwcmp-msg--warning fwcmp-table__warning"
        }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignTablevue_type_template_id_54650578_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`ShortWarning_${w}`)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", CampaignTablevue_type_template_id_54650578_hoisted_24, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`Warning_${w}`)), 1)]);
      }), 128))])], 8, CampaignTablevue_type_template_id_54650578_hoisted_21), _ctx.show.period ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", {
        key: 0,
        "data-label": _ctx.tr('CampaignPeriod')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tablePeriodText(row)), 9, CampaignTablevue_type_template_id_54650578_hoisted_25)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwcmp-table__num",
        "data-label": _ctx.tr('Visits')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(row.period.visits)), 9, CampaignTablevue_type_template_id_54650578_hoisted_26), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwcmp-table__num",
        "data-label": _ctx.tr('Conversions')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(row.period.conversions)), 9, CampaignTablevue_type_template_id_54650578_hoisted_27), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwcmp-table__num fwcmp-nowrap",
        "data-label": _ctx.tr('Revenue')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.money(row.period.revenue)), 9, CampaignTablevue_type_template_id_54650578_hoisted_28), _ctx.show.goal ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", {
        key: 1,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(row.goal ? 'fwcmp-nowrap' : ''),
        "data-label": _ctx.tr('GoalProgressHead')
      }, [row.goal ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 0
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.percent(row)) + " %", 1)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", CampaignTablevue_type_template_id_54650578_hoisted_30, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.goalSet(row)), 1))], 10, CampaignTablevue_type_template_id_54650578_hoisted_29)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.show.links ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("td", {
        key: 2,
        "data-label": _ctx.tr('Links')
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.statesText(row)), 9, CampaignTablevue_type_template_id_54650578_hoisted_31)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
        class: "fwcmp-table__rowactions",
        "data-label": _ctx.tr('Actions')
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", CampaignTablevue_type_template_id_54650578_hoisted_33, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
        type: "button",
        class: "fwcmp-action",
        "aria-label": _ctx.tr('NewLinkFor', _ctx.label(row)),
        onClick: $event => _ctx.$emit('new-link', row)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 9, CampaignTablevue_type_template_id_54650578_hoisted_34), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActionMenu, {
        floating: "",
        items: _ctx.menuItems(row),
        label: _ctx.tr('MoreActionsOf', _ctx.label(row)),
        onSelect: $event => _ctx.select(row, $event)
      }, null, 8, ["items", "label", "onSelect"])])], 8, CampaignTablevue_type_template_id_54650578_hoisted_32)]);
    }), 128))])])), [[_directive_content_table]])], 8, CampaignTablevue_type_template_id_54650578_hoisted_6), [[external_commonjs_vue_commonjs2_vue_root_Vue_["vShow"], group.key !== 'report' || _ctx.reportOpen]])], 64);
  }), 128))]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignTable.vue?vue&type=template&id=54650578

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignTable.vue?vue&type=script&lang=ts








const CampaignTablevue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
function CampaignTablevue_type_script_lang_ts_lang() {
  return document.documentElement.lang || undefined;
}
/* harmony default export */ var CampaignTablevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    rows: {
      type: Array,
      required: true
    },
    /** the website's currency code (ISO 4217), for revenue */
    currency: {
      type: String,
      default: ''
    },
    canWrite: {
      type: Boolean,
      default: false
    },
    /** the campaign an archive or restore is running for ('' for none) */
    busy: {
      type: String,
      default: ''
    },
    /** the group of values only Matomo counted is open (one state for both views) */
    reportOpen: {
      type: Boolean,
      default: false
    },
    /** Matomo's visitor log of a campaign (the overview builds it with the period of the page) */
    analyseUrl: {
      type: Function,
      required: true
    }
  },
  emits: ['new-link', 'details', 'archive', 'toggle-report'],
  components: {
    ActionMenu: ActionMenu
  },
  directives: {
    ContentTable: external_CoreHome_["ContentTable"]
  },
  computed: {
    /** the sort column ('' keeps the API's order), kept while a campaign page is open */
    sortKey() {
      return tableSort.key;
    },
    sortDesc() {
      return tableSort.desc;
    },
    /** columns every row would leave empty are not shown */
    show() {
      return {
        period: this.rows.some(r => !!(r.startDate || r.endDate)),
        goal: this.rows.some(r => !!r.goal || !!this.goalSet(r)),
        links: this.rows.some(r => r.activeLinks > 0)
      };
    },
    columns() {
      // key, label key, a number column, shown
      const all = [['name', 'FieldCampaign', false, true], ['phase', 'LinkStatusHead', false, true], ['period', 'CampaignPeriod', false, this.show.period], ['visits', 'Visits', true, true], ['conversions', 'Conversions', true, true], ['revenue', 'Revenue', true, true], ['goal', 'GoalProgressHead', false, this.show.goal], ['links', 'Links', false, this.show.links]];
      return all.filter(c => c[3]).map(([key, label, num]) => ({
        key,
        label: this.tr(label),
        num
      }));
    },
    /** planned campaigns, then the folded values only Matomo counted, each sorted */
    tableGroups() {
      const rows = [...this.rows];
      if (this.sortKey) {
        const order = ['running', 'preparing', 'ended', 'archived'];
        const value = r => {
          switch (this.sortKey) {
            case 'name':
              return this.label(r).toLowerCase();
            case 'phase':
              return order.indexOf(r.phase);
            case 'period':
              return r.startDate || r.endDate || '';
            case 'visits':
              return r.period.visits;
            case 'conversions':
              return r.period.conversions;
            case 'revenue':
              return r.period.revenue;
            case 'goal':
              return r.goal && r.goal.progress !== null ? r.goal.progress : -1;
            default:
              return r.activeLinks;
          }
        };
        rows.sort((a, b) => {
          const va = value(a);
          const vb = value(b);
          const cmp = typeof va === 'number' && typeof vb === 'number' ? va - vb : `${va}`.localeCompare(`${vb}`);
          return this.sortDesc ? -cmp : cmp;
        });
      }
      const planned = rows.filter(r => r.source !== 'report');
      return [{
        key: 'planned',
        // without a chosen sort the campaigns with a warning come first, as in the cards
        rows: this.sortKey ? planned : [...planned.filter(r => r.warnings.length > 0), ...planned.filter(r => r.warnings.length === 0)]
      }, {
        key: 'report',
        rows: rows.filter(r => r.source === 'report')
      }].filter(g => g.rows.length > 0);
    }
  },
  methods: {
    statusKey: statusKey,
    countsAlso: countsAlso,
    qualityUrl: qualityUrl,
    ariaSort(key) {
      if (this.sortKey !== key) {
        return undefined;
      }
      return this.sortDesc ? 'descending' : 'ascending';
    },
    /** a click on a column head: sort by it, again to turn the order; numbers start high */
    sortBy(key) {
      if (tableSort.key === key) {
        tableSort.desc = !tableSort.desc;
      } else {
        tableSort.key = key;
        tableSort.desc = ['visits', 'conversions', 'revenue', 'goal', 'links'].includes(key);
      }
    },
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(CampaignTablevue_type_script_lang_ts_PREFIX + key, ...args);
    },
    label(row) {
      return row.name || row.campaign;
    },
    number(value) {
      return new Intl.NumberFormat(CampaignTablevue_type_script_lang_ts_lang()).format(value);
    },
    /** as Matomo shows money: no decimals for whole amounts, exactly two otherwise */
    money(value) {
      const digits = Number.isInteger(Math.round(value * 100) / 100) ? 0 : 2;
      if (this.currency) {
        try {
          return new Intl.NumberFormat(CampaignTablevue_type_script_lang_ts_lang(), {
            style: 'currency',
            currency: this.currency,
            minimumFractionDigits: digits,
            maximumFractionDigits: digits
          }).format(value);
        } catch (e) {
          // an unknown currency code: the number alone
        }
      }
      return new Intl.NumberFormat(CampaignTablevue_type_script_lang_ts_lang(), {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      }).format(value);
    },
    day(iso) {
      return shortDay(iso);
    },
    /** no dates leave the cell empty (the phrase would repeat on most rows) */
    tablePeriodText(row) {
      if (row.startDate && row.endDate) {
        return this.tr('FromTo', this.day(row.startDate), this.day(row.endDate));
      }
      if (row.startDate) {
        // a start still to come reads "from", not "since"
        return this.tr(row.phase === 'preparing' ? 'StartsOn' : 'Since', this.day(row.startDate));
      }
      return row.endDate ? this.tr('Until', this.day(row.endDate)) : '';
    },
    percent(row) {
      return goalPercent(row.goal);
    },
    goalSet(row) {
      return goalSetText(row, this);
    },
    statesText(row) {
      const states = row.linkStates || {
        draft: 0,
        live: 0,
        ended: 0
      };
      const parts = [];
      const names = [['live', 'Live'], ['draft', 'Draft'], ['ended', 'Ended']];
      names.forEach(([key, name]) => {
        const n = states[key];
        if (n > 0) {
          parts.push(n === 1 ? this.tr(`LinkState${name}One`) : this.tr(`LinkState${name}Many`, `${n}`));
        }
      });
      return parts.join(', ');
    },
    pageUrl(campaign) {
      return campaignPageUrl(campaign);
    },
    /** a row's menu: details, the visitor log, archive or restore, as on the cards */
    menuItems(row) {
      const items = [];
      if (this.canWrite) {
        items.push({
          key: 'details',
          label: row.hasDetails ? this.tr('EditDetails') : this.tr('AddDetails')
        });
      }
      items.push({
        key: 'analyse',
        label: this.tr('AnalyseInMatomo'),
        href: this.analyseUrl(row)
      });
      // a workspace campaign that is not live is started in the app, as from its card
      const start = startUrl(row);
      if (start) {
        items.push({
          key: 'start',
          label: this.tr('PlatformStartCampaign'),
          href: start,
          external: true
        });
      }
      if (this.canWrite && row.hasDetails && this.busy !== row.campaign) {
        items.push({
          key: 'archive',
          label: row.phase === 'archived' ? this.tr('Restore') : this.tr('Archive')
        });
      }
      return items;
    },
    select(row, key) {
      if (key === 'details') {
        this.$emit('details', row);
      } else if (key === 'archive') {
        this.$emit('archive', row);
      }
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignTable.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignTable.vue



CampaignTablevue_type_script_lang_ts.render = CampaignTablevue_type_template_id_54650578_render

/* harmony default export */ var CampaignTable = (CampaignTablevue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/spellingChange.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */




/** what can count with the suggested spelling: an archived campaign stays one of its own */
function furtherOf(group) {
  return group.values.filter(v => !v.archived && v.value !== group.suggested);
}
/** the change that counts a finding together under its suggested spelling */
function countingTogether(group) {
  return {
    campaign: group.suggested,
    spellings: furtherOf(group).map(v => v.value),
    together: true,
    brought: []
  };
}
/**
 * The way back from a change. An added value brings the spellings that already count with it: they
 * go back to it.
 *
 * @param before what counted together before the change
 */
function wayBack(change, before) {
  const brought = change.together ? before.filter(g => change.spellings.includes(g.campaign)).map(g => ({
    campaign: g.campaign,
    spellings: g.values.slice(1).map(v => v.value)
  })) : [];
  return Object.assign(Object.assign({}, change), {}, {
    together: !change.together,
    brought
  });
}
/** the rows of Matomo's reports that count with a campaign, its own included */
function countedWith(campaign, now) {
  const group = now.find(g => sameSpelling(g.campaign, campaign));
  return (group ? group.values : []).map(v => reportRow(v.value));
}
/** it is so already: the answer to a call can get lost after the change was saved */
function isDone(change, now) {
  const allWith = (campaign, spellings) => {
    const counted = countedWith(campaign, now);
    return spellings.every(v => counted.includes(reportRow(v)));
  };
  if (change.together) {
    return allWith(change.campaign, change.spellings);
  }
  const left = countedWith(change.campaign, now);
  return !change.spellings.some(v => left.includes(reportRow(v))) && change.brought.every(b => allWith(b.campaign, b.spellings));
}
/**
 * Makes the change, one call after the other.
 *
 * @param now what counts together, read after the last change; null when nobody knows. A way back
 *            that stopped half way goes on with what still counts together.
 */
function writeChange(idSite, change, now) {
  const calls = [];
  if (change.together) {
    calls.push(() => addCampaignSpellings(idSite, change.campaign, change.spellings));
  } else {
    const left = countedWith(change.campaign, now || []);
    change.brought.reduce((all, b) => all.concat(b.spellings), [...change.spellings]).filter(v => !now || left.includes(reportRow(v))).forEach(v => {
      calls.push(() => removeCampaignSpelling(idSite, change.campaign, v));
    });
    change.brought.forEach(b => {
      calls.push(() => addCampaignSpellings(idSite, b.campaign, b.spellings));
    });
  }
  return calls.reduce((before, call) => before.then(() => within(call())), Promise.resolve());
}
/** what the page says about a call that failed; '' where only its own words help */
function saidBy(e) {
  const said = e && e.message ? plainText(e.message) : '';
  return said.startsWith('no_answer') ? '' : said;
}
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/SpellingOffer.vue?vue&type=template&id=2366a12d

const SpellingOffervue_type_template_id_2366a12d_hoisted_1 = {
  class: "fwcmp-offer"
};
const SpellingOffervue_type_template_id_2366a12d_hoisted_2 = {
  id: "fwcmp-offer-done"
};
const SpellingOffervue_type_template_id_2366a12d_hoisted_3 = ["aria-disabled"];
const SpellingOffervue_type_template_id_2366a12d_hoisted_4 = ["aria-disabled", "aria-label"];
const SpellingOffervue_type_template_id_2366a12d_hoisted_5 = {
  key: 2,
  class: "fwcmp-offer__saving",
  "aria-hidden": "true"
};
const SpellingOffervue_type_template_id_2366a12d_hoisted_6 = {
  key: 3,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
function SpellingOffervue_type_template_id_2366a12d_render(_ctx, _cache, $props, $setup, $data, $options) {
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SpellingOffervue_type_template_id_2366a12d_hoisted_1, [_ctx.joined ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", SpellingOffervue_type_template_id_2366a12d_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TogetherDone', _ctx.campaign)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-linkbutton",
    "aria-disabled": _ctx.busy ? 'true' : 'false',
    "aria-describedby": "fwcmp-offer-done",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('undo'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Undo')), 9, SpellingOffervue_type_template_id_2366a12d_hoisted_3)], 64)) : _ctx.spellings.length > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.text), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-action",
    "aria-disabled": _ctx.busy ? 'true' : 'false',
    "aria-label": _ctx.tr('CountTogetherOf', _ctx.campaign),
    onClick: _cache[1] || (_cache[1] = $event => _ctx.$emit('join'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CountTogether')), 9, SpellingOffervue_type_template_id_2366a12d_hoisted_4)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.saving ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", SpellingOffervue_type_template_id_2366a12d_hoisted_5, "…")) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.failed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", SpellingOffervue_type_template_id_2366a12d_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.failed), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SpellingOffer.vue?vue&type=template&id=2366a12d

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/SpellingOffer.vue?vue&type=script&lang=ts



/* harmony default export */ var SpellingOffervue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** the spelling the others count under */
    campaign: {
      type: String,
      required: true
    },
    /** the other spellings, and their visits in the period; none: only what failed is said */
    spellings: {
      type: Array,
      default: () => []
    },
    visits: {
      type: Number,
      default: 0
    },
    /** they count together since the last click */
    joined: {
      type: Boolean,
      default: false
    },
    /** a change is being saved, here or on another card: no second click */
    busy: {
      type: Boolean,
      default: false
    },
    /** this card's change is being saved */
    saving: {
      type: Boolean,
      default: false
    },
    failed: {
      type: String,
      default: ''
    }
  },
  emits: ['join', 'undo'],
  computed: {
    text() {
      const names = nameList(this.spellings.map(v => this.tr('Quoted', v)), this.tr);
      return this.visits === 1 ? this.tr('OtherSpellingsOne', names) : this.tr('OtherSpellingsMany', new Intl.NumberFormat(document.documentElement.lang || undefined).format(this.visits), names);
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(`FeinwerkCampaignManager_${key}`, ...args);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SpellingOffer.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/SpellingOffer.vue



SpellingOffervue_type_script_lang_ts.render = SpellingOffervue_type_template_id_2366a12d_render

/* harmony default export */ var SpellingOffer = (SpellingOffervue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/CampaignOverview.vue?vue&type=script&lang=ts


















const CampaignOverviewvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
const PHASES = ['running', 'preparing', 'ended', 'archived'];
/** cards per phase before "Show all (n)": hundreds of campaigns stay quick to read */
const CARDS_PER_PHASE = 24;
/** the call, given up after limit milliseconds (0: never) */
function inTime(limit, call) {
  return limit > 0 ? within(call, limit) : call;
}
function CampaignOverviewvue_type_script_lang_ts_lang() {
  return document.documentElement.lang || undefined;
}
/* harmony default export */ var CampaignOverviewvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    canWrite: {
      type: Boolean,
      default: false
    },
    /** the website's currency code (ISO 4217), for revenue */
    currency: {
      type: String,
      default: ''
    },
    /** Matomo's Marketplace for super users ('' for everyone else or when it is off) */
    marketplaceUrl: {
      type: String,
      default: ''
    },
    /** Marketing Campaigns Reporting is active: a campaign page can count links with a link ID */
    mcrActive: {
      type: Boolean,
      default: false
    },
    /** the campaign page's evolution graph (MarketingCampaignsReporting.getName while active) */
    evolutionApiMethod: {
      type: String,
      default: 'Referrers.getCampaigns'
    },
    /** Matomo archives a segment on request: a campaign page then links segmented reports */
    segmentReports: {
      type: Boolean,
      default: false
    },
    siteName: {
      type: String,
      default: ''
    },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: {
      type: Object,
      default: null
    },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: {
      type: Object,
      default: null
    },
    /** the line in its place on the result of an ad campaign; null: none */
    adPromo: {
      type: Object,
      default: null
    }
  },
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    FeedbackBar: FeedbackBar,
    PromoLine: PromoLine,
    SpellingOffer: SpellingOffer,
    CampaignDetailsPanel: CampaignDetailsPanel,
    CampaignPage: CampaignPage,
    CampaignTable: CampaignTable,
    SegmentedSwitch: SegmentedSwitch
  },
  data() {
    return {
      loads: 0,
      rows: [],
      checklist: null,
      loading: false,
      error: '',
      actionError: '',
      busy: '',
      showArchived: false,
      panelOpen: false,
      panelRow: null,
      notice: null,
      reportOnlyToggled: null,
      expanded: {},
      findings: null,
      findingsFresh: false,
      joining: '',
      joined: null,
      joinFailed: null,
      allArchived: false
    };
  },
  created() {
    if (!this.campaignPage) {
      this.load();
    }
  },
  watch: {
    campaignPage(campaign) {
      if (campaign) {
        // the list's notices and its panel belong to the list, not to the way back
        this.notice = null;
        this.actionError = '';
        this.panelOpen = false;
        this.joined = null;
        this.joinFailed = null;
        return;
      }
      // back from a campaign's page: its details may have changed there
      this.load();
    }
  },
  computed: {
    /** the campaign whose page is open ('' for the list) */
    campaignPage() {
      const value = external_CoreHome_["MatomoUrl"].hashParsed.value.campaignPage;
      return typeof value === 'string' ? value : '';
    },
    view() {
      return currentView();
    },
    viewOptions() {
      return [{
        value: 'cards',
        label: this.tr('ViewCards')
      }, {
        value: 'table',
        label: this.tr('ViewTable')
      }];
    },
    period() {
      return `${external_CoreHome_["MatomoUrl"].parsed.value.period || 'day'}`;
    },
    date() {
      return `${external_CoreHome_["MatomoUrl"].parsed.value.date || 'today'}`;
    },
    segment() {
      return `${external_CoreHome_["MatomoUrl"].parsed.value.segment || ''}`;
    },
    scopeText() {
      return scopeText(this.tr);
    },
    /** a segment is chosen that Matomo only processes in its archiving run */
    segmentWaits() {
      return !this.segmentReports && this.segment !== '';
    },
    /** planned campaigns by phase, then the values only Matomo counted (no details, no link) */
    groups() {
      const planned = this.rows.filter(r => r.source !== 'report');
      const groups = PHASES.map(phase => ({
        phase,
        rows: planned.filter(r => r.phase === phase)
      }));
      groups.push({
        phase: 'report',
        rows: this.rows.filter(r => r.source === 'report')
      });
      return groups.filter(g => g.rows.length > 0);
    },
    /**
     * campaigns Matomo counts under other spellings too, as the offers on the cards: open to be
     * counted together (values with links of their own each may be different campaigns, an
     * archived one stays apart)
     */
    openFindings() {
      return (this.findings ? this.findings.variants : []).filter(g => !g.maybeDistinct && furtherOf(g).some(v => v.visits > 0));
    },
    /**
     * The card a campaign value stands on, '' without one: the value as it is, else as Matomo's
     * reports show it. A campaign without details takes the reports' name ("summer sale" for
     * "summer+sale") as soon as something counts with it.
     */
    cardOf() {
      const own = new Set(this.rows.map(r => r.campaign));
      const shown = new Map();
      this.rows.forEach(r => {
        const row = reportRow(r.campaign);
        if (!shown.has(row)) {
          shown.set(row, r.campaign);
        }
      });
      return campaign => own.has(campaign) ? campaign : shown.get(reportRow(campaign)) || '';
    },
    /**
     * What counts under other spellings, on the card of the campaign they would count under; also
     * where Matomo has not counted the campaign's own spelling yet.
     */
    offers() {
      // no prototype: a visitor's campaign value can be "constructor"
      const out = Object.create(null);
      (this.findings ? this.findings.variants : []).forEach(finding => {
        const card = finding.maybeDistinct ? '' : this.cardOf(finding.suggested);
        const further = furtherOf(finding);
        const visits = further.reduce((sum, v) => sum + v.visits, 0);
        if (card && visits > 0) {
          out[card] = {
            finding,
            spellings: further.map(v => v.value),
            visits
          };
        }
      });
      return out;
    },
    /** the report-only group is collapsed while planned campaigns exist, until the user opens it */
    reportOnlyOpen() {
      if (this.reportOnlyToggled !== null) {
        return this.reportOnlyToggled;
      }
      return !this.rows.some(r => r.source !== 'report');
    },
    /** every step while a required one is open; then only the open recommended ones, one line */
    checklistItems() {
      if (!this.checklist) {
        return [];
      }
      return this.checklist.complete ? this.checklist.items.filter(i => !i.done) : this.checklist.items;
    },
    emptyText() {
      if (this.showArchived) {
        return this.tr('NoArchivedCampaigns');
      }
      if (this.allArchived) {
        return this.tr('AllCampaignsArchived');
      }
      // links or details exist, only not in this period
      const used = this.checklist && this.checklist.items.some(i => (i.key === 'saved_link' || i.key === 'campaign_details') && i.done);
      return used ? this.tr('NoCampaignsInPeriod') : this.tr('NoCampaignsYet');
    },
    goalsUrl() {
      return `?module=Goals&action=manage&idSite=${this.idSite}&period=${encodeURIComponent(this.period)}` + `&date=${encodeURIComponent(this.date)}`;
    }
  },
  methods: {
    /**
     * the cards a phase shows: the ones with a warning first (they need attention, and with no
     * visits they would sort last), then the rest; the first CARDS_PER_PHASE until "Show all"
     */
    shownRows(group) {
      const ordered = [...group.rows.filter(r => r.warnings.length > 0), ...group.rows.filter(r => r.warnings.length === 0)];
      return this.expanded[group.phase] ? ordered : ordered.slice(0, CARDS_PER_PHASE);
    },
    /** no visit since the start: not where the card names the visits under other spellings */
    warningsOf(row) {
      return row.warnings.filter(w => w !== 'no_visits_since_start' || !this.offers[row.campaign]);
    },
    /** "Running: Show all (30)": one name per phase for screen readers */
    showAllLabel(group) {
      if (group.phase === 'report') {
        return undefined;
      }
      const phase = this.tr(`Phase_${group.phase}`);
      return this.tr('LabelValue', phase, this.tr('ShowAllCount', `${group.rows.length}`));
    },
    /** shows every card of a phase; the focus goes to the first card that was hidden */
    showAll(phase) {
      this.expanded = Object.assign(Object.assign({}, this.expanded), {}, {
        [phase]: true
      });
      this.$nextTick(() => {
        const list = this.$el.querySelector(`ul[data-phase="${phase}"]`);
        const first = `li:nth-child(${CARDS_PER_PHASE + 1}) a`;
        // card CARDS_PER_PHASE + 1: the first one beyond the cards shown at first
        const link = list ? list.querySelector(first) : null;
        if (link) {
          link.focus();
        }
      });
    },
    statusKey: statusKey,
    startUrl: startUrl,
    countsAlso: countsAlso,
    qualityUrl: qualityUrl,
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(CampaignOverviewvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    label(row) {
      return row.name || row.campaign;
    },
    /** "2 saved links: 1 live, 1 draft": the card counts the link states */
    linksText(row) {
      const count = row.activeLinks === 1 ? this.tr('OneSavedLink') : this.tr('SavedLinksCount', `${row.activeLinks}`);
      const states = row.linkStates || {
        draft: 0,
        live: 0,
        ended: 0
      };
      const parts = [];
      [['live', 'Live'], ['draft', 'Draft'], ['ended', 'Ended']].forEach(([key, name]) => {
        const n = states[key];
        if (n > 0) {
          const part = n === 1 ? this.tr(`LinkState${name}One`) : this.tr(`LinkState${name}Many`, `${n}`);
          // the number stays with its word at the end of a line
          parts.push(part.replace(/ /g, '\u00a0'));
        }
      });
      return parts.length ? this.tr('LinkStatesSummary', count, parts.join(', ')) : count;
    },
    archiveLabel(row) {
      return this.tr(row.phase === 'archived' ? 'RestoreCampaignOf' : 'ArchiveCampaignOf', this.label(row));
    },
    /** @param limit give up after this many milliseconds (0: never) */
    load(limit = 0) {
      this.loads += 1;
      const current = this.loads;
      this.loading = true;
      this.error = '';
      // after a change of spellings the cards and what is still open change at once; otherwise the
      // findings are asked for once the campaigns are there
      const changed = this.joining !== '';
      return Promise.all([inTime(limit, fetchCampaigns(this.idSite, this.period, this.date, this.segment, this.showArchived ? 'archived' : 'active')), inTime(limit, fetchChecklist(this.idSite)), changed && !this.showArchived ? inTime(limit, this.readFindings()).catch(() => null) : null]).then(([rows, checklist, findings]) => {
        if (current !== this.loads) {
          return;
        }
        this.rows = rows;
        this.checklist = checklist;
        // the active list holds every campaign with details that is not archived: empty while
        // details exist means they are all archived (the checklist counts archived ones too)
        const details = checklist.items.find(i => i.key === 'campaign_details');
        this.allArchived = !this.showArchived && rows.length === 0 && !!details && details.count > 0;
        if (changed) {
          this.setFindings(findings);
        } else if (this.canWrite && !this.showArchived && rows.length > 1) {
          this.readFindings().catch(() => null).then(found => {
            // a change begun meanwhile reads them again itself
            if (current === this.loads && !this.joining) {
              this.setFindings(found);
            }
          });
        } else {
          this.setFindings(null);
        }
      }).catch(e => {
        if (current === this.loads) {
          this.error = saidBy(e) || this.tr('LoadFailed');
        }
      }).finally(() => {
        if (current === this.loads) {
          this.loading = false;
        }
      });
    },
    /** for users who can put spellings together */
    readFindings() {
      return fetchQualityIssues(this.idSite, this.period, this.date, this.segment);
    },
    setFindings(findings) {
      this.findings = findings;
      this.findingsFresh = findings !== null;
    },
    isJoined(row) {
      return !!this.joined && this.cardOf(this.joined.card) === row.campaign;
    },
    isSaving(row) {
      return this.joining !== '' && this.cardOf(this.joining) === row.campaign;
    },
    failedOn(row) {
      const failed = this.joinFailed;
      return failed && this.cardOf(failed.card) === row.campaign ? failed.text : '';
    },
    countTogether(row) {
      const offer = this.offers[row.campaign];
      if (offer) {
        this.changeSpellings(countingTogether(offer.finding), row.campaign);
      }
    },
    undoTogether() {
      if (this.joined) {
        this.changeSpellings(this.joined.undo, this.joined.card);
      }
    },
    /** makes the change, then reads the campaigns again; the card says what has changed */
    changeSpellings(change, card) {
      if (this.joining) {
        return;
      }
      this.joining = card;
      this.joinFailed = null;
      this.actionError = '';
      this.notice = null;
      const now = this.findings ? this.findings.together : [];
      const undo = wayBack(change, now);
      // only findings read after the last change can tell what still counts together
      const known = this.findings && this.findingsFresh ? now : null;
      this.findingsFresh = false;
      let failure = '';
      writeChange(this.idSite, change, known).catch(e => {
        failure = saidBy(e) || this.tr('SpellingsFailed');
      }).then(() => {
        // findings another load read during the change may be older than it
        this.findingsFresh = false;
        return this.load(PATIENCE_WRITING);
      }).then(() => {
        this.joining = '';
        // an answer can get lost: what counts together now decides
        const done = this.findingsFresh && !!this.findings && isDone(change, this.findings.together);
        if (!failure || done) {
          this.joined = change.together ? {
            card,
            undo
          } : null;
        } else if (this.cardOf(card)) {
          this.joinFailed = {
            card,
            text: failure
          };
        } else {
          this.actionError = failure;
        }
        this.showCard(card);
        this.keepFocus(card);
      });
    },
    /** with fewer visits a card can fall behind the first ones of its phase: then all are shown */
    showCard(card) {
      const at = this.cardOf(card);
      const group = this.groups.find(g => g.rows.some(r => r.campaign === at));
      if (group && !this.shownRows(group).some(r => r.campaign === at)) {
        this.expanded = Object.assign(Object.assign({}, this.expanded), {}, {
          [group.phase]: true
        });
      }
    },
    /**
     * The button clicked is gone, and the card may have moved: the focus goes to the one in its
     * place, unless the user is somewhere else by now.
     */
    keepFocus(card) {
      this.$nextTick(() => {
        const all = this.$el.querySelectorAll('[data-offer]');
        const offer = Array.from(all).find(e => e.dataset.offer === this.cardOf(card));
        const button = offer ? offer.querySelector('button') : null;
        const at = document.activeElement;
        if (button && (!at || at === document.body || offer && offer.contains(at))) {
          button.focus();
        }
      });
    },
    toggleShowArchived() {
      this.showArchived = !this.showArchived;
      this.notice = null;
      this.joined = null;
      this.joinFailed = null;
      this.load();
    },
    number(value) {
      return new Intl.NumberFormat(CampaignOverviewvue_type_script_lang_ts_lang()).format(value);
    },
    /** as Matomo shows money: no decimals for whole amounts, exactly two otherwise ("206,10 €") */
    money(value) {
      const digits = Number.isInteger(Math.round(value * 100) / 100) ? 0 : 2;
      if (this.currency) {
        try {
          return new Intl.NumberFormat(CampaignOverviewvue_type_script_lang_ts_lang(), {
            style: 'currency',
            currency: this.currency,
            minimumFractionDigits: digits,
            maximumFractionDigits: digits
          }).format(value);
        } catch (e) {
          // an unknown currency code: the number alone
        }
      }
      return new Intl.NumberFormat(CampaignOverviewvue_type_script_lang_ts_lang(), {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits
      }).format(value);
    },
    day(iso) {
      const parsed = new Date(`${iso}T00:00:00Z`);
      return Number.isNaN(parsed.getTime()) ? iso : parsed.toLocaleDateString(CampaignOverviewvue_type_script_lang_ts_lang(), {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
      });
    },
    /** a campaign value only Matomo counted has no dates: its phase instead */
    cardMeta(row) {
      return row.source === 'report' ? this.tr(`CampaignPhase_${row.phase}`) : this.periodText(row);
    },
    periodText(row) {
      if (row.startDate && row.endDate) {
        return this.tr('FromTo', this.day(row.startDate), this.day(row.endDate));
      }
      if (row.startDate) {
        // a start still to come reads "from", not "since"
        return this.tr(row.phase === 'preparing' ? 'StartsOn' : 'Since', this.day(row.startDate));
      }
      if (row.endDate) {
        return this.tr('Until', this.day(row.endDate));
      }
      return this.tr('NoDates');
    },
    percent(row) {
      return goalPercent(row.goal);
    },
    /** the saved goal while it has no progress yet, and why */
    goalSet(row) {
      return goalSetText(row, this);
    },
    goalLine(row) {
      return goalSetLine(row, this, 'GoalResultOnPage');
    },
    goalText(row) {
      if (!row.goal) {
        return '';
      }
      const value = row.goal.metric === 'revenue' ? this.money(row.goal.value) : this.number(row.goal.value);
      const target = row.goal.metric === 'revenue' ? this.money(row.goal.target) : this.number(row.goal.target);
      return this.tr(`GoalProgress_${row.goal.metric}`, value, target, `${this.percent(row)}`, this.day(row.goal.from));
    },
    /**
     * Matomo's visitor log with the campaign as segment: it reads the visits themselves, so it
     * works where Matomo does not archive segments on request (most instances; a segmented
     * report would stay empty there)
     */
    analyseUrl(row) {
      const segment = campaignSegment(row.campaign, row.spellings);
      const base = `idSite=${this.idSite}&period=${encodeURIComponent(this.period)}` + `&date=${encodeURIComponent(this.date)}`;
      return `?module=CoreHome&action=index&${base}#?${base}` + `&category=General_Visitors&subcategory=Live_VisitorLog&segment=${encodeURIComponent(segment)}`;
    },
    /** the campaign's page on this page */
    campaignPageUrl(campaign) {
      return campaignPageUrl(campaign);
    },
    setView(view) {
      chooseView(view === 'table' ? 'table' : 'cards');
    },
    openBuilder(campaign) {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: campaignPage_CATEGORY,
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink: null,
        campaign: campaign || null
      }));
    },
    openPanel(row) {
      this.panelRow = row;
      this.panelOpen = true;
    },
    toggleArchived(row) {
      this.setArchived(row.campaign, this.label(row), row.phase !== 'archived');
    },
    undoArchive() {
      if (this.notice) {
        const {
          campaign,
          archived,
          label
        } = this.notice;
        this.setArchived(campaign, label, !archived);
      }
    },
    /** archives or restores, then says so with an Undo that takes the focus (the card is gone) */
    setArchived(campaign, label, archived) {
      this.busy = campaign;
      this.actionError = '';
      this.notice = null;
      this.joined = null;
      this.joinFailed = null;
      archiveCampaign(this.idSite, campaign, archived).then(() => {
        this.notice = {
          text: this.tr(archived ? 'CampaignArchived' : 'CampaignRestored', label),
          campaign,
          label,
          archived
        };
        this.load();
        this.$nextTick(() => {
          const undo = this.$refs.undo;
          if (undo) {
            undo.focus();
          }
        });
      }).catch(e => {
        this.actionError = e && e.message ? plainText(e.message) : this.tr(archived ? 'CampaignArchiveFailed' : 'CampaignRestoreFailed');
      }).finally(() => {
        this.busy = '';
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignOverview.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/CampaignOverview.vue



CampaignOverviewvue_type_script_lang_ts.render = CampaignOverviewvue_type_template_id_0ee45af0_render

/* harmony default export */ var CampaignOverview = (CampaignOverviewvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/DataQuality.vue?vue&type=template&id=0d8a22b0

const DataQualityvue_type_template_id_0d8a22b0_hoisted_1 = {
  class: "fwcmp-quality"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_2 = {
  class: "fwcmp-hint fwcmp-quality__scope"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_3 = {
  key: 0,
  class: "fwcmp-hint"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_4 = {
  class: "fwcmp-quality__tiles"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_5 = {
  class: "fwcmp-quality__tile"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_6 = {
  class: "fwcmp-quality__big"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_7 = {
  class: "fwcmp-quality__tile"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_8 = {
  class: "fwcmp-quality__big"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_9 = {
  class: "fwcmp-quality__tile"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_10 = {
  class: "fwcmp-quality__big"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_11 = {
  key: 0
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_12 = {
  key: 0,
  class: "fwcmp-quality__none"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_13 = ["aria-label"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_14 = {
  class: "fwcmp-step__title"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_15 = {
  class: "fwcmp-hint fwcmp-quality__intro"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_16 = {
  key: 0,
  class: "fwcmp-notice fwcmp-quality__hint"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_17 = ["href"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_18 = {
  key: 1,
  class: "fwcmp-quality__none"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_19 = {
  key: 2,
  class: "fwcmp-cards"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_20 = ["tabindex"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_21 = {
  class: "fwcmp-variants"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_22 = {
  class: "fwcmp-variants__value"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_23 = {
  key: 0,
  class: "fwcmp-badge fwcmp-badge--live"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_24 = {
  key: 1,
  class: "fwcmp-badge"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_25 = {
  class: "fwcmp-variants__numbers"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_26 = ["href"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_27 = {
  class: "fwcmp-hint fwcmp-variants__why"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_28 = {
  class: "fwcmp-card__actions"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_29 = ["aria-disabled", "aria-label", "onClick"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_30 = ["aria-label", "onClick"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_31 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_32 = ["aria-label"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_33 = {
  class: "fwcmp-step__title"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_34 = {
  class: "fwcmp-hint fwcmp-quality__intro"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_35 = {
  class: "fwcmp-cards"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_36 = ["tabindex"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_37 = {
  class: "fwcmp-card__head"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_38 = {
  class: "fwcmp-card__name"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_39 = ["href"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_40 = {
  class: "fwcmp-variants__numbers"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_41 = {
  class: "fwcmp-variants"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_42 = {
  class: "fwcmp-variants__value"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_43 = {
  class: "fwcmp-variants__numbers"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_44 = ["href"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_45 = ["aria-disabled", "aria-label", "onClick"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_46 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_47 = ["aria-label"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_48 = {
  class: "fwcmp-step__title"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_49 = {
  class: "fwcmp-hint fwcmp-quality__intro"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_50 = {
  key: 0,
  class: "fwcmp-quality__none"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_51 = {
  key: 1,
  class: "fwcmp-cards"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_52 = {
  class: "fwcmp-card__head"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_53 = {
  class: "fwcmp-variants__value"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_54 = {
  class: "fwcmp-card__meta"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_55 = {
  key: 0,
  class: "fwcmp-card__meta fwcmp-spellings"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_56 = {
  class: "fwcmp-card__actions"
};
const DataQualityvue_type_template_id_0d8a22b0_hoisted_57 = ["aria-label", "onClick"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_58 = ["href", "aria-label"];
const DataQualityvue_type_template_id_0d8a22b0_hoisted_59 = {
  key: 2,
  class: "fwcmp-hint"
};
function DataQualityvue_type_template_id_0d8a22b0_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_UndoNote = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("UndoNote");
  const _component_FeedbackBar = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("FeedbackBar");
  const _component_PromoLine = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PromoLine");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.scopeText), 1), _ctx.segmentWaits ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_3, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('SegmentNotProcessed')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.loading && !_ctx.busy
  }, null, 8, ["loading"]), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 1,
    severity: "danger"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[0] || (_cache[0] = $event => _ctx.open())
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.failedElsewhere ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 2,
    severity: "danger",
    role: "alert"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.failedElsewhere), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.issues ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 3
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dl", DataQualityvue_type_template_id_0d8a22b0_hoisted_4, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('ExplainedShare')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", DataQualityvue_type_template_id_0d8a22b0_hoisted_6, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.explainedPercent), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.explainedText), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UnexplainedTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", DataQualityvue_type_template_id_0d8a22b0_hoisted_8, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(_ctx.issues.counts.unexplainedApart)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countText(_ctx.issues.counts.unexplainedApartVisits, 'OneVisit', 'VisitsCount')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_9, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dt", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('VariantsTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("dd", DataQualityvue_type_template_id_0d8a22b0_hoisted_10, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.number(_ctx.issues.counts.variants)), 1), _ctx.issues.counts.variants > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("dd", DataQualityvue_type_template_id_0d8a22b0_hoisted_11, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CountedApart')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]), _ctx.nothingCounted ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [!_ctx.segmentWaits ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_12, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('QualityNothingCounted')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    key: 1,
    class: "fwcmp-phase",
    "aria-label": _ctx.tr('VariantsTitle')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", DataQualityvue_type_template_id_0d8a22b0_hoisted_14, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('VariantsTitle')) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.issues.counts.variants) + ") ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_15, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('VariantsIntro')) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.canWrite ? _ctx.tr('VariantsIntroWrite') : ''), 1), _ctx.issues.variants.length && _ctx.promoteUrl && !_ctx.hintHidden ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_16, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('HintQualityConvention')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.promoteUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('BenefitsOpen')), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_17), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "fwcmp-linkbutton",
    onClick: _cache[1] || (_cache[1] = (...args) => _ctx.hideHint && _ctx.hideHint(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('HintDismiss')), 1)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.issues.variants.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('VariantsNone')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.variantItems.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", DataQualityvue_type_template_id_0d8a22b0_hoisted_19, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.variantItems, ({
    key,
    group
  }) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: key
    }, [!group ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_UndoNote, {
      key: 0,
      text: _ctx.notice ? _ctx.notice.text : '',
      "undo-label": _ctx.tr('Undo'),
      busy: _ctx.busy !== '',
      saving: _ctx.busy === 'notice',
      failed: _ctx.failedAt('notice'),
      onUndo: _ctx.undoLast
    }, null, 8, ["text", "undo-label", "busy", "saving", "failed", "onUndo"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: 1,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-card", {
        'is-named': _ctx.named === key
      }]),
      tabindex: _ctx.named === key ? -1 : undefined
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", DataQualityvue_type_template_id_0d8a22b0_hoisted_21, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(group.values, v => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: v.value,
        class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
          'is-suggested': v.value === group.suggested
        })
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", DataQualityvue_type_template_id_0d8a22b0_hoisted_22, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(v.value), 1), v.value === group.suggested && !group.maybeDistinct ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DataQualityvue_type_template_id_0d8a22b0_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Recommended')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), v.archived ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("span", DataQualityvue_type_template_id_0d8a22b0_hoisted_24, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CampaignPhase_archived')), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", DataQualityvue_type_template_id_0d8a22b0_hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countText(v.visits, 'OneVisit', 'VisitsCount')), 1), v.savedLinks > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 0
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", "), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
        href: _ctx.listUrl(v.value)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.linksText(v.savedLinks)), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_26)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])], 2);
    }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_27, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.whyRecommended(group)) + " " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.maybeDistinct && _ctx.canWrite && _ctx.furtherOf(group).length > 0 ? _ctx.tr('TogetherUnder', group.suggested) : ''), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_28, [_ctx.canWrite && _ctx.furtherOf(group).length > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
      key: 0,
      type: "button",
      class: "fwcmp-action",
      "aria-disabled": _ctx.busy ? 'true' : 'false',
      "aria-label": _ctx.tr('CountTogetherOf', group.suggested),
      onClick: $event => _ctx.countTogether(group)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CountTogether')), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_29)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-action",
      "aria-label": _ctx.tr('NewLinkFor', group.suggested),
      onClick: $event => _ctx.openBuilder(group.suggested)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_30)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
      loading: _ctx.busy === key
    }, null, 8, ["loading"]), _ctx.failedAt(key) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_31, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.failedAt(key)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 10, DataQualityvue_type_template_id_0d8a22b0_hoisted_20))], 64);
  }), 128))])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, DataQualityvue_type_template_id_0d8a22b0_hoisted_13)), _ctx.togetherItems.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    key: 2,
    class: "fwcmp-phase fwcmp-together",
    "aria-label": _ctx.tr('TogetherTitle')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", DataQualityvue_type_template_id_0d8a22b0_hoisted_33, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TogetherTitle')) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.issues.counts.together) + ") ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_34, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('TogetherIntro')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", DataQualityvue_type_template_id_0d8a22b0_hoisted_35, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.togetherItems, ({
    key,
    group
  }) => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
      key: key
    }, [!group ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_UndoNote, {
      key: 0,
      text: _ctx.notice ? _ctx.notice.text : '',
      "undo-label": _ctx.tr('Undo'),
      busy: _ctx.busy !== '',
      saving: _ctx.busy === 'notice',
      failed: _ctx.failedAt('notice'),
      onUndo: _ctx.undoLast
    }, null, 8, ["text", "undo-label", "busy", "saving", "failed", "onUndo"])) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: 1,
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(["fwcmp-card", {
        'is-named': _ctx.named === key
      }]),
      tabindex: _ctx.named === key ? -1 : undefined
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_37, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h4", DataQualityvue_type_template_id_0d8a22b0_hoisted_38, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      href: _ctx.campaignPageUrl(group.campaign)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(group.campaign), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_39)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", DataQualityvue_type_template_id_0d8a22b0_hoisted_40, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countText(group.visits, 'OneVisit', 'VisitsCount')), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("ul", DataQualityvue_type_template_id_0d8a22b0_hoisted_41, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(group.values, (v, i) => {
      return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
        key: v.value
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", DataQualityvue_type_template_id_0d8a22b0_hoisted_42, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(v.value), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", DataQualityvue_type_template_id_0d8a22b0_hoisted_43, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countText(v.visits, 'OneVisit', 'VisitsCount')), 1), v.savedLinks > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
        key: 0
      }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(", "), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
        href: _ctx.listUrl(v.value)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.linksText(v.savedLinks)), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_44)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.canWrite && i > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
        key: 0,
        type: "button",
        class: "fwcmp-linkbutton",
        "aria-disabled": _ctx.busy ? 'true' : 'false',
        "aria-label": _ctx.tr('CountSeparatelyOf', v.value),
        onClick: $event => _ctx.countSeparately(group.campaign, v.value)
      }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('CountSeparately')), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_45)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
    }), 128))]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
      loading: _ctx.busy === key
    }, null, 8, ["loading"]), _ctx.failedAt(key) ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_46, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.failedAt(key)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 10, DataQualityvue_type_template_id_0d8a22b0_hoisted_36))], 64);
  }), 128))])], 8, DataQualityvue_type_template_id_0d8a22b0_hoisted_32)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.nothingCounted ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    key: 3,
    class: "fwcmp-phase",
    "aria-label": _ctx.tr('UnexplainedTitle')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", DataQualityvue_type_template_id_0d8a22b0_hoisted_48, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UnexplainedTitle')) + " (" + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.issues.counts.unexplainedApart) + ") ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_49, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UnexplainedIntro')), 1), !_ctx.issues.counts.unexplainedApart ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_50, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.issues.counts.unexplained > 0 ? 'UnexplainedNoneElse' : 'UnexplainedNone')), 1)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("ul", DataQualityvue_type_template_id_0d8a22b0_hoisted_51, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.unexplainedRows, row => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", {
      key: row.value,
      class: "fwcmp-card"
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_52, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("code", DataQualityvue_type_template_id_0d8a22b0_hoisted_53, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(row.value), 1)]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_54, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countText(row.visits, 'OneVisit', 'VisitsCount')) + ", " + Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countText(row.conversions, 'OneConversion', 'ConversionsCount')), 1), row.spellings.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_55, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.countsAlso(row.spellings, _ctx.tr)), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_56, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "fwcmp-action",
      "aria-label": _ctx.tr('NewLinkFor', row.value),
      onClick: $event => _ctx.openBuilder(row.value)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('NewLink')), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_57), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
      class: "fwcmp-action",
      href: _ctx.analyseUrl(row.value, row.spellings),
      "aria-label": _ctx.tr('AnalyseInMatomoOf', row.value)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('AnalyseInMatomo')), 9, DataQualityvue_type_template_id_0d8a22b0_hoisted_58)])]);
  }), 128))])), _ctx.hiddenUnexplained > 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", DataQualityvue_type_template_id_0d8a22b0_hoisted_59, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('UnexplainedMore', `${_ctx.hiddenUnexplained}`, _ctx.number(_ctx.hiddenVisits))), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, DataQualityvue_type_template_id_0d8a22b0_hoisted_47)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.feedback ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_FeedbackBar, {
    key: 4,
    class: "fwcmp-page-feedback",
    "id-site": _ctx.idSite,
    topic: "data_quality",
    question: _ctx.tr('FeedbackQuestion_data_quality'),
    feedback: _ctx.feedback
  }, null, 8, ["id-site", "question", "feedback"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_PromoLine, {
    promo: _ctx.promo,
    "dismiss-label": _ctx.tr('PromoDismiss')
  }, null, 8, ["promo", "dismiss-label"])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/DataQuality.vue?vue&type=template&id=0d8a22b0

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/UndoNote.vue?vue&type=template&id=1dd1a2a4

const UndoNotevue_type_template_id_1dd1a2a4_hoisted_1 = {
  class: "fwcmp-card fwcmp-undo"
};
const UndoNotevue_type_template_id_1dd1a2a4_hoisted_2 = {
  id: "fwcmp-undo-text"
};
const UndoNotevue_type_template_id_1dd1a2a4_hoisted_3 = ["aria-disabled"];
const UndoNotevue_type_template_id_1dd1a2a4_hoisted_4 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error",
  role: "alert"
};
function UndoNotevue_type_template_id_1dd1a2a4_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("li", UndoNotevue_type_template_id_1dd1a2a4_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", UndoNotevue_type_template_id_1dd1a2a4_hoisted_2, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.text), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "undo",
    type: "button",
    class: "fwcmp-linkbutton",
    "aria-disabled": _ctx.busy ? 'true' : 'false',
    "aria-describedby": "fwcmp-undo-text",
    onClick: _cache[0] || (_cache[0] = $event => _ctx.$emit('undo'))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.undoLabel), 9, UndoNotevue_type_template_id_1dd1a2a4_hoisted_3), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.saving
  }, null, 8, ["loading"]), _ctx.failed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", UndoNotevue_type_template_id_1dd1a2a4_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.failed), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/UndoNote.vue?vue&type=template&id=1dd1a2a4

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/UndoNote.vue?vue&type=script&lang=ts


/* harmony default export */ var UndoNotevue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"]
  },
  props: {
    text: {
      type: String,
      required: true
    },
    undoLabel: {
      type: String,
      required: true
    },
    /** a change is being saved, here or elsewhere: no second click */
    busy: {
      type: Boolean,
      default: false
    },
    /** the way back is being saved */
    saving: {
      type: Boolean,
      default: false
    },
    failed: {
      type: String,
      default: ''
    }
  },
  emits: ['undo'],
  mounted() {
    this.$refs.undo.focus();
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/UndoNote.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/UndoNote.vue



UndoNotevue_type_script_lang_ts.render = UndoNotevue_type_template_id_1dd1a2a4_render

/* harmony default export */ var UndoNote = (UndoNotevue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/DataQuality.vue?vue&type=script&lang=ts











const DataQualityvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
const DataQualityvue_type_script_lang_ts_CATEGORY = 'FeinwerkCampaignManager_Campaigns';
function DataQualityvue_type_script_lang_ts_lang() {
  return document.documentElement.lang || undefined;
}
let notices = 0;
/** the hint's dismissal, per browser (a convenience, never needed for the page to work) */
const HINT_KEY = 'fwcmp-hint-quality-convention';
function hintDismissed() {
  try {
    return window.localStorage.getItem(HINT_KEY) === '1';
  } catch (e) {
    return false;
  }
}
/* harmony default export */ var DataQualityvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    idSite: {
      type: Number,
      required: true
    },
    canWrite: {
      type: Boolean,
      default: false
    },
    /** Matomo archives a segment on request; otherwise a chosen segment waits for its run */
    segmentReports: {
      type: Boolean,
      default: false
    },
    /** the feedback row at the end of the page (Feinwerk kit); null in Widgetize embeds */
    feedback: {
      type: Object,
      default: null
    },
    /** the kit's tip line after the feedback row (Promo\PromoLine); null: none */
    promo: {
      type: Object,
      default: null
    }
  },
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    FeedbackBar: FeedbackBar,
    PromoLine: PromoLine,
    UndoNote: UndoNote
  },
  data() {
    return {
      loads: 0,
      issues: null,
      fresh: false,
      loading: false,
      error: '',
      busy: '',
      notice: null,
      failed: null,
      wanted: takeNamedValue(),
      named: '',
      promoteUrl: '',
      hintHidden: hintDismissed()
    };
  },
  created() {
    this.open();
    fetchConnectionStatus().then(status => {
      if (status.promote) {
        this.promoteUrl = status.connectUrl || status.moreUrl || '';
      }
    }).catch(() => undefined);
  },
  computed: {
    /** a change that failed and whose card or note is gone, for example changed by someone else */
    failedElsewhere() {
      const {
        failed
      } = this;
      const items = [...this.variantItems, ...this.togetherItems];
      const shown = !!failed && items.some(item => item.group ? item.key === failed.key : failed.key === 'notice');
      return failed && !shown ? failed.text : '';
    },
    period() {
      return `${external_CoreHome_["MatomoUrl"].parsed.value.period || 'day'}`;
    },
    date() {
      return `${external_CoreHome_["MatomoUrl"].parsed.value.date || 'today'}`;
    },
    segment() {
      return `${external_CoreHome_["MatomoUrl"].parsed.value.segment || ''}`;
    },
    scopeText() {
      return scopeText(this.tr);
    },
    /** no campaign visit in the period and no finding (saved links form variants without visits) */
    nothingCounted() {
      return !!this.issues && this.issues.counts.campaignVisits === 0 && !(this.notice && this.notice.section === 'variants') && this.issues.variants.length === 0 && this.unexplainedRows.length === 0;
    },
    /** a segment is chosen that Matomo only processes in its archiving run */
    segmentWaits() {
      return !this.segmentReports && this.segment !== '';
    },
    /** share of the period's campaign visits whose value has a saved link or campaign details */
    explainedPercent() {
      if (!this.issues || this.issues.counts.campaignVisits === 0) {
        return '-';
      }
      const {
        campaignVisits,
        unexplainedVisits
      } = this.issues.counts;
      return new Intl.NumberFormat(DataQualityvue_type_script_lang_ts_lang(), {
        style: 'percent',
        maximumFractionDigits: 0
      }).format((campaignVisits - unexplainedVisits) / campaignVisits);
    },
    explainedText() {
      if (!this.issues) {
        return '';
      }
      const {
        campaignVisits,
        unexplainedVisits
      } = this.issues.counts;
      return this.tr('ExplainedShareDetail', this.number(campaignVisits), this.number(campaignVisits - unexplainedVisits));
    },
    /** the unexplained values that are no spelling variant (those stand in their group) */
    unexplainedRows() {
      return this.issues ? this.issues.unexplained.filter(r => !this.inGroups[r.value]) : [];
    },
    variantItems() {
      return this.withNotice('variants', (this.issues ? this.issues.variants : []).map(group => ({
        key: `variants:${group.suggested}`,
        group
      })));
    },
    togetherItems() {
      return this.withNotice('together', (this.issues ? this.issues.together : []).map(group => ({
        key: `together:${group.campaign}`,
        group
      })));
    },
    inGroups() {
      // no prototype: a visitor's campaign value can be "constructor"
      const out = Object.create(null);
      (this.issues ? this.issues.variants : []).forEach(g => g.values.forEach(v => {
        out[v.value] = true;
      }));
      return out;
    },
    /** values of the list beyond the 50 the API answers, variant groups' values not counted */
    hiddenUnexplained() {
      return this.issues ? Math.max(0, this.issues.counts.unexplainedApart - this.unexplainedRows.length) : 0;
    },
    hiddenVisits() {
      if (!this.issues) {
        return 0;
      }
      const shown = this.unexplainedRows.reduce((sum, r) => sum + r.visits, 0);
      return Math.max(0, this.issues.counts.unexplainedApartVisits - shown);
    }
  },
  methods: {
    countsAlso: countsAlso,
    campaignPageUrl: campaignPageUrl,
    furtherOf: furtherOf,
    /** the rule of getQualityIssues: the planned campaign, else most saved links, then visits */
    whyRecommended(group) {
      // every value with its own saved links: maybe distinct campaigns, none recommended
      if (group.maybeDistinct) {
        return this.tr('VariantsMaybeDistinct');
      }
      return this.tr({
        campaign: 'RecommendedWhyCampaign',
        together: 'RecommendedWhyTogether',
        links: 'RecommendedWhyLinks',
        visits: 'RecommendedWhyVisits'
      }[group.reason]);
    },
    /** a list's cards, with the note about the last change where the changed one stood */
    withNotice(section, items) {
      const {
        notice
      } = this;
      if (!notice || notice.section !== section) {
        return items;
      }
      const out = [...items];
      out.splice(notice.at, 0, {
        key: notice.key,
        group: null
      });
      return out;
    },
    open() {
      this.load().then(() => this.openNamed());
    },
    /** opens the page at the card with the spelling the address named; unknown: as without it */
    openNamed() {
      const {
        wanted
      } = this;
      if (!wanted || !this.issues) {
        return;
      }
      this.wanted = '';
      // a campaign can stand in both lists: what is still open comes first
      const item = [...this.variantItems, ...this.togetherItems].find(({
        group
      }) => !!group && group.values.some(v => sameSpelling(v.value, wanted)));
      if (!item) {
        return;
      }
      this.named = item.key;
      Object(external_commonjs_vue_commonjs2_vue_root_Vue_["nextTick"])(() => {
        const card = this.$el.querySelector('.fwcmp-card.is-named');
        if (card) {
          card.scrollIntoView({
            block: 'center'
          });
          card.focus({
            preventScroll: true
          });
        }
      });
    },
    failedAt(key) {
      return this.failed && this.failed.key === key ? this.failed.text : '';
    },
    countTogether(group) {
      this.change(countingTogether(group), `variants:${group.suggested}`, 'variants');
    },
    countSeparately(campaign, spelling) {
      this.change({
        campaign,
        spellings: [spelling],
        together: false,
        brought: []
      }, `together:${campaign}`, 'together');
    },
    undoLast() {
      if (this.notice) {
        this.change(this.notice.undo, 'notice', this.notice.section);
      }
    },
    /** makes the change, reads the findings again and says so where the changed card stood */
    change(c, key, section) {
      if (this.busy) {
        return;
      }
      this.busy = key;
      this.failed = null;
      this.named = '';
      const items = section === 'variants' ? this.variantItems : this.togetherItems;
      const noteAt = items.findIndex(item => !item.group);
      const cardAt = key === 'notice' ? noteAt : items.findIndex(item => item.key === key);
      // the note about the change before goes
      const at = Math.max(0, noteAt >= 0 && noteAt < cardAt ? cardAt - 1 : cardAt);
      const now = this.issues ? this.issues.together : [];
      const undo = wayBack(c, now);
      // only a list read after the last change can tell what still counts together
      const written = writeChange(this.idSite, c, this.issues && this.fresh ? now : null);
      this.fresh = false;
      written.then(() => '', e => saidBy(e) || this.tr('SpellingsFailed')).then(failure => this.load(PATIENCE_WRITING).then(() => {
        this.busy = '';
        // an answer can get lost: what counts together now decides
        const done = this.fresh && !!this.issues && isDone(c, this.issues.together);
        if (failure && !done) {
          this.failed = {
            key,
            text: failure
          };
          return;
        }
        notices += 1;
        this.notice = {
          text: this.changed(c),
          key: `notice:${notices}`,
          section,
          at,
          undo
        };
      }));
    },
    changed(c) {
      if (c.together) {
        return this.tr('TogetherDone', c.campaign);
      }
      return this.tr(c.spellings.length === 1 ? 'SeparatelyDone' : 'SeparatelyDoneMany', c.spellings[0]);
    },
    hideHint() {
      this.hintHidden = true;
      try {
        window.localStorage.setItem(HINT_KEY, '1');
      } catch (e) {
        // hidden for this page view only
      }
    },
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(DataQualityvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    /** @param limit give up after this many milliseconds (0: never) */
    load(limit = 0) {
      this.loads += 1;
      const current = this.loads;
      this.loading = true;
      this.error = '';
      const call = fetchQualityIssues(this.idSite, this.period, this.date, this.segment);
      return (limit > 0 ? within(call, limit) : call).then(issues => {
        if (current === this.loads) {
          this.issues = issues;
          this.fresh = true;
        }
      }).catch(e => {
        if (current === this.loads) {
          this.error = saidBy(e) || this.tr('LoadFailed');
        }
      }).finally(() => {
        if (current === this.loads) {
          this.loading = false;
        }
      });
    },
    number(value) {
      return new Intl.NumberFormat(DataQualityvue_type_script_lang_ts_lang()).format(value);
    },
    countText(n, one, many) {
      return n === 1 ? this.tr(one) : this.tr(many, this.number(n));
    },
    linksText(n) {
      return n === 1 ? this.tr('OneSavedLink') : this.tr('SavedLinksCount', this.number(n));
    },
    /** the saved links page, searched for the value */
    listUrl(value) {
      return `#?${external_CoreHome_["MatomoUrl"].stringify(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: DataQualityvue_type_script_lang_ts_CATEGORY,
        subcategory: 'FeinwerkCampaignManager_Links',
        search: value
      }))}`;
    },
    /** Matomo's visitor log with the campaign value as segment (works without segment archiving) */
    analyseUrl(value, spellings) {
      const segment = campaignSegment(value, spellings);
      const base = `idSite=${this.idSite}&period=${encodeURIComponent(this.period)}` + `&date=${encodeURIComponent(this.date)}`;
      return `?module=CoreHome&action=index&${base}#?${base}` + `&category=General_Visitors&subcategory=Live_VisitorLog&segment=${encodeURIComponent(segment)}`;
    },
    openBuilder(campaign) {
      external_CoreHome_["MatomoUrl"].updateHash(Object.assign(Object.assign({}, external_CoreHome_["MatomoUrl"].hashParsed.value), {}, {
        category: DataQualityvue_type_script_lang_ts_CATEGORY,
        subcategory: 'FeinwerkCampaignManager_LinkBuilder',
        idLink: null,
        campaign
      }));
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/DataQuality.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/DataQuality.vue



DataQualityvue_type_script_lang_ts.render = DataQualityvue_type_template_id_0d8a22b0_render

/* harmony default export */ var DataQuality = (DataQualityvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformConnection.vue?vue&type=template&id=299a9be2

const PlatformConnectionvue_type_template_id_299a9be2_hoisted_1 = {
  class: "fwcmp-platform"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_2 = {
  class: "card"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_3 = {
  class: "card-content"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_4 = {
  class: "card-title"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_5 = {
  key: 1,
  ref: "unconfirmed",
  class: "fwcmp-msg fwcmp-msg--warning fwcmp-platform__unconfirmed",
  tabindex: "-1"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_6 = ["href"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_7 = {
  class: "fwcmp-platform__line"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_8 = {
  key: 1,
  class: "fwcmp-platform__line"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_9 = ["href"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_10 = {
  key: 2,
  class: "fwcmp-notice",
  role: "status"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_11 = ["href"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_12 = {
  class: "fwcmp-platform__actions"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_13 = ["href", "title"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_14 = ["action"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_15 = ["value"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_16 = {
  type: "submit",
  class: "btn fwci-primary"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_17 = ["aria-label"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_18 = {
  class: "fwcmp-step__title"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_19 = {
  class: "fwcmp-hint"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_20 = {
  key: 0,
  class: "fwcmp-msg fwcmp-msg--error"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_21 = {
  key: 1,
  class: "fwcmp-tablewrap"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_22 = {
  class: "entityTable dataTable fwcmp-table fwcmp-platform__table"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_23 = {
  class: "fwcmp-sr-only"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_24 = ["data-label"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_25 = {
  class: "fwcmp-table__mainvalue"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_26 = {
  class: "fwcmp-platform__host"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_27 = ["data-label"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_28 = {
  class: "fwcmp-table__mainvalue"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_29 = ["data-label"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_30 = ["href"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_31 = ["disabled"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_32 = {
  key: 3,
  class: "fwcmp-hint"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_33 = ["href", "title"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_34 = /*#__PURE__*/Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", {
  class: "icon-outlink",
  "aria-hidden": "true"
}, null, -1);
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_35 = ["aria-label"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_36 = ["disabled"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_37 = {
  class: "fwcmp-platform__sent"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_38 = {
  key: 1,
  class: "fwcmp-hint"
};
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_39 = ["action"];
const PlatformConnectionvue_type_template_id_299a9be2_hoisted_40 = ["value"];
function PlatformConnectionvue_type_template_id_299a9be2_render(_ctx, _cache, $props, $setup, $data, $options) {
  const _component_ActivityIndicator = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("ActivityIndicator");
  const _component_Alert = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("Alert");
  const _component_PlatformBenefits = Object(external_commonjs_vue_commonjs2_vue_root_Vue_["resolveComponent"])("PlatformBenefits");
  return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_1, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_2, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_3, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h2", PlatformConnectionvue_type_template_id_299a9be2_hoisted_4, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.loading
  }, null, 8, ["loading"]), _ctx.error ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_Alert, {
    key: 0,
    severity: "danger"
  }, {
    default: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["withCtx"])(() => [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.error) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
      type: "button",
      class: "btn btn-outline fwcmp-retry",
      onClick: _cache[0] || (_cache[0] = (...args) => _ctx.load && _ctx.load(...args))
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Retry')), 1)]),
    _: 1
  })) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.revokeUnconfirmed ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_5, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformRevokeNotConfirmed')) + " ", 1), _ctx.unconfirmedAppUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.unconfirmedAppUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformOpen')), 9, PlatformConnectionvue_type_template_id_299a9be2_hoisted_6)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 512)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.status ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 2
  }, [_ctx.status.mode === 'connected' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [_ctx.stateMessage ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 0,
    class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])(`fwcmp-msg fwcmp-msg--${_ctx.stateKind}`),
    role: "status"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.stateMessage), 3)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", PlatformConnectionvue_type_template_id_299a9be2_hoisted_7, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformConnectedTo', _ctx.workspaceName)) + " ", 1), _ctx.status.person && _ctx.status.person.name ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformApprovedBy', _ctx.status.person.name)), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.trialText || _ctx.status.canBuy && _ctx.status.links.buy ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("p", PlatformConnectionvue_type_template_id_299a9be2_hoisted_8, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.trialText) + " ", 1), _ctx.inUseText ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 0
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.inUseText), 1)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.status.canBuy && _ctx.status.links.buy ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 1,
    href: _ctx.status.links.buy,
    target: "_blank",
    rel: "noopener noreferrer"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformBuy')), 9, PlatformConnectionvue_type_template_id_299a9be2_hoisted_9)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.status.connected && _ctx.status.inUse && _ctx.status.inUse.shortLinks === 0 ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_10, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformFirstShortLink')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.builderUrl(_ctx.currentSite)
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OpenBuilder')), 9, PlatformConnectionvue_type_template_id_299a9be2_hoisted_11)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_12, [_ctx.status.links.app && !_ctx.confirming ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    class: "btn fwci-primary",
    href: _ctx.status.links.app,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('PlatformOpenTooltip')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformOpen')), 9, PlatformConnectionvue_type_template_id_299a9be2_hoisted_13)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.status.state === 'lost' && _ctx.status.canConnect ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 1,
    method: "post",
    action: _ctx.connectAction,
    class: "fwcmp-platform__form"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.connectNonce
  }, null, 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_15), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", PlatformConnectionvue_type_template_id_299a9be2_hoisted_16, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformReconnect')), 1)], 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_14)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), !_ctx.confirming ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 2,
    ref: "disconnectButton",
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[1] || (_cache[1] = (...args) => _ctx.askDisconnect && _ctx.askDisconnect(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformDisconnect')), 513)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)]), _ctx.status.connected ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("section", {
    key: 3,
    class: "fwcmp-platform__sites",
    "aria-label": _ctx.tr('PlatformSitesTitle')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("h3", PlatformConnectionvue_type_template_id_299a9be2_hoisted_18, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformSitesTitle')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_19, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformSitesHelp')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createVNode"])(_component_ActivityIndicator, {
    loading: _ctx.sitesLoading
  }, null, 8, ["loading"]), _ctx.sitesError ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_20, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.sitesError), 1)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.sites.length ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_21, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("table", PlatformConnectionvue_type_template_id_299a9be2_hoisted_22, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("thead", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tr", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformSiteColumn')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformWebsiteColumn')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformMatchColumn')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("th", null, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformConnectionvue_type_template_id_299a9be2_hoisted_23, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('LinkBuilder')), 1)])])]), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("tbody", null, [(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["renderList"])(_ctx.sites, s => {
    return Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("tr", {
      key: s.idSite
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('PlatformSiteColumn')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformConnectionvue_type_template_id_299a9be2_hoisted_25, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(s.name) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformConnectionvue_type_template_id_299a9be2_hoisted_26, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.host(s.url)), 1)])], 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_24), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('PlatformWebsiteColumn')
    }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", PlatformConnectionvue_type_template_id_299a9be2_hoisted_28, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(s.website ? s.website.name : '-'), 1)], 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_27), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", {
      "data-label": _ctx.tr('PlatformMatchColumn'),
      class: Object(external_commonjs_vue_commonjs2_vue_root_Vue_["normalizeClass"])({
        'fwcmp-platform__none': !s.match
      })
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(`PlatformMatch_${s.match || 'none'}`)), 11, PlatformConnectionvue_type_template_id_299a9be2_hoisted_29), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("td", null, [s.website ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
      key: 0,
      href: _ctx.builderUrl(s.idSite)
    }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('OpenBuilder')), 9, PlatformConnectionvue_type_template_id_299a9be2_hoisted_30)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])]);
  }), 128))])])])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.sites.length < _ctx.sitesTotal ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("button", {
    key: 2,
    type: "button",
    class: "btn btn-outline",
    disabled: _ctx.sitesLoading,
    onClick: _cache[2] || (_cache[2] = (...args) => _ctx.loadSites && _ctx.loadSites(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformSitesMore')), 9, PlatformConnectionvue_type_template_id_299a9be2_hoisted_31)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.sites.some(s => !s.website) && _ctx.status.links.app ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_32, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])(Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformSitesUnmappedHelp')) + " ", 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    class: "fwcmp-applink",
    href: _ctx.status.links.app,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('PlatformOpenTooltip')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createTextVNode"])("Feinwerk Campaigns"), PlatformConnectionvue_type_template_id_299a9be2_hoisted_34], 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_33)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_17)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), _ctx.confirming ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", {
    key: 4,
    class: "fwcmp-confirm",
    role: "group",
    "aria-label": _ctx.tr('PlatformDisconnect')
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformDisconnectConfirm')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    type: "button",
    class: "btn fwci-primary",
    disabled: _ctx.busy,
    onClick: _cache[3] || (_cache[3] = (...args) => _ctx.disconnect && _ctx.disconnect(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformDisconnectYes')), 9, PlatformConnectionvue_type_template_id_299a9be2_hoisted_36), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "confirmButton",
    type: "button",
    class: "btn btn-outline",
    onClick: _cache[4] || (_cache[4] = (...args) => _ctx.cancelDisconnect && _ctx.cancelDisconnect(...args))
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('Cancel')), 513)], 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_35)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64)) : (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("p", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformIntro')), 1), _ctx.status.promote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createBlock"])(_component_PlatformBenefits, {
    key: 0,
    "more-url": _ctx.status.moreUrl || ''
  }, null, 8, ["more-url"])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_37, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformWhatIsSent')), 1), _ctx.wordPress ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformConnectionvue_type_template_id_299a9be2_hoisted_38, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformWordPress')), 1)) : _ctx.status.canConnect ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("form", {
    key: 2,
    method: "post",
    action: _ctx.connectAction,
    class: "fwcmp-platform__form"
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("input", {
    type: "hidden",
    name: "nonce",
    value: _ctx.connectNonce
  }, null, 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_40), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("button", {
    ref: "connectButton",
    type: "submit",
    class: "btn fwci-primary"
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformConnect')), 513)], 8, PlatformConnectionvue_type_template_id_299a9be2_hoisted_39)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)], 64))], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])])]);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformConnection.vue?vue&type=template&id=299a9be2

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformConnection.vue?vue&type=script&lang=ts






const PlatformConnectionvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
const SITES_PAGE = 100;
/* harmony default export */ var PlatformConnectionvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  components: {
    ActivityIndicator: external_CoreHome_["ActivityIndicator"],
    Alert: external_CoreHome_["Alert"],
    PlatformBenefits: PlatformBenefits
  },
  props: {
    connectAction: {
      type: String,
      required: true
    },
    connectNonce: {
      type: String,
      required: true
    },
    wordPress: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      status: null,
      loading: false,
      error: '',
      confirming: false,
      busy: false,
      sites: [],
      sitesTotal: 0,
      sitesLoading: false,
      sitesError: '',
      revokeUnconfirmed: false,
      unconfirmedAppUrl: ''
    };
  },
  created() {
    this.load();
  },
  computed: {
    /** the site the admin page was opened for (its idSite), for the builder link */
    currentSite() {
      const m = /[?&]idSite=(\d+)/.exec(window.location.search);
      return m ? Number(m[1]) : 1;
    },
    /** during the trial and after it: what this Matomo uses of the platform */
    inUseText() {
      const s = this.status;
      if (!s || !s.inUse || s.state !== 'trial' && s.state !== 'expired' || s.inUse.shortLinks + s.inUse.qrCodes === 0) {
        return '';
      }
      return this.tr('PlatformInUse', `${s.inUse.shortLinks}`, `${s.inUse.qrCodes}`);
    },
    workspaceName() {
      return this.status && this.status.workspace ? this.status.workspace.name : '';
    },
    trialText() {
      const trial = this.status ? this.status.trial : null;
      if (!trial || this.status.state !== 'trial') {
        return '';
      }
      return trial.daysLeft === 1 ? this.tr('PlatformTrialOneDay') : this.tr('PlatformTrialDays', `${trial.daysLeft}`);
    },
    stateKind() {
      const state = this.status ? this.status.state : '';
      return state === 'lost' || state === 'blocked' ? 'error' : 'warning';
    },
    stateMessage() {
      const key = this.status ? REASON_TEXT[this.status.reason] : '';
      return key ? this.tr(key) : '';
    }
  },
  methods: {
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(PlatformConnectionvue_type_script_lang_ts_PREFIX + key, ...args);
    },
    load() {
      this.loading = true;
      this.error = '';
      fetchConnectionStatus(true).then(status => {
        this.status = status;
        this.sites = [];
        this.sitesTotal = 0;
        if (status.mode === 'connected' && status.connected) {
          this.loadSites();
        }
      }).catch(e => {
        this.error = e && e.message ? plainText(e.message) : this.tr('LoadFailed');
      }).finally(() => {
        this.loading = false;
      });
    },
    /** the next page of this Matomo's websites against the workspace's */
    loadSites() {
      this.sitesLoading = true;
      this.sitesError = '';
      fetchPlatformWebsites(SITES_PAGE, this.sites.length).then(answer => {
        this.sites = this.sites.concat(answer.sites);
        this.sitesTotal = answer.total;
      }).catch(e => {
        const {
          text
        } = splitPlatformError(e && e.message ? plainText(e.message) : '');
        this.sitesError = text || this.tr('LoadFailed');
      }).finally(() => {
        this.sitesLoading = false;
      });
    },
    host(url) {
      try {
        return new URL(url).host;
      } catch (e) {
        return url;
      }
    },
    builderUrl(idSite) {
      const q = `idSite=${idSite}&period=day&date=yesterday`;
      return `index.php?module=CoreHome&action=index&${q}#?${q}` + '&category=FeinwerkCampaignManager_Campaigns&subcategory=FeinwerkCampaignManager_LinkBuilder';
    },
    askDisconnect() {
      this.confirming = true;
      this.$nextTick(() => {
        const button = this.$refs.confirmButton;
        if (button) {
          button.focus();
        }
      });
    },
    cancelDisconnect() {
      this.confirming = false;
      this.$nextTick(() => {
        const button = this.$refs.disconnectButton;
        if (button) {
          button.focus();
        }
      });
    },
    disconnect() {
      this.busy = true;
      this.error = '';
      this.revokeUnconfirmed = false;
      const appUrl = this.status && this.status.links.app ? this.status.links.app : '';
      disconnectPlatform().then(status => {
        this.status = status;
        this.revokeUnconfirmed = status.revoked === false;
        this.unconfirmedAppUrl = appUrl;
        this.confirming = false;
        // the confirmation is gone: on to the warning if there is one, else to Connect
        this.$nextTick(() => {
          const ref = this.revokeUnconfirmed ? 'unconfirmed' : 'connectButton';
          const target = this.$refs[ref];
          if (target) {
            target.focus();
          }
        });
      }).catch(e => {
        this.error = e && e.message ? plainText(e.message) : this.tr('LoadFailed');
      }).finally(() => {
        this.busy = false;
      });
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformConnection.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformConnection.vue



PlatformConnectionvue_type_script_lang_ts.render = PlatformConnectionvue_type_template_id_299a9be2_render

/* harmony default export */ var PlatformConnection = (PlatformConnectionvue_type_script_lang_ts);
// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-babel/node_modules/cache-loader/dist/cjs.js??ref--13-0!./node_modules/@vue/cli-plugin-babel/node_modules/thread-loader/dist/cjs.js!./node_modules/babel-loader/lib!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist/templateLoader.js??ref--6!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformStatus.vue?vue&type=template&id=3d3c57c2

const PlatformStatusvue_type_template_id_3d3c57c2_hoisted_1 = {
  key: 0,
  class: "fwcmp-platformstatus"
};
const PlatformStatusvue_type_template_id_3d3c57c2_hoisted_2 = ["href", "title"];
const PlatformStatusvue_type_template_id_3d3c57c2_hoisted_3 = ["href"];
const PlatformStatusvue_type_template_id_3d3c57c2_hoisted_4 = ["href"];
const PlatformStatusvue_type_template_id_3d3c57c2_hoisted_5 = ["href"];
function PlatformStatusvue_type_template_id_3d3c57c2_render(_ctx, _cache, $props, $setup, $data, $options) {
  return _ctx.visible && _ctx.status ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("div", PlatformStatusvue_type_template_id_3d3c57c2_hoisted_1, [_ctx.status.mode === 'connected' && _ctx.status.connected && _ctx.status.links.app ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 0,
    href: _ctx.status.links.app,
    target: "_blank",
    rel: "noopener noreferrer",
    title: _ctx.tr('PlatformOpenTooltip')
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformOpen')), 9, PlatformStatusvue_type_template_id_3d3c57c2_hoisted_2)) : _ctx.status.mode === 'connected' && _ctx.status.connectUrl ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 1
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.shortReason)), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.status.connectUrl
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr(_ctx.canReconnect(_ctx.status.reason) ? 'PlatformReconnect' : 'PlatformDetails')), 9, PlatformStatusvue_type_template_id_3d3c57c2_hoisted_3)], 64)) : _ctx.status.mode === 'standalone' && _ctx.status.promote ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])("a", {
    key: 2,
    href: _ctx.status.connectUrl || undefined
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformConnectBenefit')), 9, PlatformStatusvue_type_template_id_3d3c57c2_hoisted_4)) : _ctx.status.mode === 'standalone' ? (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["openBlock"])(), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementBlock"])(external_commonjs_vue_commonjs2_vue_root_Vue_["Fragment"], {
    key: 3
  }, [Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("span", null, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformNotConnected')), 1), Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createElementVNode"])("a", {
    href: _ctx.status.connectUrl || undefined
  }, Object(external_commonjs_vue_commonjs2_vue_root_Vue_["toDisplayString"])(_ctx.tr('PlatformConnect')), 9, PlatformStatusvue_type_template_id_3d3c57c2_hoisted_5)], 64)) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true)])) : Object(external_commonjs_vue_commonjs2_vue_root_Vue_["createCommentVNode"])("", true);
}
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformStatus.vue?vue&type=template&id=3d3c57c2

// CONCATENATED MODULE: ./node_modules/@vue/cli-plugin-typescript/node_modules/cache-loader/dist/cjs.js??ref--15-0!./node_modules/babel-loader/lib!./node_modules/@vue/cli-plugin-typescript/node_modules/ts-loader??ref--15-2!./node_modules/@vue/cli-service/node_modules/cache-loader/dist/cjs.js??ref--1-0!./node_modules/@vue/cli-service/node_modules/vue-loader-v16/dist??ref--1-1!./plugins/FeinwerkCampaignManager/vue/src/PlatformStatus.vue?vue&type=script&lang=ts




const PlatformStatusvue_type_script_lang_ts_PREFIX = 'FeinwerkCampaignManager_';
/* harmony default export */ var PlatformStatusvue_type_script_lang_ts = (Object(external_commonjs_vue_commonjs2_vue_root_Vue_["defineComponent"])({
  props: {
    /** not connected: show nothing here, the page offers Connect in its own place */
    hideConnect: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      status: null
    };
  },
  created() {
    fetchConnectionStatus().then(status => {
      this.status = status;
    }).catch(() => {
      // a status line never shows an error of its own
    });
  },
  computed: {
    shortReason() {
      return this.status && REASON_SHORT[this.status.reason] || 'PlatformInterrupted';
    },
    visible() {
      const s = this.status;
      if (!s) {
        return false;
      }
      if (s.mode === 'connected') {
        return s.connected ? !!s.links.app : !!s.connectUrl;
      }
      return s.mode === 'standalone' && s.canConnect && !!s.connectUrl && !this.hideConnect;
    }
  },
  methods: {
    canReconnect: canReconnect,
    tr(key, ...args) {
      return Object(external_CoreHome_["translate"])(PlatformStatusvue_type_script_lang_ts_PREFIX + key, ...args);
    }
  }
}));
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformStatus.vue?vue&type=script&lang=ts
 
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/PlatformStatus.vue



PlatformStatusvue_type_script_lang_ts.render = PlatformStatusvue_type_template_id_3d3c57c2_render

/* harmony default export */ var PlatformStatus = (PlatformStatusvue_type_script_lang_ts);
// CONCATENATED MODULE: ./plugins/FeinwerkCampaignManager/vue/src/index.ts
/*!
 * Matomo - free/libre analytics platform
 *
 * @link    https://matomo.org
 * @license https://www.gnu.org/licenses/gpl-3.0.html GPL v3 or later
 */







// CONCATENATED MODULE: ./node_modules/@vue/cli-service/lib/commands/build/entry-lib-no-default.js




/***/ })

/******/ });
});
//# sourceMappingURL=FeinwerkCampaignManager.umd.js.map