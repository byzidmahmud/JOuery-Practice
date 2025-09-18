//JS
$(document).ready(function(){
  $("#myButton").click(function(){
    $(this).animate({
      width: "toggle",
      height: "toggle",
      opacity: 0.7
    }, 800);
  });
});

    lightbox.option({
      'resizeDuration': 300,
      'wrapAround': true
    })

//js form 
// Example starter JavaScript for disabling form submissions if there are invalid fields
(() => {
  'use strict'

  // Fetch all the forms we want to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()

// JQ
// counter up
$(document).ready(function(){
 $('.counter').counterUp({
    delay: 10,
    time: 3000
  });
});
 
// old countdown
$('.count').numberAnimate({
  duration: 2000
});

// word counter 
$(() => {
  $('[maxlength]').maxlength();
});
//mixit up 
var mixer = mixitup('#hello', {
    animation: {
        duration: 300
    }
});
// owl carousel
 
$('.owl-carousel').owlCarousel({
    loop:true,
    margin:10,
    responsiveClass:true,
    responsive:{
        0:{
            items:1,
            nav:true
        },
        600:{
            items:3,
            nav:false
        },
        1000:{
            items:5,
            nav:true,
            loop:false
        }
    }
})