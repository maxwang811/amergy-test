<?php
/*
Template Name: contact-us-v3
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

<div class="contact-page">
    <div class="container">
        <div class="row">
            <div class="contact-left col-md-6">
                <a href="https://www.linkedin.com/company/amergy-solar/" target="_blank"><h3>Contact Us<img src="<?php echo qi_niu_amergy_url();?>/assets/img/linkedin_blue.svg"></h3></a>
                <p>You're welcome to contact us through phone, email, or the message form below. We're here to assist you!</p>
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
            <div class="contact-right offset-md-1 col-md-5">
                <div class="contact-info-part">
                    <div class="info-item">
                        <div class="info-title">Phone</div>
                        <div class="info-des">(866) 857-7875</div>
                    </div>
                    <div class="info-item">
                        <div class="info-title">Email</div>
                        <div class="info-des">info@amergysolar.com</div>
                    </div>
                    <div class="info-item">
                        <div class="info-title">Location</div>
                        <div class="info-des">Headquarter: 1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852</div>
                        <div class="info-des">NY Office: 295 Madison Ave, 12th FL, New York, NY 10017</div>
                        <div class="info-des">CA Office：2030 Main Street, Suite 1300, Irvine, CA, 92614</div>
                    </div>
                </div>

            </div>
            <div class="map-part">
                <div id="map"></div>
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
        map = new google.maps.Map(document.getElementById("map"), {
            // center: { lat: 40.4167936, lng: -74.5326077 },
            center: { lat: 41.9121665, lng: -96.0297191 },
            zoom: 4,
            streetViewControl: false,
            mapTypeControl: false,
            // mapTypeId: google.maps.MapTypeId.TERRAIN,
        });
        // map.setOptions({ styles: styles['silver'] });
        var locations = [
            {name: 'Headquarter', location: {lat: 40.4167, lng: -74.5326}, des: '1100 Cornwall Rd. Suite 202, Monmouth Junction NJ 08852'},
            {name: 'NY Office', location: {lat: 40.7518, lng: -73.9820}, des: '295 Madison Ave, 12th FL, New York, NY 10017'},
            {name: 'CA Office', location: {lat: 33.6833, lng: -117.8557}, des: '2030 Main Street, Suite 1300, Irvine, CA, 92614'},
        ];
        let infoWindow;
        locations.forEach(function(location, index) {
            var marker = new google.maps.Marker({
                position: location.location,
                map: map,
                title: location.name,
            });
            if (!infoWindow && index === 0) {
                infoWindow = new google.maps.InfoWindow({
                    content:  location.des
                });
                infoWindow.open(map, marker);
            }
            marker.setIcon('https://cdn.easiio.cn/amergysolar/assets/img/map-address.png');
            marker.addListener('click', function() {
                if (infoWindow) {
                    infoWindow.close();
                }
                infoWindow = new google.maps.InfoWindow({
                    content: location.des
                });
                infoWindow.open(map, marker);
            });
        });
    }

    const styles = {
        default: [],
        silver: [
            {
                elementType: "geometry",
                stylers: [{ color: "#f7f7f7" }],
            },
            {
                elementType: "labels.icon",
                stylers: [{ visibility: "off" }],
            },
            {
                elementType: "labels.text.fill",
                stylers: [{ color: "#616161" }],
            },
            {
                elementType: "labels.text.stroke",
                stylers: [{ color: "#f5f5f5" }],
            },
            {
                featureType: "administrative.land_parcel",
                elementType: "labels.text.fill",
                stylers: [{ color: "#bdbdbd" }],
            },
            {
                featureType: "poi",
                elementType: "geometry",
                stylers: [{ color: "#eeeeee" }],
            },
            {
                featureType: "poi",
                elementType: "labels.text.fill",
                stylers: [{ color: "#757575" }],
            },
            {
                featureType: "poi.park",
                elementType: "geometry",
                stylers: [{ color: "#e5e5e5" }],
            },
            {
                featureType: "poi.park",
                elementType: "labels.text.fill",
                stylers: [{ color: "#9e9e9e" }],
            },
            {
                featureType: "road",
                elementType: "geometry",
                stylers: [{ color: "#ffffff" }],
            },
            {
                featureType: "road.arterial",
                elementType: "labels.text.fill",
                stylers: [{ color: "#757575" }],
            },
            {
                featureType: "road.highway",
                elementType: "geometry",
                // stylers: [{ color: "#dadada" }],
                stylers: [{ color: "#ffffff" }],
            },
            {
                featureType: "road.highway",
                elementType: "labels.text.fill",
                stylers: [{ color: "#616161" }],
            },
            {
                featureType: "road.local",
                elementType: "labels.text.fill",
                stylers: [{ color: "#9e9e9e" }],
            },
            {
                featureType: "transit.line",
                elementType: "geometry",
                stylers: [{ color: "#e5e5e5" }],
            },
            {
                featureType: "transit.station",
                elementType: "geometry",
                stylers: [{ color: "#eeeeee" }],
            },
            {
                featureType: "water",
                elementType: "geometry",
                // stylers: [{ color: "#c9c9c9" }],
                stylers: [{ color: "#ededed" }],
            },
            {
                featureType: "water",
                elementType: "labels.text.fill",
                stylers: [{ color: "#ededed" }],
            },
        ],
    };
    window.initMap = initMap;
</script>


<?php
get_footer();

?>
