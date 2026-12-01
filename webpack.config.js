const path = require("path");
const CopyPlugin = require("copy-webpack-plugin");

module.exports = (env, argv) => {
  const isDev = argv.mode === "development";

  return {
    mode: isDev ? "development" : "production",
    entry: "./src/index.ts",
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
          test: /\.tsx?$/,
          use: "ts-loader",
          exclude: /node_modules/,
        },
      ],
    },
    plugins: [
      new CopyPlugin({
        patterns: [
          { from: "index.html", to: "index.html" },
          { from: "css/stylesheet.css", to: "css/stylesheet.css" },
          // Optional: copy json/assets if your game loads them relative to dist/
          // { from: "json", to: "json", noErrorOnMissing: true },
          // { from: "assets", to: "assets", noErrorOnMissing: true },
        ],
      }),
    ],
  };
};