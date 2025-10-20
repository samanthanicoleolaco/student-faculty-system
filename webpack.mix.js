const mix = require('laravel-mix');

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
    .js('resources/js/components/student_app.js', 'public/js')
    .sass('resources/sass/student.scss', 'public/css', {
        sassOptions: {
            silenceDeprecations: ['legacy-js-api', 'import', 'global-builtin', 'color-functions']
        }
    });
