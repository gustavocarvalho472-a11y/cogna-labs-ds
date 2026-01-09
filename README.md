# Cogna Labs Design System

Design System da área de inovação do Cogna Labs. Base de componentes e tokens para prototipagem rápida e consistente.

## Visão Geral

Este Design System fornece:

- **Tokens CSS** - Cores, tipografia, espaçamento e radius padronizados
- **Componentes React** - Button, Input, Card (baseados no shadcn/ui)
- **Temas** - Suporte a Light e Dark mode
- **Documentação** - Storybook interativo

## Quick Start

### 1. Clone o repositório

```bash
git clone https://github.com/cogna-labs/design-system.git
cd design-system
npm install
```

### 2. Rode o Storybook

```bash
npm run storybook
```

Acesse `http://localhost:6006` para ver a documentação.

---

## Como usar em outros projetos

### Opção 1: Apenas Tokens (qualquer tecnologia)

Copie a pasta `src/tokens/` para seu projeto e importe no CSS:

```css
/* No seu arquivo CSS principal */
@import './tokens/index.css';
```

Isso dará acesso a todas as variáveis CSS:

```css
.meu-elemento {
  background: var(--color-primary-500);
  color: var(--color-neutral-50);
  font-family: var(--font-family-1);
  padding: var(--spacing-4);
  border-radius: var(--radius-lg);
}
```

### Opção 2: Componentes React

Copie a pasta `src/components/` e `src/lib/` para seu projeto.

Instale as dependências:

```bash
npm install class-variance-authority clsx tailwind-merge
```

Use os componentes:

```tsx
import { Button, Input, Card } from './components'

function MeuFormulario() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Login</CardTitle>
      </CardHeader>
      <CardContent>
        <Input placeholder="Email" />
        <Input type="password" placeholder="Senha" />
      </CardContent>
      <CardFooter>
        <Button>Entrar</Button>
      </CardFooter>
    </Card>
  )
}
```

---

## Tokens Disponíveis

### Cores

| Categoria | Variáveis | Uso |
|-----------|-----------|-----|
| Primary | `--color-primary-50` a `--color-primary-950` | Ações principais, CTAs |
| Secondary | `--color-secondary-50` a `--color-secondary-950` | Elementos secundários |
| Neutral | `--color-neutral-50` a `--color-neutral-950` | Textos, backgrounds |
| Error | `--color-error-50` a `--color-error-950` | Estados de erro |
| Success | `--color-success-50` a `--color-success-950` | Estados de sucesso |
| Warning | `--color-warning-50` a `--color-warning-950` | Alertas |
| Info | `--color-info-50` a `--color-info-950` | Informações |

### Tipografia

| Token | Valor | Uso |
|-------|-------|-----|
| `--font-family-1` | Golos Text | Corpo de texto |
| `--font-family-2` | Barlow | Títulos |
| `--font-size-xs3` | 16px | Texto padrão |
| `--font-size-md` | 24px | Títulos de seção |
| `--font-size-lg` | 32px | Títulos de página |

### Espaçamento

| Token | Valor |
|-------|-------|
| `--spacing-2` | 8px |
| `--spacing-4` | 16px |
| `--spacing-6` | 24px |
| `--spacing-8` | 32px |

---

## Componentes

### Button

```tsx
<Button variant="default">Default</Button>
<Button variant="destructive">Deletar</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="sm">Pequeno</Button>
<Button size="lg">Grande</Button>
```

### Input

```tsx
<Input placeholder="Digite..." />
<Input variant="error" placeholder="Campo com erro" />
<Input variant="success" placeholder="Campo válido" />
<Input inputSize="lg" placeholder="Input grande" />
```

### Card

```tsx
<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição</CardDescription>
  </CardHeader>
  <CardContent>
    Conteúdo do card
  </CardContent>
  <CardFooter>
    <Button>Ação</Button>
  </CardFooter>
</Card>
```

---

## Temas

O Design System suporta Light e Dark mode automaticamente.

Para ativar o dark mode, adicione a classe `dark` no `<html>`:

```html
<html class="dark">
```

Ou use JavaScript:

```js
document.documentElement.classList.toggle('dark')
```

---

## Estrutura do Projeto

```
cogna-labs-ds/
├── src/
│   ├── tokens/           # CSS tokens (agnóstico)
│   │   ├── colors.css
│   │   ├── typography.css
│   │   ├── spacing.css
│   │   └── index.css
│   │
│   ├── components/       # Componentes React
│   │   ├── Button/
│   │   ├── Input/
│   │   └── Card/
│   │
│   └── lib/
│       └── utils.ts      # Utilitários (cn function)
│
├── .storybook/           # Configuração do Storybook
└── README.md
```

---

## Scripts

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run storybook` | Inicia o Storybook |
| `npm run build` | Build de produção |
| `npm run build-storybook` | Build do Storybook |

---

## Contribuindo

1. Crie uma branch: `git checkout -b feature/minha-feature`
2. Faça suas alterações
3. Teste no Storybook
4. Abra um PR

---

## Licença

Interno - Cogna Labs
