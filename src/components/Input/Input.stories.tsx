import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input'

const meta: Meta<typeof Input> = {
  title: 'Componentes/Input',
  component: Input,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Campo de entrada de texto do Design System Cogna Labs. Suporta estados de validação e diferentes tamanhos.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'error', 'success'],
      description: 'Estado visual do input',
    },
    inputSize: {
      control: 'select',
      options: ['default', 'sm', 'lg'],
      description: 'Tamanho do input',
    },
    disabled: {
      control: 'boolean',
      description: 'Estado desabilitado',
    },
    placeholder: {
      control: 'text',
      description: 'Texto placeholder',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search'],
      description: 'Tipo do input',
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

// Variantes
export const Default: Story = {
  args: {
    placeholder: 'Digite algo...',
    variant: 'default',
  },
}

export const Error: Story = {
  args: {
    placeholder: 'Campo com erro',
    variant: 'error',
    defaultValue: 'email-invalido',
  },
}

export const Success: Story = {
  args: {
    placeholder: 'Campo válido',
    variant: 'success',
    defaultValue: 'email@valido.com',
  },
}

// Tamanhos
export const Small: Story = {
  args: {
    placeholder: 'Input pequeno',
    inputSize: 'sm',
  },
}

export const Large: Story = {
  args: {
    placeholder: 'Input grande',
    inputSize: 'lg',
  },
}

// Tipos
export const Email: Story = {
  args: {
    type: 'email',
    placeholder: 'seu@email.com',
  },
}

export const Password: Story = {
  args: {
    type: 'password',
    placeholder: '••••••••',
  },
}

export const Search: Story = {
  args: {
    type: 'search',
    placeholder: 'Buscar...',
  },
}

// Estados
export const Disabled: Story = {
  args: {
    placeholder: 'Campo desabilitado',
    disabled: true,
  },
}

export const WithValue: Story = {
  args: {
    defaultValue: 'Valor preenchido',
  },
}

// Showcase
export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input placeholder="Default" variant="default" />
      <Input placeholder="Error" variant="error" defaultValue="Valor inválido" />
      <Input placeholder="Success" variant="success" defaultValue="Valor válido" />
    </div>
  ),
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <Input placeholder="Small" inputSize="sm" />
      <Input placeholder="Default" inputSize="default" />
      <Input placeholder="Large" inputSize="lg" />
    </div>
  ),
}

// Exemplo de formulário
export const FormExample: Story = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Email
        </label>
        <Input type="email" placeholder="seu@email.com" />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          Senha
        </label>
        <Input type="password" placeholder="••••••••" />
      </div>
    </div>
  ),
}
