import { a as __toESM, n as require_client, r as require_react, t as require_jsx_runtime } from "./jsx-runtime-D1Dwz7XN.js";
//#region src/solar-landing.css
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_client = /* @__PURE__ */ __toESM(require_client());
//#endregion
//#region src/SolarLanding.jsx
var import_jsx_runtime = require_jsx_runtime();
var mapUrl = `/ondo-frontend-pages/map/`;
function SolarLanding() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "solar-landing",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "solar-frame",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "solar-orb",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "solar-leaf solar-leaf--one",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "solar-leaf solar-leaf--two",
					"aria-hidden": "true"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "solar-header",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/ondo-frontend-pages/",
						className: "solar-brand",
						"aria-label": "Ondo home",
						children: "ONDO"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live ocean commons" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "solar-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "solar-eyebrow",
							children: "Technology in service of the coast"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"A clearer relationship",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"with the water."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ondo turns live wave height and direction into a shared, readable coastal forecast." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "solar-cta",
							href: mapUrl,
							children: ["Visit the living map ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "↗"
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "solar-forecast",
					"aria-label": "Forecast preview",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "solar-forecast__readings",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Now" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.6 m" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3 PM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.8 m" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "6 PM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "2.0 m" })] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "solar-health",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { "aria-hidden": "true" }), " Data stream healthy"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "solar-gallery-link",
					href: `/ondo-frontend-pages/try/`,
					children: ["Explore design directions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						"aria-hidden": "true",
						children: "↗"
					})]
				})
			]
		})
	});
}
//#endregion
//#region src/main.jsx
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SolarLanding, {}) }));
//#endregion
