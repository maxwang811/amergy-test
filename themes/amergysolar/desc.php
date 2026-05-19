<?php

$title = 'Amergy Solar';
$description = 'Amergy Solar is an Innovative, Full-Service Turnkey Solar Company. Headquartered in Princeton, NJ with satellite offices in the states of NJ, NY, MA and CA Lauded';
$keywords = 'Amergy Solar; Residential Commercial Solar Systems in NJ NY';
$currentURL = "https://$_SERVER[HTTP_HOST]$_SERVER[REQUEST_URI]";

if(is_home() || is_front_page()) {
    $title = 'Amergy Solar: Empowering Communities with Innovative Renewable Solutions';
    $keywords = 'Amergy Solar；SolarEnergy；RenewableEnergy；CleanEnergy';
    $description = 'Explore Amergy Solar\'s expertise in commercial and industrial renewable energy solutions. From community solar to investment opportunities, we drive sustainable growth with solar installations, energy storage, and EV chargers. ';
} else if (is_page() ) {
//    $template = get_page_template();
    $template = get_page_name();
    if($template=='projects-gallery') {
        $title = 'Amergy Solar: Leading Solar Projects in New Jersey & New York';
        $keywords = 'Amergy Solar；SolarEnergy Projects；RenewableEnergy Projects；CleanEnergy Projects';
        $description = 'Explore Amergy Solar\'s extensive track record in large-scale solar projects across New Jersey and New York State. Our expertise drives renewable energy solutions for sustainable communities.';
    } else if($template=='news-list') {
        $title = 'Solar Policy Insights and Success Stories by Amergy Solar';
        $keywords = 'Amergy Solar；Solar Policy, Solar Successful cases, Renewable Energy Solutions';
        $description = 'Explore the latest in solar policies, educational content, and inspiring success stories from Amergy Solar. Learn how we\'re leading the charge towards a sustainable future through renewable energy solutions.';
    } else if($template=='commercial-portfolio') {
        $title = 'Commercial portfolio';
    } else if ($template=='residential-portfolio') {
        $title = 'residential portfolio';
    } else if ($template=='contact-us') {
        $title = 'Contact Us for Solar Energy Partnership with Amergy Solar';
        $keywords = 'AmergySolar, SolarEnergy, CleanEnergy, Partnership';
        $description = 'Discover clean solar energy partnership opportunities with Amergy Solar. Explore sustainable solutions for your energy needs.';
    } else {
        $title = get_the_title().': '.get_bloginfo('name');
    }
}
else if(is_search()) {
//    $title = 'search results | '.bloginfo('name');
} else if (is_single() ) {
    $title = trim(wp_title('',0)).': '.get_bloginfo('name');
    if ($post->post_excerpt) {
        $description  = $post->post_excerpt;
    } else {
        if(preg_match('/<p>(.*)<\/p>/iU',trim(strip_tags($post->post_content,"<p>")),$result)){
            $post_content = $result['1'];
        } else {
            $post_content_r = explode("\n",trim(strip_tags($post->post_content)));
            $post_content = $post_content_r['0'];
        }
        $description = utf8Substr($post_content,0,180);
    }
    $keywords = "";
    $tags = wp_get_post_tags($post->ID);
    foreach ($tags as $tag ) {
        $keywords = $keywords . $tag->name . ",";
    }
}
?>

<?php if(!empty($title)) {?>
    <title><?php echo $title;?></title>
<?php } ?>
<?php if(!empty($description)) {?>
    <meta name="description" content="<?php echo $description?>">
<?php } ?>
<?php if(!empty($keywords)) {?>
    <meta name="keywords" content="<?php echo $keywords; ?>">
<?php } ?>

<meta property="og:title" content="<?php echo $title?>"/>
<meta property="og:site_name" content="<?php echo $title?>"/>
<meta property="og:description" content="<?php echo $description; ?>"/>
<meta property="og:type" content="article"/>
<meta property="og:url" content="<?php echo $currentURL;?>"/>
<meta property="og:image" content="<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/amergy-solar-150x58-1.png"/>