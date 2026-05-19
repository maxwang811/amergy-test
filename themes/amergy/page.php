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





<div class="featured">





<?php 

if ( has_post_thumbnail() ) {?>



  <a href="http://www.amergysolar.com/#feature_list"><?php the_post_thumbnail();?></a>

<?php 

} else { 

?>

<img src="<?php bloginfo('template_directory'); ?>/images/inner-banner.jpg" /><?php } ?></div>







<div id="main-conetent" class="group">

<div class="cashback"> <a href="http://www.amergysolar.com/cashback/"><img width="300" height="38" border="0" src="<?php bloginfo('template_directory'); ?>/images/cashback.png" /></a>
</div>



<div class="main-conetent group"> 



 

  <div id="primary" class="group">

  <?php while ( have_posts() ) : the_post(); ?>

  

  <h1 class="wordwala"><?php the_title(); ?></h1>

 

<?php the_content(); ?>

  

  

  </div>

 <?php endwhile; // end of the loop. ?>



<?php //get_sidebar(); ?>







</div>



</div>

<!--<div id="contact-new">

	<img src="http://www.amergysolar.com/wp-content/themes/amergy/images/testi-bg-new.jpg" />

</div>-->



<?php get_footer(); ?>