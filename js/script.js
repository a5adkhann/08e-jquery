// console.log($);
// $(document).ready(function(){
    // $("#btn").click(function(){
    //     // alert("Button Clicked");
    //     // $("#myPara").text("Batch 08E");
    //     // $("#myPara").hide();
    //     $("#myPara").toggle(5000);
    // });
    // $("#myPara").css("background-color", "red");
    // $("#btn").mouseover(function(){
    //     alert("Button is Hovered");
    // });

    // $("#btn").mouseout(function(){
    //     alert("Button is Hovered Out");
    // });
// });
// console.log($);




$(document).ready(function(){
    $.getJSON("../users.json", function(data){
        let user = "";
        
        $.each(data, function(key, value){
            user += `
                <p>${value.username}</p>
                <p>${value.email_address}</p>
            `
        });

        $("#myJSONData").html(user);
    })
})
