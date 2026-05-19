<?php

/**

 * The main template file.

 *

 * This is the most generic template file in a WordPress theme

 * and one of the two required files for a theme (the other being style.css).

 * It is used to display a page when nothing more specific matches a query.

 * E.g., it puts together the home page when no home.php file exists.

 * Learn more: http://codex.wordpress.org/Template_Hierarchy

 *

 * @package WordPress

 * @subpackage Twenty_Eleven

 */



get_header(); ?>

<div id="main-conetent" class="group">

<div class="cashback"> <a href="http://www.amergysolar.com/cashback/"><img width="300" height="38" border="0" src="<?php bloginfo('template_directory'); ?>/images/cashback.png" /></a>
</div>


    <div class="main-conetent group"> 
        <div id="primary" class="group">
			 <h1 class="wordwala"><?php the_title(); ?></h1>
			 <?php while ( have_posts() ) : the_post(); ?>
            <?php the_content(); ?>
            <?php endwhile; // end of the loop. ?> 
        </div>
        
        <?php get_sidebar(); ?>
        
        
    </div>
</div>


<?php get_footer(); ?>
