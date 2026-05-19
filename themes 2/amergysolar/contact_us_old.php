<?php
?>

<div class="contact-part">
    <div class="container">
        <div class="row">
            <div class="part-left col-md-6">
                <div class="contact-title">Contact Us</div>
                <div class="contact-des">Give us your questions, concerns, and business inquiries. We will <br>get back to you as soon as we can.</div>
                <div class="contact-img">
                    <img src="<?php echo qi_niu_amergy_url();?>/assets/img/contact.jpg">
                </div>
            </div>
            <div class="part-right col-md-6">
                <form method="post" action="">
                    <div class="item">
                        <label>Your Name <span>*</span></label>
                        <input class="input-name" type="text" name="name">
                    </div>
                    <div class="item">
                        <label>Your Email <span>*</span></label>
                        <input class="input-email"type="text" name="email">
                    </div>
                    <div class="item">
                        <label>Subject</label>
                        <input type="text" name="subject">
                    </div>
                    <div class="item">
                        <label>Your Message</label>
                        <textarea name="message" rows="4"></textarea>
                    </div>
                    <!--                    <input type='submit' value='Send'/>-->
                    <div id="send">SEND</div>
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


        $('#send').on('click', function () {
            console.log(11111)

            if(!$('.input-name').val()) {
                alert('Name is required');
                return;
            }
            if(!$('.input-email').val()) {
                alert('Email is required');
                return;
            }
            if(!emailCheck($('input[name="email"]').val())) {
                alert('Please enter your vaild email');
                return false;
            }

            var name = $('input[name="name"]').val();
            var email = $('input[name="email"]').val();
            var subject = $('input[name="subject"]').val();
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
                        name: ${name}<br>
                        email: ${email}<br>
                        name: ${name}<br>
                        subject: ${subject}<br>
                        message: ${message}<br>
                        `,
                        subject: 'contact us',
                    },
                })
            })
                .then(r => r.json())
                .then(data => {
                    console.log('data:',data)
                    console.log('data.data:',data.data)
                    console.log('data.data.sendEmailForAmergysolar:',data.data.sendEmailForAmergysolar)

                    if(data.data&&data.data.sendEmailForAmergysolar) {
                        alert('success')
                    } else  {
                        alert('fail');
                    }
                })
        });
    });
</script>