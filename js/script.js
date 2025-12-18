$(function(){  // function=pubilc class
    //切換漢堡按鈕
    $('.hamburger').click(function(){
      // 切換 三 & X，toggleClass:加入或刪除class
      $(this).toggleClass('is-active');
      // 切換 顯示/隱藏 menu
      $('.navigation').toggleClass('show');
    });

    //滑動至指定位置
    $('#navbar .menu a, footer a').click(function(){
        let btn = $(this).attr('href');      //取得屬性的href值
        let pos = $(btn).offset();           //抓相對座標
        $("html,body").animate({scrollTop:pos.top},1000);
    });

    //滑至置頂
    $("#gotop").click(function(){
        $("html,body").animate({scrollTop:0},400);
    });

    //top按鈕顯示和隱藏

    $(window).scroll(function(){
        if($(this).scrollTop()>200){  //距離頂部200
            $("#gotop").stop().fadeIn("fast");
        }
        else{
            $("#gotop").stop().fadeOut("fast");
        }
    });

    //移除背景影片
    if($(window).width() < 1025 ){
      $('.video-flower').remove();
    }
});

///// Section-1 CSS-Slider /////    
  // Auto Switching Images for CSS-Slider
  function bannerSwitcher() {
    next = $('.sec-1-input').filter(':checked').next('.sec-1-input');
    if (next.length) next.prop('checked', true);
    else $('.sec-1-input').first().prop('checked', true);
  }

  var bannerTimer = setInterval(bannerSwitcher, 5000);

  $('nav .controls label').click(function() {
    clearInterval(bannerTimer);
    bannerTimer = setInterval(bannerSwitcher, 5000)
  });

//  JQuery Smoove
$('.smoove').smoove();