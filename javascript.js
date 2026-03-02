
$(document).ready(function(){


  $.fn.myfunc = function () {

  $(this).click(function () {

    $(this).parent().hide()
    let images = ["images/1.jpg","images/2.jpg","images/8.jpg","images/9.jpg"];
    let index = images.indexOf($(this).attr("src"));


    let section = document.createElement("section");
    $(section).css({
      "width": "1300px",
      "height": "600px" ,
      "justify-content": "center" ,
      "margin" : "auto"
    });


    let img = $("<img>").attr("src", images[index])
    .css({
        "width":"100%",
        "height":"100%"
      });

    $(section).append(img); 

    let next = document.createElement("button")
    let previes = document.createElement("button")
    let exit = document.createElement("button")

    $(next).addClass("next-btn").text("Next");
    $(previes).addClass("previes-btn").text("Previous");
    $(exit).addClass("exit-btn").text("Exit");
    
    let dev = document.createElement("dev")
    $(dev).append(previes , next , exit)
    $(section).append(dev);
    $("body").append(section)

    $(".next-btn").click(function(){
      index = (index + 1) % images.length;

      img.stop(true, true).fadeOut(200, function () {
        img.attr("src", images[index]).fadeIn(200);
      });
        // img.attr("src", images[index]);
      });   
      
    $(".previes-btn").click(function(){
        index = (index - 1 + images.length) % images.length; 

        img.stop(true, true).fadeOut(200, function () {
          img.attr("src", images[index]).fadeIn(200);
        });

      });

    
      $(".exit-btn").click(function(){
        section.remove();       
        $("img").parent().show();
      });
  });
};


$("img").myfunc()

})