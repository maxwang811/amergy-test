<?php

function language_file() {
    if(get_bloginfo("language") != "zh-CN") {
        return '';
    } else {
        return '_cn';
    }
}

function qi_niu_url() {
    return 'https://cdn.easiio.cn/assets';
}

function qi_niu_amergy_url() {
    return 'https://cdn.easiio.cn/amergysolar';
}

function self_file() {
//    return get_theme_file_uri().'/assets'.language_file();
    return get_theme_file_uri().'/assets';
}

add_theme_support( 'post-thumbnails' );

/**
 * Register Styles.
 */
function front_register_styles(){

//    wp_enqueue_style( 'e-bootstrap', 'https://cdn.easiio.cn/assets/css/bootstrap.min_v.4.3.css', array(), '', '' );
//    wp_enqueue_style( 'e-bootstrap', 'https://cdn.easiio.cn/assets/css/bootstrap.min_v.4.3.css', array(), '', '' );
    wp_enqueue_style( 'e-bootstrap', self_file() . '/lib/bootstrap/bootstrap.min.css', array(), '1.0.0', '' );
    wp_enqueue_style( 'e-font-awesome', qi_niu_url().'/lib/font-awesome/css/font-awesome.min.css', array(), '', '');
    wp_enqueue_style( 'e-swiper', qi_niu_url().'/lib/swiper/css/swiper.min.css', array(), '', '' );
    wp_enqueue_style( 'e-style', self_file() . '/css/style.css', array(), '1.0.2', '' );

//    引入swiper插件
//    wp_enqueue_style( 'e-swiper-bundle', self_file() . '/swiper/swiper-bundle.min.css', array(), '1.0.0', '' );
//    wp_enqueue_style( 'e-pc-page', self_file() . '/css/PC_style.css', array(), '1.0.0', '' );
//    wp_enqueue_style( 'e-m-page', self_file() . '/css/mobile_style.css', array(), '1.0.0', '' );
//    wp_enqueue_style( 'e-common', self_file() . '/css/common.css', array(), '1.0.0', '' );
//    wp_enqueue_style( 'e-blog', self_file() . '/css/blog.css', array(), '1.0.0', '' );

}
add_action( 'wp_enqueue_scripts', 'front_register_styles' );

/**
 * Register  Scripts.
 */
function front_register_scripts() {
    wp_enqueue_script( 'e-jquery', qi_niu_url().'/lib/jquery/jquery.js', array(), '', false);
//    wp_enqueue_script( 'e-jquery', 'https://sflow.io/wp-content/themes/easiio-sflow-wp/assets/js/jquery-3.3.1.min.js', array(), '', false);
    wp_enqueue_script( 'e-swiper', qi_niu_url().'/lib/swiper/js/swiper.min.js', array(), '', false);
//    wp_enqueue_script( 'e-bootstrap-js', qi_niu_url().'/lib/bootstrap/js/bootstrap.min.js', array(), '', false);
        wp_enqueue_script( 'e-bootstrap-js', self_file().'/lib/bootstrap/bootstrap.min.js', array(), '', false);

}

add_action( 'wp_enqueue_scripts', 'front_register_scripts');


/**
 * GET PageName
 */
function get_page_name(){
    $pageID = get_the_ID();
    return $pageID ? strtolower(get_page($pageID)->post_name) : '';
}


function ifCurrentPage($str) {
    $name = get_page_name();
    if (strpos($name, $str) !== false) {
        return true;
    }
    return false;
}


function url2tag($text){
    $reg = '/((http|https)\:\/\/[a-zA-Z0-9\-\.\/\?\+\%\&\#\=\_]*)/';
    $replacement = '<a href="${1}">${1}</a>';
    return preg_replace($reg, $replacement, $text);
}

function is_mobile() {
    // 判断是否为移动设备访问
    if (isset($_SERVER['HTTP_USER_AGENT'])) {
        $mobile_agents = array(
            'iPhone',
            'iPad',
            'Android',
            'webOS',
            'BlackBerry',
            'iPod',
            'Symbian',
            'Windows Phone',
            'Mobile',
            'Tablet',
            'Opera Mini',
            'Opera Mobi',
        );
        foreach ($mobile_agents as $agent) {
            if (strpos($_SERVER['HTTP_USER_AGENT'], $agent) !== false) {
                return true;
            }
        }
    }
    return false;
}

//获取推广cookie url
function get_cookie_url()
{
    $url = 'https://' . $_SERVER['HTTP_HOST'] . $_SERVER['REQUEST_URI'];
    $ad_url = '';
    if (strpos($url, 'utm_source=')) {
        $ad_url = $url;
        setcookie('ad_url', $url);
    } else {
        if ($_COOKIE['ad_url']) {
            $ad_url = $_COOKIE['ad_url'];
        }
    }
    return $ad_url;
}

function utf8Substr($str, $start, $length = null) {
    return mb_substr($str, $start, $length, 'UTF-8');
}
