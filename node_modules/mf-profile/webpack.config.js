const path = require('path')
const HtmlWebpackPlugin = require('html-webpack-plugin')
const { VueLoaderPlugin } = require('vue-loader')
const { ModuleFederationPlugin } = require('webpack').container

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
        hot: true,
        port: 8081,
    },
    module: {
        rules: [
            {
                test: /\.vue$/,
                loader: 'vue-loader',
            },
        ],
    },
    plugins: [
        new ModuleFederationPlugin({
            name: 'mf_profile',
            filename: 'remoteEntry.js',
            remotes: {
                shell: 'shell@http://localhost:8080/remoteEntry.js',
            },
            exposes: {
                './ProfileWidget': path.resolve(__dirname, 'src/ProfileWidget.vue'),
            },
            shared: {
                vue: {
                    singleton: true,
                    eager: true,
                    requiredVersion: false,
                },
                '@apollo/client': {
                    singleton: true,
                    eager: true,
                    requiredVersion: false,
                },
                '@vue/apollo-composable': {
                    singleton: true,
                    eager: true,
                    requiredVersion: false,
                },
                graphql: {
                    singleton: true,
                    eager: true,
                    requiredVersion: false,
                },
                'graphql-tag': {
                    singleton: true,
                    eager: true,
                    requiredVersion: false,
                },
            },
        }),
        new VueLoaderPlugin(),
        new HtmlWebpackPlugin({
            templateContent:`
                <!DOCTYPE html>
                <html lang="en">
                    <head>
                        <meta charset="UTF-8" />
                        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                        <title>MF Profile</title>
                    </head>
                    <body>
                        <div id="app"></div>
                    </body>
                </html>
            `,
        }),
    ],
};