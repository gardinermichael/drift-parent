// cfs saves loop rows by the index in their input names, not screen order
(function ($) {
    'use strict';

    var PREPEND_LOOPS = ['mention_text_loop'];
    var TOP_LOOP = '.field[data-type="loop"] > .cfs_loop';
    var SEEN = 'driftCfsRowSeen';
    var INDEX_RE = /^(cfs\[input\]\[\d+\]\[)(t?\d+)(\])/;

    function markSeen($loop) {
        $loop.children('.loop_wrapper').data(SEEN, true);
    }

    function setRowIndex($row, index) {
        $row.find('[name^="cfs[input]"]').each(function () {
            var name = this.getAttribute('name');
            var updated = name.replace(INDEX_RE, function (match, head, oldIndex, tail) {
                return head + index + tail;
            });
            if (updated !== name) {
                this.setAttribute('name', updated);
            }
        });
    }

    // two passes so no two rows share a name mid-rename
    function reindexTopLevelLoops($scope) {
        $scope.find(TOP_LOOP).each(function () {
            var $rows = $(this).children('.loop_wrapper');
            $rows.each(function (pos) {
                setRowIndex($(this), 't' + pos);
            });
            $rows.each(function (pos) {
                setRowIndex($(this), pos);
            });
        });
    }

    function moveNewRowsToTop($loop) {
        var $new = $loop.children('.loop_wrapper').filter(function () {
            return !$(this).data(SEEN);
        });
        var $first = $loop.children('.loop_wrapper').first();
        if ($new.length && $first.length && !$new.first().is($first)) {
            $new.insertBefore($first);
        }
        markSeen($loop);

        // the add button is below the list
        if ($new.length && $new[0].scrollIntoView) {
            $new[0].scrollIntoView({ block: 'center' });
            $new.find('input[type="text"]').first().trigger('focus');
        }
    }

    $(function () {
        $(TOP_LOOP).each(function () {
            markSeen($(this));
        });

        // new mentions go to the top
        $(document).on('click', '.cfs_add_field', function () {
            var $loop = $(this).closest('.cfs_loop');
            var $field = $loop.parent('.field[data-type="loop"]');
            if (!$field.length || PREPEND_LOOPS.indexOf($field.attr('data-name')) === -1) {
                return;
            }
            setTimeout(function () {
                moveNewRowsToTop($loop);
            }, 0);
        });

        // rows added with + stay where they were put
        $(document).on('click', '.cfs_insert_field', function () {
            var $loop = $(this).closest(TOP_LOOP);
            setTimeout(function () {
                markSeen($loop);
            }, 0);
        });

        $(document).on('submit', 'form#post', function () {
            reindexTopLevelLoops($(this));
        });
    });
})(jQuery);
