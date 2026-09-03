import { a as __toESM, n as require_client, r as require_react, t as require_jsx_runtime } from "./jsx-runtime-D1Dwz7XN.js";
//#region src/TryGallery.jsx
var import_client = /* @__PURE__ */ __toESM(require_client());
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PALETTES = {
	cool: {
		name: "Cool botanical calm",
		colors: {
			page: "#D5E9D9",
			surface: "#CBE8DF",
			text: "#394855",
			secondary: "#1C4F63",
			border: "#85A8A2",
			accent: "#0D626D",
			accentTwo: "#C05845",
			success: "#56624C",
			warning: "#994014",
			danger: "#7A1B18",
			neutral: "#FFFFFF",
			onAccent: "#FFFFFF"
		}
	},
	warm: {
		name: "Warm mineral contrast",
		colors: {
			page: "#E9DFD8",
			surface: "#D8D3CC",
			text: "#394F51",
			secondary: "#735E5C",
			border: "#BBA19C",
			accent: "#7A1B18",
			accentTwo: "#F0B651",
			success: "#424D34",
			warning: "#994014",
			danger: "#722038",
			neutral: "#FFFFFF",
			onAccent: "#FFFFFF"
		}
	},
	plum: {
		name: "Plum and solar edge",
		colors: {
			page: "#E3DFA3",
			surface: "#FFFFFF",
			text: "#4F3C50",
			secondary: "#394855",
			border: "#899276",
			accent: "#722038",
			accentTwo: "#1E728E",
			success: "#56624C",
			warning: "#994014",
			danger: "#7A1B18",
			neutral: "#FFFFFF",
			onAccent: "#FFFFFF"
		}
	},
	direction: { name: "Direction palette" }
};
var DIRECTIONS = [
	{
		id: "swiss",
		name: "Swiss",
		note: "A strict grid, oversized type, and precise forecast hierarchy.",
		palette: [
			"#F2F0EA",
			"#FFFFFF",
			"#151515",
			"#4E5556",
			"#A8ACAA",
			"#D9382B",
			"#086A73"
		]
	},
	{
		id: "bauhaus",
		name: "Bauhaus",
		note: "Primary geometry turns the live swell into a functional poster.",
		palette: [
			"#F2E7CE",
			"#FFF8E8",
			"#171717",
			"#4B463C",
			"#171717",
			"#D73224",
			"#1655A3"
		]
	},
	{
		id: "memphis",
		name: "Memphis",
		note: "Playful shapes, pattern, and an offbeat forecast dashboard.",
		palette: [
			"#F8E6EE",
			"#FFF9F1",
			"#25203B",
			"#564C70",
			"#8E6D91",
			"#D83273",
			"#08A9A1"
		]
	},
	{
		id: "constructivist",
		name: "Constructivist",
		note: "Diagonal urgency and bold data blocks frame the next swell.",
		palette: [
			"#E8DDC8",
			"#F5EAD4",
			"#191817",
			"#51483D",
			"#191817",
			"#B51E1E",
			"#D8951E"
		]
	},
	{
		id: "editorial",
		name: "Editorial",
		note: "A magazine cover and long-form forecast story replace the dashboard.",
		palette: [
			"#F4F0E8",
			"#FFFDF8",
			"#25221F",
			"#625D55",
			"#B5AEA1",
			"#345B57",
			"#A8523E"
		]
	},
	{
		id: "industrial",
		name: "Industrial",
		note: "Instrument-panel framing makes every reading feel operational.",
		palette: [
			"#C9CBC4",
			"#DADBD5",
			"#181B19",
			"#444A46",
			"#737872",
			"#D45524",
			"#315F6D",
			"#000000"
		]
	},
	{
		id: "retrofuturist",
		name: "Retrofuturist",
		note: "Space-age curves and optimistic telemetry imagine tomorrow’s surf tool.",
		palette: [
			"#10223A",
			"#183652",
			"#F2F4DD",
			"#B7D4D1",
			"#5B8291",
			"#E9693B",
			"#6ED6C6",
			"#10223A"
		]
	},
	{
		id: "organic",
		name: "Organic modernist",
		note: "Soft contours and natural rhythm make marine data feel restorative.",
		palette: [
			"#E8E3D5",
			"#F7F3E8",
			"#30453C",
			"#617265",
			"#9AA99B",
			"#386F65",
			"#C97855"
		]
	},
	{
		id: "neo-noir",
		name: "Neo-noir",
		note: "Cinematic darkness and a narrow beam of data heighten the coast at dusk.",
		palette: [
			"#090C14",
			"#111724",
			"#F1ECE4",
			"#AAB1BF",
			"#384052",
			"#D3426D",
			"#3BBBD0",
			"#000000"
		]
	},
	{
		id: "solarpunk",
		name: "Solarpunk",
		note: "Ecological optimism combines living systems with forecast technology.",
		palette: [
			"#E9F0C9",
			"#F8F8E5",
			"#244B38",
			"#416B50",
			"#80A56E",
			"#24765C",
			"#D99028"
		]
	},
	{
		id: "minimalist",
		name: "Minimalist",
		note: "Only the essential wave, time, place, and action remain.",
		palette: [
			"#F6F6F3",
			"#FFFFFF",
			"#191B1A",
			"#656966",
			"#CDD0CC",
			"#225E65",
			"#9D513D"
		]
	},
	{
		id: "y2k",
		name: "Y2K digital",
		note: "Chrome, bubbles, and desktop-era widgets make the forecast exuberant.",
		palette: [
			"#D9E8FF",
			"#F1F7FF",
			"#20234F",
			"#515A8B",
			"#7489BA",
			"#5945D8",
			"#C32D93"
		]
	},
	{
		id: "skeuomorphic",
		name: "Tactile skeuomorphic",
		note: "Physical dials, inset displays, and material controls invite touch.",
		palette: [
			"#D7D2C5",
			"#E9E4D8",
			"#2E332F",
			"#5B625B",
			"#928C7D",
			"#376A70",
			"#B76543"
		]
	},
	{
		id: "zine",
		name: "Handmade zine",
		note: "Torn paper, marker type, and annotations make the forecast personal.",
		palette: [
			"#EEE8D8",
			"#FFFDF2",
			"#1F1D1B",
			"#574F47",
			"#1F1D1B",
			"#B82D4A",
			"#196B79"
		]
	},
	{
		id: "luxury",
		name: "Refined luxury",
		note: "Generous space, fine rules, and restrained details create quiet confidence.",
		palette: [
			"#191B19",
			"#232622",
			"#F0EBDD",
			"#BDB7A8",
			"#6C6A61",
			"#A78B54",
			"#6D9290",
			"#191B19"
		]
	},
	{
		id: "hyperwave",
		name: "Hyperwave",
		note: "Elastic typography and liquid gradients amplify the motion of the swell.",
		palette: [
			"#160832",
			"#2B0A55",
			"#FAF0FF",
			"#C9B7E4",
			"#624B89",
			"#F13EAD",
			"#35D9E1",
			"#160832"
		]
	},
	{
		id: "cyberpunk",
		name: "Cyberpunk",
		note: "Dense tactical overlays and high-voltage signals turn waves into intel.",
		palette: [
			"#07120F",
			"#0C211D",
			"#E0FFE8",
			"#8AC6A5",
			"#2C6758",
			"#00B872",
			"#FF4D61",
			"#07120F"
		]
	}
];
var colorVars = (colors) => ({
	"--page": colors.page,
	"--surface": colors.surface,
	"--text": colors.text,
	"--secondary": colors.secondary,
	"--border": colors.border,
	"--accent": colors.accent,
	"--accent-two": colors.accentTwo,
	"--success": colors.success ?? colors.secondary,
	"--warning": colors.warning ?? colors.accentTwo,
	"--danger": colors.danger ?? colors.accent,
	"--neutral": colors.neutral ?? "#FFFFFF",
	"--on-accent": colors.onAccent ?? "#FFFFFF"
});
var directionVars = ([page, surface, text, secondary, border, accent, accentTwo, onAccent]) => colorVars({
	page,
	surface,
	text,
	secondary,
	border,
	accent,
	accentTwo,
	onAccent
});
var MapLink = ({ className = "", children = "Open live map" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
	className: `map-link ${className}`,
	href: `/ondo-frontend-pages/map/`,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		"aria-hidden": "true",
		children: " ↗"
	})]
});
var WaveField = ({ compact = false }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: `wave-field ${compact ? "wave-field--compact" : ""}`,
	role: "img",
	"aria-label": "Stylized coastal wave forecast",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "coast" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "wave wave-one" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "wave wave-two" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "wave wave-three" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "location",
			children: "37.25° N · 122.25° W"
		})
	]
});
var Forecast = ({ vertical = false }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: `forecast ${vertical ? "forecast--vertical" : ""}`,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Now" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.6 m" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "3 PM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.8 m" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "6 PM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "2.0 m" })] })
	]
});
var Brand = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
	className: "brand",
	children: "ONDO"
});
var Swiss = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept swiss",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "swiss-index",
			children: "01"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live coastal intelligence" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "swiss-main",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
				"Read the",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"water."
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "swiss-copy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Live wave height and direction across the Central California coast." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, {})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Forecast, {})
	]
});
var Bauhaus = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept bauhaus",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bau-circle" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bau-square" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bau-line" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "COAST / LIVE / 03 SEP" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "bau-copy",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				"SEE THE SWELL",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"BEFORE IT ARRIVES"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["1.6", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "m" })] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "ENTER MAP" })
	]
});
var Memphis = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept memphis",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "mem-dot" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "mem-zig" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: "mem-triangle" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mem-window",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WAVE CHECK!" })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
					"What’s the ocean",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"doing today?"
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mem-stats",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "1.6m" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "W · 11s" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Updated live" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "Let’s find out" })
			]
		})
	]
});
var Constructivist = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept constructivist",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "con-stripe" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FORECAST 03—09" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "con-headline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "CENTRAL COAST" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
				"KNOW",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"THE",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"SWELL"
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "con-data",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.6 M" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "RISING TO 2.0 M" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "VIEW LIVE CONDITIONS" })
			]
		})
	]
});
var Editorial = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept editorial",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "THE COASTAL FORECAST · ISSUE 09" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "editorial-grid",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "San Francisco Bay · Thursday"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
				"The shape",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"of today’s",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"water"
			] })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveField, { compact: true }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "editorial-story",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ondo translates live marine data into an immediate view of wave height and movement." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Forecast, { vertical: true }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "Explore the forecast" })
				]
			})
		]
	})]
});
var Industrial = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept industrial",
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "system-ok",
			children: "● SYSTEM LIVE"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "UNIT WF—37" })
	] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "industrial-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "ind-map",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveField, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ind-readout",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WAVE HEIGHT" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "01.6" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "METERS" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ind-controls",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FORECAST ARRAY" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Forecast, { vertical: true }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "ACTIVATE MAP" })
				]
			})
		]
	})]
});
var Retrofuturist = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept retro",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MARINE OBSERVATORY 2000" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "retro-orbit",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveField, { compact: true }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "orbit-one" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "orbit-two" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "retro-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "NEXT COAST TRANSMISSION" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
					"Tomorrow’s ocean,",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"visible today."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Live height and motion for the Central California coast." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "Launch forecast" })
			]
		})
	]
});
var Organic = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept organic",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "organic-blob",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveField, {})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coastal rhythm, made clear." })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "organic-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Live marine forecast" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
					"Move with",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"the water."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Follow the rise, direction, and timing of the swell before heading to the coast." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "See today’s waves" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "organic-reading",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "1.6 m" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "gentle · building" })]
		})
	]
});
var NeoNoir = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept noir",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "noir-beam" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "20:33 · COAST LIVE" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "noir-title",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "THE WATER NEVER STOPS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
				"See what",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"moves in",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"the dark."
			] })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "noir-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WAVE HEIGHT" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.6 M" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WEST · 11 SEC" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "OPEN NIGHT MAP" })
			]
		})
	]
});
var Solarpunk = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept solarpunk",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "sun" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "leaf leaf-a" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "leaf leaf-b" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LIVE OCEAN COMMONS" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "solar-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "Technology in service of the coast"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
					"A clearer relationship",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"with the water."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ondo turns live wave height and direction into a shared, readable coastal forecast." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "Visit the living map" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "solar-data",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Forecast, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "health",
				children: "● Data stream healthy"
			})]
		})
	]
});
var Minimalist = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept minimalist",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Central California" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "minimal-reading",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Now" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.6" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "meters" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "minimal-foot",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"Live wave height",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"and direction."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "View map" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Updated 1:33 PM" })
			]
		})
	]
});
var Y2K = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept y2k",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "y2k-logo",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ocean online" })]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "y2k-window",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "window-bar",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ondo_forecast.exe" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "— □ ×" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "y2k-body",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveField, { compact: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
							"surf the",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"data stream"
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "live waves 4 the california coast" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "connect now!" })
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "y2k-status",
					children: ["● ONLINE ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "1.6m / W / 11sec" })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "y2k-bubble bubble-a" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "y2k-bubble bubble-b" })
	]
});
var Skeuomorphic = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept skeuo",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "screw s1" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "screw s2" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "screw s3" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "screw s4" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "COASTAL FIELD INSTRUMENT" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "skeuo-console",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dial",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "needle" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "1.6" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "WAVE M" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lcd",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "THU 03 SEP" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "WEST SWELL" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "11 SEC PERIOD" })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "knobs",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "PRESS TO OPEN MAP" })
	]
});
var Zine = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept zine",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tape tape-a" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tape tape-b" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FIELD NOTES #09" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "zine-cutout",
			children: [
				"WHAT’S",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
				"THE SWELL?"
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "zine-note",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "THURS → 1.6M" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "rising through sunset!" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "west swell · 11 sec" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "zine-map",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaveField, { compact: true })
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "tear into the live map" })
	]
});
var Luxury = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept luxury",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "California · 37° North" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "luxury-menu",
				children: "Menu"
			})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "luxury-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Private coastal intelligence" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
					"The ocean,",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"considered."
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A precise live study of height, direction, and time along the Central California coast." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "Enter Ondo" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "luxury-data",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Present height" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.6 m" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "West · 11 seconds" })
			]
		})
	]
});
var Hyperwave = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept hyperwave",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LIVE / LIQUID / LOCAL" })] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "hyper-ring" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
			"FEEL",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			"THE",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FLOW" })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hyper-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Real-time wave energy for the coast." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "1.6M ↗" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "RIDE THE DATA" })
			]
		})
	]
});
var Cyberpunk = () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
	className: "concept cyberpunk",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "cyber-grid" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "[ COASTAL_NET // LIVE ]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "13:33:51" })
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cyber-target",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "1.6M" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "WAVE VECTOR LOCKED" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "cyber-terminal",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "> SOURCE: WAVE_ARRAY" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "> BEARING: WEST" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "> PERIOD: 11_SEC" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "> STATUS: STREAMING" })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "[ OPEN_MAP.EXE ]" })
	]
});
var CONCEPTS = {
	swiss: Swiss,
	bauhaus: Bauhaus,
	memphis: Memphis,
	constructivist: Constructivist,
	editorial: Editorial,
	industrial: Industrial,
	retrofuturist: Retrofuturist,
	organic: Organic,
	"neo-noir": NeoNoir,
	solarpunk: Solarpunk,
	minimalist: Minimalist,
	y2k: Y2K,
	skeuomorphic: Skeuomorphic,
	zine: Zine,
	luxury: Luxury,
	hyperwave: Hyperwave,
	cyberpunk: Cyberpunk
};
function TryGallery() {
	const [palette, setPalette] = (0, import_react.useState)("direction");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "gallery",
		style: palette === "direction" ? void 0 : colorVars(PALETTES[palette].colors),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "gallery-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gallery-intro",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "gallery-brand",
						href: "/ondo-frontend-pages/",
						children: "ONDO"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Seventeen ways to see the same water." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "palette-control",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", { children: "Palette" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: Object.entries(PALETTES).map(([id, option]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-pressed": palette === id,
						onClick: () => setPalette(id),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `palette-swatch palette-swatch--${id}`,
							"aria-hidden": "true"
						}), option.name]
					}, id)) })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "gallery-lede",
				"aria-labelledby": "gallery-title",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Design workshop · Prompt 2" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						id: "gallery-title",
						children: [
							"A live coastal forecast,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"reimagined 17 times."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Ondo maps wave height and direction across the Central California coast. Every direction below keeps that purpose—and a path back to the working forecast—while changing the visual system." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "Try the live map" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "direction-list",
				children: DIRECTIONS.map((direction, index) => {
					const Concept = CONCEPTS[direction.id];
					const style = palette === "direction" ? directionVars(direction.palette) : void 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "direction",
						id: direction.id,
						style,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "direction-meta",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: direction.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: direction.note })
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Concept, {})]
					}, direction.id);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "gallery-footer",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Live wave height and direction for the Central California coast." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapLink, { children: "Return to the forecast" })
				]
			})
		]
	});
}
//#endregion
//#region src/try-main.jsx
import_client.createRoot(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.StrictMode, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TryGallery, {}) }));
//#endregion
