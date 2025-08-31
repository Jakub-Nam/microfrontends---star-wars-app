const {
  shareAll,
  withModuleFederationPlugin
} = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({
  name: 'choose-path',
  filename: "remoteEntry.js",
  exposes: {
    './Component': './src/app/app.ts',
  },
  remotes: {
    'shell': 'shell@http://localhost:4200/remoteEntry.js'
  },
  shared: {
    ...shareAll({
      singleton: true,
      strictVersion: true,
      requiredVersion: 'auto'
    }),
  },
});