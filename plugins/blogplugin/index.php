<?php
/*
Plugin Name: Blog Shortcode
Plugin URI: http://www.ehmad11.com/?r=blog
Description: Blog Page plugin
Version: 0.3
Author: ehmad11
Author URI: http://www.ehmad11.com
*/


add_action( 'init', 'blogcatplug_init' );
add_action('admin_menu', 'blogcatplug_settings');
add_shortcode("blogpage", "blogcatplug_handler");


function blogcatplug_init() {
   wp_register_style( 'BlogPluginStyle', plugins_url('style.css', __FILE__) );
   wp_enqueue_style( 'BlogPluginStyle' );
}
   
function blogcatplug_settings() {
    add_menu_page('Blog Page Settings', 'Blog Page Settings', 'administrator', 'General', 'blogcatplug_display_settings');
}

function blogcatplug_display_settings() {
	echo "<h1>Plugin Usage</h1>";
	echo "<h2>Shortcode</h2>";
	echo "<p>Use following short code to display blog page:</p>";
	echo "<h3> [blogpage posts=4] </h3>";			
}


function blogcatplug_handler($atts) {
 	extract( shortcode_atts( array(
		'posts' => 4,
	), $atts ) );
	
	$paged = (get_query_var('paged')) ? get_query_var('paged') : 1;
	$args=array(
	'paged'=>$paged, 
	'posts_per_page'=>$posts
	);
	query_posts($args);
	?>
		<div class="blogposts">
	<?php
	if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
		<div class="entry-content blogpost">
		<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
			<?php 
			if ( has_post_thumbnail() ) {
			  the_post_thumbnail();
			} 
			?>
			<span class="blogexc"><?php the_excerpt(); ?></span>
		</div><!-- .entry-content -->
	<?php 
		endwhile;		
		numeric_posts_nav();
	?>
		</div>
	<?php		
	endif;		
	wp_reset_query(); 
}


function numeric_posts_nav() {
	if( is_singular() )
		return;
	global $wp_query;
	if( $wp_query->max_num_pages <= 1 )
		return;
	$paged = get_query_var( 'paged' ) ? absint( get_query_var( 'paged' ) ) : 1;
	$max   = intval( $wp_query->max_num_pages );
	if ( $paged >= 1 )
		$links[] = $paged;
	if ( $paged >= 3 ) {
		$links[] = $paged - 1;
		$links[] = $paged - 2;
	}
	if ( ( $paged + 2 ) <= $max ) {
		$links[] = $paged + 2;
		$links[] = $paged + 1;
	}
	echo '<div class="navigation blogpostsnav"><ul>' . "\n";
	if ( get_previous_posts_link() )
		printf( '<li>%s</li>' . "\n", get_previous_posts_link() );
	if ( ! in_array( 1, $links ) ) {
		$class = 1 == $paged ? ' class="active"' : '';

		printf( '<li%s><a href="%s">%s</a></li>' . "\n", $class, esc_url( get_pagenum_link( 1 ) ), '1' );

		if ( ! in_array( 2, $links ) )
			echo '<li>...</li>';
	}
	sort( $links );
	foreach ( (array) $links as $link ) {
		$class = $paged == $link ? ' class="active"' : '';
		printf( '<li%s><a href="%s">%s</a></li>' . "\n", $class, esc_url( get_pagenum_link( $link ) ), $link );
	}
	if ( ! in_array( $max, $links ) ) {
		if ( ! in_array( $max - 1, $links ) )
			echo '<li>...</li>' . "\n";

		$class = $paged == $max ? ' class="active"' : '';
		printf( '<li%s><a href="%s">%s</a></li>' . "\n", $class, esc_url( get_pagenum_link( $max ) ), $max );
	}
	if ( get_next_posts_link() )
		printf( '<li>%s</li>' . "\n", get_next_posts_link() );
	echo '</ul></div>' . "\n";

}

?>