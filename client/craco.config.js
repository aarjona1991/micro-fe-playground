const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  devServer: (config) => {
    config.port = 3001;
    return config;
  },
  webpack: {
    configure: (config) => {
      config.output.publicPath = "auto";
      return config;
    },
    plugins: {
      add: [
        new ModuleFederationPlugin({
          name: "client",
          remotes: {
            app: "app@http://localhost:3000/remoteButtonEntry.js",
          },
          shared: {
            react: { singleton: true, eager: true, strictVersion: false, requiredVersion: false },
            "react-dom": { singleton: true, eager: true, strictVersion: false, requiredVersion: false },
          },
        }),
      ],
    },
  },
};