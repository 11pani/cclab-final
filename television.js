// Channel buttons replace the YouTube embed; playback starts only on user action.
const channels = [...document.querySelectorAll('[data-video]')];
let currentChannel = 0;
function tune(index) {
  currentChannel = index;
  const button = channels[index];
  const number = String(index + 1).padStart(2, '0');
  const player = document.querySelector('#video-player');
  player.src = `https://www.youtube-nocookie.com/embed/${button.dataset.video}?rel=0&playsinline=1`;
  player.title = button.dataset.title + ' — YouTube video';
  document.querySelector('#now-playing').textContent = number + ' / ' + button.dataset.title;
  document.querySelector('#watch-youtube').href = 'https://www.youtube.com/watch?v=' + button.dataset.video;
  channels.forEach((item, i) => item.setAttribute('aria-pressed', String(i === index)));
}
channels.forEach((button, index) => button.addEventListener('click', () => tune(index)));
document.querySelector('#next-channel').addEventListener('click', () => tune((currentChannel + 1) % channels.length));
