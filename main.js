console.log("Olá Agadê!");

// jquery
$(document).ready(function(){

    // campos do formulário
    $("input, textarea").focus(function(){
        $(this).css("border-color", "#000");
    });

    $("input, textarea").blur(function(){
        $(this).css("border-color", "#ccc");
    });

});
