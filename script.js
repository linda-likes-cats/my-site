// Cat Easter Egg: Play a meow sound on click
const eggs = document.querySelectorAll('.cat-egg');

eggs.forEach(egg => {
  egg.addEventListener('click', () => {
    const audio = new Audio('https://cdn.pixabay.com/audio/2022/07/26/audio_124b7b2e7b.mp3');
    audio.play();
  });
});
