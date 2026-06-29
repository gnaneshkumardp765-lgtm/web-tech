window.onload = function(){
    let savedImage = localStorage.getItem("profilePic");

    if(savedImage){
        document.getElementById("profilePic").src = savedImage;
    }
}