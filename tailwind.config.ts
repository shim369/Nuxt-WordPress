import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        paper: { DEFAULT: '#f9f7f2', dark: '#efeae0' },
        teal: { deep: '#1f4e52', hover: '#163a3d' },
        ink: { DEFAULT: '#2c3e40', muted: '#5b6f72' },
      },
      fontFamily: {
        // 欧文は Playfair / Inter、和文はOS標準の明朝・ゴシックで表示する
        serif: ['"Playfair Display"', '"Hiragino Mincho ProN"', '"Yu Mincho"', 'Georgia', 'serif'],
        sans: ['Inter', '"Hiragino Sans"', '"Yu Gothic"', 'Meiryo', 'sans-serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
}
