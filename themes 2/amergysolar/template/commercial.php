<?php
/*
Template Name: commercial
*/

get_header();

?>

<div class="portfolio-page">
    <div class="main-img-part">
        <div class="main-img" style="background-image: url('<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/commercial_main.jpg')"></div>
    </div>

    <div class="img-text-section">
        <div class="container">
            <div class="row">
                <div class="part-img-text">
                    <div class="part-text">
                        <h3>Commercial</h3>
                        <p>Amergy Solar has many years of experience assisting business owners in increasing their cash flow by going solar.</p>
                        <p>Commercial incentives include federal tax credits, accelerated depreciation, state tax credits if eligible, state incentives and significant savings on utility bills.</p>
                        <div class="p-item">
                            <img class="check-img" src="<?php echo qi_niu_amergy_url();?>/assets/img/check.svg">
                            Purchase:
                            <span> Some business owners prefer to own their systems and take advantage of all tax advantages. IRR’s are usually double digits and payback can be as little as 3 years</span>
                        </div>
                        <div class="p-item">
                            <img class="check-img" src="<?php echo qi_niu_amergy_url();?>/assets/img/check.svg">
                            Capital Lease:
                            <span> We have aggressive rates from lenders for customers that want to own a system but not use the capital to purchase it outright. With a capital lease, you still receive tax benefits and incentives.</span>
                        </div>
                        <div class="p-item">
                            <img class="check-img" src="<?php echo qi_niu_amergy_url();?>/assets/img/check.svg">
                            Operating Lease:
                            <span>For customers who cannot utilize the tax credits, a great option is an operating lease. Lease terms are 7-10 years and the customer keeps some of the solar incentives.</span>
                        </div>
                    </div>
                    <div class="part-img">
                        <div class="img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/commercial2.jpg)"></div>
                    </div>
                </div>
                <div class="part-img-text">
                    <div class="part-text">
                        <h3>PPA (Power Purchase Agreement)</h3>
                        <p>This is an excellent option for customers that cannot take advantage of the tax incentives and do not want to use a loan or lease program. In this model, there are no costs associated with installing the system – the customer simply pays for the power produced at a rate much less than the utility company charges.</p>
                        <p class="mt-40">Want to speak to an expert about solar for your business?</p>
                        <div class="read-more-part">
                            <a class="read-more" href="/residential">Read More</a>
                        </div>
                    </div>
                    <div class="part-img">
                        <div class="img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/commercial3.jpg)"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>


    <?php
//    get_template_part('partners');
    ?>

    <?php
    get_template_part('contact_us');
    ?>

</div>

<?php
get_footer();
?>


