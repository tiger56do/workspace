/** @type {import('tailwindcss').Config} */
module.exports = {
  // 'class' 전략: <html class="dark"> 일 때 다크 모드 (기본값 다크)
  darkMode: 'class',
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      // 색상은 css/tailwind.input.css 의 CSS 변수(RGB 채널)를 참조한다.
      // 라이트/다크 전환은 변수 값만 바뀌므로 컴포넌트에 dark: 클래스를 중복하지 않는다.
      colors: {
        bg: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        tile: 'rgb(var(--tile) / <alpha-value>)',
        line: 'rgb(var(--line) / <alpha-value>)',
        fg: 'rgb(var(--fg) / <alpha-value>)',
        muted: 'rgb(var(--muted) / <alpha-value>)',
        subtle: 'rgb(var(--subtle) / <alpha-value>)',
        accent: 'rgb(var(--accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        // 카드 전용 반경 (일관성을 위해 이 값만 사용)
        card: '1.75rem',
      },
    },
  },
  plugins: [],
};
