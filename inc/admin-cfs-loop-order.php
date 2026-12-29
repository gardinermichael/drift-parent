<?php
// keep cfs loop rows (homepage mentions) in the order shown when saved

function drift_enqueue_cfs_loop_order($hook_suffix)
{
    if (!in_array($hook_suffix, array('post.php', 'post-new.php'), true) || !function_exists('CFS')) {
        return;
    }

    $path = get_parent_theme_file_path('/assets/js/admin-cfs-loop-order.js');

    wp_enqueue_script(
        'drift-admin-cfs-loop-order',
        get_parent_theme_file_uri('/assets/js/admin-cfs-loop-order.js'),
        array('jquery'),
        file_exists($path) ? (string) filemtime($path) : null,
        true
    );
}
add_action('admin_enqueue_scripts', 'drift_enqueue_cfs_loop_order');
