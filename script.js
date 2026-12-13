// Yuki Tsukamoto Portfolio
// スクロールに合わせた表示アニメーションと、プレースホルダーリンクの制御

document.addEventListener("DOMContentLoaded", () => {
  // セクションとカードが画面に入ったらふわっと表示する
  const targets = document.querySelectorAll(
    ".section-heading, .project-card, .about-content, .hero-circle"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    targets.forEach((target) => {
      target.classList.add("reveal");
      observer.observe(target);
    });
  }

  // href="#" のプレースホルダーリンク（SNS・Contact）は
  // リンク先を設定するまでページトップへ飛ばないようにする
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
});
