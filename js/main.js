// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
  // 添加滚动动画
  window.addEventListener('scroll', handleScroll);
  
  // 视频播放控制
  setupVideoControls();
});

function handleScroll() {
  const elements = document.querySelectorAll('.fade-up');
  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      el.classList.add('visible');
    }
  });
}

function setupVideoControls() {
  const video = document.querySelector('video');
  if (video) {
    // 自定义视频控制逻辑
    video.addEventListener('play', () => {
      console.log('视频开始播放');
    });
  }
}