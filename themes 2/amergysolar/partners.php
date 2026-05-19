<div class="partners-part">
    <div class="partners-title">Customers and Partners</div>
    <div class="container">
        <div class="row">
            <div class="swiper-container-partners">
                <div class="swiper-container">
                    <div class="swiper-wrapper">
                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/divident.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/mosaic.jpg)"></div>
                        </div>
                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/sungage.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/sunpower.jpg)"></div>
                        </div>
                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/sunrun.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/summitlogo_2.png)"></div>
                        </div>
                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/nyserda.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/tyco.jpg)"></div>
                        </div>

                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/srec-trade.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/k.jpg)"></div>
                        </div>
                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/shoprite.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/ibm.jpg)"></div>
                        </div>
                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/marriott.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/hilton.jpg)"></div>
                        </div>
                        <div class="swiper-slide">
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/kam-man-food.jpg)"></div>
                            <div class="swiper-img" style="background-image:url(<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/sunpower.jpg)"></div>
                        </div>

                    </div>
                </div>
                <!-- Add Arrows -->
                <div class="swiper-button-next"></div>
                <div class="swiper-button-prev"></div>
            </div>
        </div>
    </div>
</div>


<script>

    function initSwiperPartners(slidesPerView) {
        var swiper = new Swiper('.swiper-container-partners .swiper-container', {
            slidesPerView: slidesPerView,
            spaceBetween: 30,
            slidesPerGroup: 1,
            loop: true,
            loopFillGroupWithBlank: true,
            pagination: {
                el: '.swiper-container-partners .swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-container-partners .swiper-button-next',
                prevEl: '.swiper-container-partners .swiper-button-prev',
            },
        });
        console.log('swiper:',swiper)
    }


    $(function () {
        var phoneWidth = 768;
        var screenWidth = window.innerWidth || document.documentElement.clientWidth || document.body.clientWidth;
        if(screenWidth < phoneWidth){
            initSwiperPartners(2)
        } else {
            initSwiperPartners(4)
        }
    })
</script>