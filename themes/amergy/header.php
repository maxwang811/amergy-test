<?php



/**



 * The Header for our theme.



 *



 * Displays all of the <head> section and everything up till <div id="main">



 *



 * @package WordPress



 * @subpackage Twenty_Eleven



 * @since Twenty Eleven 1.0



 */



?>

<!DOCTYPE html>

<!--[if IE 6]>



<html id="ie6" <?php language_attributes(); ?>>



<![endif]-->

<!--[if IE 7]>



<html id="ie7" <?php language_attributes(); ?>>



<![endif]-->

<!--[if IE 8]>



<html id="ie8" <?php language_attributes(); ?>>



<![endif]-->

<!--[if !(IE 6) | !(IE 7) | !(IE 8)  ]><!-->

<html <?php language_attributes(); ?>>

<!--<![endif]-->

<head>
<meta name="DC.title" content="Residential Solar Panels NJ,NY,CA and MA" />
<meta name="geo.region" content="US-NJ" />
<meta name="geo.region" content="US-CA" />
<meta name="geo.region" content="US-NY" />
<meta name="geo.region" content="US-MA" />
<meta name="geo.placename" content="Piscataway Township, NJ" />
<meta name="geo.placename" content="Hylan Blvd. Staten Island,NY" />
<meta name="geo.placename" content="Valley Blvd, Walnut, CA" />
<meta name="geo.placename" content=" Hingham, MA" />
<meta name="geo.position" content="40.56382;-74.460849" />
<meta name="geo.position" content="40.534776;-74.15385" />
<meta name="ICBM" content="40.534776, -74.15385" />
<meta name="ICBM" content="40.56382, -74.460849" />
<meta name="geo.placename" content="Walnut" />
<meta name="geo.position" content="34.009896;-117.859531" />
<meta name="ICBM" content="34.009896, -117.859531" />
<meta name="geo.region" content="US-MA" />
<meta name="geo.placename" content="Hingham" />
<meta name="geo.position" content="42.180132;-70.913791" />
<meta name="ICBM" content="42.180132, -70.913791" />
<meta name="Email" content="contact@amergysolar.com" />
<meta name="Phone" content="1.888.902.2295" />

<meta charset="<?php bloginfo( 'charset' ); ?>" />
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
<title>
<?php



	/*



	 * Print the <title> tag based on what is being viewed.



	 */



	global $page, $paged;







	wp_title( '|', true, 'right' );







	// Add the blog name.



	bloginfo( 'name' );







	// Add the blog description for the home/front page.



	$site_description = get_bloginfo( 'description', 'display' );



	if ( $site_description && ( is_home() || is_front_page() ) )



		echo " | $site_description";







	// Add a page number if necessary:



	if ( $paged >= 2 || $page >= 2 )



		echo ' | ' . sprintf( __( 'Page %s', 'twentyeleven' ), max( $paged, $page ) );







	?>
</title>
<link rel="profile" href="http://gmpg.org/xfn/11" />
<link rel="stylesheet" type="text/css" media="all" href="<?php bloginfo( 'stylesheet_url' ); ?>" />
<link rel="stylesheet" type="text/css" media="all" href="<?php echo get_template_directory_uri(); ?>/css/hover.css" />
<link rel="stylesheet" href="<?php echo get_template_directory_uri(); ?>/css/media-queries.css">
<link rel="stylesheet" href="<?php echo get_template_directory_uri(); ?>/js/rangeslider.css">
<link rel="pingback" href="<?php bloginfo( 'pingback_url' ); ?>" />
<script src="http://ajax.googleapis.com/ajax/libs/jquery/1.11.1/jquery.min.js"></script>
<script src="<?php echo get_template_directory_uri(); ?>/js/rangeslider.min.js"></script>
<script>   



function test(){



	var price = document.getElementById('price').innerHTML.valueOf();



    var total;



	



	total = price * 12;



	document.getElementById('price1').innerHTML = "Monthly <br/>"+"<span>$"+price+"</span>";



	document.getElementById('total').innerHTML = "Yearly <br/>"+"<span>$"+total+"</span>"; 	



}



</script>
<script>



    $(function() {







        var $document   = $(document),



            selector    = '[data-rangeslider]',



            $element    = $(selector);







        // Example functionality to demonstrate a value feedback



        function valueOutput(element) {



            var value = element.value,



                output = element.parentNode.getElementsByTagName('output')[0];



            output.innerHTML = value;



        }



        for (var i = $element.length - 1; i >= 0; i--) {



            valueOutput($element[i]);



        };



        $document.on('input', 'input[type="range"]', function(e) {



            valueOutput(e.target);



        });







        // Example functionality to demonstrate disabled functionality



        $document .on('click', '#js-example-disabled button[data-behaviour="toggle"]', function(e) {



            var $inputRange = $('input[type="range"]', e.target.parentNode);







            if ($inputRange[0].disabled) {



                $inputRange.prop("disabled", false);



            }



            else {



                $inputRange.prop("disabled", true);



            }



            $inputRange.rangeslider('update');



        });







        // Example functionality to demonstrate programmatic value changes



        $document.on('click', '#js-example-change-value button', function(e) {



            var $inputRange = $('input[type="range"]', e.target.parentNode),



                value = $('input[type="number"]', e.target.parentNode)[0].value;







            $inputRange.val(value).change();



        });







        // Example functionality to demonstrate destroy functionality



        $document



            .on('click', '#js-example-destroy button[data-behaviour="destroy"]', function(e) {



                $('input[type="range"]', e.target.parentNode).rangeslider('destroy');



            })



            .on('click', '#js-example-destroy button[data-behaviour="initialize"]', function(e) {



                $('input[type="range"]', e.target.parentNode).rangeslider({ polyfill: false });



            });







        // Example functionality to test initialisation on hidden elements



        $document



            .on('click', '#js-example-hidden button[data-behaviour="toggle"]', function(e) {



                var $container = $(e.target.previousElementSibling);



                $container.toggle();



            });







        // Basic rangeslider initialization



        $element.rangeslider({







            // Deactivate the feature detection



            polyfill: false,







            // Callback function



            onInit: function() {},







            // Callback function



            onSlide: function(position, value) {



                console.log('onSlide');



                console.log('position: ' + position, 'value: ' + value);



            },







            // Callback function



            onSlideEnd: function(position, value) {



                console.log('onSlideEnd');



                console.log('position: ' + position, 'value: ' + value);



            }



        });







    });



    </script>
<script src="http://ajax.googleapis.com/ajax/libs/jquery/1.3/jquery.min.js" type="text/javascript" ></script>
<script type="text/javascript" src="http://www.amergysolar.com/wp-content/themes/amergy/js/jquery.featureList-1.0.0.js"></script>
<script language="javascript">

		$(document).ready(function() {



			$.featureList(

				$("#tabs li a"),

				$("#output li"), {

					start_item	:	0

				}

			);

			/*

			// Alternative

			$('#tabs li a').featureList({

				output			:	'#output li',

				start_item		:	1

			});

			*/

		});

</script>

<!--[if lt IE 9]>



<script src="<?php echo get_template_directory_uri(); ?>/js/html5.js" type="text/javascript"></script>







<![endif]-->

<?php



	/* We add some JavaScript to pages with the comment form



	 * to support sites with threaded comments (when in use).



	 */



	if ( is_singular() && get_option( 'thread_comments' ) )



		wp_enqueue_script( 'comment-reply' );







	/* Always have wp_head() just before the closing </head>



	 * tag of your theme, or you will break many plugins, which



	 * generally use this hook to add elements to <head> such



	 * as styles, scripts, and meta tags.



	 */



	wp_head();



?>
<script>
  (function(i,s,o,g,r,a,m){i['GoogleAnalyticsObject']=r;i[r]=i[r]||function(){
  (i[r].q=i[r].q||[]).push(arguments)},i[r].l=1*new Date();a=s.createElement(o),
  m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a,m)
  })(window,document,'script','https://www.google-analytics.com/analytics.js','ga');

  ga('create', 'UA-89727548-1', 'auto');
  ga('send', 'pageview');

</script>


<script type="text/javascript">
(function(a,e,c,f,g,h,b,d){var k={ak:"862017930",cl:"9czsCPOT2W0QirOFmwM",autoreplace:"855.373.3363"};a[c]=a[c]||function(){(a[c].q=a[c].q||[]).push(arguments)};a[g]||(a[g]=k.ak);b=e.createElement(h);b.async=1;b.src="//www.gstatic.com/wcm/loader.js";d=e.getElementsByTagName(h)[0];d.parentNode.insertBefore(b,d);a[f]=function(b,d,e){a[c](2,b,k,d,null,new Date,e)};a[f]()})(window,document,"_googWcmImpl","_googWcmGet","_googWcmAk","script");
</script>

</head>

<body <?php body_class(); ?>>
<div id="wrapper" class="group">
<div id="header" class="group">
  <div class="header group">
    <div itemscope itemtype="http://schema.org/Organization" class="logo"> <a itemprop="url" href="<?php echo home_url(); ?>"> <img itemprop="logo" src="<?php bloginfo('template_directory'); ?>/images/logo.png" alt="Amergy Solar" /> </a> </div>
    <div class="top-right group">
    	
        <div itemscope itemtype="http://schema.org/SiteNavigationElement">
        	<span itemprop="name"><a itemprop="url" href="http://www.amergysolar.com/contact-us/" class="contact_link">Contact Us</a></span>
        </div>
      
      
      
      <div class="follow group" itemscope itemtype="http://schema.org/Organization">
      	<span>Follow Us</span>
        
        <a itemprop="sameAs" href="https://www.facebook.com/AmergySolar" target="_blank">
        	<img src="<?php bloginfo('template_directory'); ?>/images/fb.png" alt="Facebook" class="hvr-float" title="Facebook" />
        </a>
        
        <a itemprop="sameAs" href="https://www.linkedin.com/company/amergy-solar" target="_blank">
        	<img src="<?php bloginfo('template_directory'); ?>/images/in.png" alt="LinkedIn" class="hvr-float" title="LinkedIn" />
        </a>
        
        <a itemprop="sameAs" href="https://twitter.com/amergysolar" target="_blank">
        	<img src="<?php bloginfo('template_directory'); ?>/images/tw-top.png" alt="Twitter" class="hvr-float" title="Twitter" />
        </a>
        
        <a itemprop="sameAs" href="http://www.instagram.com/amergysolar" target="_blank">
        	<img src="<?php bloginfo('template_directory'); ?>/images/icn-inst.png" alt="Instagram" class="hvr-float" title="Instagram" />
        </a>
        
        <a itemprop="sameAs" href="https://plus.google.com/114442965279003109856/about" target="_blank">
       		<img src="<?php bloginfo('template_directory'); ?>/images/icn-g.png" alt="Google+" class="hvr-float" title="Google+" />
        </a>
      </div>
      
      
      
      
      
      
      <div class="call_us" itemscope itemtype="http://schema.org/LocalBusiness"><span itemprop="telephone">1.855.373.3363</span></div>
    </div>
  </div>
</div>
<div id="nav-home">
  <div class="nav-home" itemscope itemtype="http://schema.org/SiteNavigationElement">
    <?php wp_nav_menu( array( 'theme_location' => 'primary' , 'menu' => 'Main' ) ); ?>
  </div>
</div>
