// change navbar  bg-color
// button up
// scroll smothing
// option box
//change website color p
// change home section img
// loading screen

$(window).scroll(function(){
  let top=$(window).scrollTop()
 let homeHeight=$('#home').height()
 if(top>homeHeight){
  $('.navbar').addClass('nav-active')
  $('#btn-up').show(1000)

 }else{
  $('navbar').removeClass('nav-active')
   $('#btn-up').hide(1000)

 }
})


$('#btn-up').click(function(){
 $('html,body').animate({
  scrollTop:0
 },4000)
})

$('.nav-link').click(function(e){
  sectionId=$(this).attr('href')
  sectionHeight=$(sectionId).offset().top
  $('html,body').animate({
    scrollTop:sectionHeight
  },4000)

})

$('.options i').click(function(){
 let sideWidth=$('.optionsSide').outerWidth()
  let optionsLeft=$('.options').offset().left;
  if(optionsLeft===0){
    $('.options').css({left:`-${sideWidth}px`,transition:'1s left'})
  }else{
    $('.options').css({left:'0px',transition:'left  1s'})
  }

})
$('.options ul li').click(function(e){
  clickColor=$(this).css('backgroundColor')
  $('p').css("color",clickColor)
})

$('.optionsSide img').click(function(){
 let clickImg=$(this).attr('src')
  $('.home').css('backgroundImage',`url(${clickImg})`)
})

$(document).ready(function(){
  $('#loading').slideUp(2000,function(){
    $('body').css({overflow:'visible'})
  })
})