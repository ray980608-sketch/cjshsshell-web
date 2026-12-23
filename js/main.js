// 手機版漢堡選單（全站共用）
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        hamburger.classList.toggle('toggle');
    });
}

// 貝殼圖鑑分類篩選（僅 gallery.html 使用）
const filterBtns = document.querySelectorAll('.filter-btn');
const shellCards = document.querySelectorAll('.shell-card');
const emptyMessage = document.querySelector('.shell-empty');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // 1. 切換按鈕樣式
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // 2. 顯示符合分類的標本
        const filterValue = btn.dataset.filter;
        let visibleCount = 0;

        shellCards.forEach(card => {
            const matched = filterValue === 'all' || card.dataset.category === filterValue;
            card.style.display = matched ? 'block' : 'none';
            if (matched) {
                card.style.animation = 'fadeIn 0.5s ease forwards';
                visibleCount++;
            }
        });

        // 3. 該分類還沒有標本時顯示提示
        if (emptyMessage) emptyMessage.hidden = visibleCount > 0;
    });
});
