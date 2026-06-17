const selectField = document.getElementById('selectField');
const selectText = document.getElementById('selectText');
const options = document.querySelectorAll('.options');
const list = document.getElementById('list');
const arrowIcon = document.getElementById('arrowIcon');
const buttons = document.querySelectorAll('.play');
let currentSong = new Audio();
let currentButton = null;
const songs = document.querySelectorAll(".song");

options.forEach(option => {
    option.addEventListener('click', () => {
        const filter = option.dataset.filter;
        selectText.innerText = option.innerText;
        songs.forEach(song => {
            song.style.display = "none";
        });
        songs.forEach(song => {
            if(song.dataset.group === filter){
                song.style.display = "flex";
            }
        });
    });
});


buttons.forEach(button =>{
    button.addEventListener('click', () => {
        const songUrl = button.dataset.song;
        const icon = button.querySelector('i');
        if(currentButton === button && !currentSong.paused){
            currentSong.pause();
            icon.classList.remove('fa-circle-pause');
            icon.classList.add('fa-circle-play');
            return;
        }
        buttons.forEach(btn =>{
            const i = btn.querySelector('i');
            i.classList.remove('fa-circle-pause');
            i.classList.add('fa-circle-play');
        });
        currentSong.pause();
        currentSong.src =songUrl;
        currentSong.play();
        icon.classList.remove('fa-circle-play');
        icon.classList.add('fa-circle-pause');
        currentButton = button;
    });
});
currentSong.addEventListener('ended', () => {
    if(currentButton){
        const icon = currentButton.querySelector('i');
        icon.classList.remove('fa-circle-pause');
        icon.classList.add('fa-circle-play');
    }
});

selectField.addEventListener('click', () => {
    list.classList.toggle('hide');
    arrowIcon.classList.toggle('rotate');
});

options.forEach(option => {
    option.addEventListener('click', function () {
        selectText.innerHTML = this.textContent.trim();
        list.classList.add('hide');
        arrowIcon.classList.remove('rotate');
    });
});