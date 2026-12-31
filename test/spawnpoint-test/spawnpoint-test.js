'use strict';

module.exports = require('../..').registerPlugin({
	dir: __dirname,
	name: 'test',
	namespace: 'testB',
	codes: {
		'testB.generic_error': 'Test plugin error',
	},
	config: {
		testB: { inlineDefault: true },
	},
	exports: function(app) {
		app.config[this.namespace].test = true;
	},
});
