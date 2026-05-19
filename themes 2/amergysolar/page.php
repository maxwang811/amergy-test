<?php
get_header('');
?>
    <style>
        .header-easiio {
            position: relative;
        }
    </style>
    <div class="page-posts">
        <div class="post-content">
            <?php
            $attachment_id = get_post_thumbnail_id($post->ID);
            $src = wp_get_attachment_image_src( $attachment_id, 'full', '' );
            ?>
            <div style="background-image:url(<?php echo !empty($src[0]) ? $src[0] : qi_niu_url().'/images/sdk_overview_banner.jpg'?>)" class="header-banner">
            </div>
            <div class="post container">
                <div class="post-header clearfix">
                    <!--                <div class="pull-right">--><?php //echo !empty($post->post_date) ? explode(' ', $post->post_date)[0] : '';?><!--</div>-->
                </div>
                <div class="post-title">
                    <h1><?php echo $post->post_title;?></h1>
                </div>
                <div class="content">
                    <?php
                    echo $post->post_content;
                    ?>
                </div>
            </div>
        </div>
    </div>

<?php get_footer(''); ?>
<?php wp_footer(); ?>