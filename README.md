# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


| Element | Meaning |
|---|---|
| `ui-carousel` | Main container |
| `ui-carousel-viewport` | Visible window |
| `ui-carousel-content` | Slides ka wrapper |
| `ui-carousel-item` | Individual slide |
| `ui-carousel-previous` | Previous slide control |
| `ui-carousel-next` | Next slide control |



## UI SDK Carousel Structure

```mermaid
flowchart TD
    A["ui-carousel<br/>Main Container"]
    A --> B["ui-carousel-viewport<br/>Visible Window"]
    A --> C["ui-carousel-previous<br/>Previous Control"]
    A --> D["ui-carousel-next<br/>Next Control"]
    B --> E["ui-carousel-content<br/>Slides Wrapper"]
    E --> F["ui-carousel-item<br/>Individual Slide"]
```
