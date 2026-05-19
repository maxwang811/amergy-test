<?php
/*
Template Name: blog-list-old
*/

get_header();

?>
<div class="blog-list-page">
    <div class="main-img-part">
        <div class="main-img" style="background-image: url('<?php echo qi_niu_amergy_url();?>/assets/img/blog_list.jpg')"></div>
    </div>
    <div class="blog-list-content">
        <div class="container">
            <div class="row">
                <?php
                $paged = (get_query_var('paged')) ? get_query_var('paged') : 1;
                $args = array(
                    'showposts'         => 12,
                    'paged'             => $paged,
                    'posts_per_page'    => 12,
                    'orderby'           => 'date',
                    'ignore_sticky_posts' => 1
                );
                $posts = query_posts($args);
                if(!empty($posts)){
                    foreach ($posts as $post) {
                        $attachment_id = get_post_thumbnail_id($post->ID);
                        $src = wp_get_attachment_image_src( $attachment_id, 'full', '' );
                        ?>
                        <div class="col-md-4">
                            <div class="item">
                                <a href="<?php echo $post->guid ?>">
                                    <div class="img" style="background-image:url(<?php echo !empty($src[0]) ? $src[0] : qi_niu_url().'/images/sdk_overview_banner.jpg'?>)"></div>
                                </a>
                                <div class="title">
                                    <a href="<?php echo $post->guid ?>"><?php echo $post->post_title?></a>
                                </div>
                                <div class="date"><?php echo date('F j, Y',strtotime($post->post_date));?></div>
                                <div class="des"><?php echo mb_substr(strip_tags($post->post_content),0,400)?></div>
                            </div>
                        </div>
                        <?php
                    }
                }
                ?>

            </div>
        </div>

        <div class="post-pagination-part">
            <div class="post-pagination">
                <?php
                the_posts_pagination( array(
                    'mid_size' => 12,
                    'prev_text' =>'PREV',
                    'next_text' =>'NEXT',
                ) );
                wp_reset_query();
                ?>
            </div>
        </div>


    </div>


</div>


<?php
get_footer();
?>
