<?php
/*
Template Name: Blog Template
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
	
// Step2
val6 =	val2 + Val2a + val2b + val2c + val2d;
	
val7 = 	val4 * 5;

val8 = val6 - val7;

//alert(val8+ "Final Value for 5 years");
val8 = (val8*100)/100;
val8 = Math.round(val8);
document.getElementById('forfive').innerHTML = "<span>After 5 years</span> <div class='lstdiv'>"+val8+"</div>";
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
document.getElementById('forten').innerHTML = "<span>After 10 years</span> <div class='lstdiv'>"+val8+"</div>";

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
document.getElementById('fortwenty').innerHTML = "<span>After 20 years</span> <div class='lstdiv'>"+val8+"</div>";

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


<div class="featured">


<?php 
if ( has_post_thumbnail() ) {?>

  <a href="http://www.amergysolar.com/#feature_list"><?php the_post_thumbnail();?></a>
<?php 
} else { 
?>
<img src="<?php bloginfo('template_directory'); ?>/images/banner.jpg" /><?php } ?></div>




<div id="main-conetent" class="group">

<div class="cashback"> <a href="http://www.amergysolar.com/cashback/"><img width="300" height="38" border="0" src="<?php bloginfo('template_directory'); ?>/images/cashback.png" /></a>
</div>


<div class="main-conetent group"> 
 
  <div id="primary" class="group">
  <?php while ( have_posts() ) : the_post(); ?>
  
  <h1 class="wordwala"><?php the_title(); ?></h1>
 
<?php the_content(); ?>
  
  
  </div>
 <?php endwhile; // end of the loop. ?>

<?php get_sidebar(); ?>



</div>

</div>

<!--<div id="column-3" class="group">
 <div class="column-3 group">
  <h1>See how much you can save with Amergy Solar</h1>
  
  <div class="pannels group">
   <h2>Greater electric bill, Greater potential savings</h2>
   <div class="calculation group">


<div class="value-1"><span>Enter current electric bill</span>
<input type="text" id="firstinp" name="firstinp" onChange="forfiveyears();fortenyears();fortwentyyears();" /></div>



<div id="forfive"><span>Savings after 5 years</span><div class="lstdiv">0</div></div>
<div id="forten"><span>Savings after 10 years</span><div class="lstdiv">0</div></div>
<div id="fortwenty"><span>Savings after 20 years</span><div class="lstdiv">0</div></div>
        

    </div>
    
    <h4>This is an estimated savings calculation. Variations will apply on a case by case basis.</h4> 
  </div>
  
 </div>
</div>-->


<?php get_footer(); ?>