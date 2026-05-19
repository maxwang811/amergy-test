<?php

/**

 * functions and definitions

 *

 */



if ( ! function_exists( 'chelonia_setup' ) ) :

/**

 * Sets up theme defaults and registers support for various WordPress features.

 *

 * Note that this function is hooked into the after_setup_theme hook, which runs

 * before the init hook. The init hook is too late for some features, such as indicating

 * support post thumbnails.

 */

function chelonia_setup() {

	add_theme_support( 'automatic-feed-links' );



	add_theme_support( 'post-thumbnails' );

	register_nav_menus( array(

		'primary' => __( 'Primary Menu', 'chelonia' ),

	) );

	add_theme_support( 'post-formats', array( 'aside', 'image', 'video', 'quote', 'link' ) );

	add_theme_support( 'custom-background', apply_filters( 'chelonia_custom_background_args', array(

		'default-color' => 'ffffff',

		'default-image' => '',

	) ) );

}

endif; // chelonia_setup

add_action( 'after_setup_theme', 'chelonia_setup' );



show_admin_bar (false);



add_action('admin_init', 'editor_admin_init');

add_action('admin_head', 'editor_admin_head');



function editor_admin_init() {

  wp_enqueue_script('word-count');

  wp_enqueue_script('post');

  wp_enqueue_script('editor');

  wp_enqueue_script('media-upload');

}





function editor_admin_head() {

  wp_tiny_mce();

}

    add_action( 'init', 'register_cpt_box' );

    function register_cpt_box() {

    $labels = array(

    'name' => _x( '', '' ),

    'singular_name' => _x( '', '' ),

    'add_new' => _x( '', '' ),

    'add_new_item' => _x( '', '' ),

    'edit_item' => _x( '', '' ),

    'new_item' => _x( '', '' ),

    'view_item' => _x( '', '' ),

    'search_items' => _x( '', '' ),

    'not_found' => _x( '', '' ),

    'not_found_in_trash' => _x( '', '' ),

    'parent_item_colon' => _x( '', '' ),

    'menu_name' => _x( 'Manage Services', 'services' ),

    );

    $args = array(

    'labels' => $labels,

    'hierarchical' => true,

    'supports' => array( 'title', 'editor' ),

    'public' => true,

    'show_ui' => true,

    'show_in_menu' => true,

    'menu_position' => 5,

    'show_in_nav_menus' => true,

    'publicly_queryable' => true,

    'exclude_from_search' => false,

    'has_archive' => true,

    'query_var' => true,

    'can_export' => true,

    'rewrite' => true,

    'capability_type' => 'post'

    );

    register_post_type( 'box', $args );

    }

    add_action( 'init', 'register_cpt_achived' );

    function register_cpt_achived() {

    $labels = array(

    'name' => _x( '', '' ),

    'singular_name' => _x( '', '' ),

    'add_new' => _x( '', '' ),

    'add_new_item' => _x( '', '' ),

    'edit_item' => _x( '', '' ),

    'new_item' => _x( '', '' ),

    'view_item' => _x( '', '' ),

    'search_items' => _x( '', '' ),

    'not_found' => _x( '', '' ),

    'not_found_in_trash' => _x( '', '' ),

    'parent_item_colon' => _x( '', '' ),

    'menu_name' => _x( 'Manage Achieved', 'achived' ),

    );

    $args = array(

    'labels' => $labels,

    'hierarchical' => true,

    'supports' => array( 'title' ),

    'public' => true,

    'show_ui' => true,

    'show_in_menu' => true,

    'menu_position' => 5,

    'show_in_nav_menus' => true,

    'publicly_queryable' => true,

    'exclude_from_search' => false,

    'has_archive' => true,

    'query_var' => true,

    'can_export' => true,

    'rewrite' => true,

    'capability_type' => 'post'

    );

    register_post_type( 'achived', $args );

    }

    add_action( 'init', 'register_cpt_welcome' );

    function register_cpt_welcome() {

    $labels = array(

    'name' => _x( '', '' ),

    'singular_name' => _x( '', '' ),

    'add_new' => _x( '', '' ),

    'add_new_item' => _x( '', '' ),

    'edit_item' => _x( '', '' ),

    'new_item' => _x( '', '' ),

    'view_item' => _x( '', '' ),

    'search_items' => _x( '', '' ),

    'not_found' => _x( '', '' ),

    'not_found_in_trash' => _x( '', '' ),

    'parent_item_colon' => _x( '', '' ),

    'menu_name' => _x( 'Manage welcome', 'welcome' ),

    );

    $args = array(

    'labels' => $labels,

    'hierarchical' => true,

    'supports' => array( 'title', 'editor' ),

    'public' => true,

    'show_ui' => true,

    'show_in_menu' => true,

    'menu_position' => 5,

    'show_in_nav_menus' => true,

    'publicly_queryable' => true,

    'exclude_from_search' => false,

    'has_archive' => true,

    'query_var' => true,

    'can_export' => true,

    'rewrite' => true,

    'capability_type' => 'post'

    );

    register_post_type( 'welcome', $args );

    }

    add_action( 'init', 'register_cpt_testimonial' );

    function register_cpt_testimonial() {

    $labels = array(

    'name' => _x( 'testimonials', 'testimonial' ),

    'singular_name' => _x( 'testimonial', 'testimonial' ),

    'add_new' => _x( 'Add New', 'testimonial' ),

    'add_new_item' => _x( 'Add New testimonial', 'testimonial' ),

    'edit_item' => _x( 'Edit testimonial', 'testimonial' ),

    'new_item' => _x( 'New testimonial', 'testimonial' ),

    'view_item' => _x( 'View testimonial', 'testimonial' ),

    'search_items' => _x( 'Search testimonials', 'testimonial' ),

    'not_found' => _x( 'No testimonials found', 'testimonial' ),

    'not_found_in_trash' => _x( 'No testimonials found in Trash', 'testimonial' ),

    'parent_item_colon' => _x( 'Parent testimonial:', 'testimonial' ),

    'menu_name' => _x( 'Manage Testimonials', 'testimonial' ),

    );

    $args = array(

    'labels' => $labels,

    'hierarchical' => true,

    'supports' => array( 'title', 'editor' ),

    'public' => true,

    'show_ui' => true,

    'show_in_menu' => true,

    'menu_position' => 5,

    'show_in_nav_menus' => true,

    'publicly_queryable' => true,

    'exclude_from_search' => false,

    'has_archive' => true,

    'query_var' => true,

    'can_export' => true,

    'rewrite' => true,

    'capability_type' => 'post'

    );

    register_post_type( 'testimonial', $args );

    } 





if ( function_exists('register_sidebar') )

register_sidebar(array(

'name' => 'Email Subscribers',

'before_widget' => '',

'after_widget' => '',

'before_title' => '<h1>',

'after_title' => '</h1>',

));




add_filter( 'nav_menu_link_attributes', 'add_attribute', 10, 3 );
function add_attribute( $atts, $item, $args )
{
  $atts['itemprop'] = 'url';
  return $atts;
}
