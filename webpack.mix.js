const mix = require('laravel-mix');
const path = require('path');

/*
 |--------------------------------------------------------------------------
 | Mix Asset Management
 |--------------------------------------------------------------------------
 |
 | Mix provides a clean, fluent API for defining some Webpack build steps
 | for your Laravel application. By default, we are compiling the Sass
 | file for the application as well as bundling up all the JS files.
 |
 */

mix.js('resources/js/app.js', 'public/js')
    .react()
    .sass('resources/sass/app.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    })
    .sass('resources/sass/login.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    })
    .sass('resources/sass/dashboard.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    })
    .js('resources/js/components/faculty.js', 'public/js')
    .sass('resources/sass/faculty.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    })
    // Student assets
    .js('resources/js/components/student.js', 'public/js')
    .sass('resources/sass/student.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    })
    // Archive assets
    .js('resources/js/components/archive.js', 'public/js')
    .sass('resources/sass/archive.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    })
    // Settings assets
    .js('resources/js/settings.js', 'public/js')
    .css('resources/css/settings.css', 'public/css')

// Explicitly override resolve.extensions to avoid invalid "*" entry on Webpack 5
mix.webpackConfig({
    resolve: {
        // Webpack 5 requires extensions to start with a dot
        extensions: ['.wasm', '.mjs', '.js', '.jsx', '.json']
    }
});
