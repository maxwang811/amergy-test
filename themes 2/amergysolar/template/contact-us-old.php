<?php
/*
Template Name: contact-us-old
*/

get_header();

?>
<div class="contact-us-page">
    <div class="main-img-part">
        <div class="main-img" style="background-image: url('<?php echo qi_niu_amergy_url();?>/assets/img/contact_us_1.png')"></div>
        <div class="container">
            <div class="row">
                <div class="main-text-part">
                    <h1>Contact Us</h1>
                    <p class="des">Schedule Your FREE Solar Consultation</p>
                    <div class="info">
                        <div class="info-item"><span>PHONE: </span><span class="tel">(866) 857-7875</span></div>
                        <div class="info-item"><span>Location: </span>1100 Cornwall Rd. Suite 202, Monmouth Junction, NJ, 08852</div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <?php
    get_template_part('contact_us');
    ?>
</div>
<?php
get_footer();

?>
