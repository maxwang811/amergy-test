<?php

/*

Template Name: Testimonial

*/

get_header(); ?>





<div class="featured">

<?php 
if ( has_post_thumbnail() ) {?>

  <a href="http://www.amergysolar.com/#feature_list"><?php the_post_thumbnail();?></a>
<?php 
} else { 
?>
<a href="http://www.amergysolar.com/#feature_list"><img src="<?php bloginfo('template_directory'); ?>/images/banner.jpg" /></a><?php } ?></div>




<div id="main-conetent" class="group">


<div class="cashback"> <a href="http://www.amergysolar.com/cashback/"><img width="300" height="38" border="0" src="<?php bloginfo('template_directory'); ?>/images/cashback.png" /></a>
</div>



<div class="main-conetent group"> 

 

  <div id="primary" class="group testimonial_page_temp-late">

 

  

  <h1 class="wordwala"><?php the_title(); ?></h1>

 
  <?php while ( have_posts() ) : the_post(); ?>
  
  <?php the_content(); ?>
  
<?php endwhile; // end of the loop. ?>

  </div>



</div>



</div>







<?php get_footer(); ?>