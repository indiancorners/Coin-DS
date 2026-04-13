# Using Coin DS (Local Setup)

Coin DS is built to be a locally controlled design system—meaning you own the components right inside your application, exactly like Shadcn UI, without relying on Figma as a direct dependency.

## 1. Import Design Tokens
First, clone or import the design tokens into your global application entry point (e.g. `main.tsx` or `App.tsx` or `index.css`).

```css
/* Import all brand variables, sizing, typography, and motion */
@import 'path/to/coin-ds/tokens/index.css';
```

## 2. Copy and Paste Components
Just like Shadcn, instead of treating `coin-ds` as an NPM package you install, you copy the components directly into your codebase. You retain total control to customize them.

1. Navigate to the `components` directory.
2. Find the component you need (e.g. `Toggle`).
3. Copy both the `.tsx` and `.css` files into your project's `src/components/ui/Toggle/` folder.

## 3. Example Implementation in Your Project

```tsx
import { useState } from 'react';
import { Toggle } from './components/ui/Toggle/Toggle';
import { SegmentedToggle } from './components/ui/SegmentedToggle/SegmentedToggle';

function SetupScreen() {
  const [autoRebuy, setAutoRebuy] = useState(false);
  const [tableSize, setTableSize] = useState('6max');

  return (
    <div style={{ background: 'var(--coin-bg-base)', padding: 'var(--coin-space-8)' }}>

      <h2 style={{ color: 'var(--coin-text-primary)' }}>Table Options</h2>
      
      {/* Segmented Toggle usage */}
      <SegmentedToggle 
        options={[ { id: '6max', label: '6 Max' }, { id: '9max', label: '9 Max' } ]}
        selectedId={tableSize}
        onSelect={setTableSize}
      />

      <div style={{ marginTop: 'var(--coin-space-6)' }}>
        <p style={{ color: 'var(--coin-text-secondary)' }}>Auto-Rebuy</p>
        
        {/* Toggle usage */}
        <Toggle 
          isOn={autoRebuy} 
          onToggle={setAutoRebuy} 
          size="md" 
        />
      </div>

    </div>
  );
}
```

## Why this Architecture?
1. **Zero Abstraction Layer:** By copying the `.tsx`, you don't get trapped by library limitations. 
2. **True Design System Coupling:** The components are strictly tethered to the `--coin-*` tokens defined in the foundational CSS. If you update the `tokens/index.css`, every component naturally inherits the change.
3. **No Figma Required:** Developers can interact with the `.tsx` definitions and React Sandbox to understand the components rather than hunting for specs in Figma.
