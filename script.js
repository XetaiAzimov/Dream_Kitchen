// Səhifə tam yüklənəndən sonra bütün funksiyaları işə sal
document.addEventListener('DOMContentLoaded', function () {

    // 1. SWIPER SLAYDER AKTİVLƏŞDİRİLMƏSİ
    // Bu hissə şəkillərin böyüyüb-kiçilməsini və hərəkətini təmin edir
    var swiper = new Swiper(".mySwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto", // CSS-dəki 600px enini bura bağlayır
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        coverflowEffect: {
            rotate: 0,
            stretch: 0,
            depth: 200, // Arxa plana keçmə dərinliyi
            modifier: 1,
            slideShadows: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });

    // 2. FAQ ACCORDION FUNKSİYASI
    // Sual-cavab hissəsinin açılıb-bağlanması üçün
    window.toggleFAQ = function(button) {
        const item = button.parentElement;
        const answer = item.querySelector('.faq-answer');
        const icon = button.querySelector('i');

        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
            icon.style.transform = 'rotate(0deg)';
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
            icon.style.transform = 'rotate(180deg)';
        }
    };

    // 3. MƏTBƏX RƏNGİNİ DƏYİŞMƏ FUNKSİYASI
    // Düymələrə basanda əsas şəklin dəyişməsi üçün
    window.changeKitchen = function(style) {
        const img = document.getElementById('kitchenView');
        if (!img) return;

        if (style === 'modern') {
            img.src = "img/ag.jpg"; 
        } else if (style === 'dark') {
            img.src = "img/qara.jpg";
        } else if (style === 'wood') {
            img.src = "img/taxta.jpg";
        }
    };
});