function f0() {

    function box11() {
        let box1 = document.querySelector('.box1');
        box1.style.filter = "grayscale(0%) brightness(100%)";
    }

    function box12() {
        let box1 = document.querySelector('.box1');
        box1.style.filter = "grayscale(1%) brightness(50%)";
    }

    setTimeout(box12, 2000);   // через 1 сек — серое
    setTimeout(box11, 4000);   // через 6 сек — яркое
    

        function box22() {
        let box2 = document.querySelector('.box2');
        box2.style.filter = "grayscale(0%) brightness(100%)";
    }

    function box21() {
        let box2 = document.querySelector('.box2');
        box2.style.filter = "grayscale(1%) brightness(50%)";
    }

    setTimeout(box22, 2000);   // через 1 сек — серое
    setTimeout(box21, 4000);   // через 6 сек — яркое
}
setInterval(f0, 5000);
f0();

