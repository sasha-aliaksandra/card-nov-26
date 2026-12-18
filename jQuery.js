$(document).ready(function(){
    const $title = $("#main-title");
    console.log($title);
    const $text = $(".text");
    const $h5tage = $("h5");
    console.log($text);
    console.log($h5tage);


    const $btn = $("#firstBtn");
    const $aside = $("#firstAside");

    $btn.on("click", () => {
        $aside.toggle()
    //.toggle is doing:
        // if ($aside.is(':visible')){
        //     $aside.hide();
        // } else {($aside.show())
    })
    const $laughh2 = $("#laughing");
    const $hahatext = $(".haha");

    $laughh2.on("click", function(){
        $hahatext.slideToggle(1000) //slow, fast or ms

    })
    //{}
    //$text.css("background-color", "pink")
    //$text.css({backgroundColor: "pink"});
    //$text.css({"background-color": "pink", color: "white"});

$title 
.on("mouseenter", function(){
    $title.css({
        color:"teal",
        "font-weight": "lighter",
    });
})
.on("mouseleave", function(){
    $title.css({
        color: "black",
        "font-weight": "bolder"
    })
})

//way 2: hover
//.hover(enterFunction, leaveFunction)
$h5tage.hover(
    function(){
    $h5tage.css({
        color: "orange",
        "font-weight": "bolder" 
});
    },
    function(){
        $h5tage.css({
            color: "black",
            "font-style": "normal"
        })
    }
);

$laughh2.on("click", function(){
    $(this).toggleClass("greenandred");
    //toggle = addClass() + removeClass()
})

//jQuery: toggle = addClass() + removeClass()
//DOM: document.getElementById("id").remove("class")


//jQuery doesn't have addId, we use attr() for the rest of the attributes
//let currentId = $aside.attr("id");
//console.log(currentId);

//use 'set' to update the id
//$aside.attr("id", "new-id-that-you-want-to-add")
// let newId = $aside.attr("id");
// console.log(newId)

// siblings(), shildren(), find(), closest()

// siblings() - same parent, excludes self
$("h1").siblings("p").css("color", "red");

//children() - direct children only 1 level down
$(".parentSection").children().css("background-color", "pink");

//parent( vs closest - climbing up a tree
// $aside.parent("div").css("border", "5px solid green");
// $aside.closest("div").css("border", "5 px solid blue");

//find()  - searches  all nested levels down and return all matches
    $(".parentSection").find(".details").css("color", "green")

    //event.currentTarget - 
    $("item").on("click", (event)=>{
        $(event.currentTarget).css("color", "blue");
        console.log("current target is: ", event.currentTarget)

    })

})