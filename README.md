# CrochetCute Studio 🧶

Gerador e gerenciador de gráficos de crochê com estética "cute & cozy".

## Recursos

- Editor de receitas com DSL própria (`corr`, `pb`, `pbx`, `pa`, `pad`, `aum`, `dim`).
- Renderização de gráficos em **SVG** com **zoom & pan** (modos Circular e Linear).
- Símbolos desenhados como vetores orgânicos (sem fontes de texto).
- **Dark mode** com paleta pastel.
- Persistência total via `localStorage`.
- Importar/Exportar receitas em **JSON**.
- Exportar o gráfico para **PDF** (SVG convertido para imagem, sem botões da UI).

## DSL da Receita

```
TITULO: Minha Peça
TIPO: Circular | Linear
CARR 1: 6 corr, 1 pbx
CARR 2: 6 aum
R3: 1 pb, 1 pa, 1 pad
```

| Código | Ponto            | Símbolo                 |
| ------ | ---------------- | ----------------------- |
| corr   | Correntinha      | Óvalo vazado (rosa)     |
| pbx    | Ponto baixíssimo | Círculo cheio (rosa)    |
| pb     | Ponto baixo      | X (azul)                |
| pa     | Ponto alto       | T c/ 1 traço (verde)    |
| pad    | Ponto altíssimo  | T c/ 2 traços (verde)   |
| aum    | Aumento          | V (amarelo)             |
| dim    | Diminuição       | V invertido (amarelo)   |

## Como rodar

```bash
npm install
npm run dev
```

Abra o endereço indicado (normalmente `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

## Stack

React 18 · Vite · Tailwind CSS · lucide-react · html-to-image · jsPDF
