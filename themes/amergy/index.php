<?php

/**

 * The main template file.

 *

 * This is the most generic template file in a WordPress theme

 * and one of the two required files for a theme (the other being style.css).

 * It is used to display a page when nothing more specific matches a query.

 * E.g., it puts together the home page when no home.php file exists.

 * Learn more: http://codex.wordpress.org/Template_Hierarchy

 *

 * @package WordPress

 * @subpackage Twenty_Eleven

 */

  
get_header(); ?>
<script type="text/javascript">

function forfiveyears()

{

var val1 = document.getElementById('firstinp').value;

val2 = val1 * 12;

//alert(val2+" Yearly Average bill");

//2 years bill + annual growth rate

Val2a = val2 * 1.03;

//alert(Val2a+" 2 years bill + annual growth rate");

// 3 years bill + annual growth rate

val2b = val2 * (1.03*1.03); 

//alert(val2b+" 3 years bill + annual growth rate");

// 4 years bill + annual growth rate

val2c = val2 * (1.03*1.03*1.03);

//alert(val2c+" 4 years bill + annual growth rate");	

//5 years bill + annual growth rate

val2d = val2 * (1.03*1.03*1.03*1.03);

//alert(val2d+" 5 years bill + annual growth rate");	

//Lease payment

val3 = (val1*80)/100;

//alert(val3+" Lease payment");	

val4 = val3 * 12;

//alert(val4+" Yearly Lease payment");	

val5 = val2d-val4;

//alert(val5+" Difference");

// Step2cas

val6 =	val2 + Val2a + val2b + val2c + val2d;

val7 = 	val4 * 5;

val8 = val6 - val7;

//alert(val8+ "Final Value for 5 years");

val8 = (val8*100)/100;

val8 = Math.round(val8);

document.getElementById('forfive').innerHTML = "<span>5 YEARS SOLAR SAVINGS</span> <div class='lstdiv'>"+val8+"</div>";

}

function fortenyears()

{

var val1 = document.getElementById('firstinp').value;

val2 = val1 * 12;

//alert(val2+" Yearly Average bill");

//2 years bill + annual growth rate

Val2a = val2 * 1.03;

//alert(Val2a+" 2 years bill + annual growth rate");

// 3 years bill + annual growth rate

val2b = val2 * (1.03*1.03); 

//alert(val2b+" 3 years bill + annual growth rate");

// 4 years bill + annual growth rate

val2c = val2 * (1.03*1.03*1.03);

//alert(val2c+" 4 years bill + annual growth rate");	

//5 years bill + annual growth rate

val2d = val2 * (1.03*1.03*1.03*1.03);

//alert(val2d+" 5 years bill + annual growth rate");	

val2e = val2 * (1.03*1.03*1.03*1.03*1.03);

//alert(val2e+" 6 years bill + annual growth rate");

val2f = val2 * (1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2f+" 7 years bill + annual growth rate");

val2g = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2g+" 8 years bill + annual growth rate");

val2h = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2h+" 9 years bill + annual growth rate");

val2i = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2i+" 10 years bill + annual growth rate");

//Lease payment

val3 = (val1*80)/100;

//alert(val3+" Lease payment");	

val4 = val3 * 12;

//alert(val4+" Yearly Lease payment");	

val5 = val2i-val4;

//alert(val5+" Difference");

// Step2

val6 =	val2 + Val2a + val2b + val2c + val2d + val2e + val2f + val2g + val2h + val2i;

val7 = 	val4 * 10;

val8 = val6 - val7;

//alert(val8+ "Final Value for 10 years");

val8 = (val8*100)/100;

val8 = Math.round(val8);

document.getElementById('forten').innerHTML = "<span>10 YEARS SOLAR SAVINGS</span> <div class='lstdiv'>"+val8+"</div>";

}

function fortwentyyears()

{

var val1 = document.getElementById('firstinp').value;

val2 = val1 * 12;

//alert(val2+" Yearly Average bill");

//2 years bill + annual growth rate

Val2a = val2 * 1.03;

//alert(Val2a+" 2 years bill + annual growth rate");

// 3 years bill + annual growth rate

val2b = val2 * (1.03*1.03); 

//alert(val2b+" 3 years bill + annual growth rate");

// 4 years bill + annual growth rate

val2c = val2 * (1.03*1.03*1.03);

//alert(val2c+" 4 years bill + annual growth rate");	

//5 years bill + annual growth rate

val2d = val2 * (1.03*1.03*1.03*1.03);

//alert(val2d+" 5 years bill + annual growth rate");	

val2e = val2 * (1.03*1.03*1.03*1.03*1.03);

//alert(val2e+" 6 years bill + annual growth rate");

val2f = val2 * (1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2f+" 7 years bill + annual growth rate");

val2g = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2g+" 8 years bill + annual growth rate");

val2h = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2h+" 9 years bill + annual growth rate");

val2i = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2i+" 10 years bill + annual growth rate");

val2j = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2j+" 11 years bill + annual growth rate");

val2k = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2k+" 12 years bill + annual growth rate");

val2l = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2l+" 13 years bill + annual growth rate");

val2m = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2m+" 14 years bill + annual growth rate");

val2n = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2n+" 15 years bill + annual growth rate");

val2o = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2o+" 16 years bill + annual growth rate");

val2p = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2p+" 17 years bill + annual growth rate");

val2q = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2q+" 18 years bill + annual growth rate");

val2r = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2r+" 19 years bill + annual growth rate");

val2s = val2 * (1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03*1.03);

//alert(val2s+" 20 years bill + annual growth rate");

//Lease payment

val3 = (val1*80)/100;

//alert(val3+" Lease payment");	

val4 = val3 * 12;

//alert(val4+" Yearly Lease payment");	

val5 = val2i-val4;

//alert(val5+" Difference");

// Step2

val6 =	val2 + Val2a + val2b + val2c + val2d + val2e + val2f + val2g + val2h + val2i+ val2j+ val2k+ val2l+ val2m+ val2n+ val2o+ val2p+ val2q+ val2r+ val2s;

val7 = 	val4 * 20;

val8 = val6 - val7;

//alert(val8+ "Final Value for 10 years");

val8 = (val8*100)/100;

val8 = Math.round(val8);

document.getElementById('fortwenty').innerHTML = "<span>20 YEARS SOLAR SAVINGS</span> <div class='lstdiv'>"+val8+"</div>";

}

function something(){

var noofyears = document.getElementById('noofyears').value;

if(noofyears == "For 5 Years"){

forfiveyears();

}

else if(noofyears == "For 10 Years"){

	fortenyears();

}

else if(noofyears == "For 20 Years"){

	fortwentyyears();

}

else if(noofyears == "Select One"){

	document.getElementById('total').innerHTML = "";

	}

}

</script>
<meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.6/css/bootstrap.min.css" rel="stylesheet">
        <link href='https://fonts.googleapis.com/css?family=Lato:300,400,700' rel='stylesheet' type='text/css'>
        <link href='custom.css' rel='stylesheet' type='text/css'>
<div id="banner"> <a href="#feature_list"><img src="<?php bloginfo('template_directory'); ?>/images/banner.jpg" alt="Solar Power CA, NJ, NY and MA" /></a> </div>
<div id="column-2" class="group">
  <div class="column-2 group">
    <?php

	$welcome = new WP_Query( 'post_type=welcome&posts_per_page=1&order=ASC' );

	while($welcome->

		have_posts()) : $welcome->the_post(); ?>
    <div class="solar group">
      <div class="solar-left"> <img src="<?php bloginfo('template_directory'); ?>/images/aerrow.jpg" class="arr-ow" />
        <?php $image = get_field('welcome_image'); ?>
        <img src="<?php echo $image['url']; ?>" alt="Solar Panels CA, NJ, NY and MA" class="men" /> </div>
      <div class="solar-right" itemscope itemtype="http://schema.org/CreativeWork">
        <h1 itemprop="headline">
          <?php the_title(); ?>
        </h1>
        <?php the_content(); ?>
      </div>
    </div>
    <?php endwhile; ?>



      <h2>See How You Qualify for $500 Cash Back*</h2>
<div class="free-quote group">


<form action="https://www.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8" method="POST">
<input type=hidden name="oid" value="00D610000007RHJ">
<input type=hidden name="lead_source" value="Web">
<input type=hidden name="retURL" value="http://amergysolar.com">
<div class="container">
    <div class="messages"></div>
    <div class="controls">
        <div class="row">
            <div class="col-xs-4">
                <div class="form-group>
                    <label for="first_name"><b>First Name *</b></label>
                    <input id="first_name" type="text" name="first_name" class="form-control" placeholder="Please enter your firstname *" required="required" data-error="First Name is required.">
                    <div class="help-block with-errors"></div>
                </div>
            </div>
        </div>
		<div class="row">
		     <div class="col-xs-4">
                <div class="form-group">
                    <label for="last_name">Last Name *</label>
                    <input id="last_name" type="text" name="last_name" class="form-control" placeholder="Please enter your lastname *" required="required" data-error="Last Name is required.">
                    <div class="help-block with-errors"></div>
                </div>
            </div>
		</div>
        <div class="row">
            <div class="col-xs-4">
                <div class="form-group">
                    <label for="form_email">Email *</label>
                    <input id="form_email" type="email" name="email" class="form-control" placeholder="Please enter your email *" required="required" data-error="Valid email is required.">
                    <div class="help-block with-errors"></div>
                </div>
            </div>
            
        </div>
		<div class="row">
		     <div class="col-xs-4">
                <div class="form-group">
                    <label for="form_phone">Phone *</label>
                    <input id="form_phone" type="tel" name="phone" class="form-control" placeholder="Please enter your phone *" required="required" data-error="Valid Phone number is required.">
                    <div class="help-block with-errors"></div>
                </div>
            </div>
		</div>
        <div class="row">
            <div class="col-xs-4">
                <div class="form-group">

		<label for="form_zip">ZipCode</label>
                       <input id="form_zip" type = "text" name="zip" class="form-control" placeholder="Enter Zip Code *" required="required" 
			data-error="Valid Zip Required."/>

                    

                    <div class="help-block with-errors"></div>
                </div>
            </div>
        </div>
		<div class="row">
		     <div class="col-xs-4">
                <input type="submit" class="btn btn-success btn-send" value="Submit">
            </div>
		</div>
    </div>
</div>	
</form>




  </div>
</div>
<div id="column-3" class="group">
  <div class="column-3 group" itemscope itemtype="http://schema.org/CreativeWork">
    <h2 itemprop="headline">See how much you can save with Amergy Solar</h2>
    <div class="pannels group">
      <h2>Greater electric bill, Greater potential savings</h2>
      <div class="calculation group">
        <div class="value-1"> <span class="e-c-b">Enter current electric bill</span>
          <input type="text" id="firstinp" name="firstinp" onchange="forfiveyears();fortenyears();fortwentyyears();"/>
        </div>
        <div id="forfive"> <span>5 YEARS SOLAR SAVINGS</span>
          <div class="lstdiv"> 0 </div>
        </div>
        <div id="forten"> <span>10 YEARS SOLAR SAVINGS</span>
          <div class="lstdiv"> 0 </div>
        </div>
        <div id="fortwenty"> <span>20 YEARS SOLAR SAVINGS</span>
          <div class="lstdiv"> 0 </div>
        </div>
        
        <!--<div>

        <output id="price" style="display:none;"></output> 

                <div id="price1" class="monthly">Monthly<br><span id="abc">$600</span>

                </div> 

		<span class="or">&nbsp;</span>

        <div id="total" class="yearly">Yearly<br><span id="def">$7200</span>        

        </div>

            <input type="range" min="600" max="1800" step="100" value="600" onChange="test();" data-rangeslider>

        </div>--> 
        
      </div>
      <h4><span>*</span>This is an estimated savings calculation. Variations will apply on a case by case basis.</h4>
    </div>
  </div>
</div>
<div id="main-conetent" class="group">
  <div class="main-conetent group">
    <div id="primary" class="group">
      <div id="feature_list" name="feature_list" itemscope itemtype="http://schema.org/CreativeWork">
        <ul id="tabs">
          <li><a href="javascript:;">
            <h3 itemprop="headline">Solar Power – Smart Choice</h3>
            <span>We are the premier providers of the most efficient...</span></a></li>
          <li><a href="javascript:;">
            <h3 itemprop="headline">Why Amergy Solar?</h3>
            <span>We are a full service solar company operating...</span></a></li>
          <li><a href="javascript:;">
            <h3 itemprop="headline">Our Vision</h3>
            <span>Our vision is to make an impact on the planet...</span></a></li>
          <li><a href="javascript:;">
            <h3 itemprop="headline">Our Mission</h3>
            <span>We consider it our prime duty to help every...</span></a></li>
          <li><a href="javascript:;">
            <h3 itemprop="headline">How Solar Electricity is Right for You?</h3>
            <span>Solar electricity is produced using sunlight...</span></a></li>
          <li><a href="javascript:;">
            <h3 itemprop="headline">What Do We Do?</h3>
            <span>We are dedicated to designing and installing...</span></a></li>
          <li><a href="javascript:;">
            <h3 itemprop="headline">Why Should You Trust Us?</h3>
            <span>We take our work seriously and perform...</span></a></li>
        </ul>
        <ul id="output">
          <li>
            <div class="acc">
              <div class="acc_top"> <img class="alignright wp-image-226" src="http://www.amergysolar.com/wp-content/uploads/2015/08/Amergy_home__0006_Layer-1.jpg" alt="Solar Power NJ" width="600" height="300"/> </div>
              <div class="acc_bot">
                <p> We are the premier providers of the most efficient solar panels in the industry. We aim to generate electricity in a cost-effective and environmentally friendly manner, which makes Amergy the smart choice. </p>
                <p> As providers of clean and consistent electricity, we have been efficiently providing solar power to the residential, and <a href="http://www.amergysolar.com/commercial/">commercial sector</a> since 2009. </p>
              </div>
            </div>
          </li>
          <li>
            <div class="acc">
              <div class="acc_top"> <img class="alignleft size-full wp-image-240" src="http://www.amergysolar.com/wp-content/uploads/2015/08/Amergy_home__0005_Layer-2.jpg" alt="Solar Power NY" width="600" height="300"/> </div>
              <div class="acc_bot">
                <p> We are a full service solar panel company operating successfully in NY, NJ, MA and CA. We benefit government and nonprofit organizations, businesses and homes with sustainable solar energy, which increases savings and cuts electricity bills. </p>
                <p> We work diligently toward keeping the environment clean and green, and continuously increases the value and reliability of our panels. In comparison to conventional electricity, our solar solutions are much more affordable and advanced. </p>
              </div>
            </div>
          </li>
          <li>
            <div class="acc">
              <div class="acc_top"> <img class="alignright size-full wp-image-231" src="http://www.amergysolar.com/wp-content/uploads/2015/08/Amergy_home__0004_Layer-3.jpg" alt="Solar Power CA" width="600" height="300"/> </div>
              <div class="acc_bot">
                <p>Our vision is to make an impact on the planet by promoting the significance of solar energy. We aim to use natural resources to generate efficient and beneficial power and raise awareness about the advantage of renewable energy.</p>
                <p>In doing so, we seek to help people across the country by producing eco-friendly electricity and enhancing their standards of living. It’s simple! We want to light up the world in a different and useful way.</p>
              </div>
            </div>
          </li>
          <li>
            <div class="acc">
              <div class="acc_top"> <img class="alignleft size-full wp-image-241" src="http://www.amergysolar.com/wp-content/uploads/2015/08/Amergy_home__0003_Layer-4.jpg" alt="Solar Power MA" width="600" height="300"/> </div>
              <div class="acc_bot">
                <p>We consider it our duty to help as many people as possible through our solar services, including those who don’t have access to electricity, so that everyone has the opportunity to enjoy a superior and clean form of energy. Our mission is to guide homeowners, business owners, and nonprofit groups towards a bright and sustainable future.</p>
              </div>
            </div>
          </li>
          <li>
            <div class="acc">
              <div class="acc_top"> <img class="alignright size-full wp-image-236" src="http://www.amergysolar.com/wp-content/uploads/2015/08/Amergy_home__0002_Layer-5.jpg" alt="Solar Electricity in New Jersey" width="600" height="300"/> </div>
              <div class="acc_bot">
                <p> Solar electricity is produced using sunlight, which implies that, if anything in this world was free, it would be solar energy. This is one of the best non-exhaustible source keeping our planet green and free from pollution. </p>
                <p> Solar electricity is a green renewable energy, which does not lead to harmful emissions or release pollutants. Going solar with Amergys PV system will allow you to experience a decrease in your carbon footprint and save nearly a ton of carbon dioxide annually. </p>
              </div>
            </div>
          </li>
          <li>
            <div class="acc">
              <div class="acc_top"> <img class="alignleft size-full wp-image-242" src="http://www.amergysolar.com/wp-content/uploads/2015/08/Amergy_home__0001_Layer-6.jpg" alt="Residential and Commercial Solar Panels" width="600" height="300"/> </div>
              <div class="acc_bot">
                <p> We are dedicated to designing and installing affordable and advanced solar solutions. We provide both residential, and commercial solar panels to benefit to the largest possible number of people. </p>
              </div>
            </div>
          </li>
          <li>
            <div class="acc">
              <div class="acc_top"> <img class=" size-full wp-image-239 alignright" src="http://www.amergysolar.com/wp-content/uploads/2015/08/Amergy_home__0000_Layer-7.jpg" alt="Solar Power NY, NJ, MA and CA" width="600" height="300"/> </div>
              <div class="acc_bot">
                <p> We take our work seriously and perform our duty earnestly, and do not compromise on quality of our services due to quantity of our customers. We design advanced and customized solar energy systems to meet specific needs of every client. Our photovoltaic sales and services are reliable and have allotted us multiple awards and positive feedback. Whether it is design, installation or maintenance of our solar systems, we lead in the industry and enjoy a huge base of satisfied customers. </p>
                <p> We have been ranked top producer of residential solar power in the region two years running and are a certified leading company in this industry. We care for the environment as much as we care for its people and because everyone deserves to live a healthy and pollution free life, we strive to light up every house and every office with cheap and ecofriendly electricity. </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</div>
</div>
<?php get_footer(); ?>
