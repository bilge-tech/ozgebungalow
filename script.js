// Otomatik slider geçişi (2 saniyede bir)
let autoSlider = setInterval(() => {
    document.querySelectorAll('.oda-slider').forEach(slider => {
        const nextBtn = slider.querySelector('.next-btn');
        moveSlider(nextBtn, 1, true);
    });
}, 2000);

function moveSlider(button, direction, isAuto = false) {
    // Kullanıcı müdahale ederse otomatiği durdur
    if (!isAuto) clearInterval(autoSlider);

    const slider = button.closest('.oda-slider');
    const imgs = slider.querySelectorAll('.slider-images img');
    let index = Array.from(imgs).findIndex(img => img.classList.contains('active'));

    imgs[index].classList.remove('active');
    index = (index + direction + imgs.length) % imgs.length;
    imgs[index].classList.add('active');
}

// Perdeyi açıp kapatan fonksiyon
function toggleOverlay(btn) {
    const card = btn.closest('.oda-kart');
    const overlay = card.querySelector('.oda-bilgi-overlay');
    overlay.classList.toggle('active');
}