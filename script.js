// スクロール時に要素をふわっと出す
window.addEventListener('scroll', () => {
    const fades = document.querySelectorAll('.fade-in');
    fades.forEach(f => {
        const top = f.getBoundingClientRect().top;
        if (top < window.innerHeight * 0.8) {
            f.classList.add('visible');
        }
    });
});

// お気に入りボタンの切り替え
function toggleFav(btn) {
    btn.classList.toggle('active');
    if(btn.classList.contains('active')) {
        console.log("お気に入りに追加されました");
    }
}

// ページ読み込み時にヒーローセクションのアニメーションを開始
window.onload = () => {
    document.querySelectorAll('.hero .fade-in').forEach(el => el.classList.add('visible'));
};