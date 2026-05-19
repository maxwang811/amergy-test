
<?php
get_header();
echo 'The page is being updated'; die();
get_footer();

?>

<div class="page-posts" style="margin-top: 60px">
    <div class="post-content">
        <?php
        echo 'The page is being updated'; die();
        $attachment_id = get_post_thumbnail_id($post->ID);
        $src = wp_get_attachment_image_src( $attachment_id, 'full', '' );
        ?>
        <div class="post container">
            <div class="post-title">
                <h1><?php echo $post->post_title;?></h1>
                <div class="clearfix">
                    <div style="font-size: 16px;color: #888;text-align: center"><?php echo !empty($post->post_date) ? explode(' ', $post->post_date)[0] : '';?></div>
                </div>
            </div>
            <div class="content">
                <?php
                echo $post->post_content;
                ?>
            </div>
            <hr style="margin-top: 55px">
        </div>
    </div>
</div>

<?php
get_footer();
?>
<?php wp_footer(); ?>

