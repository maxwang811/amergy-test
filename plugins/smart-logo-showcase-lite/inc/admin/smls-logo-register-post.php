<?php

defined('ABSPATH') or die("No script kiddies please!");
$labels = array(
    'name' => _x('Amergy Solar Clients/Partners', 'post type general name', SMLS_TD),
    'singular_name' => _x('Amergy Solar Clients/Partners', 'post type singular name', SMLS_TD),
    'menu_name' => _x('Amergy Solar Clients/Partners', 'admin menu', SMLS_TD),
    'name_admin_bar' => _x('Amergy Solar Clients/Partners', 'add new on admin bar', SMLS_TD),
    'add_new' => _x('Add New', 'Logo', SMLS_TD),
    'add_new_item' => __('Add New Logo', SMLS_TD),
    'new_item' => __('New  Logo', SMLS_TD),
    'edit_item' => __('Edit  Logo', SMLS_TD),
    'view_item' => __('View  Logo', SMLS_TD),
    'all_items' => __('All  Logo', SMLS_TD),
    'search_items' => __('Search  Logo', SMLS_TD),
    'parent_item_colon' => __('Parent  Logo:', SMLS_TD),
    'not_found' => __('No Logo found.', SMLS_TD),
    'not_found_in_trash' => __('No Logo found in Trash.', SMLS_TD)
);

$args = array(
    'labels' => $labels,
    'description' => __('Description.', SMLS_TD),
    'public' => false,
    'publicly_queryable' => true,
    'show_ui' => true,
    'show_in_menu' => true,
    'menu_icon' => 'dashicons-slides',
    'query_var' => true,
    'rewrite' => array('slug' => 'smart-logo-showcase'),
    'capability_type' => 'post',
    'has_archive' => true,
    'hierarchical' => false,
    'menu_position' => null,
    'supports' => array('title')
);

