<?php
get_header();
?>

<style>
    .header {
        position: fixed !important;
        background-color: #565da3 !important;
        box-shadow: #0000001e 0 1px 3px !important;
        margin: 0 !important;
    }
</style>
<div class="post-page-single">
    <div class="post container">
        <div class="post-title">
            <h1 ><?php echo $post->post_title;?></h1>
            <div class="clearfix" >
                <?php
                $categories = get_the_category($post->ID);
                ?>
                <div class="des"><?php echo !empty($categories[0]->cat_name) ? $categories[0]->cat_name.', ': ''; ?>   <?php echo !empty($post->post_date) ? date('F j, Y',strtotime($post->post_date)) : '';?></div>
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

<?php
get_footer();
?>
