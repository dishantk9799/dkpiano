// Select all the keys
let A = document.getElementById('keyA');
let B = document.getElementById('keyB');
let C = document.getElementById('keyC');
let D = document.getElementById('keyD');
let E = document.getElementById('keyE');
let F = document.getElementById('keyF');
let G = document.getElementById('keyG');
let gS = document.getElementById('keyG-S');
let aS = document.getElementById('keyA-S');
let cS = document.getElementById('keyC-S');
let dS = document.getElementById('keyD-S');

// Audio
let audio = new Audio();

// Click to play piano
(function click() {
    A.addEventListener('click', function () {
        audio.src = './music/a.mp3';
        audio.play();
    });
    B.addEventListener('click', function () {
        audio.src = './music/b.mp3';
        audio.play();
    });
    C.addEventListener('click', function () {
        audio.src = './music/c.mp3';
        audio.play();
    });
    D.addEventListener('click', function () {
        audio.src = './music/d.mp3';
        audio.play();
    });
    E.addEventListener('click', function () {
        audio.src = './music/e.mp3';
        audio.play();
    });
    F.addEventListener('click', function () {
        audio.src = './music/f.mp3';
        audio.play();
    });
    G.addEventListener('click', function () {
        audio.src = './music/g.mp3';
        audio.play();
    });
    gS.addEventListener('click', function () {
        audio.src = './music/gS.mp3';
        audio.play();
    });
    aS.addEventListener('click', function () {
        audio.src = './music/aS.mp3';
        audio.play();
    });
    cS.addEventListener('click', function () {
        audio.src = './music/cS.mp3';
        audio.play();
    });
    dS.addEventListener('click', function () {
        audio.src = './music/dS.mp3';
        audio.play();
    });
})();

// Key press to play piano
(function keyPress() {
    // Key press effect
    function pressEffect(keyElement) {
        keyElement.classList.add("active");
        setTimeout(() => {
            keyElement.classList.remove("active");
        }, 100);
    }
    document.addEventListener('keydown', function (event) {

        // G
        if (event.key === 'x') {
            audio.src = './music/g.mp3';
            audio.play();
            pressEffect(G);
        }
        // G#
        else if (event.key === 'd') {
            audio.src = './music/gS.mp3';
            audio.play();
            pressEffect(gS);
        }
        // A
        else if (event.key === 'c') {
            audio.src = './music/a.mp3';
            audio.play();
            pressEffect(A);
        }
        // A#
        else if (event.key === 'f') {
            audio.src = './music/aS.mp3';
            audio.play();
            pressEffect(aS);
        }
        // B
        else if (event.key === 'v') {
            audio.src = './music/b.mp3';
            audio.play();
            pressEffect(B);
        }
        // C
        else if (event.key === 'b') {
            audio.src = './music/c.mp3';
            audio.play();
            pressEffect(C);
        }
        // C#
        else if (event.key === 'g') {
            audio.src = './music/cS.mp3';
            audio.play();
            pressEffect(cS);
        }
        // D
        else if (event.key === 'n') {
            audio.src = './music/d.mp3';
            audio.play();
            pressEffect(D);
        }
        // D#
        else if (event.key === 'j') {
            audio.src = './music/dS.mp3';
            audio.play();
            pressEffect(dS);
        }
        // E
        else if (event.key === 'm') {
            audio.src = './music/e.mp3';
            audio.play();
            pressEffect(E);
        }
        // F
        else if (event.key === ',') {
            audio.src = './music/f.mp3';
            audio.play();
            pressEffect(F);
        }

    })
})();