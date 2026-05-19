<?php
?>
<div class="contact-section">
    <div class="container">
        <div class="row">
            <div class="contact-left col-md-5">
                <h3>Let’s go Solar! </h3>
                <p>Give us your questions, concerns, and business inquiries. We will get back to you in 24 hours.</p>
            </div>
            <div class="contact-right offset-md-1 col-md-6">
                <form>
                    <div class="item">
                        <div class="item-left">
                            <input class="input-name" name="name" placeholder="Name" value="">
                        </div>
                        <div class="item-right">
                            <input class="input-email" name="email" placeholder="Email" value="">
                        </div>
                    </div>
                    <div class="item">
                        <div class="item-left">
                            <input class="input-tel" name="tel" placeholder="Tel" value="">
                        </div>
                        <div class="item-right">
                            <input class="input-code" name="code" placeholder="ZIP Code" value="">
                        </div>
                    </div>
                    <div class="item item-message">
                        <textarea name="message" rows="3" placeholder="Message"></textarea>
                    </div>
                    <div class="send">SEND</div>
                </form>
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
                body: formdata,x
            };

            fetch("https://system.amergysolar.com/api/Customer/en", requestOptions)
                .then(response => response.text())
                .then(result => console.log('result:',result))
                .catch(error => console.log('error', error));

        })

    })
</script>