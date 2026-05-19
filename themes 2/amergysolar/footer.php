<?php

?>

<footer class="footer-section">
    <div class="container">
        <div class="row">
            <div class="footer-menu">
                <ul>
                    <li>
                        <a href="/">Home</a>
                    </li>
                    <li>
                        <a href="/meet-the-team">Meet The Team</a>
                    </li>
                    <li>
                        <a href="/projects-gallery">Project Portfolio</a>
                    </li>
                    <li>
                        <a href="/contact-us">Contact Us</a>
                    </li>
                    <li>
                        <a href="/news-list">News</a>
                    </li>
                </ul>
            </div>
            <div class="footer-info">
                <div class="footer-info-left">
                    <div class="footer-item">
                        <img src="<?php echo qi_niu_amergy_url();?>/assets/img/tel.svg">
                        <span>(866) 857-7875</span>
                    </div>
                    <div class="footer-item">
                        <img src="<?php echo qi_niu_amergy_url();?>/assets/img/email.svg">
                        <span>info@amergysolar.com</span>
                    </div>

                    <div class="footer-item footer-item-address">
                        <img src="<?php echo qi_niu_amergy_url();?>/assets/img/address.svg">
                        <div class="address-info">
                            <span>Headquarter: 1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852</span><br>
                            <span>NY Office: 295 Madison Ave, 12th FL, New York, NY 10017</span><br>
                            <span>CA Office：2030 Main Street, Suite 1300, Irvine, CA, 92614</span>
                        </div>
                    </div>
                </div>
                <div class="footer-info-right">
                    <img src="<?php echo qi_niu_amergy_url();?>/assets/amergysolar/img/amergy-solar-150x58-1.png"/>
                </div>
            </div>
            <div class="footer-bottom">
                <div class="copyright">© Copyright 2024 | Amergy Solar LLC | ALL RIGHTS RESERVED</div>
                <div class="footer-social">
                    <a href="https://www.linkedin.com/company/amergy-solar/" target="_blank">
                        <img src="<?php echo qi_niu_amergy_url();?>/assets/img/linkedin.svg">
                    </a>
                    <a href="https://www.facebook.com/AmergySolar" target="_blank">
                        <img src="<?php echo qi_niu_amergy_url();?>/assets/img/facebook.svg">
                    </a>
                    <a href="https://www.instagram.com/amergysolar/" target="_blank">
                        <img src="<?php echo qi_niu_amergy_url();?>/assets/img/instagram.svg">
                    </a>
                    <a href="https://twitter.com/amergysolar" target="_blank">
                        <img src="<?php echo qi_niu_amergy_url();?>/assets/img/twitter.svg">
                    </a>
                </div>
            </div>

        </div>
    </div>
</footer>

<script type='text/javascript'
        src='<?php echo get_theme_file_uri();?>/assets/js/index.js'></script>


<script src="https://chat.sflow.io/chat.js"></script>

<script>
    window.chatlayer.set({
        uuid: "943f1a30-c31f-11ee-9b0e-65acd2940d28"
    })
    window.easiioData = window.easiioData || [];
</script>

<script async src="https://plugins.easiio.com/js/project.js"></script>
<script>
    //获取url中的参数
    function getUrlParam(name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)"); //构造一个含有目标参数的正则表达式对象
        var r = window.location.search.substr(1).match(reg);  //匹配目标参数
        if (r != null) return unescape(r[2]);
        return null; //返回参数值
    }

    var utm_source = getUrlParam('utm_source');
    if (utm_source != null) {
        $.cookie('ad_url', window.location.href);
    }

    var ad_url = "<?php echo get_cookie_url();?>";
    var ip = "<?php echo $_SERVER["REMOTE_ADDR"]; ?>";
    var json = {
        ad_url: ad_url,
        ip: ip,
        from: 'webchat',
    };

    var jsonStr = JSON.stringify(json);       //转为JSON字符串
    console.log('jsonStr', jsonStr);
    window.easiioData = window.easiioData || [];

    function easiioConfig() {
        easiioData.push(arguments);
    }

    easiioConfig('config', 'c394d286-ee8c-7ce3-3aef-b0ffd4d176fc', 'en', '&json=' + jsonStr);
</script>


</body>
</html>


