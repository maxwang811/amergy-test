<?php
/*
Template Name: contact-us
*/

get_header();

?>

<style>
    .header {
        position: fixed;
        background-color: #565da3;
        box-shadow: #0000001e 0 1px 3px;
        margin: 0;
    }
</style>

<div class="contact-page-v4">
    <div class="container">
        <div class="row">
            <div class="col-md-12">
                <a href="https://www.linkedin.com/company/amergy-solar/" target="_blank"><h3>Contact Us<img src="<?php echo qi_niu_amergy_url();?>/assets/img/linkedin_blue.svg"></h3></a>
                <p>You're welcome to contact us through phone, email, or the message form below. We're here to assist you!<br>
                    <span>Phone：(866) 857-7875</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span class="email-part">Email：info@amergysolar.com</span></p>
                <form>
                    <div class="item">
                        <div class="item-left">
                            <label>Name</label>
                            <input class="input-name" name="name" value="">
                        </div>
                        <div class="item-right">
                            <label>Email</label>
                            <input class="input-email" name="email" placeholder="" value="">
                        </div>
                    </div>
                    <div class="item">
                        <div class="item-left">
                            <label>Tel</label>
                            <input class="input-tel" name="tel" placeholder="" value="">
                        </div>
                        <div class="item-right">
                            <label>ZIP Code</label>
                            <input class="input-code" name="code" placeholder="" value="">
                        </div>
                    </div>
                    <div class="item item-message">
                        <label>Message</label>
                        <textarea name="message" rows="3" placeholder=""></textarea>
                    </div>
                    <div class="send-part">
                        <div class="send">SEND</div>
                    </div>
                </form>
            </div>
            <div class="col-md-6">
<!--                <div class="map-part">-->
<!--                    <div class="map-title">Amergy East Coast</div>-->
<!--                    <div class="map-des">-->
<!--                        <p>Headquarter: 1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852</p>-->
<!--                        <p>NY Office: 295 Madison Ave, 12th FL, New York, <span>NY 10017</span></p>-->
<!--                    </div>-->
<!--                    <div id="map-1" class="map"></div>-->
<!--                </div>-->
                <div class="map-part map-part-v2" >
                    <div class="map-title">Amergy East Coast</div>
                    <div class="map-des-part">
                        <div class="map-title-2">Headquarter</div>
                        <div class="map-des">
                            <p>1100 Cornwall Road<br>Suite 202<br>Monmouth Junction NJ 08852</p>
                        </div>
                        <div class="map-title-2">NY Office</div>
                        <div class="map-des">
                            <p>295 Madison Avenue<br>12th Floor<br>New York NY 10017</p>
                        </div>
                    </div>

                    <div id="map-1" class="map"></div>
                </div>
            </div>
            <div class="col-md-6">
<!--                <div class="map-part">-->
<!--                    <div class="map-title">Amergy West Coast</div>-->
<!--                    <div class="map-des">-->
<!--                        <p>CA Office：2030 Main Street, Suite 1300, Irvine, CA, 92614</p>-->
<!--                    </div>-->
<!--                    <div id="map-2" class="map"></div>-->
<!--                </div>-->

                <div class="map-part map-part-v2">
                    <div class="map-title">Amergy West Coast</div>
                    <div class="map-des-part">
                        <div class="map-title-2">CA Office</div>
                        <div class="map-des">
                            <p>2030 Main Street<br>Suite 1300<br>Irvine CA 92614</p>
                        </div>
                    </div>
                    <div id="map-2" class="map"></div>
                </div>

            </div>

        </div>
    </div>
</div>

<script>

    function emailCheck(data) {
        var pattern = /^([A-Za-z0-9_\-\.\u4e00-\u9fa5])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,8})$/;
        if(pattern.test(data)){
            return true
        }
    }
    $(function () {
        var apiUrl = 'https://api.sflow.io/graphql';
        $('.send').on('click', function () {
            if (!$('.input-name').val()) {
                alert('Name is required');
                return;
            }
            if (!$('.input-email').val()) {
                alert('Email is required');
                return;
            }
            if (!emailCheck($('input[name="email"]').val())) {
                alert('Please enter your vaild email');
                return false;
            }

            var name = $('input[name="name"]').val();
            var email = $('input[name="email"]').val();
            var tel = $('input[name="tel"]').val();
            var zipCode = $('input[name="code"]').val();
            var message = $('textarea[name="message"]').val();

            var query = `mutation sendEmailForAmergysolar($to: String!, $message: String!, $subject: String! ) {
				sendEmailForAmergysolar(to: $to, message: $message, subject: $subject)
			}`;

            fetch(apiUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    query,
                    variables: {
                        to: 'jeff.fang@easiio.com',
                        message: `
                        Name: ${name}<br>
                        Email: ${email}<br>
                        Tel: ${tel}<br>
                        ZIP Code: ${zipCode}<br>
                        Message: ${message}<br>
                        `,
                        subject: 'contact us',
                    },
                })
            })
                .then(r => r.json())
                .then(data => {
                    if (data.data && data.data.sendEmailForAmergysolar) {
                        alert('success');
                        $('input[name="name"]').val('');
                        $('input[name="email"]').val('');
                        $('input[name="tel"]').val('');
                        $('input[name="code"]').val('');
                        $('textarea[name="message"]').val('');

                    } else {
                        alert('fail');
                    }
                })


            var formdata = new FormData();
            formdata.append("name", name);
            formdata.append("email", email);
            formdata.append("mobile", tel);
            formdata.append("zip", zipCode);
            formdata.append("company", "");
            formdata.append("message", message);

            var requestOptions = {
                method: 'POST',
                body: formdata,
            };

            fetch("https://system.amergysolar.com/api/Customer/en", requestOptions)
                .then(response => response.text())
                .then(result => console.log('result:',result))
                .catch(error => console.log('error', error));

        })

    })
</script>

<script async defer src="https://maps.googleapis.com/maps/api/js?key=AIzaSyD2H7p6hel9mke6uTkfOHfQY0hAH7wz1Is&language=en&callback=initMap"></script>
<script>
    let map;
    function initMap() {
        initMap1();
        initMap2();
    }

    let map1,map2;
    function initMap1() {
        map1 = new google.maps.Map(document.getElementById("map-1"), {
            center: { lat: 40.4167, lng: -74.5326 },
            zoom: 7,
            streetViewControl: false,
            mapTypeControl: false,
        });
        var locations = [
            {name: 'Headquarter', location: {lat: 40.4167, lng: -74.5326}, des: '1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852'},
            {name: 'NY Office', location: {lat: 40.7518, lng: -73.9820}, des: '295 Madison Ave, 12th FL, New York, NY 10017'},
        ];
        let infoWindow;
        locations.forEach(function(location, index) {
            var marker = new google.maps.Marker({
                position: location.location,
                map: map1,
                title: location.name,
            });
            if (!infoWindow && index === 0) {
                infoWindow = new google.maps.InfoWindow({
                    content:  '<div class="map-info">'+location.des+'</div>'
                });
                infoWindow.open(map1, marker);
            }
            marker.setIcon('https://cdn.easiio.cn/amergysolar/assets/img/map-address.png');
            marker.addListener('click', function() {
                if (infoWindow) {
                    infoWindow.close();
                }
                infoWindow = new google.maps.InfoWindow({
                    content: '<div class="map-info">'+location.des+'</div>'
                });
                infoWindow.open(map1, marker);
            });
        });
    }

    function initMap2() {
        map2 = new google.maps.Map(document.getElementById("map-2"), {
            center: { lat: 33.6833, lng: -117.8557 },
            zoom: 7,
            streetViewControl: false,
            mapTypeControl: false,
        });
        var locations = [
            {name: 'CA Office', location: {lat: 33.6833, lng: -117.8557}, des: '2030 Main Street, Suite 1300, Irvine, CA, 92614'},
        ];
        let infoWindow;
        locations.forEach(function(location, index) {
            var marker = new google.maps.Marker({
                position: location.location,
                map: map2,
                title: location.name,
            });
            if (!infoWindow && index === 0) {
                infoWindow = new google.maps.InfoWindow({
                    content:  '<div class="map-info">'+location.des+'</div>'
                });
                infoWindow.open(map2, marker);
            }
            marker.setIcon('https://cdn.easiio.cn/amergysolar/assets/img/map-address.png');
            marker.addListener('click', function() {
                if (infoWindow) {
                    infoWindow.close();
                }
                infoWindow = new google.maps.InfoWindow({
                    content: '<div class="map-info">'+location.des+'</div>'
                });
                infoWindow.open(map2, marker);
            });
        });
    }

    window.initMap = initMap;
</script>


<?php
get_footer();

?>
