// The application's JavaScript and CSS, loaded on every page by
// <%= vite_javascript_tag 'application' %> in the layouts.
//
// Vite builds each file in this directory as its own entrypoint. Keep shared
// code in app/javascript/lib (or elsewhere outside this directory) and import
// it from here.

// Must stay the first import: it makes jQuery a global for everything below.
import $ from '../lib/jquery';
import 'bootstrap';
import "@fortawesome/fontawesome-free/js/all";

import Rails from '@rails/ujs';
Rails.start();

// TODO: These really ought to be an 'admin' entrypoint.
import '../lib/tinymce';
import '../lib/datatables';

// Registers $.fn.selectize, which the teacher form uses for its language list.
import Selectize from 'selectize';
window.Selectize = Selectize;

import '../styles/application.scss';

$(function () {
  $('[data-toggle="tooltip"]').tooltip()
});
