$('.mobile-hide').hide();

$('.courses-hide').hide();

$('.menu-dropdown').hide();

$('.courses-show').click(function(){
  $('.menu-dropdown').slideDown();
    $('.courses-show').hide();
    $('.courses-hide').show();
});

$('.courses-hide').click(function(){
  $('.menu-dropdown').slideUp();
    $('.courses-show').show();
    $('.courses-hide').hide();
});

$('.mobile-menu').hide();

$('.mobile-show').click(function(){
  $('.mobile-menu').slideDown();
  $('.mobile-show').hide();
  $('.mobile-hide').show();
});

$('.mobile-hide').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
});

$('.click-menu').click(function(){
  $('.mobile-menu').slideUp();
  $('.mobile-show').show();
  $('.mobile-hide').hide();
})