import catalogConfig from './logoscript-demos/tailwind.config.js'

export default {
  ...catalogConfig,
  content: [
    './logoscript-demos/index.html',
    './logoscript-demos/src/**/*.{ts,tsx}',
    './logoscript-demos/casa-brisa/**/*.{html,jsx}',
    './logoscript-demos/patitas-felices/**/*.{html,jsx}',
    './miselania/**/*.{ts,tsx}',
  ],
}
