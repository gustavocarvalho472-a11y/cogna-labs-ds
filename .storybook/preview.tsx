import type { Preview } from '@storybook/react-vite'
import '../src/tokens/index.css'

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    backgrounds: {
      default: 'light',
      values: [
        { name: 'light', value: '#fafafa' },
        { name: 'dark', value: '#09090b' },
      ],
    },
    a11y: {
      test: 'todo'
    }
  },
  decorators: [
    (Story, context) => {
      const isDark = context.globals.backgrounds?.value === '#09090b'

      if (isDark) {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }

      return <Story />
    },
  ],
}

export default preview
