const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});




// scroll button

document.addEventListener('DOMContentLoaded', () => {
      const btn = document.getElementById('toTopBtn');
      const hero = document.getElementById('hero');

      function show() { btn.classList.add('show'); }
      function hide() { btn.classList.remove('show'); }

      // إذا العنصر hero غير موجود، استخدم السلوك الافتراضي (بعد نصف ارتفاع الشاشة)
      if (!hero) {
        window.addEventListener('scroll', () => {
          if (window.scrollY > window.innerHeight / 2) show(); else hide();
        });
      } else if ('IntersectionObserver' in window) {
        // راقب العنصر hero. إذا لم يعد مرئياً -> أظهر الزر
        const io = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) show(); else hide();
          });
        }, { threshold: 0.05 }); // عتبة صغيرة: يعتبر مرئياً إذا ظهر 5%
        io.observe(hero);
      } else {
        // فالباك أب للمتصفحات القديمة
        window.addEventListener('scroll', () => {
          if (window.scrollY > window.innerHeight / 2) show(); else hide();
        });
      }

      // عند الضغط — سكرول سلس للأعلى
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });








// for making video run automatic



    const videos = document.querySelectorAll(".section5part2 video");
let index = 0;

function playVideo(i) {
  videos.forEach(v => {
    v.pause();
    v.classList.remove("active");
  });

  let current = videos[i];
  current.classList.add("active");
  current.play();

  // لما الفيديو يخلص يشغل اللي بعده
  current.onended = () => {
    index = (index + 1) % videos.length;
    playVideo(index);
  };
}

// أول فيديو يشتغل أوتوماتيك
playVideo(index);
