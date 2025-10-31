// الوضع الليلي
const themeBtn = document.getElementById("theme");
if(localStorage.getItem('theme') === 'dark'){
  document.body.classList.add('dark');
  themeBtn.textContent = '🌙';
}
themeBtn.addEventListener("click", function(){
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains('dark');
  this.textContent = isDark ? "🌙" : "☀";
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});


function toggleFullScreen(e, btn) {
  e.stopPropagation();
  const videoElement = btn.parentElement.querySelector('iframe, .video-thumbnail');
  
  if (videoElement.classList.contains('video-thumbnail')) {
      videoElement.click(); 
      return;
  }
 
  if (!document.fullscreenElement) {
    videoElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}

function openPage(page) {
  window.location.href = page;
}


document.addEventListener('DOMContentLoaded', () => {
    const thumbnails = document.querySelectorAll('.video-thumbnail');

    thumbnails.forEach(thumbnail => {
        thumbnail.addEventListener('click', () => {
            const url = thumbnail.getAttribute('data-embed-url');
            
            if (!url) return;

            const iframe = document.createElement('iframe');
            iframe.setAttribute('src', `${url}?autoplay=1&mute=1&rel=0`);
            iframe.setAttribute('frameborder', '0');
            iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
            iframe.setAttribute('allowfullscreen', 'true');
            iframe.setAttribute('title', 'YouTube video player');

            const videoCard = thumbnail.closest('.video-card');
            videoCard.insertBefore(iframe, thumbnail.nextSibling);

            videoCard.classList.add('loaded');
            thumbnail.remove();
        });
    });
});