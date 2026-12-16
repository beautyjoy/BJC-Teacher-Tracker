// Expose jQuery as a page global.
//
// Vite has no equivalent of webpack's ProvidePlugin, so modules that use
// jQuery import it themselves. A few things still expect a global:
//   - the inline <script> blocks in the views call `$(...)`
//   - @rails/ujs only adds the CSRF token to `$.ajax` requests when it finds
//     a global `jQuery`
//
// ES imports are hoisted, so this assignment has to live in its own module,
// and that module has to be the first import of the entrypoint.
import jQuery from 'jquery';

window.$ = window.jQuery = jQuery;

export default jQuery;
