# CSS Fix Plan - enterprise-site

## Status: ✅ In Progress

### 1. Verify Dev Server [CURRENT]
   - [x] Dev server running: http://localhost:5174/
   - [ ] User confirm styles visible (primary red buttons, hero gradient, Tailwind responsive)
   - Action: Open http://localhost:5174/, hard refresh Ctrl+Shift+R

### 2. Fix Tailwind v4 PostCSS [CURRENT]
   - [x] Install: npm install @tailwindcss/postcss --save-dev
   - Update postcss.config.js: tailwindcss -> @tailwindcss/postcss
[x] Restart: Ctrl+C then npm run dev
   - Add temporary test div with `bg-red-500 p-8 text-white text-2xl` to App.jsx
   - Check if red box appears (confirms Tailwind works)
   - Remove test after

### 3. Common Fixes
   - Kill old ports: `npx kill-port 5173 5174`
   - Clear Vite cache: `rmdir /s node_modules\.vite` && `npm run dev`
   - Incognito browser test
   - Browser console: Check errors, test `document.body.classList.add('bg-blue-500')`

### 4. Tailwind-Specific
   - Verify classes in use across files
   - Restart dev server

### 5. Completion
   - User confirms CSS working
   - Remove TODO.md
