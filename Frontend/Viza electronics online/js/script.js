//================DOM  SELECTOR===========

let query = (sel) => document.querySelector(sel);
let queryAll = (sel) => document.querySelectorAll(sel);

//================VARIABLE PART===========

let bannerImg = queryAll('.banner');
let index = 0;
let range = query('#range');
let lines = queryAll('.line');
let seekingBox = query('.seeking');
let articalBody = query('.artical-body');
let bigArtical = queryAll('.artical-big-item');
let arrowBig = queryAll('.arrow_big');
const videoElement = document.querySelector('.iframe');
const conElement = document.querySelector('.controls');
const playPauseButton = document.querySelector('.play');
const stopButton = document.querySelector('.stop');
const shrink = document.querySelector('.shrink');
const screenBtn = document.querySelector('.screenply');
const screenButn = document.querySelector('.screenpause');
const scrnBtn = document.querySelector('#scrnply');
const scrnButn = document.querySelector('#scrnpause');
const progress = document.querySelector('.video-progress');
const progressBar = document.querySelector('.video-progress-filled');
const vidElement = document.querySelector('.vid');
const expand = document.querySelector('.expand');
const slider = document.querySelector('.slider');
const maskElement = document.querySelector('.mask');
const maskImage = document.querySelector('.maskimg');
const maskImageog = document.querySelector('.maskimg0');


//===============INITIAL PROCESS==========

bannerImg.forEach((ele, val) => {
  ele.style.display = index === val ? `block` : `none`;
});

articalBody.addEventListener("mouseenter", () => {
  articalBody.style.border = `1px solid #3399cc`;
  articalBody.style.borderTop = `1px solid #cbcbcb`;
});

articalBody.addEventListener("mouseleave", () => {
  articalBody.style.border = `1px solid #cbcbcb`;
});

bigArtical.forEach((ele) => {
  ele.addEventListener("mouseenter", (e) => {
    e.target.style.border = `1px solid #3399cc`;
  });
  ele.addEventListener("mouseleave", (e) => {
    e.target.style.border = `1px solid #cbcbcb`;
  });
});

//============== BANNER ==================

let activeIndex = 0;
let intervalTimer = 4000;
let blinkInterval;

function blinkFn() {
  bannerImg[activeIndex].classList.remove('blink');
  activeIndex = (activeIndex + 1) % bannerImg.length;
  bannerImg[activeIndex].classList.add('blink');

  bannerImg.forEach((ele, val) => {
    ele.style.display = activeIndex === val ? `block` : `none`;
  });
}

blinkInterval = setInterval(blinkFn, intervalTimer);

query('.hero-img').addEventListener("mouseenter", () => {
  clearInterval(blinkInterval);
});

query('.hero-img').addEventListener("mouseleave", () => {
  blinkInterval = setInterval(blinkFn, intervalTimer);
});


//============== Youtube Player==================

var player;

function onYouTubeIframeAPIReady() {
  'use strict';

  var youTubePlayerVolumeItemId = 'YouTube-player-volume';
  function onReady(event) {
    var player = event.target;
    player.pauseVideo();

    loopTime();

    var savedVolume = localStorage.getItem("vol");
    savedVolume = savedVolume === null ? 100 : Number(savedVolume);
    player.setVolume(savedVolume);

    applyVolume(savedVolume);

    var volumee = player.getVolume();
  }

  function onStateChange(event) {

    if (event.data == YT.PlayerState.ENDED) {
      player.pauseVideo();
      maskImage.style.opacity = "1";
      maskImage.style.transition = "0s";

      maskImageog.style.opacity = "1";
      maskImageog.style.transition = "0s";

      progressBar.style.width = "0%";
      player.seekTo(0);
      playPauseButton.classList.remove('playing');
      document.getElementById("screenply").style.display = "initial";
      document.getElementById("screenpause").style.display = "none";
      document.getElementById("scrnply").style.display = "initial";
      document.getElementById("scrnpause").style.display = "none";
    }


    /*if(progressBar.style.width != "0%"){
    pPlay();
    }*/

  }

  player = new YT.Player('player',
    {
      videoId: '9Nm9tU93BZo',
      height: 174,
      width: 289,
      playerVars: {
        'autohide': 1,
        'cc_load_policy': 0,
        'controls': 0,
        'disablekb': 1,
        'iv_load_policy': 3,
        'modestbranding': 0,
        'rel': 0,
        'showinfo': 0
      },
      events: {
        'onReady': onReady,
        'onStateChange': onStateChange
      }
    });

  player.personalPlayer = {
    'currentTimeSliding': false,
    'errors': []
  };
}


/**
 * :return: true if the player is active, else false
 */
function youTubePlayerActive() {
  'use strict';

  return player && player.hasOwnProperty('getPlayerState');
}


/**
 * Seek the video to the currentTime.
 * (And mark that the HTML slider *don't* move.)
 *
 * :param currentTime: 0 <= number <= 100
 */
function youTubePlayerCurrentTimeChange(currentTime) {
  'use strict';
  player.personalPlayer.currentTimeSliding = false;
  player.seekTo(currentTime * player.getDuration() / 100, true);

}


/**
 * Mark that the HTML slider move.
 */
function youTubePlayerCurrentTimeSlide() {
  'use strict';
  player.personalPlayer.currentTimeSliding = true;
}


/**
 * Display
 *  current time and duration of the video,
 *   and set progress bar percentage.
 */
function youTubePlayerDisplayInfos() {
  'use strict';

  if (youTubePlayerActive()) {

    var current = player.getCurrentTime();
    var duration = player.getDuration();
    var currentPercent = (current && duration
      ? current * 100 / duration
      : 0);

    if (!current) {
      current = 0;
    }
    if (!duration) {
      duration = 0;
    }

    let currentMinutes = Math.floor(current / 60);
    let currentSeconds = Math.floor(current - currentMinutes * 60);
    let durationMinutes = Math.floor(duration / 60);
    let durationSeconds = Math.floor(duration - durationMinutes * 60);

    document.getElementById('currentTimeElement').innerHTML = `${currentMinutes < 10 ? '0' + currentMinutes : currentMinutes}:${currentSeconds < 10 ? '0' + currentSeconds : currentSeconds}`;

    document.getElementById('durationTimeElement').innerHTML = `${durationMinutes < 10 ? '0' + durationMinutes : durationMinutes}:${durationSeconds < 10 ? '0' + durationSeconds : durationSeconds}`;

  }
}



function applyVolume(volume) {
  player.setVolume(volume);
  localStorage.setItem("vol", volume);  // Changed from sessionStorage to localStorage

  const volumeLevels = [0, 20, 40, 60, 80, 100];
  const activeBars = volumeLevels.indexOf(Number(volume)) + 1;

  for (let i = 1; i <= 6; i++) {
    const bar = document.getElementById(`bar${i}`);
    if (volume === 0) {
      bar.style.backgroundColor = "#333";
    } else {
      bar.style.backgroundColor = i <= activeBars ? "#fff" : "#333";
    }
  }
}



// Handle click on each bar
document.querySelectorAll('.line').forEach(line => {
  line.addEventListener('click', function () {
    const volume = parseInt(this.dataset.volume);
    applyVolume(volume);
  });
});





/**
 * Main
 */
(function () {
  'use strict';

  function init() {
    // Load YouTube library
    var tag = document.createElement('script');

    tag.src = 'https://www.youtube.com/iframe_api';

    var first_script_tag = document.getElementsByTagName('script')[0];

    first_script_tag.parentNode.insertBefore(tag, first_script_tag);


    // Set timer to display infos
    setInterval(youTubePlayerDisplayInfos, 1000);
  }


  if (window.addEventListener) {
    window.addEventListener('load', init);
  } else if (window.attachEvent) {
    window.attachEvent('onload', init);
  }
}());




document.getElementById("expand").style.display = "initial";
document.getElementById("shrink").style.display = "none";
document.getElementById("screenply").style.display = "initial";
document.getElementById("screenpause").style.display = "none";
document.getElementById("scrnply").style.display = "initial";
document.getElementById("scrnpause").style.display = "none";

document.getElementById("screenply").style.visibility = "hidden";
document.getElementById("screenpause").style.visibility = "hidden";
document.getElementById("scrnply").style.visibility = "visible";
document.getElementById("scrnpause").style.visibility = "visible";


let timer = 0;
var yOffset;
let timeout = 0;
maskImage.style.visibility = "hidden";



const currentTime = () => {
  let currentMinutes = Math.floor(player.getCurrentTime() / 60);
  let currentSeconds = Math.floor(player.getCurrentTime() - currentMinutes * 60);
  let durationMinutes = Math.floor(player.getDuration() / 60);
  let durationSeconds = Math.floor(player.getDuration() - durationMinutes * 60);
}

function loopTime() {
  currentTime();
  const percentage = (player.getCurrentTime() / player.getDuration()) * 100;
  progressBar.style.width = percentage + "%";
  if (
    player.getCurrentTime() != player.getDuration() ||
    player.getCurrentTime() != 2
  ) {
    setTimeout(loopTime, 1000);
  }
}

progress.addEventListener("click", (e) => {
  loopTime();
  const progressTime = (e.offsetX / progress.offsetWidth) * player.getDuration();
  player.seekTo(progressTime, true);

  player.playVideo();
  playPauseButton.classList.add('playing');
  maskImage.style.opacity = "0";
  maskImage.style.transition = "linear 0.5s";

  maskImageog.style.opacity = "0";
  maskImageog.style.transition = "linear 0.5s";

  document.getElementById("screenply").style.display = "none";
  document.getElementById("screenpause").style.display = "initial";

  document.getElementById("scrnply").style.display = "none";
  document.getElementById("scrnpause").style.display = "initial";

});


scrnBtn.style.opacity = 1;

function pPlay(){
maskElement.addEventListener('mousemove', () => {
  clearTimeout(timeout);
  scrnBtn.style.opacity = 1;
  maskElement.style.cursor="default"
scrnBtn.style.transition = "0.3s";
  timeout = setTimeout(function () {
scrnBtn.style.opacity = 0;
scrnBtn.style.transition = "0.3s";
if (!playPauseButton.classList.contains('playing')) {
  maskElement.style.cursor="none"
}
  }, 2500);
});

maskElement.addEventListener('mousemove', () => {
  clearTimeout(timeout);
  scrnBtn.style.opacity = 1;
scrnBtn.style.cursor = "pointer";
maskElement.style.cursor="default"
scrnBtn.style.transition = "0.3s";
  timeout = setTimeout(function () {
    scrnBtn.style.opacity = 0;
scrnBtn.style.cursor = "none";
if (!playPauseButton.classList.contains('playing')) {
  maskElement.style.cursor="none"
}
scrnBtn.style.transition = "0.3s";
  }, 2500);
});


scrnBtn.addEventListener('mouseover', () => {
  clearTimeout(timeout);
  scrnBtn.style.opacity = 1;
scrnBtn.style.cursor = "pointer";
scrnBtn.style.transition = "0.3s";
  timeout = setTimeout(function () {
    scrnBtn.style.opacity = 0;
if (!playPauseButton.classList.contains('playing')) {
  maskElement.style.cursor="none"
}
scrnBtn.style.transition = "0.3s";
  }, 2500);
});
}

maskElement.addEventListener('mousemove', () => {
  clearTimeout(timeout);
  scrnButn.style.opacity = 1;
  maskElement.style.cursor="default"
scrnButn.style.transition = "0.3s";
  timeout = setTimeout(function () {
scrnButn.style.opacity = 0;
if (!playPauseButton.classList.contains('playing')) {
  maskElement.style.cursor="none"
}
maskElement.style.cursor="none"
scrnButn.style.transition = "0.3s";
  }, 2500);
});

scrnButn.addEventListener('mousemove', () => {
  clearTimeout(timeout);
  scrnButn.style.opacity = 1;
scrnButn.style.cursor = "pointer";
scrnButn.style.transition = "0.3s";
  timeout = setTimeout(function () {
    scrnButn.style.opacity = 0;
scrnButn.style.cursor = "none";
scrnButn.style.transition = "0.3s";
  }, 2500);
});

scrnButn.addEventListener('mouseover', () => {
  clearTimeout(timeout);
  scrnButn.style.opacity = 1;
scrnButn.style.cursor = "pointer";
scrnButn.style.transition = "0.3s";
  timeout = setTimeout(function () {
    scrnButn.style.opacity = 0;
scrnButn.style.cursor = "none";
scrnButn.style.transition = "0.3s";
  }, 2500);
});



//Full Screen
expand.addEventListener('click', () => {
  if (document.fullscreenElement == null) {
    vidElement.requestFullscreen();
    loopTime();
    document.getElementById("expand").style.display = "none";
    setTimeout(()=>{document.getElementById("shrink").style.display = "initial";},200)

    let urtimer = 0;
    urtimer = setTimeout(function () {
      maskImageog.style.visibility = "hidden";
    }, 150);

    let totimer = 0;
    totimer = setTimeout(function () {
      maskImage.style.visibility = "visible";
    }, 200);

    let mytimer = 0;
    mytimer = setTimeout(function () {
      document.getElementById("screenply").style.visibility = "visible";
      document.getElementById("screenpause").style.visibility = "visible";
    }, 300);
    document.getElementById("scrnply").style.visibility = "hidden";
    document.getElementById("scrnpause").style.visibility = "hidden";


    yOffset = pageYOffset;
  } else {
    document.exitFullscreen()
  }
});

//Exit fullscreen
shrink.addEventListener('click', () => {
  document.exitFullscreen()
  setTimeout(()=>{document.getElementById("expand").style.display = "initial";},200)
  document.getElementById("shrink").style.display = "none";

  document.getElementById("screenply").style.visibility = "hidden";
  document.getElementById("screenpause").style.visibility = "hidden";
  screenBtn.style.transition = "0s";
  screenButn.style.transition = "0s";

  let urtimer = 0;
  urtimer = setTimeout(function () {
    maskImageog.style.visibility = "visible";
  }, 200);

  let totimer = 0;
  totimer = setTimeout(function () {
    maskImage.style.visibility = "hidden";
  }, 200);

  let mytimer = 0;
  mytimer = setTimeout(function () {
    document.getElementById("scrnply").style.visibility = "visible";
    document.getElementById("scrnpause").style.visibility = "visible";
  }, 300);
});

//Functions to fire on Fullscreen exit
if (document.addEventListener) {
  document.addEventListener('fullscreenchange', exitHandler, false);
  document.addEventListener('mozfullscreenchange', exitHandler, false);
  document.addEventListener('MSFullscreenChange', exitHandler, false);
  document.addEventListener('webkitfullscreenchange', exitHandler, false);
}
function exitHandler() {
  if (!document.webkitIsFullScreen && !document.mozFullScreen && !document.msFullscreenElement) {
    document.getElementById("expand").style.display = "initial";
    document.getElementById("shrink").style.display = "none";
    window.scrollTo(0, yOffset);
    screenBtn.style.opacity = 1;
    screenButn.style.opacity = 1;
    conElement.style.opacity = 1;
    conElement.style.transition = "0s";
    screenBtn.style.transition = "0s";
    screenButn.style.transition = "0s";
    expand.style.opacity = 1;
    shrink.style.opacity = 1;
    maskImageog.style.visibility = "visible";
    maskImage.style.visibility = "hidden";

    document.getElementById("screenply").style.visibility = "hidden";
    document.getElementById("screenpause").style.visibility = "hidden";
    document.getElementById("scrnply").style.visibility = "visible";
    document.getElementById("scrnpause").style.visibility = "visible";

  }
}

//PLay and Pause button
playPauseButton.addEventListener('click', () => {
  loopTime();
  playPauseButton.classList.toggle('playing');
  if (playPauseButton.classList.contains('playing')) {
    player.playVideo();
    maskImage.style.opacity = "0";
    maskImage.style.transition = "linear 0.5s";

    maskImageog.style.opacity = "0";
    maskImageog.style.transition = "linear 0.5s";

    document.getElementById("screenply").style.display = "none";
    document.getElementById("screenpause").style.display = "initial";

    document.getElementById("scrnply").style.display = "none";
    document.getElementById("scrnpause").style.display = "initial";
  }
  else {
    player.pauseVideo();
    document.getElementById("screenply").style.display = "initial";
    document.getElementById("screenpause").style.display = "none";

    document.getElementById("scrnply").style.display = "initial";
    document.getElementById("scrnpause").style.display = "none";
  }
});

//Stop button
stopButton.addEventListener('click', () => {
  playPauseButton.classList.remove('playing');
  player.pauseVideo();
  maskImage.style.opacity = "1";
  maskImage.style.transition = "0s";

  maskImageog.style.opacity = "1";
  maskImageog.style.transition = "0s";

  progressBar.style.width = "0%";
  player.seekTo(0);
  document.getElementById("screenply").style.display = "initial";
  document.getElementById("screenpause").style.display = "none";

  document.getElementById("scrnply").style.display = "initial";
  document.getElementById("scrnpause").style.display = "none";
});

function vidplay() {
  document.getElementById("scrnply").style.display = "none";
  document.getElementById("scrnpause").style.display = "initial";

  document.getElementById("screenply").style.display = "none";
  document.getElementById("screenpause").style.display = "initial";
  playPauseButton.classList.toggle('playing');
  if (playPauseButton.classList.contains('playing')) {
    player.playVideo();
    maskImage.style.opacity = "0";
    maskImage.style.transition = "linear 0.5s";

    maskImageog.style.opacity = "0";
    maskImageog.style.transition = "linear 0.5s";
  }
  else {
    player.pauseVideo();
  }
}

function vidpause() {
  document.getElementById("scrnply").style.display = "initial";
  document.getElementById("scrnpause").style.display = "none";

  document.getElementById("screenply").style.display = "initial";
  document.getElementById("screenpause").style.display = "none";
  playPauseButton.classList.toggle('playing');
  if (playPauseButton.classList.contains('playing')) {
    player.playVideo();
  }
  else {
    player.pauseVideo();
  }
}

//Play and Pause on Screen
maskElement.addEventListener('click', () => {
  playPauseButton.classList.toggle('playing');
  if (playPauseButton.classList.contains('playing')) {
    player.playVideo();
    maskImage.style.opacity = "0";
    maskImage.style.transition = "linear 0.5s";

    maskImageog.style.opacity = "0";
    maskImageog.style.transition = "linear 0.5s";

    document.getElementById("screenply").style.display = "none";
    document.getElementById("screenpause").style.display = "initial";

    document.getElementById("scrnply").style.display = "none";
    document.getElementById("scrnpause").style.display = "initial";
  }
  else {
    player.pauseVideo();
    document.getElementById("screenply").style.display = "initial";
    document.getElementById("screenpause").style.display = "none";

    document.getElementById("scrnply").style.display = "initial";
    document.getElementById("scrnpause").style.display = "none";
  }
});



document.addEventListener("fullscreenchange", function (event) {
  displayButton();
  displayControls();
  displayPly();
  displayPause();
  disPly();
  disPause();
  dPly();
  dPause();
  displayShrink();
  disShri();
  dSh();
});


function displayButton() {
  if (document.fullscreenElement) {
    maskElement.addEventListener("mousemove", function () {
      conElement.style.opacity = "1";
      conElement.style.transition = "0.3s";

      clearTimeout(timer);
      timer = setTimeout(mouseStopped, 2500);
    });

    maskElement.addEventListener("mousemove", e => {
      const timer = maskElement.getAttribute("timer");
      if (timer) {
        clearTimeout(timer);
        maskElement.setAttribute("timer", "");
      }
      const t = setTimeout(() => {
        maskElement.setAttribute("timer", "");
        maskElement.classList.add("cursor");
      }, 2530);
      maskElement.setAttribute("timer", t);
      maskElement.classList.remove("cursor");
    });
  }
}

function mouseStopped() {
  if (document.fullscreenElement) {
    conElement.style.opacity = "0";
    conElement.style.transition = "0.3s";
  }
  else if (document.exitFullscreen) {
    conElement.style.opacity = "1";
    conElement.style.transition = "0s";
  }
}


function displayControls() {
  if (document.fullscreenElement) {
    conElement.addEventListener('mouseover', function () {
      conElement.style.opacity = "1";
      clearTimeout(timer);
      timeout = setTimeout(dCon, 2500);
    });
  }
}

function dCon() {
  if (document.fullscreenElement) {
    conElement.style.opacity = "1";
    conElement.style.transition = "0.3s";
  }
  else if (document.exitFullscreen) {
    conElement.style.opacity = "1";
    conElement.style.transition = "0s";
  }
}

function displayPly() {
  if (document.fullscreenElement) {
    let timeout = 0;
    maskElement.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      screenBtn.style.opacity = 1;
      screenBtn.style.transition = "0.3s";
      timeout = setTimeout(function () {
        screenBtn.style.opacity = 0;
        screenBtn.style.transition = "0.3s";

      }, 2500);
    });
  }
}

function disPly() {
  if (document.fullscreenElement) {
    let timeout = 0;
    screenBtn.addEventListener('mouseover', () => {
      clearTimeout(timeout);
      screenBtn.style.opacity = 1;
      screenBtn.style.cursor = "pointer";
      screenBtn.style.transition = "0.3s";
      timeout = setTimeout(function () {
        screenBtn.style.opacity = 0;
        screenBtn.style.cursor = "none";
        screenBtn.style.transition = "0.3s";

      }, 2500);
    });
  }
}

function dPly() {
  if (document.fullscreenElement) {
    let timeout = 0;
    screenBtn.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      screenBtn.style.opacity = 1;
      screenBtn.style.cursor = "pointer";
      screenBtn.style.transition = "0.3s";

      timeout = setTimeout(function () {
        screenBtn.style.opacity = 0;
        screenBtn.style.cursor = "none";
        screenBtn.style.transition = "0.3s";

      }, 2500);
    });
  }
}

function displayPause() {
  if (document.fullscreenElement) {
    let timeout = 0;
    maskElement.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      screenButn.style.opacity = 1;
      screenButn.style.transition = "0.3s";
      timeout = setTimeout(function () {
        screenButn.style.opacity = 0;
        screenButn.style.transition = "0.3s";

      }, 2500);
    });
  }
}

function disPause() {
  if (document.fullscreenElement) {
    let timeout = 0;
    screenButn.addEventListener('mouseover', () => {
      clearTimeout(timeout);
      screenButn.style.opacity = 1;
      screenButn.style.cursor = "pointer";
      screenButn.style.transition = "0.3s";

      timeout = setTimeout(function () {
        screenButn.style.opacity = 0;
        screenButn.style.cursor = "none";
        screenButn.style.transition = "0.3s";

      }, 2500);
    });
  }
}

function dPause() {
  if (document.fullscreenElement) {
    let timeout = 0;
    screenButn.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      screenButn.style.opacity = 1;
      screenButn.style.cursor = "pointer";
      screenButn.style.transition = "0.3s";

      timeout = setTimeout(function () {
        screenButn.style.opacity = 0;
        screenButn.style.cursor = "none";
        screenButn.style.transition = "0.3s";

      }, 2500);
    });
  }
}

/*--------------------------------------------------------------*/

function displayExpand() {
  if (document.fullscreenElement) {
    let timeout = 0;
    maskElement.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      expand.style.opacity = 1;
      expand.style.transition = "0.3s";
      timeout = setTimeout(function () {
        expand.style.opacity = 0;
        expand.style.transition = "0.3s";
      }, 2500);
    });
  }
}

function disExp() {
  if (document.fullscreenElement) {
    let timeout = 0;
    expand.addEventListener('mouseover', () => {
      clearTimeout(timeout);
      expand.style.opacity = 1;
      expand.style.cursor = "pointer";
      expand.style.transition = "0.3s";
      timeout = setTimeout(function () {
        expand.style.opacity = 0;
        expand.style.cursor = "none";
        expand.style.transition = "0.3s";

      }, 2500);
    });
  }
}

function dEx() {
  if (document.fullscreenElement) {
    let timeout = 0;
    expand.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      expand.style.opacity = 1;
      expand.style.cursor = "pointer";
      expand.style.transition = "0.3s";

      timeout = setTimeout(function () {
        screenBtn.style.opacity = 0;
        expand.style.cursor = "none";
        expand.style.transition = "0.3s";

      }, 2500);
    });
  }
}

function displayShrink() {
  if (document.fullscreenElement) {
    let timeout = 0;
    maskElement.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      shrink.style.opacity = 1;
      shrink.style.transition = "0.3s";
      // timeout = setTimeout(function () {
      //   shrink.style.opacity = 0;
      //   shrink.style.transition = "0.3s";

      // }, 2500);
    });
  }
}

function disShri() {
  if (document.fullscreenElement) {
    let timeout = 0;
    shrink.addEventListener('mouseover', () => {
      clearTimeout(timeout);
      shrink.style.opacity = 1;
      shrink.style.cursor = "pointer";
      shrink.style.transition = "0.3s";

      //timeout = setTimeout(function () {
      //   shrink.style.opacity = 0;
      //   shrink.style.cursor = "none";
      //   shrink.style.transition = "0.3s";

      // }, 2500);
    });
  }
}

function dSh() {
  if (document.fullscreenElement) {
    let timeout = 0;
    shrink.addEventListener('mousemove', () => {
      clearTimeout(timeout);
      shrink.style.opacity = 1;
      shrink.style.cursor = "pointer";
      shrink.style.transition = "0.3s";

  	timeout = setTimeout(function () {
       screenButn.style.opacity = 0;
      //   shrink.style.cursor = "none";
      //   shrink.style.transition = "0.3s";

     }, 2500);
    });
  }
}
