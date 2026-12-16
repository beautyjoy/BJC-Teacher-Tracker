// TinyMCE, bundled with the theme, icons, plugins and skin that the admin
// editors use. `tinymce` registers itself as `window.tinymce` / `window.tinyMCE`,
// which is what the views call to create an editor.
import tinymce from 'tinymce';

// Default icons are required for TinyMCE 5.3 or above
import 'tinymce/icons/default';

import 'tinymce/themes/silver';
// Any plugins you want to use has to be imported
import 'tinymce/plugins/image';
import 'tinymce/plugins/link';
import 'tinymce/plugins/paste';
import 'tinymce/plugins/table';
import 'tinymce/plugins/code';

// TinyMCE would normally fetch its skin at runtime, from a URL relative to the
// script that loaded it. A bundled ES module has no such URL, so the skin is
// bundled instead: the editor UI styles go into the page's stylesheet, and the
// styles for the editable area are handed to each editor as a string (the
// editable area is an iframe, so the page's stylesheet doesn't reach it).
import 'tinymce/skins/ui/oxide/skin.min.css';
import contentUiCss from 'tinymce/skins/ui/oxide/content.min.css?inline';
import contentCss from 'tinymce/skins/content/default/content.css?inline';

tinymce.overrideDefaults({
  skin: false,
  content_css: false,
  content_style: `${contentUiCss}\n${contentCss}`,
});
