const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');
const { ModuleFederationPlugin } = require('webpack').container;


module.exports = {
    mode: 'development',
    entry: path.resolve(__dirname, 'src/main.js'),
    output: {
        path: path.resolve(__dirname, 'dist'),
        clean: true,
        publicPath: 'auto',
    },
    resolve: {
        extensions: ['.js', '.vue'],
    },
    devServer: {
        port: 8080,
        hot: true,
        open: true,
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                loader: 'vue-loader',
            },
            {
                test: /\.css$/,
                use: ['style-loader', 'css-loader'],
            }
        ],
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'shell',
            filename: 'remoteEntry.js',
            remotes: {
                mf_profile: 'mf_profile@http://localhost:8081/remoteEntry.js',
                mf_stats: 'mf_stats@http://localhost:8082/remoteEntry.js',
                mf_notes: 'mf_notes@http://localhost:8083/remoteEntry.js',
            },
            exposes: {
                './apolloClient': path.resolve(__dirname, 'src/apollo/client.js'),
            },
            shared: {
                vue: {
                singleton: true,
                requiredVersion: false,
                },
                '@apollo/client': {
                singleton: true,
                requiredVersion: false,
                },
                '@vue/apollo-composable': {
                singleton: true,
                requiredVersion: false,
                },
                graphql: {
                singleton: true,
                requiredVersion: false,
                },
                'graphql-tag': {
                singleton: true,
                requiredVersion: false,
                },
            },
        }),
        new VueLoaderPlugin(),
        new HtmlWebpackPlugin({
        templateContent: `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                <title>Shell</title>
            </head>
            <body>
                <div id="app"></div>
            </body>
            </html>
        `,
        }),
    ],
}