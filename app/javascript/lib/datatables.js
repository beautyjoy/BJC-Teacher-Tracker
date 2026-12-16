import $ from 'jquery';

// DataTables 1.x ships as UMD. Without an AMD loader its CommonJS branch is
// used, which exports a factory instead of attaching itself to jQuery, so each
// piece has to be initialised by hand. (datatables.net-bs4 pulls in the
// DataTables core, datatables.net-buttons-bs4 pulls in Buttons.)
import initDataTables from 'datatables.net-bs4';
import initButtons from 'datatables.net-buttons-bs4';
import initHtml5Buttons from 'datatables.net-buttons/js/buttons.html5.js';

initDataTables(window, $);
initButtons(window, $);
initHtml5Buttons(window, $);

// Column index of a table's application status column, or -1 if it has none.
function statusColumnIndex(settings) {
  return settings.aoColumns.findIndex(col => $(col.nTh).data('col') === 'status');
}

// Copy/CSV export: a cell can supply plain text via `data-export` when what it
// shows on the page (emoji, badges) doesn't read well in a spreadsheet.
// Columns marked `js-noExport` are left out; `js-exportOnly` columns are hidden
// on the page but still exported.
const exportOptions = {
  columns: ':not(.js-noExport)',
  format: {
    body: (_data, _row, _column, node) => {
      const exportText = node.getAttribute('data-export');
      const text = exportText === null ? node.textContent : exportText;
      return text.replace(/\s+/g, ' ').trim();
    }
  }
};

function countHiddenResults(table, statusColIdx, searchQuery, statusValue) {
  if (!searchQuery) return 0;
  const terms = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const courseFilter = $('#courseFilter').val();
  let count = 0;
  table.rows().every(function() {
    const cache = this.cache('search');
    if (cache[statusColIdx] !== statusValue) return;
    if (courseFilter) {
      const course = $(this.node()).find('td[data-col="course"]').data('course');
      if (course !== courseFilter) return;
    }
    const rowText = cache.join(' ').toLowerCase();
    if (terms.every(term => rowText.includes(term))) count++;
  });
  return count;
}

function updateHiddenResultsNotice(table, statusColIdx) {
  // Only the admin teachers table has a hidden-results notice. On pages without
  // one, `table` is an empty API and `search()` returns undefined.
  if (!table || !table.context.length) return;
  const searchQuery = (table.search() || '').trim();
  const $notice = $('#hidden-filter-notice');
  const $allBoxes = $('input:checkbox[name="statusFilter"]');
  const checkedCount = $allBoxes.filter(':checked').length;

  if (!searchQuery || checkedCount === 0 || checkedCount === $allBoxes.length) {
    $notice.text('');
    return;
  }

  const parts = [];
  $allBoxes.not(':checked').each(function() {
    const label = $('label[for="' + this.id + '"]').text().trim();
    const count = countHiddenResults(table, statusColIdx, searchQuery, this.value);
    if (count > 0) parts.push(count + ' result(s) in ' + label);
  });

  $notice.text(parts.length > 0 ? parts.join(', ') + ' — hidden by current filter' : '');
}

$(function() {
  // Filtering for the Admin Teachers Index
  $.fn.dataTable.ext.search.push((settings, searchData) => {
    let enabled = $('input:checkbox[name="statusFilter"]:checked').map((_i, el) => el.value).get();
    // Include all rows when no checkboxes are selected.
    if (enabled.length === 0) return true;
    const statusColIdx = statusColumnIndex(settings);
    return statusColIdx === -1 || enabled.includes(searchData[statusColIdx]);
  });

  // Course filter — only applied to the teachers table, not the admin table
  $.fn.dataTable.ext.search.push((settings, _data, dataIndex) => {
    if (!$(settings.nTable).hasClass('js-teachersTable')) return true;
    const courseFilter = $('#courseFilter').val();
    if (!courseFilter) return true;
    const row = settings.aoData[dataIndex].nTr;
    if (!row) return true;
    const course = $(row).find('td[data-col="course"]').data('course');
    return course === courseFilter;
  });

  let $tables = $('.js-dataTable').DataTable({
      dom:
        `<'row form-row'<'col-6 form-inline'i><'col-6 form-inline'lf>>
        <'row'<'col-12'tr>>
        <'row'<'col-sm-12 col-md-5'B><'col-sm-12 col-md-4'p>>`,
      pageLength: 100,
      lengthMenu: [ [25, 50, 100, 250, -1], [25, 50, 100, 250, "All"] ],
      buttons: [
        { extend: 'copy', exportOptions },
        { extend: 'csv', exportOptions }
      ],
      columnDefs: [
        { targets: 'js-exportOnly', visible: false, searchable: false }
      ],
      language: {
        search: '_INPUT_',
        searchPlaceholder: 'Search'
      },
      autoWidth: false,
  });

  $tables.draw();

  const $teachersTableEl = $('.js-teachersTable');
  const $teachersTable = $teachersTableEl.length ? $teachersTableEl.DataTable() : null;
  const statusColIdx = $teachersTable ? statusColumnIndex($teachersTable.settings()[0]) : -1;
  if ($teachersTable) {
    const $noticeEl = $('<div id="hidden-filter-notice" class="small text-muted w-100"></div>');
    $($teachersTable.table().container()).find('.dataTables_info').closest('.col-6').append($noticeEl);
  }

  $(".custom-checkbox").on("change", () => {
      $tables.draw();
  });

  $('#courseFilter').on('change', () => {
      $tables.draw();
  });
  $tables.on('draw', function() {
      $('[data-toggle="tooltip"]').tooltip('dispose');
      $('[data-toggle="tooltip"]').tooltip();
      updateHiddenResultsNotice($teachersTable, statusColIdx);
  });
});
