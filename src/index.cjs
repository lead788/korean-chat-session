'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	createChatSession: { path: "/rest/llm/sessions/create", method: "POST" },
};

/** LLM 대화 세션 만들기 */
function createChatSession(input, options) {
	return request(OPS.createChatSession, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		createChatSession: bind(createChatSession),
	};
}

module.exports = createChatSession;
module.exports.default = createChatSession;
Object.assign(module.exports, { createChatSession, createClient, ApickError });
