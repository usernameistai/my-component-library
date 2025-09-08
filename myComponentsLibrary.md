> Making our own components

> git init

> npm init -y

> npm i react typescript @types/react

> touch .gitignore => removong /node_modules

/ Made a bunch of folders and files

> npm i -D @rollup/plugin-commonjs @rollup/plugin-node-resolve @rollup/plugin-terser @rollup/plugin-typescript rollup rollup-plugin-dts rollup-plugin-peer-deps-external tslib rollup-plugin-postcss

> npm install -D tailwindcss@3 postcss autoprefixer
> npx tailwindcss init -p

> npx storybook@latest init

> need to install vite and reactDOM

> npm i react react-dom vite

> npm i class-variance-authority

> npm i tailwind-merge

// See the individual files for more details
/ If using Storybook have to import the index.css file, or wherever the styles are kept

/ Now for testing
> npm i -D vitest

> npm i -D @testing-library/react @testing-library/user-event

> npm i -D jsdom

> npm i -D @testing-library/jest-dom

> npm i -D @types/jest

> npm i -D @testing-library/dom

> npm i -S @vitejs/plugin-react

> npm i -D @types/react

> npm i -D @types/node

in tsconfig.ts I changed "module": from "esnext" to "nodenext"

> npm i -D @vitest/ui

// Some vitest Stuff / inc. packages to download in order to use Vitest
 - vitest: The testing framework.
 - @vitejs/plugin-react: Enables React support in Vite and Vitest.
 - @testing-library/react: For React component testing.
 - @testing-library/jest-dom: Adds Jest-like DOM assertions (e.g., toBeInTheDocument).
 - jsdom: A DOM environment for testing.

 null -> an intentional empty value
