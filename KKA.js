function tarik() {
    var a = Math.floor(Math.random() * 8) + 1;
    system(a);
}
function system(value) {
    var sound = document.getElementById("sound");
    if (value == 1) {
        sound.src = "KKAs/KKAs1.mp3";
       }
    if (value == 2) {
        sound.src = "KKAs/KKAs2.mp3";
    }
    if (value == 3) {
        sound.src = "KKAs/KKAs3.mp3";
    }
    if (value == 4) {
        sound.src = "KKAs/KKAs4.mp3";
    }
    if (value == 5) {
        sound.src = "KKAs/KKAs5.mp3";
    }
    if (value == 6) {
        sound.src = "KKAs/KKAs5.mp3";
    }
    if (value == 7) {
        sound.src = "KKAs/KKAs7.mp3";
    }
    if (value == 8) {
        sound.src = "KKAs/KKAs5.mp3";
    }
    if (value == 9) {
        sound.src = "KKAs/KKAs10.mp3";
    }
    document.getElementById("sound").load();
}

