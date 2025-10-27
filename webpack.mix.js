const mix = require('laravel-mix');
const webpack = require('webpack');

mix.js('resources/js/components/faculty.js', 'public/js/faculty.js');

mix.js('resources/js/app.js', 'public/js')
    .react()
    .sass('resources/sass/app.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    })
    .sass('resources/sass/login.scss', 'public/css', {
        sassOptions: {
            outputStyle: 'compressed',
        }
    })
    .sass('resources/sass/dashboard.scss', 'public/css', {
        sassOptions: {
            outputStyle: 'compressed',
        }
    })
    .sass('resources/sass/faculty.scss', 'public/css', {
        sassOptions: {
            outputStyle: 'compressed',
        }
    })
    .sass('resources/sass/archive.scss', 'public/css', {
        sassOptions: {
            outputStyle: 'compressed',
        }
    })
    .sass('resources/sass/student.scss', 'public/css', {
        sassOptions: {
            outputStyle: 'compressed',
        }
    });
mix.sass('resources/sass/setting.scss', 'public/css', {
        sassOptions: {
            outputStyle: 'compressed',
        }
    });
mix.webpackConfig({
    resolve: {
        fallback: {
            "process": false
        }
    },
    plugins: [
        new webpack.ProvidePlugin({
            process: 'process/browser',
        }),
    ],
});
mix.js('resources/js/components/setting.js', 'public/js/setting.js').react();
