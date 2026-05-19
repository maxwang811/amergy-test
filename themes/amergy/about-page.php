<?php
/*
Template Name: About Us
*/

get_header(); ?>


<div class="featured">


<?php 
if ( has_post_thumbnail() ) {?>

  <a href="http://www.amergysolar.com/#feature_list"><?php the_post_thumbnail();?></a>
<?php 
} else { 
?>
<img src="<?php bloginfo('template_directory'); ?>/images/banner.jpg" /><?php } ?></div>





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











<!--<div id="column-5" class="group">
 <div class="column-5 group">
  <h1>OUR AFFILIATES</h1>
  <!--<h2>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been </h2>
  
  <?php/
	$achived = new WP_Query( 'post_type=achived&posts_per_page=3&order=ASC' );
	while($achived->have_posts()) : $achived->the_post();
	?>
  <div class="achived">
   <a href="<?php //the_field('add_link_logos'); ?>"><?php $image = get_field('achieved_image'); ?><img src="<?php echo $image['url']; ?>" alt="" class="hvr-grow-shadow" /></a>
   <!--<h3><?php //the_title(); ?></h3>
  </div>
  <?php endwhile; ?>
  
 </div>-->
</div>
<?php get_footer(); ?>