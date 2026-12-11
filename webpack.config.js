const path = require("path");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = (env, argv) => {
  const isDev = argv.mode === "development";

  return {
    mode: isDev ? "development" : "production",
    entry: "./src/index.ts",
    devtool: isDev ? "source-map" : false,
    cache: isDev ? false : { type: "filesystem" },
    output: {
      filename: "bundle.js",
      path: path.resolve(__dirname, "dist"),
      clean: true,
    },
    resolve: {
      extensions: [".ts", ".tsx", ".js"],
    },
    module: {
      rules: [
        {
          test: /\.js$/,
          enforce: "pre",
          use: ["source-map-loader"],
        },
        {
          test: /\.tsx?$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
      ],
    },
    watchOptions: {
      // linked packages resolve into node_modules, so this skips them
      ignored: /node_modules/,
    },
    devServer: {
      port: 8080,
      open: true,
      hot: false,
      liveReload: true,
      static: { directory: path.resolve(__dirname, "dist") },
      watchFiles: ["src/**/*", "index.html", "css/**/*"],
    },
    plugins: [
      new CopyPlugin({
        patterns: [
          { from: "index.html", to: "index.html" },
          { from: "css/stylesheet.css", to: "css/stylesheet.css" },
          // uncomment if the game loads these at runtime
          // { from: "json", to: "json", noErrorOnMissing: true },
          // { from: "assets", to: "assets", noErrorOnMissing: true },
        ],
      }),
    ],
  };
};