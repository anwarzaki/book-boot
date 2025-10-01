let nCount = selector => {
  $(selector).each(function () {
    $(this)
      .animate({
        Counter: $(this).text()
      }, {
        // A string or number determining how long the animation will run.
        duration: 4000,
        // A string indicating which easing function to use for the transition.
        easing: "swing",
        /**
         * A function to be called for each animated property of each animated element. 
         * This function provides an opportunity to
         *  modify the Tween object to change the value of the property before it is set.
         */
        step: function (value) {
          $(this).text(Math.ceil(value));
        }
      });
  });
};

let a = 0;
$(window).scroll(function () {
  // The .offset() method allows us to retrieve the current position of an element  relative to the document
  let oTop = $(".numbers").offset().top - window.innerHeight;
  if (a == 0 && $(window).scrollTop() >= oTop) {
    a++;
    nCount(".rect > h1");
  }
});



/**
 *
 *  sticky navigation
 *
 */

let navbar = $(".navbar");

$(window).scroll(function () {
  // get the complete hight of window
  let oTop = $(".section-2").offset().top - window.innerHeight;
  if ($(window).scrollTop() > oTop) {
    navbar.addClass("sticky");
  } else {
    navbar.removeClass("sticky");
  }
});

/**
 * Smooth scrolling for navigation links
 */
$(document).ready(function() {
  console.log('Navigation script loaded');
  
  // Handle smooth scrolling for all anchor links in navigation
  $('.navbar-nav a[href^="#"], .navbar-brand[href^="#"]').on('click', function(e) {
    var hash = this.hash;
    console.log('Link clicked:', hash);
    
    if (hash !== "") {
      e.preventDefault();
      
      var target = $(hash);
      console.log('Target found:', target.length, target);
      
      if (target.length) {
        $('html, body').animate({
          scrollTop: target.offset().top
        }, 800, function() {
          console.log('Scrolled to:', hash);
        });
      } else {
        console.log('Target not found for:', hash);
      }
    }
  });
});