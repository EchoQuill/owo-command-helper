export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set([]),
	mimeTypes: {},
	_: {
		client: {start:"_app/immutable/entry/start.BUAX-Oqc.js",app:"_app/immutable/entry/app._BCtj_EY.js",imports:["_app/immutable/entry/start.BUAX-Oqc.js","_app/immutable/chunks/BYoUpo9G.js","_app/immutable/chunks/DlxMP-1X.js","_app/immutable/chunks/D7hXJlgd.js","_app/immutable/entry/app._BCtj_EY.js","_app/immutable/chunks/BYoUpo9G.js","_app/immutable/chunks/D19zJzVR.js","_app/immutable/chunks/CNDoECcG.js","_app/immutable/chunks/D7hXJlgd.js","_app/immutable/chunks/BI7dQb72.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/(pages)",
				pattern: /^\/$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 2 },
				endpoint: null
			},
			{
				id: "/(pages)/about",
				pattern: /^\/about\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
