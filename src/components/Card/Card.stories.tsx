import type { Meta, StoryObj } from '@storybook/react-vite'
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card'
import { Button } from '../Button'
import { Input } from '../Input'

const meta: Meta<typeof Card> = {
  title: 'Componentes/Card',
  component: Card,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Container de conteúdo do Design System Cogna Labs. Composto por subcomponentes: CardHeader, CardTitle, CardDescription, CardContent e CardFooter.',
      },
    },
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Título do Card</CardTitle>
        <CardDescription>
          Descrição do card com informações adicionais.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-neutral-600 dark:text-neutral-400">
          Conteúdo principal do card. Pode conter texto, imagens, formulários ou qualquer outro elemento.
        </p>
      </CardContent>
    </Card>
  ),
}

export const WithFooter: Story = {
  render: () => (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Card com Footer</CardTitle>
        <CardDescription>
          Este card possui um rodapé com ações.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-neutral-600 dark:text-neutral-400">
          O footer é útil para adicionar botões de ação ou informações adicionais.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button variant="outline" size="sm">Cancelar</Button>
        <Button size="sm">Confirmar</Button>
      </CardFooter>
    </Card>
  ),
}

export const LoginCard: Story = {
  render: () => (
    <Card className="w-[400px]">
      <CardHeader>
        <CardTitle>Entrar</CardTitle>
        <CardDescription>
          Digite suas credenciais para acessar a plataforma.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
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
      </CardContent>
      <CardFooter>
        <Button className="w-full">Entrar</Button>
      </CardFooter>
    </Card>
  ),
}

export const KPICard: Story = {
  render: () => (
    <Card className="w-[250px]">
      <CardHeader className="pb-2">
        <CardDescription className="text-xs uppercase tracking-wider">
          Receita Total
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-bold text-neutral-900 dark:text-white">
          R$ 45.231
        </p>
        <p className="text-xs text-success-600 dark:text-success-400 mt-1">
          +20.1% em relação ao mês anterior
        </p>
      </CardContent>
    </Card>
  ),
}

export const MultipleCards: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-4">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="text-xs uppercase tracking-wider">
            Usuários Ativos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white">
            2,350
          </p>
          <p className="text-xs text-success-600 mt-1">+180 esta semana</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="text-xs uppercase tracking-wider">
            Taxa de Conversão
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white">
            3.2%
          </p>
          <p className="text-xs text-error-600 mt-1">-0.4% vs meta</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription className="text-xs uppercase tracking-wider">
            Tempo Médio
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-neutral-900 dark:text-white">
            4m 32s
          </p>
          <p className="text-xs text-neutral-500 mt-1">Estável</p>
        </CardContent>
      </Card>
    </div>
  ),
}

export const Notification: Story = {
  render: () => (
    <Card className="w-[380px] border-l-4 border-l-primary-500">
      <CardHeader className="pb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary-500" />
          <CardTitle className="text-base">Nova atualização disponível</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Uma nova versão do sistema está disponível. Clique para atualizar agora.
        </p>
      </CardContent>
      <CardFooter className="gap-2 pt-2">
        <Button variant="ghost" size="sm">Depois</Button>
        <Button size="sm">Atualizar</Button>
      </CardFooter>
    </Card>
  ),
}
