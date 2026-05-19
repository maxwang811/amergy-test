$(function (){


    $('.navbar-goggler').click(function (){
        console.log(1111)
    })

    if(window.screen.width>768){
        window.addEventListener('scroll',function(e){
            var nav = $('.header').height();
            if(window.pageYOffset > nav){
                if(!$('.header').hasClass('header-fixed')){
                    $('.header').addClass('header-fixed');
                }
            } else {
                if($('.header').hasClass('header-fixed')){
                    $('.header').removeClass('header-fixed');
                }
            }
        })
    } else {
        $('.header').addClass('header-fixed');
    }



    if($('.section-index').length > 0) {
        $('.img-part').slice(0, 8).show();
        // $('.loading-more').click(function() {
        //     $('.img-part').show();
        //     $('.loading-more-part').css('display','none');
        // });
    }

    if($('.portfolio-page').length > 0) {
        $('.img-part').slice(0, 6).show();
        $('.loading-more').click(function() {
            $('.img-part').show();
            $('.loading-more-part').css('display','none');
        });
    }

    if($('.projects-gallery-page').length > 0) {
        $('.gallery-nav-item').click(function (){
            $(this).parent().find('.active-item').removeClass('active-item');
            $(this).addClass('active-item');
            var type= $(this).data('type');
            if(type.length > 0) {
                $('.rooftop-part').css('display','none');
                $('.ground-part').css('display','none');
                $('.canopy-part').css('display','none');
                $('.' + type).css('display', 'block');
            } else {
                $('.rooftop-part').css('display','block');
                $('.ground-part').css('display','block');
                $('.canopy-part').css('display','block');
            }

        })
    }

    if($('.about-us-page').length > 0) {
        console.log(333333)

        $('.leader-item-part').click(function (){
            console.log(2222)

        })

        $('.leader-item').click(function (){
            console.log(1111)
            var name = $(this).find('.name').html();
            var des = (this).find('.des').html();
            $('.team-member-modal .title').html(name);
            $('.team-member-modal .content').html(des);
            $('.team-member-modal').css('display','block');
        })

        $('.team-member-modal .close').click(function () {
            $('.team-member-modal').css('display','none');
        })
    }


})