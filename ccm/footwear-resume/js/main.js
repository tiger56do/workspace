// 이력서 페이지 공통 인터랙션
// 1) 모바일 메뉴  2) 다크/라이트 테마 토글  3) 현재 섹션 내비 표시  4) 스크롤 등장 애니메이션
(function () {
  'use strict';

  const root = document.documentElement;
  const desktopQuery = window.matchMedia('(min-width: 1024px)');
  const reduceMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------------------------------------------------------------
  // 1) 모바일 메뉴 (lg 미만에서만 사용되는 드롭다운)
  // ---------------------------------------------------------------
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  function isMenuOpen() {
    return !navLinks.classList.contains('hidden');
  }

  function setMenu(open) {
    navLinks.classList.toggle('hidden', !open);
    menuToggle.setAttribute('aria-expanded', String(open));
  }

  menuToggle.addEventListener('click', function () {
    setMenu(!isMenuOpen());
  });

  // 메뉴 링크를 누르면 닫기
  navLinks.addEventListener('click', function (event) {
    if (event.target.closest('a')) {
      setMenu(false);
    }
  });

  // 메뉴 바깥을 누르면 닫기
  document.addEventListener('click', function (event) {
    if (!isMenuOpen() || desktopQuery.matches) return;
    if (!menuToggle.contains(event.target) && !navLinks.contains(event.target)) {
      setMenu(false);
    }
  });

  // ESC 키로 닫기 (포커스를 메뉴 버튼으로 되돌림)
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isMenuOpen()) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // 데스크톱으로 넘어가면 메뉴 상태 초기화
  desktopQuery.addEventListener('change', function () {
    setMenu(false);
  });

  // ---------------------------------------------------------------
  // 2) 다크/라이트 테마 토글 (기본값 다크, localStorage에 저장)
  // ---------------------------------------------------------------
  const themeToggle = document.getElementById('theme-toggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(dark) {
    root.classList.toggle('dark', dark);
    themeToggle.setAttribute('aria-pressed', String(dark));
    themeColorMeta.setAttribute('content', dark ? '#000000' : '#f4f4f5');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch (error) {
      // 저장소를 쓸 수 없는 환경(시크릿 모드 등)에서는 저장만 건너뜀
    }
  }

  themeToggle.addEventListener('click', function () {
    applyTheme(!root.classList.contains('dark'));
  });

  // head 스크립트가 정한 현재 상태를 버튼과 theme-color에 맞춤
  applyTheme(root.classList.contains('dark'));

  // ---------------------------------------------------------------
  // 3) 현재 보이는 섹션에 맞춰 내비게이션 활성 표시 (aria-current)
  // ---------------------------------------------------------------
  const navAnchors = Array.from(document.querySelectorAll('.nav-link'));

  function setActiveNav(sectionId) {
    navAnchors.forEach(function (anchor) {
      if (anchor.getAttribute('href') === '#' + sectionId) {
        anchor.setAttribute('aria-current', 'true');
      } else {
        anchor.removeAttribute('aria-current');
      }
    });
  }

  const navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: '-40% 0px -55% 0px' }
  );

  navAnchors.forEach(function (anchor) {
    const target = document.getElementById(anchor.getAttribute('href').slice(1));
    if (target) navObserver.observe(target);
  });

  // ---------------------------------------------------------------
  // 4) 스크롤 등장 애니메이션 (.reveal → .is-visible)
  //    reduced-motion 사용자에게는 즉시 표시
  // ---------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal');

  if (reduceMotionQuery.matches || !('IntersectionObserver' in window)) {
    revealElements.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach(function (el) {
      revealObserver.observe(el);
    });
  }
})();
