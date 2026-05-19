<?php

/**
 * Plugin Name: Amergy Solar Portfolios
 * Description: Responsive Slider - the ultimate slideshow solution. Create stunning image, video and content sliders with professional templates and options
 * Version: 2000
 * Author: supsystic.com
 * Author URI: http://supsystic.com
 * Text Domain: supsystic-slider
 **/

require_once dirname(__FILE__) . '/app/SupsysticSlider.php';

$supsysticSlider = new SupsysticSlider();
$supsysticSlider->run();