const {
  shareAll,
  withModuleFederationPlugin,
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'shell',

  remotes: {
    'choose-path': 'choose-path@http://localhost:4201/remoteEntry.js',
  },

  exposes: {
    './CustomButton': './src/app/custom-button/custom-button.ts',
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
  },
});
