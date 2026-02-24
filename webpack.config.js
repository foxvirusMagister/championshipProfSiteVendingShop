const path = require("path");

module.exports = {
    mode: "development",
    entry: "./index.jsx",
    output: {
        path: path.join(__dirname, "/"),
        publicPath: "./",
        filename: "index.js"
    },
    devServer: {
        historyApiFallback: true,
        static: {
            directory: path.join(__dirname, "/")
        },
        port: 8000,
        open: false
    },
    module: {
        rules: [
            {
                test: /\.jsx$/,
                exclude: /(node_modules)/,
                loader: "babel-loader",
                options: {
                    presets: ["@babel/preset-react"]
                }
            }
        ]
    }
}