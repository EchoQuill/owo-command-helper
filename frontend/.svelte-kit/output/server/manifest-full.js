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
		client: {start:"_app/immutable/entry/start.c5ukhvL9.js",app:"_app/immutable/entry/app.BSl5iGN3.js",imports:["_app/immutable/entry/start.c5ukhvL9.js","_app/immutable/chunks/Bkt-cXcE.js","_app/immutable/chunks/DvvAPIVi.js","_app/immutable/chunks/Q2gydtgH.js","_app/immutable/chunks/CwuMWnNS.js","_app/immutable/entry/app.BSl5iGN3.js","_app/immutable/chunks/Bkt-cXcE.js","_app/immutable/chunks/CTIgr3ic.js","_app/immutable/chunks/BDWIQRqP.js","_app/immutable/chunks/Bu1VptiC.js","_app/immutable/chunks/CwuMWnNS.js","_app/immutable/chunks/C5Pd-wbC.js","_app/immutable/chunks/Du5RxQmF.js","_app/immutable/chunks/DvvAPIVi.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js'))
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
			},
			{
				id: "/(pages)/logs",
				pattern: /^\/logs\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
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
