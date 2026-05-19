<?php
/*
Template Name: blog-list22
*/

get_header();

?>
<div class="blog-list-page">
    <div class="main-img-part">
        <div class="main-img" style="background-image: url('<?php echo qi_niu_amergy_url();?>/assets/img/blog_list.jpg')"></div>
    </div>
    <div class="blog-news-list-content">
        <div class="container">
            <div class="row">
                <div class="col-md-3">
                    <div class="cat-part">
                        <div class="cat-item item-active">
                            <img src="<?php echo qi_niu_amergy_url();?>/assets/img/back_right.svg">
                            <a href="/blog">All</a>
                        </div>
                        <?php

                        $current_category = get_query_var('cat');



                        $args = [
                            'orderby' => 'name',
                            'hide_empty' => false,
                            'order' => 'ASC'
                        ];
                        $categories=get_categories($args);
                        foreach($categories as $category) {
                            echo '<div class="cat-item"><a href="/blog?cat='.$category->term_id.'">'. $category->name. '</a></div>';
                        }
                        ?>
                    </div>
                </div>
                <div class="col-md-9">
                    <?php
                    $paged = (get_query_var('paged')) ? get_query_var('paged') : 1;
                    $cat = (get_query_var('cat')) ? get_query_var('cat') : '';

                    $args = array(
                        'showposts'         => 1,
                        'posts_per_page'    => 1,
                        'paged'             => $paged,
                        'orderby'           => 'date',
                        'ignore_sticky_posts' => 1,
                        'cat'   => $cat,
                    );
                    $posts = query_posts($args);

                    if(!empty($posts)){
                        foreach ($posts as $post) {
                            $attachment_id = get_post_thumbnail_id($post->ID);
                            $src = wp_get_attachment_image_src( $attachment_id, 'full', '' );
                            $category = get_the_category();
                            ?>
                            <div class="post">
                                <div class="post-title"><?php echo $post->post_title?></div>
                                <div class="post-cat-time"><?php echo !empty($category[0]->cat_name) ? $category[0]->cat_name.', ' : ', '; ?> <?php echo date('F j, Y',strtotime($post->post_date));?></div>
                                <div class="post-des"><?php echo mb_substr(strip_tags($post->post_content),0,400)?></div>
                                <div class="read-more-part">
                                    <a href="<?php echo $post->guid ?>">Continue Reading</a>
                                </div>
                            </div>

                            <?php
                        }
                    }
                    ?>

                </div>
            </div>
        </div>

        <div class="post-list-pagination-part">
            <div class="post-pagination">
                <?php
                the_posts_pagination( array(
                    'mid_size' => 12,
                    'prev_text' =>'Pre',
                    'next_text' =>'Next',
                    'add_args' => $cat // 添加自定义的URL参数
//                    'add_args' => $query_args // 添加自定义的URL参数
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
