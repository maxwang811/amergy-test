<!DOCTYPE html>
<html lang="en-US">
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0,user-scalable=no">
    <link rel="shortcut icon" href="<?php echo qi_niu_amergy_url();?>/assets/img/favicon.ico" />
    <?php include_once("desc.php"); ?>
    <?php wp_head(); ?>

    <!-- Hotjar Tracking Code for AmergySolar -->
    <script>
        (function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:4962253,hjsv:6};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
        })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
    </script>
</head>
<body>
<header class="header">
    <div class="container">
        <div class="row">
            <nav class="navbar navbar-expand-lg">
                <a href="/">
                    <img src="<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/amergy-solar-150x58-1.png" class="logo" alt="logo"/>
                </a>
                <a class="phone-header" style="font-size: 24px;" href="tel:866-857-7875 ">(866) 857-7875 </a>

                <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ml-auto">

                        <li class="nav-item <?php echo get_page_name()=='home' ? 'active' : '' ;?>">
                            <a class="nav-link" href="/">Home</a>
                        </li>
                        <li class="nav-item <?php echo get_page_name()=='meet-the-team' ? 'active' : '' ;?>">
                            <a class="nav-link" href="/meet-the-team">Meet the Team</a>
                        </li>
<!--                        <li class="nav-item --><?php //echo get_page_name()=='career' ? 'active' : '' ;?><!--">-->
<!--                            <a class="nav-link" href="/career">Career</a>-->
<!--                        </li>-->
                        <li class="nav-item <?php echo get_page_name()=='projects-gallery' ? 'active' : '' ;?>">
                            <a class="nav-link" href="/projects-gallery">Project Portfolio</a>
                        </li>
                        <li class="nav-item <?php echo get_page_name()=='contact-us' ? 'active' : '' ;?>">
                            <a class="nav-link" href="/contact-us">Contact us</a>
                        </li>
                        <li class="nav-item <?php echo get_page_name()=='news-list' ? 'active' : '' ;?>">
                            <a class="nav-link" href="/news-list">News</a>
                        </li>
<!--                        <li class="nav-item --><?php //echo get_page_name()=='about-us' ? 'active' : '' ;?><!--">-->
<!--                            <a class="nav-link" href="/about-us">About Us</a>-->
<!--                        </li>-->
                    </ul>
                </div>
            </nav>
        </div>
    </div>
</header>