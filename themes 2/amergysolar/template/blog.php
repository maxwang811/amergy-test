<?php
/*
Template Name: blog-list
*/

get_header();
?>


<div class="blog-list-page">
    <div class="main-img-part">
        <div class="main-img" style="background-image: url('<?php echo qi_niu_amergy_url();?>/assets/img/news_v2.jpg')">
            <div class="over"></div>
            <div class="container">
                <div class="row">
                    <div class="main-text-part">
                        <h1>News</h1>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <?php
        $current_category = get_query_var('cat');
        $catArgs = [
            'orderby' => 'name',
            'hide_empty' => false,
            'order' => 'ASC'
        ];
        $categories=get_categories($catArgs);
        $args = array(
            'post_type' => 'post',
                'posts_per_page' => 10,
//            'posts_per_page' => 1,
            'paged' => get_query_var('paged') ? get_query_var('paged') : 1,
        );

        if ($current_category) {
            $args['cat'] = $current_category;
        }

        $query = new WP_Query($args);
    ?>

    <div class="blog-news-list-content">
        <div class="container">
            <div class="row">
                <div class="col-md-3">
                    <div class="cat-part">

                        <div class="cat-item <?php echo empty($current_category) ? 'item-active' : ''?> ">
                            <img src="<?php echo qi_niu_amergy_url();?>/assets/img/back_right.svg">
                            <a href="<?php echo get_permalink(); ?>">All</a>
                        </div>
                        <?php foreach ($categories as $category) : ?>
                           <div class="cat-item <?php echo ($current_category == $category->term_id) ? 'item-active' : ''; ?>">
                               <img src="<?php echo qi_niu_amergy_url();?>/assets/img/back_right.svg">
                               <a href="<?php echo add_query_arg('cat', $category->term_id, get_permalink()); ?>"><?php echo $category->name; ?></a>
                           </div>
                        <?php endforeach; ?>
                    </div>
                </div>
                <div class="col-md-9">
                    <?php while ($query->have_posts()) : $query->the_post(); ?>
                        <?php $blogCategory = get_the_category();?>
                        <div class="post">
                            <div class="post-title"><?php the_title(); ?></div>
                            <div class="post-cat-time"><?php echo !empty($blogCategory[0]) ? $blogCategory[0]->cat_name.', ' : ', '; ?> <?php echo date('F j, Y',strtotime(get_the_date()));?></div>
                            <div class="post-des"><?php echo mb_substr(strip_tags(the_content()),0,400)?></div>
                            <div class="read-more-part">
                                <a href="<?php the_permalink(); ?>">Continue Reading</a>
                            </div>
                        </div>
                    <?php endwhile; ?>
                </div>
            </div>
        </div>

        <div class="post-list-pagination-part">
            <div class="post-pagination">
                <?php
                echo paginate_links(array(
                    'total' => $query->max_num_pages,
                    'current' => max(1, get_query_var('paged')),
                    'prev_text' =>'Pre',
                    'next_text' =>'Next',
                ));
                ?>
            </div>
        </div>
    </div>



</div>

<?php
wp_reset_postdata();
get_footer();
?>
