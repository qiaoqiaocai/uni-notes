const darkMode = document.getElementById("dark-mode-toggle");

document.addEventListener ("DOMContentLoaded", () => {
    if (localStorage.getItem("darkMode") == "true")
        darkMode.checked = true;
});

darkMode.addEventListener ("click", () => {
    localStorage.setItem("darkMode", darkMode.checked);
});

// Source - https://stackoverflow.com/q/59945600
// Posted by Precious Jw, modified by community. See post 'Timeline' for change history
// Retrieved 2026-11-30, License - CC BY-SA 4.0

var scrollTop = document.getElementById("scroll-top");

window.onscroll = function(){
    scrollfunction()
};

function scrollfunction(){

    if( document.body.scrollTop > 20 || document.documentElement.scrollTop > 20){
        scrollTop.style.display = "block";
    } else {
        scrollTop.style.display = "none";
    }
}

scrollTop.addEventListener("click", function(){
    window.scrollTo({
        left: 0,
        top: 0,
        behavior: "smooth"
    })
})
